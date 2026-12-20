# Adapted for Community Edition from otai-ts-connector 1.4.
import logging
from abc import ABC, abstractmethod
from typing import Any, Protocol

import httpx2

from otai_ts_connector.adapters.outbound.attributes_catalog import AttributesCatalogReader
from otai_ts_connector.adapters.outbound.gi import (
    Article,
    ArticleAttachment,
    IdName,
    Ticket,
    TicketCreate,
    TicketSearch,
    TicketUpdate,
)
from otai_ts_connector.adapters.outbound.otrs_gi.attributes_service import OtrsGiTicketAttributesService
from otai_ts_connector.adapters.outbound.otrs_gi.catalog_client import OtrsGiCatalogClient
from otai_ts_connector.adapters.outbound.otrs_gi.faq_service import OtrsGiFaqService
from otai_ts_connector.adapters.outbound.otrs_gi.models import (
    OtrsGiTSServiceParams,
    gi_ticket_to_unified_ticket,
    unified_entity_to_id_name,
)
from otai_ts_connector.adapters.outbound.ticket_system_event_support import TicketSystemEventSupport
from otai_ts_connector.domain.unified_models import (
    TicketSearchCriteria,
    UnifiedEntity,
    UnifiedNote,
    UnifiedTicket,
    UnifiedTicketDraft,
)
from otai_ts_connector.ports.outbound.ticket_system_service import TicketSystemService

_HTML_ARTICLE = "text/html; charset=utf-8"
_PLAIN_ARTICLE = "text/plain; charset=utf-8"
_HTML_MARKERS = ("<p", "<ul", "<ol", "<strong", "<b>", "<br")


def _article_content_type(body: str | None) -> str:
    lowered = body.lower() if body is not None else ""
    if any(marker in lowered for marker in _HTML_MARKERS):
        return _HTML_ARTICLE
    return _PLAIN_ARTICLE


class GiClient(Protocol):
    async def search_and_get(self, search: TicketSearch) -> list[Ticket]: ...

    async def get_ticket(self, ticket_id: int) -> Ticket: ...

    async def create_ticket(self, ticket: TicketCreate) -> Ticket: ...

    async def update_ticket(self, ticket: TicketUpdate) -> Ticket: ...


