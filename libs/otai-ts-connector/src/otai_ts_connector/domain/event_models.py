from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from typing import Self

from pydantic import model_validator

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.ticket_system_refs import TicketSystemObjectRef


class EventType(StrEnum):
    ticket_created = "ticket_created"
    ticket_attribute_changed = "ticket_attribute_changed"
    ticket_deleted = "ticket_deleted"
    faq_changed = "faq_changed"


TICKET_EVENT_TYPES: frozenset[EventType] = frozenset(
    {
        EventType.ticket_created,
        EventType.ticket_attribute_changed,
        EventType.ticket_deleted,
    }
)


class TicketSystemEvent(StrictBaseModel):
    occurred_at: datetime
    subject: TicketSystemObjectRef
    event_type: EventType


class TicketCreated(TicketSystemEvent):
    event_type: EventType = EventType.ticket_created
    source_event: str | None

    @model_validator(mode="after")
    def _require_created(self) -> Self:
        if self.event_type is not EventType.ticket_created:
            msg = f"TicketCreated event_type must be ticket_created, got {self.event_type!r}"
            raise ValueError(msg)
        return self


class TicketDeleted(TicketSystemEvent):
    event_type: EventType = EventType.ticket_deleted
    source_event: str | None

    @model_validator(mode="after")
    def _require_deleted(self) -> Self:
        if self.event_type is not EventType.ticket_deleted:
            msg = f"TicketDeleted event_type must be ticket_deleted, got {self.event_type!r}"
            raise ValueError(msg)
        return self


class TicketAttributeChanged(TicketSystemEvent):
    event_type: EventType = EventType.ticket_attribute_changed
    attribute: str
    source_event: str | None
    article_id: str | None
    value: str | None = None

    @model_validator(mode="after")
    def _require_attribute(self) -> Self:
        if self.event_type is not EventType.ticket_attribute_changed:
            msg = f"TicketAttributeChanged event_type must be ticket_attribute_changed, got {self.event_type!r}"
            raise ValueError(msg)
        if not self.attribute.strip():
            msg = "TicketAttributeChanged.attribute is empty"
            raise ValueError(msg)
        return self


class FAQChanged(TicketSystemEvent):
    event_type: EventType = EventType.faq_changed
