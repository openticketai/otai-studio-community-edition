from secrets import token_hex
from unittest.mock import AsyncMock

import pytest

from otai_ts_connector import (
    EventBus,
    EventType,
    FAQChanged,
    TicketAttributeChanged,
    TicketCreated,
    TicketDeleted,
    WebhookIngress,
    map_native_event,
    map_zammad_ticket_update,
)


@pytest.mark.parametrize(
    ("native", "expected"),
    [
        ("TicketCreate", TicketCreated),
        ("ticket.create", TicketCreated),
        ("TicketDelete", TicketDeleted),
        ("ticket.delete", TicketDeleted),
        ("FAQUpdate", FAQChanged),
    ],
)
async def test_dispatch_native_hook(native, expected):
    bus = EventBus()
    key = token_hex()
    ingress = WebhookIngress(bus, secret=key)
    assert ingress.verify(key)
    assert not ingress.verify("")
    assert not ingress.verify(token_hex())
    listener = AsyncMock()
    for event_type in EventType:
        bus.subscribe(event_type, listener)
    kind = "faq" if expected is FAQChanged else "ticket"
    event = await ingress.handle({"event_type": native, "subject": {"kind": kind, "id": "15"}})
    assert isinstance(event, expected)
    assert event.subject.id == "15"
    listener.on_event.assert_awaited_once_with(event)


@pytest.mark.parametrize(
    ("native", "attribute"),
    [
        ("TicketQueueUpdate", "queue"),
        ("TicketPriorityUpdate", "priority"),
        ("ArticleCreate", "notes"),
        ("article.create", "notes"),
        ("article.update", "notes"),
    ],
)
async def test_only_matching_subscribers_receive_the_change(native, attribute):
    bus = EventBus()
    changed, created = AsyncMock(), AsyncMock()
    bus.subscribe(EventType.ticket_attribute_changed, changed)
    bus.subscribe(EventType.ticket_created, created)
    key = token_hex()
    ingress = WebhookIngress(bus, secret=key)
    event = await ingress.handle({"event_type": native, "subject": {"kind": "ticket", "id": "15"}})
    assert isinstance(event, TicketAttributeChanged)
    assert event.attribute == attribute
    assert event.source_event == native
    changed.on_event.assert_awaited_once_with(event)
    created.on_event.assert_not_awaited()


async def test_invalid_hooks_do_not_emit():
    bus = EventBus()
    listener = AsyncMock()
    bus.subscribe(EventType.ticket_created, listener)
    key = token_hex()
    ingress = WebhookIngress(bus, secret=key)
    with pytest.raises(ValueError, match="requires subject.kind"):
        await ingress.handle({"event_type": "TicketCreate", "subject": {"kind": "faq", "id": "15"}})
    with pytest.raises(ValueError, match="EventType"):
        await ingress.handle({"event_type": "unsupported", "subject": {"kind": "ticket", "id": "15"}})
    listener.on_event.assert_not_awaited()


def test_zammad_updates_require_named_changes():
    assert map_native_event("ticket.update") is None
    assert map_zammad_ticket_update([]) == []
    changes = map_zammad_ticket_update(["group", "ignored", "priority", "title"])
    assert [change.attribute for change in changes] == ["queue", "priority", "subject"]
    assert all(change.event_type == EventType.ticket_attribute_changed for change in changes)
