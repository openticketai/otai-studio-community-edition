"""Coalesce attribute events per ticket, dispatch creations immediately."""

import asyncio
import math
from typing import Protocol

from otai_classification import Agent, Trigger
from otai_ts_connector import (
    TICKET_EVENT_TYPES,
    EventListener,
    EventType,
    TicketAttributeChanged,
    TicketCreated,
    TicketDeleted,
    TicketSystemEvent,
    TicketSystemObjectKind,
)

from .classification import ClassificationWorkflow, validate_agents


class EventSource(Protocol):
    def subscribe(self, event_type: EventType, listener: EventListener) -> None: ...


class ClassificationEvents:
    def __init__(
        self, workflow: ClassificationWorkflow, agents: tuple[Agent, ...], *, window_seconds: float
    ) -> None:
        validate_agents(agents)
        if not math.isfinite(window_seconds) or window_seconds < 0:
            raise ValueError("Invalid event window")
        self.workflow = workflow
        self.agents = tuple(agent for agent in agents if agent.active)
        self.delay = window_seconds
        self._pending: dict[str, set[Trigger]] = {}
        self._tasks: set[asyncio.Task[None]] = set()
        self._errors: list[Exception] = []

    def subscribe(self, source: EventSource) -> None:
        for event_type in TICKET_EVENT_TYPES:
            source.subscribe(event_type, self)

    async def on_event(self, event: TicketSystemEvent) -> None:
        if event.subject.kind is not TicketSystemObjectKind.ticket:
            return
        ticket_id = event.subject.id
        if isinstance(event, TicketDeleted):
            self._pending.pop(ticket_id, None)
        elif isinstance(event, TicketCreated):
            await self._dispatch(ticket_id, {Trigger.CREATED})
        elif isinstance(event, TicketAttributeChanged):
            self._accept(ticket_id, event.attribute)

    def _accept(self, ticket_id: str, attribute: str) -> None:
        if attribute not in Trigger or attribute == Trigger.CREATED:
            return
        trigger = Trigger(attribute)
        if not any(trigger in agent.triggers for agent in self.agents):
            return
        if ticket_id in self._pending:
            self._pending[ticket_id].add(trigger)
            return
        batch = {trigger}
        self._pending[ticket_id] = batch
        task = asyncio.create_task(self._flush(ticket_id, batch))
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    async def _flush(self, ticket_id: str, batch: set[Trigger]) -> None:
        await asyncio.sleep(self.delay)
        if self._pending.get(ticket_id) is not batch:
            return
        del self._pending[ticket_id]
        try:
            await self._dispatch(ticket_id, batch)
        except Exception as exc:
            self._errors.append(exc)

    async def _dispatch(self, ticket_id: str, triggers: set[Trigger]) -> None:
        matching = tuple(a for a in self.agents if not triggers.isdisjoint(a.triggers))
        if matching:
            await self.workflow.run(ticket_id, matching)

    async def drain(self) -> None:
        while self._tasks:
            await asyncio.gather(*self._tasks)
        if self._errors:
            errors, self._errors = self._errors, []
            raise ExceptionGroup("Classification event failures", errors)