class OtrsGiTicketSystemService(
    TicketSystemEventSupport,
    AttributesCatalogReader,
    TicketSystemService,
    ABC,
):
    def __init__(
        self,
        params: OtrsGiTSServiceParams,
        client: GiClient | None = None,
    ) -> None:
        super().__init__()
        self._params = params
        self._logger = logging.getLogger(self.__class__.__name__)
        self._client: GiClient | None = client
        self._catalog = OtrsGiCatalogClient(params)
        self.faq = OtrsGiFaqService(self._catalog, base_url=params.base_url)
        self.attributes: OtrsGiTicketAttributesService = OtrsGiTicketAttributesService(self._catalog)

    @property
    def client(self) -> GiClient:
        if self._client is None:
            self._client = self._create_client()
            self._logger.debug("REST client created")
        return self._client

    async def find_tickets(
        self,
        criteria: TicketSearchCriteria | None = None,
        **criteria_kwargs: Any,
    ) -> list[UnifiedTicket]:
        search_criteria = self._resolve_search_criteria(criteria, criteria_kwargs)
        self._logger.debug(
            "Searching tickets: queue=%s state=%s changed_at=%s limit=%s",
            search_criteria.queue,
            search_criteria.state,
            search_criteria.changed_at,
            search_criteria.limit,
        )
        search = TicketSearch(
            queues=[unified_entity_to_id_name(search_criteria.queue)] if search_criteria.queue else None,
            states=[unified_entity_to_id_name(search_criteria.state)] if search_criteria.state else None,
            priorities=[unified_entity_to_id_name(search_criteria.priority)] if search_criteria.priority else None,
            types=[unified_entity_to_id_name(search_criteria.type)] if search_criteria.type else None,
            changed_after=search_criteria.changed_at,
            limit=search_criteria.limit,
        )
        tickets: list[Ticket] = await self.client.search_and_get(search)
        self._logger.debug("GI search returned %s ticket(s)", len(tickets))
        return [gi_ticket_to_unified_ticket(ticket) for ticket in tickets]

    async def find_first_ticket(
        self,
        criteria: TicketSearchCriteria | None = None,
        **criteria_kwargs: Any,
    ) -> UnifiedTicket | None:
        items = await self.find_tickets(criteria, **criteria_kwargs)
        return items[0] if items else None

    async def get_ticket(self, ticket_id: str) -> UnifiedTicket | None:
        self._logger.info("Fetching ticket %s", ticket_id)
        try:
            ticket = await self.client.get_ticket(int(ticket_id))
            return gi_ticket_to_unified_ticket(ticket) if ticket else None
        except Exception:
            self._logger.exception("Failed to get ticket %s", ticket_id)
            raise

    async def create_ticket(
        self,
        ticket: UnifiedTicketDraft | None = None,
        **ticket_kwargs: Any,
    ) -> UnifiedTicket:
        unified_ticket = self._resolve_unified_ticket(ticket, ticket_kwargs)
        if unified_ticket.subject is None:
            raise ValueError("Ticket subject is required to create a ticket.")
        article = self._create_article_from_ticket(unified_ticket)
        customer_user = self._customer_user_from_ticket(unified_ticket)
        payload = TicketCreate(
            title=unified_ticket.subject,
            queue=unified_entity_to_id_name(unified_ticket.queue) if unified_ticket.queue else None,
            state=unified_entity_to_id_name(unified_ticket.state) if unified_ticket.state else None,
            priority=unified_entity_to_id_name(unified_ticket.priority) if unified_ticket.priority else None,
            owner=unified_entity_to_id_name(unified_ticket.owner) if unified_ticket.owner else None,
            customer_user=customer_user,
            article=article,
        )
        created_ticket: Ticket = await self.client.create_ticket(payload)
        return gi_ticket_to_unified_ticket(created_ticket)

    @staticmethod
    def _customer_user_from_ticket(unified_ticket: UnifiedTicketDraft) -> str | None:
        if not unified_ticket.customer:
            return None
        return unified_ticket.customer.name or unified_ticket.customer.id

    @staticmethod
    def _create_article_from_ticket(unified_ticket: UnifiedTicketDraft) -> Article:
        article_subject = unified_ticket.subject
        article_body = unified_ticket.body if unified_ticket.body is not None else unified_ticket.subject
        article_content_type = _article_content_type(article_body)
        article_sender_type: str | None = None
        article_attachments = None
        if unified_ticket.notes:
            note = unified_ticket.notes[0]
            article_subject, article_body, article_content_type, article_sender_type, article_attachments = (
                OtrsGiTicketSystemService._article_fields_from_note(
                    note,
                    subject=article_subject,
                )
            )
        return Article(
            subject=article_subject,
            body=article_body,
            content_type=article_content_type,
            sender_type=article_sender_type,
            attachments=article_attachments,
        )

    @staticmethod
    def _article_fields_from_note(
        note: UnifiedNote,
        *,
        subject: str | None,
    ) -> tuple[str | None, str, str, str | None, list[ArticleAttachment] | None]:
        article_subject = note.subject if note.subject is not None else subject
        article_body = note.body
        article_content_type = f"{note.content_type}; charset=utf-8"
        article_sender_type = note.sender_type
        article_attachments = None
        if note.attachments:
            article_attachments = [
                ArticleAttachment(
                    content=att.content_base64,
                    content_type=f"{att.content_type}; charset=utf-8",
                    filename=att.filename,
                )
                for att in note.attachments
            ]
        return article_subject, article_body, article_content_type, article_sender_type, article_attachments

    async def update_ticket(
        self,
        ticket_id: str,
        updates: UnifiedTicketDraft | None = None,
        **update_kwargs: Any,
    ) -> bool:
        resolved_updates = self._resolve_unified_ticket(updates, update_kwargs)
        ticket = TicketUpdate(
            id=int(ticket_id),
            title=resolved_updates.subject,
            queue=await self._named_entity("queue", resolved_updates.queue),
            priority=await self._named_entity("priority", resolved_updates.priority),
            type=await self._named_entity("type", resolved_updates.type),
            service=await self._named_entity("service", resolved_updates.service),
            article=self._update_article_from_ticket(resolved_updates),
            dynamic_fields=resolved_updates.dynamic_fields,
        )
        try:
            await self.client.update_ticket(ticket)
        except Exception:
            self._logger.exception("Failed to update ticket %s", ticket_id)
            raise
        else:
            self._logger.info("Updated ticket %s", ticket_id)
            return True

    async def _named_entity(self, attribute: str, entity: UnifiedEntity | None) -> IdName | None:
        """otai-api.pl PATCH sets queue, priority, type, and service by name only."""
        if entity is None:
            return None
        id_name = unified_entity_to_id_name(entity)
        if id_name.name or id_name.id is None:
            return id_name
        return IdName(id=id_name.id, name=await self.attributes.native_name(attribute, str(id_name.id)))

    def _update_article_from_ticket(self, resolved_updates: UnifiedTicketDraft) -> Article | None:
        if not resolved_updates.notes:
            return None
        if len(resolved_updates.notes) > 1:
            self._logger.warning("Multiple notes provided; only the last one will be added.")
        latest_note = resolved_updates.notes[-1]
        return Article(subject=latest_note.subject, body=latest_note.body)

    async def add_note(
        self,
        ticket_id: str,
        note: UnifiedNote | None = None,
        **note_kwargs: Any,
    ) -> bool:
        resolved_note = self._resolve_note(note, note_kwargs)
        self._logger.info("Adding note to ticket %s", ticket_id)
        return await self.update_ticket(ticket_id, notes=[resolved_note])

    async def test_connection(self) -> None:
        timeout = httpx2.Timeout(15.0)
        async with httpx2.AsyncClient(base_url=self._params.base_url, timeout=timeout) as client:
            resp = await client.get("/")
            resp.raise_for_status()

    @staticmethod
    def _resolve_search_criteria(
        criteria: TicketSearchCriteria | None,
        criteria_kwargs: dict[str, Any],
    ) -> TicketSearchCriteria:
        if criteria is not None:
            return criteria
        if criteria_kwargs:
            return TicketSearchCriteria.model_validate(criteria_kwargs)
        return TicketSearchCriteria()

    def _resolve_unified_ticket(
        self,
        ticket: UnifiedTicketDraft | None,
        ticket_kwargs: dict[str, Any],
    ) -> UnifiedTicketDraft:
        if ticket is not None:
            if "dynamic_fields" not in ticket_kwargs:
                return ticket
            fields = {**ticket.dynamic_fields, **ticket_kwargs["dynamic_fields"]}
            return UnifiedTicketDraft.model_validate({**ticket.model_dump(), "dynamic_fields": fields})
        if not ticket_kwargs:
            raise ValueError("Ticket details are required")
        return UnifiedTicketDraft.model_validate(ticket_kwargs)

    def _resolve_note(
        self,
        note: UnifiedNote | None,
        note_kwargs: dict[str, Any],
    ) -> UnifiedNote:
        if note is not None:
            return note
        if note_kwargs:
            return UnifiedNote.model_validate(note_kwargs)
        raise ValueError("Note details must be provided either as a UnifiedNote or keyword arguments.")

    @abstractmethod
    def _create_client(self) -> GiClient: ...
