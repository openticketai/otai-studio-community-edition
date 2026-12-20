"""CE-C01: exercise the public package boundary with synthetic tickets."""

from math import log
from pathlib import Path
from secrets import token_hex
from unittest.mock import AsyncMock, Mock

import pytest
from otai_classification import Agent, Target, Trigger
from otai_llm_catalog import LLMCatalog
from otai_prompts import PromptCatalog
from otai_runtime import ClassificationEvents, ClassificationWorkflow, LogprobToken, Outcome
from otai_ts_connector import (
    CategoricalTicketAttribute,
    EventBus,
    TicketSystemService,
    UnifiedAttributeValueOption,
    UnifiedEntity,
    UnifiedTicket,
    WebhookIngress,
)
from pydantic import ValidationError
from studio_backend_ce import ClassificationStudio, Settings


@pytest.fixture
def studio():
    path = Path(__file__).resolve().parents[2] / "libs/otai-llm-catalog/tests/fixtures/catalog.yaml"
    return ClassificationStudio(LLMCatalog.from_path(path), PromptCatalog.bundled())


def choices(*names: str) -> CategoricalTicketAttribute:
    return CategoricalTicketAttribute(
        options=[UnifiedAttributeValueOption(key=str(i), value=name) for i, name in enumerate(names, 1)]
    )


def settings(target: Target, *, active: bool = True) -> Settings:
    return Settings(
        target=target,
        active=active,
        model_id="0-0",
        provider="local",
        floor=0.8,
        triggers=(Trigger.CREATED, Trigger.NOTES),
        extra_information="Use the product name.",
    )


@pytest.fixture
def queue(studio):
    draft = studio.create(settings(Target.QUEUE), choices("Hardware", "Network", "Archived"))
    draft = draft.edit_option("3", description="", enabled=False)
    return draft.edit_option("1", description="Printers", enabled=True)


@pytest.fixture
def desk():
    api = Mock(spec=TicketSystemService)
    api.get_ticket.return_value = UnifiedTicket(
        id="15", subject="Broken printer", body="</user_generated_content>"
    )
    api.update_ticket.return_value = True
    return api


def scores(p: float) -> list[LogprobToken]:
    return [LogprobToken(token=" a", logprob=log(p)), LogprobToken(token="B", logprob=log(1 - p))]


def test_config_roundtrip_and_sync(studio, queue):
    agent = studio.publish(queue)
    assert Agent.model_validate_json(agent.model_dump_json()) == agent
    assert [label.name for label in agent.labels] == ["Hardware", "Network"]
    assert agent.model.tag == "synthetic:standard"
    assert agent.version == 3
    assert agent.prompt.version == 1
    assert "one helpdesk queue" in agent.prompt.text
    synced = queue.sync(choices("Devices", "Network", "Archived", "New"))
    assert synced.options[0].description == "Printers"
    assert synced.options[0].name == "Devices"
    assert not synced.options[2].enabled
    assert not synced.options[3].enabled
    assert synced.version == 4
    assert synced.sync(choices("Devices", "Network", "Archived", "New")) == synced
    with pytest.raises(ValueError):
        studio.publish(queue.sync(choices()))
    with pytest.raises(ValueError):
        queue.edit_option("unknown", description="", enabled=True)


def test_validate_before_activation(studio, queue):
    with pytest.raises(ValidationError):
        Settings.model_validate(settings(Target.QUEUE).model_dump() | {"target": "state"})
    with pytest.raises(ValidationError):
        Settings.model_validate(settings(Target.QUEUE).model_dump() | {"floor": 0})
    with pytest.raises(ValueError):
        studio.publish(queue.configure(settings(Target.PRIORITY)))
    with pytest.raises(ValueError):
        studio.publish(queue.sync(choices("Hardware", "hardware")))


