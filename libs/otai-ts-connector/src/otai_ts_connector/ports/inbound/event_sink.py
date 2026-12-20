from __future__ import annotations

from typing import Protocol, runtime_checkable

from otai_ts_connector.domain.event_models import EventType, TicketSystemEvent
from otai_ts_connector.ports.inbound.event_listener import EventListener


@runtime_checkable
class TicketSystemEventSink(Protocol):
    def subscribe(self, event_type: EventType, listener: EventListener) -> None: ...

    async def emit(self, event: TicketSystemEvent) -> None: ...
