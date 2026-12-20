# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

import hmac
from datetime import UTC, datetime
from typing import Any

from otai_ts_connector.domain.event_models import (
    EventType,
    FAQChanged,
    TicketAttributeChanged,
    TicketCreated,
    TicketDeleted,
    TicketSystemEvent,
)
from otai_ts_connector.domain.ticket_event_map import (
    DYNAMIC_FIELD_EVENT,
    is_native_faq_event,
    map_native_event,
)
from otai_ts_connector.domain.ticket_system_refs import TicketSystemObjectKind, TicketSystemObjectRef
from otai_ts_connector.ports.inbound.event_sink import TicketSystemEventSink


class WebhookIngress:
    def __init__(self, bus: TicketSystemEventSink, *, secret: str) -> None:
        self._bus = bus
        self._secret = secret

    def verify(self, token: str) -> bool:
        if not self._secret or not token:
            return False
        return hmac.compare_digest(self._secret, token.strip())

    async def handle(self, payload: dict[str, Any]) -> TicketSystemEvent:
        event = event_from_payload(payload)
        await self._bus.emit(event)
        return event


def event_from_payload(payload: dict[str, Any]) -> TicketSystemEvent:
    payload = _with_mapped_event(payload)
    subject = TicketSystemObjectRef.model_validate(payload["subject"])
    occurred_raw = payload.get("occurred_at")
    occurred_at = datetime.fromisoformat(str(occurred_raw)) if occurred_raw is not None else datetime.now(tz=UTC)
    event_type = EventType(str(payload["event_type"]))
    if event_type is EventType.faq_changed:
        _require_kind(subject.kind, TicketSystemObjectKind.faq, event_type)
        return FAQChanged(occurred_at=occurred_at, subject=subject)
    _require_kind(subject.kind, TicketSystemObjectKind.ticket, event_type)
    return _ticket_event(payload, subject, occurred_at, event_type)


def _ticket_event(
    payload: dict[str, Any],
    subject: TicketSystemObjectRef,
    occurred_at: datetime,
    event_type: EventType,
) -> TicketSystemEvent:
    source_event = _optional_str(payload.get("source_event"))
    built: TicketSystemEvent | None = None
    if event_type is EventType.ticket_created:
        built = TicketCreated(occurred_at=occurred_at, subject=subject, source_event=source_event)
    elif event_type is EventType.ticket_deleted:
        built = TicketDeleted(occurred_at=occurred_at, subject=subject, source_event=source_event)
    elif event_type is EventType.ticket_attribute_changed:
        built = TicketAttributeChanged(
            occurred_at=occurred_at,
            subject=subject,
            source_event=source_event,
            attribute=_required_attribute(payload.get("attribute")),
            article_id=_optional_str(payload.get("article_id")),
            value=_optional_str(payload.get("value")),
        )
    if built is None:
        raise ValueError(f"Unsupported event_type: {event_type!r}")
    return built


def _with_mapped_event(payload: dict[str, Any]) -> dict[str, Any]:
    raw = str(payload.get("event_type") or "")
    try:
        EventType(raw)
    except ValueError:
        return _mapped_native(payload, raw)
    return payload


def _mapped_native(payload: dict[str, Any], raw: str) -> dict[str, Any]:
    if is_native_faq_event(raw):
        return {**payload, "event_type": EventType.faq_changed.value}
    if raw == DYNAMIC_FIELD_EVENT:
        return {
            **payload,
            "event_type": EventType.ticket_attribute_changed.value,
            "source_event": raw,
            "attribute": _required_attribute(payload.get("field_name")),
        }
    mapped = map_native_event(raw)
    if mapped is None:
        raise ValueError(f"'{raw}' is not a valid EventType")
    updated = dict(payload)
    updated["event_type"] = mapped.event_type.value
    updated["source_event"] = raw
    if mapped.attribute is not None and _optional_str(payload.get("attribute")) is None:
        updated["attribute"] = mapped.attribute
    return updated


def _require_kind(kind: TicketSystemObjectKind, expected: TicketSystemObjectKind, event_type: EventType) -> None:
    if kind is not expected:
        raise ValueError(f"{event_type.value} requires subject.kind={expected.value}")


def _optional_str(value: object) -> str | None:
    if value is None:
        return None
    text = str(value).strip()
    if not text:
        return None
    return text


def _required_attribute(value: object) -> str:
    if not isinstance(value, str) or not value.strip():
        raise TypeError("attribute must be a non-empty string")
    return value.strip()