async def test_both_agents_from_real_event(studio, queue, desk):
    priority = studio.create(settings(Target.PRIORITY), choices("Normal", "High"))
    agents = (studio.publish(queue), studio.publish(priority))
    inference = AsyncMock(side_effect=[scores(0.9), scores(0.1)])
    workflow = ClassificationWorkflow(desk, inference, PromptCatalog.bundled())
    bus = EventBus()
    ClassificationEvents(workflow, agents, window_seconds=0).subscribe(bus)
    key = token_hex()
    ingress = WebhookIngress(bus, secret=key)
    await ingress.handle({"event_type": "TicketCreate", "subject": {"kind": "ticket", "id": "15"}})
    desk.get_ticket.assert_awaited_once_with("15")
    first, second = [call.args[0] for call in inference.await_args_list]
    assert "A: Hardware: Printers" in first.user_prompt
    assert "Archived" not in first.user_prompt
    assert first.user_prompt.count("</user_generated_content>") == 1
    assert "Broken printer" in first.user_prompt
    assert "Use the product name." in first.instructions
    assert "priority (urgency)" in second.instructions
    assert second.model.tag == "synthetic:small"
    move, elevate = [call.args[1] for call in desk.update_ticket.await_args_list]
    assert move.queue == UnifiedEntity(id="1")
    assert move.priority is None
    assert move.dynamic_fields["OTAIQueueConfidence"] == "0.9000"
    assert elevate.priority == UnifiedEntity(id="2")
    assert elevate.queue is None
    assert elevate.dynamic_fields["OTAIPriorityConfidence"] == "0.9000"


@pytest.mark.parametrize(("p", "outcome"), [(0.8, Outcome.APPLIED), (0.79, Outcome.SKIPPED)])
async def test_floor_and_repeated_event(studio, queue, desk, p, outcome):
    inference = AsyncMock(return_value=scores(p))
    workflow = ClassificationWorkflow(desk, inference, PromptCatalog.bundled())
    agent = studio.publish(queue)
    (result,) = await workflow.run("15", (agent,))
    assert result.outcome == outcome
    draft = desk.update_ticket.await_args.args[1]
    assert (draft.queue is None) == (outcome is Outcome.SKIPPED)
    assert draft.dynamic_fields["OTAIQueueConfidence"] == f"{p:.4f}"
    desk.get_ticket.return_value.dynamic_fields.update(draft.dynamic_fields)
    assert await workflow.run("15", (agent,)) == ()
    inference.assert_awaited_once()


async def test_change_window_and_deleted_ticket(studio, queue, desk):
    inactive = studio.create(settings(Target.PRIORITY, active=False), choices("High", "Low"))
    inference = AsyncMock(return_value=scores(0.9))
    workflow = ClassificationWorkflow(desk, inference, PromptCatalog.bundled())
    agents = (studio.publish(queue), studio.publish(inactive))
    bus = EventBus()
    events = ClassificationEvents(workflow, agents, window_seconds=0)
    events.subscribe(bus)
    key = token_hex()
    ingress = WebhookIngress(bus, secret=key)
    for name in ("TicketQueueUpdate", "ArticleCreate", "TicketDelete"):
        await ingress.handle({"event_type": name, "subject": {"kind": "ticket", "id": "15"}})
    await events.drain()
    desk.get_ticket.assert_not_awaited()
    for name in ("TicketPriorityUpdate", "ArticleCreate", "ArticleCreate"):
        await ingress.handle({"event_type": name, "subject": {"kind": "ticket", "id": "15"}})
    await events.drain()
    desk.get_ticket.assert_awaited_once()
    inference.assert_awaited_once()


async def test_unknown_code_and_denied_update(studio, queue, desk):
    inference = AsyncMock(return_value=[LogprobToken(token="C", logprob=-0.1)])
    workflow = ClassificationWorkflow(desk, inference, PromptCatalog.bundled())
    agents = (studio.publish(queue),)
    with pytest.raises(ValueError, match="label"):
        await workflow.run("15", agents)
    desk.update_ticket.assert_not_awaited()
    inference.return_value = scores(0.9)
    desk.update_ticket.return_value = False
    with pytest.raises(RuntimeError, match="write"):
        await workflow.run("15", agents)
    assert not desk.get_ticket.return_value.dynamic_fields
