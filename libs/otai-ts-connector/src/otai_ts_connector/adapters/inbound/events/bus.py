from __future__ import annotations

from otai_ts_connector.domain.event_models import (
    EventType,
    TicketSystemEvent,
)
from otai_ts_connector.ports.inbound.event_listener import EventListener


class EventBus:
    def __init__(self) -> None:
        self._listeners: dict[EventType, list[EventListener]] = {event_type: [] for event_type in EventType}

    def subscribe(self, event_type: EventType, listener: EventListener) -> None:
        self._listeners[event_type].append(listener)

    async def emit(self, event: TicketSystemEvent) -> None:
        event_type = event.event_type
        if not isinstance(event_type, EventType):
            raise TypeError(f"Unsupported ticket-system event: {type(event).__name__}")
        for listener in self._listeners[event_type]:
            await listener.on_event(event)
