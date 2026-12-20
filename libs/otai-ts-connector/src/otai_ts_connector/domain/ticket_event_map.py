# Adapted for Community Edition from otai-ts-connector 1.4.
"""Map native ticket-system hook names onto unified ticket events.

Notes are the ticket attribute ``notes``. FAQ hooks are not ticket events.
One hook maps to one attribute. ``ticket.update`` with no named fields is ignored.
"""

from __future__ import annotations

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.event_models import EventType

NOTES_ATTRIBUTE = "notes"

_OTRS_ATTRIBUTE_EVENTS: dict[str, str] = {
    "ArticleCreate": NOTES_ATTRIBUTE,
    "ArticleUpdate": NOTES_ATTRIBUTE,
    "ArticleSend": NOTES_ATTRIBUTE,
    "TicketTitleUpdate": "subject",
    "TicketStateUpdate": "state",
    "TicketQueueUpdate": "queue",
    "TicketPriorityUpdate": "priority",
    "TicketOwnerUpdate": "owner",
    "TicketResponsibleUpdate": "responsible",
    "TicketLockUpdate": "lock",
    "TicketTypeUpdate": "type",
    "TicketServiceUpdate": "service",
    "TicketCustomerUpdate": "customer",
    "TicketPendingTimeUpdate": "pending_time",
    "TicketSLAUpdate": "sla",
    "TicketMerge": "merge",
}

_ZAMMAD_ATTRIBUTE_EVENTS: dict[str, str] = {
    "article.create": NOTES_ATTRIBUTE,
    "article.update": NOTES_ATTRIBUTE,
}
_ZAMMAD_UPDATE_FIELDS: dict[str, str] = {
    "title": "subject",
    "state": "state",
    "group": "queue",
    "priority": "priority",
    "owner": "owner",
    "customer": "customer",
    "type": "type",
    "pending_time": "pending_time",
}


FAQ_NATIVE_EVENTS: frozenset[str] = frozenset({"FAQCreate", "FAQUpdate", "FAQDelete"})
DYNAMIC_FIELD_EVENT = "TicketDynamicFieldUpdate"


class TicketEventMapping(StrictBaseModel):
    event_type: EventType
    attribute: str | None


def is_native_faq_event(source_event: str) -> bool:
    return source_event in FAQ_NATIVE_EVENTS


def map_native_event(source_event: str) -> TicketEventMapping | None:
    """Map a single native ticket event from OTOBO, Znuny or Zammad."""
    event_type, attribute = _mapped_event(source_event)
    if event_type is None:
        return None
    return TicketEventMapping(event_type=event_type, attribute=attribute)


def _mapped_event(source_event: str) -> tuple[EventType | None, str | None]:
    event_type: EventType | None = None
    attribute: str | None = None
    if source_event in {"TicketCreate", "ticket.create"}:
        event_type = EventType.ticket_created
    elif source_event in {"TicketDelete", "ticket.delete"}:
        event_type = EventType.ticket_deleted
    else:
        attribute = _OTRS_ATTRIBUTE_EVENTS.get(source_event)
        if attribute is None:
            attribute = _ZAMMAD_ATTRIBUTE_EVENTS.get(source_event)
        if attribute is not None:
            event_type = EventType.ticket_attribute_changed
    return event_type, attribute


def map_zammad_ticket_update(fields: list[str]) -> list[TicketEventMapping]:
    """One event per named Zammad field. An empty field list is ignored."""
    mappings: list[TicketEventMapping] = []
    for field in fields:
        attribute = _ZAMMAD_UPDATE_FIELDS.get(field)
        if attribute is None:
            continue
        mappings.append(TicketEventMapping(event_type=EventType.ticket_attribute_changed, attribute=attribute))
    return mappings
