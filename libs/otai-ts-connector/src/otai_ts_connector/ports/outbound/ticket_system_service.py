from typing import Any, Protocol, runtime_checkable

from otai_ts_connector.domain.event_models import EventType
from otai_ts_connector.domain.unified_models import (
    TicketSearchCriteria,
    UnifiedNote,
    UnifiedTicket,
    UnifiedTicketDraft,
)
from otai_ts_connector.ports.inbound.event_listener import EventListener
from otai_ts_connector.ports.inbound.event_sink import TicketSystemEventSink
from otai_ts_connector.ports.outbound.faq_service import FAQService
from otai_ts_connector.ports.outbound.ticket_attributes_service import TicketAttributesService


@runtime_checkable
class TicketSystemService(Protocol):
    """Writeback, search, hydrate-by-id, notes, connection test, and change events.

    Triggers are webhooks. Attribute catalog uses ``attributes``.
    """

    attributes: TicketAttributesService
    faq: FAQService
    events: TicketSystemEventSink

    def subscribe(self, event_type: EventType, listener: EventListener) -> None: ...

    async def create_ticket(
        self,
        ticket: UnifiedTicketDraft | None = None,
        **kwargs: Any,
    ) -> UnifiedTicket: ...

    async def update_ticket(
        self,
        ticket_id: str,
        updates: UnifiedTicketDraft | None = None,
        **kwargs: Any,
    ) -> bool: ...

    async def find_tickets(
        self,
        criteria: TicketSearchCriteria | None = None,
        **kwargs: Any,
    ) -> list[UnifiedTicket]: ...

    async def find_first_ticket(
        self,
        criteria: TicketSearchCriteria | None = None,
        **kwargs: Any,
    ) -> UnifiedTicket | None: ...

    async def get_ticket(
        self,
        ticket_id: str,
    ) -> UnifiedTicket | None: ...

    async def add_note(
        self,
        ticket_id: str,
        note: UnifiedNote | None = None,
        **kwargs: Any,
    ) -> bool: ...

    async def test_connection(self) -> None: ...
