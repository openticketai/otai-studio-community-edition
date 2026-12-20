from secrets import token_hex
from unittest.mock import AsyncMock, Mock, patch

import httpx2
import pytest
from pydantic import ValidationError

from otai_ts_connector import (
    BuildTicketSystemParams,
    CategoricalTicketAttribute,
    TicketAttribute,
    TicketSystemService,
    TicketSystemType,
    UnifiedEntity,
    UnifiedTicket,
    UnifiedTicketDraft,
    build_ticket_system,
)


@pytest.fixture
def http():
    with patch.object(httpx2, "AsyncClient", autospec=True) as factory:
        client = factory.return_value
        client.__aenter__.return_value = client
        yield client


def service(kind: TicketSystemType) -> TicketSystemService:
    key = token_hex()
    params = BuildTicketSystemParams(kind=kind, base_url="https://desk.example.org", access_token=key)
    assert key not in repr(params)
    return build_ticket_system(params)


def response(data: object) -> Mock:
    result = Mock(status_code=200)
    result.json.return_value = data
    return result


def test_provider_boundary_and_required_values():
    assert set(TicketSystemType) == {"otobo", "znuny", "zammad"}
    with pytest.raises(ValidationError):
        UnifiedEntity()
    with pytest.raises(ValidationError):
        UnifiedTicket(id="15", subject=" ")
    with pytest.raises(ValueError):
        build_ticket_system(BuildTicketSystemParams(kind=TicketSystemType.OTOBO, base_url="https://desk.example.org"))


@pytest.mark.parametrize("kind", [TicketSystemType.OTOBO, TicketSystemType.ZNUNY])
async def test_rest_fetch_catalog_and_writeback(http: AsyncMock, kind: TicketSystemType):
    api = service(kind)
    assert isinstance(api, TicketSystemService)
    row = {
        "id": 15,
        "title": "Keyboard",
        "queue": {"id": 5, "name": "Hardware"},
        "articles": [{"article_id": 27, "body": "A key sticks"}],
    }
    http.request.return_value = response(row)
    ticket = await api.get_ticket("15")
    assert isinstance(ticket, UnifiedTicket)
    assert ticket.queue == UnifiedEntity(id="5", name="Hardware")
    assert ticket.notes[0].id == "27"
    assert ticket.body == "A key sticks"
    root = "https://desk.example.org/otai-api.pl/v1"
    assert http.request.await_args.args == ("GET", f"{root}/tickets/15")
    http.get.return_value = response({"Item": [{"ID": 9, "Name": "High"}]})
    definition = await api.attributes.get_definition(TicketAttribute(name="priority"))
    assert isinstance(definition, CategoricalTicketAttribute)
    assert definition.options[0].key == "9"
    assert http.get.await_args.args == (f"{root}/priorities",)
    draft = UnifiedTicketDraft(priority=UnifiedEntity(id="9"), dynamic_fields={"Room": "B"})
    assert await api.update_ticket(ticket.id, draft)
    assert http.request.await_args.args == ("PATCH", f"{root}/tickets/15")
    assert http.request.await_args.kwargs["json"] == {"priority": "High", "dynamic_fields": {"Room": "B"}}


async def test_zammad_fetch_articles_queue_and_writeback(http: AsyncMock):
    api = service(TicketSystemType.ZAMMAD)
    assert isinstance(api, TicketSystemService)
    http.get.side_effect = [
        response({"id": 15, "title": "Keyboard", "group": "Hardware", "group_id": 5}),
        response([{"id": 27, "body": "A key sticks", "sender_id": 2}]),
        response([{"id": 6, "name": "Repairs"}]),
    ]
    ticket = await api.get_ticket("15")
    assert isinstance(ticket, UnifiedTicket)
    assert ticket.queue == UnifiedEntity(id="5", name="Hardware")
    assert ticket.notes[0].sender_type == "customer"
    assert ticket.body == "A key sticks"
    definition = await api.attributes.get_definition(TicketAttribute(name="queue"))
    assert isinstance(definition, CategoricalTicketAttribute)
    assert definition.options[0].value == "Repairs"
    assert [call.args[0] for call in http.get.await_args_list] == [
        "/api/v1/tickets/15",
        "/api/v1/ticket_articles/by_ticket/15",
        "/api/v1/groups",
    ]
    http.put.return_value = response({"id": 15})
    draft = UnifiedTicketDraft(queue=UnifiedEntity(name="Repairs"), priority=UnifiedEntity(name="High"))
    assert await api.update_ticket(ticket.id, draft)
    http.put.assert_awaited_once_with("/api/v1/tickets/15", json={"group": "Repairs", "priority": "High"})


async def test_zammad_distinguishes_not_found_and_request_failure(http: AsyncMock):
    api = service(TicketSystemType.ZAMMAD)
    http.get.return_value = Mock(status_code=404)
    assert await api.get_ticket("15") is None
    http.put.return_value = response(None)
    http.put.return_value.raise_for_status.side_effect = httpx2.HTTPError("Request failed")
    with pytest.raises(httpx2.HTTPError):
        await api.update_ticket("15", subject="Replacement")
