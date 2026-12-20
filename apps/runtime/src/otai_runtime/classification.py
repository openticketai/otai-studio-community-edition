"""One classification workflow; no other ticket mutations are dispatched."""

from dataclasses import dataclass
from enum import StrEnum

from otai_classification import Agent, Label, Target
from otai_prompts import PromptCatalog
from otai_ts_connector import TicketSystemService, UnifiedEntity, UnifiedTicket, UnifiedTicketDraft

from .inference import Inference, build_classify_prompt
from .scoring import Prediction, classify, label_code

REVIEW_DETAILS = "OTAIHumanReviewDetails"
CONFIDENCE = {Target.QUEUE: "OTAIQueueConfidence", Target.PRIORITY: "OTAIPriorityConfidence"}


class Outcome(StrEnum):
    APPLIED = "applied"
    SKIPPED = "skipped"
    UNCHANGED = "unchanged"


@dataclass(frozen=True)
class TicketRunResult:
    ticket_id: str
    target: Target
    outcome: Outcome
    confidence: float
    applied_id: str | None
    agent_version: int
    prompt_version: int


def _matches_current(current: UnifiedEntity | None, label: Label) -> bool:
    if current is None:
        return False
    if current.id is not None:
        return current.id == label.external_id
    return current.name is not None and current.name.casefold() == label.name.casefold()


def _decision(ticket: UnifiedTicket, agent: Agent, prediction: Prediction) -> Outcome:
    current = ticket.queue if agent.target is Target.QUEUE else ticket.priority
    if _matches_current(current, prediction.label):
        return Outcome.UNCHANGED
    if prediction.confidence < agent.floor:
        return Outcome.SKIPPED
    return Outcome.APPLIED


def _writeback(
    ticket: UnifiedTicket, target: Target, prediction: Prediction, outcome: Outcome
) -> UnifiedTicketDraft:
    fields = {CONFIDENCE[target]: f"{prediction.confidence:.4f}"}
    existing = ticket.dynamic_fields.get(REVIEW_DETAILS, "")
    lines = [line for line in existing.splitlines() if not line.strip().startswith(f"{target}:")]
    if outcome is Outcome.UNCHANGED:
        lines.append(f"{target}: {prediction.label.name} unchanged")
    details = "\n".join(lines)
    if details != existing:
        fields[REVIEW_DETAILS] = details
    if outcome is not Outcome.APPLIED:
        return UnifiedTicketDraft(dynamic_fields=fields)
    entity = UnifiedEntity(id=prediction.label.external_id)
    if target is Target.QUEUE:
        return UnifiedTicketDraft(queue=entity, dynamic_fields=fields)
    return UnifiedTicketDraft(priority=entity, dynamic_fields=fields)


def validate_agents(agents: tuple[Agent, ...]) -> None:
    if len({agent.target for agent in agents}) != len(agents):
        raise ValueError("Only one agent per target is supported")


class ClassificationWorkflow:
    def __init__(self, tickets: TicketSystemService, inference: Inference, prompts: PromptCatalog) -> None:
        self.tickets = tickets
        self.inference = inference
        self.prompts = prompts

    async def run(self, ticket_id: str, agents: tuple[Agent, ...]) -> tuple[TicketRunResult, ...]:
        validate_agents(agents)
        active = [agent for agent in agents if agent.active]
        if not active:
            return ()
        ticket = await self.tickets.get_ticket(ticket_id)
        if ticket is None:
            return ()
        if ticket.id != ticket_id:
            raise ValueError("Ticket system returned a different ticket")
        results = []
        for agent in active:
            if not ticket.dynamic_fields.get(CONFIDENCE[agent.target], "").strip():
                results.append(await self._classify(ticket, agent))
        return tuple(results)

    async def _classify(self, ticket: UnifiedTicket, agent: Agent) -> TicketRunResult:
        codebook = {label_code(i): label for i, label in enumerate(agent.labels)}
        prompt = build_classify_prompt(agent, ticket, codebook, self.prompts)
        prediction = classify(codebook, await self.inference(prompt))
        outcome = _decision(ticket, agent, prediction)
        draft = _writeback(ticket, agent.target, prediction, outcome)
        if not await self.tickets.update_ticket(ticket.id, draft):
            raise RuntimeError(f"Ticket system refused {agent.target} writeback")
        # Preserve earlier agents' review details when both run in one dispatch.
        ticket.dynamic_fields.update(draft.dynamic_fields)
        return TicketRunResult(
            ticket_id=ticket.id,
            target=agent.target,
            outcome=outcome,
            confidence=prediction.confidence,
            applied_id=prediction.label.external_id if outcome is Outcome.APPLIED else None,
            agent_version=agent.version,
            prompt_version=agent.prompt.version,
        )
