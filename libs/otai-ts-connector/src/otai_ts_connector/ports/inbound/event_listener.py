from __future__ import annotations

from typing import Protocol, runtime_checkable

from otai_ts_connector.domain.event_models import TicketSystemEvent


@runtime_checkable
class EventListener(Protocol):
    async def on_event(self, event: TicketSystemEvent) -> None: ...
