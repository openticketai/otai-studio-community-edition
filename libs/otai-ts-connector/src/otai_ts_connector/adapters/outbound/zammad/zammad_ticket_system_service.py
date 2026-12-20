# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

import logging
from collections.abc import Iterable
from datetime import UTC
from typing import Any

import httpx2

from otai_ts_connector.adapters.outbound.attributes_catalog import AttributesCatalogReader
from otai_ts_connector.adapters.outbound.ticket_system_event_support import TicketSystemEventSupport
from otai_ts_connector.adapters.outbound.zammad.attributes_service import ZammadTicketAttributesService
from otai_ts_connector.adapters.outbound.zammad.faq_service import ZammadFaqService
from otai_ts_connector.adapters.outbound.zammad.models import (
    ZammadArticle,
    ZammadTicket,
    ZammadTSServiceParams,
    merge_ticket_with_articles,
    unified_note_to_zammad_article,
    unified_ticket_to_zammad_create,
    unified_ticket_to_zammad_update,
    zammad_ticket_to_unified_ticket,
)
from otai_ts_connector.domain.unified_models import (
    TicketSearchCriteria,
    UnifiedNote,
    UnifiedTicket,
    UnifiedTicketDraft,
)
from otai_ts_connector.ports.outbound.ticket_system_service import TicketSystemService


class ZammadTicketsystemService(
    TicketSystemEventSupport,
    AttributesCatalogReader,
    TicketSystemService,
):
    API_TICKETS_SEARCH = "/api/v1/tickets/search"
    API_TICKETS = "/api/v1/tickets"
    API_TICKET_BY_ID = "/api/v1/tickets/{ticket_id}"
    API_TICKET_ARTICLES_LIST = "/api/v1/ticket_articles/by_ticket/{ticket_id}"
    API_TICKET_ARTICLES_CREATE = "/api/v1/ticket_articles"
    API_USERS_ME = "/api/v1/users/me"

    def __init__(
        self,
        params: ZammadTSServiceParams,
        client: httpx2.AsyncClient | None = None,
    ) -> None:
        super().__init__()
        self._params = params
        self._logger = logging.getLogger(self.__class__.__name__)
        self._owns_client = client is None
        self._client: httpx2.AsyncClient | None = client or self._create_client()
        self.faq = ZammadFaqService()
        self.attributes = ZammadTicketAttributesService(self.client)

    @property
    def client(self) -> httpx2.AsyncClient:
        if self._client is None:
            self._client = self._create_client()
            self._owns_client = True
        return self._client

    def _create_client(self) -> httpx2.AsyncClient:
        headers = {
            "Authorization": self._params.auth_header(),
            "Accept": "application/json",
        }
        client_kwargs: dict[str, Any] = {
            "base_url": str(self._params.base_url),
            "headers": headers,
            "verify": self._params.verify,
        }
        if self._params.timeout is not None:
            client_kwargs["timeout"] = self._params.timeout
        return httpx2.AsyncClient(**client_kwargs)

    async def aclose(self) -> None:
        if self._client is not None and self._owns_client:
            await self._client.aclose()
        self._client = None

    async def find_tickets(
        self,
        criteria: TicketSearchCriteria | None = None,
        **kwargs: Any,
    ) -> list[UnifiedTicket]:
        criteria = criteria or TicketSearchCriteria.model_validate(kwargs)
        params: dict[str, Any] = {
            "limit": criteria.limit,
            "offset": criteria.offset,
            "expand": "articles",
            "query": self._ticket_search_query(criteria),
        }
        response = await self.client.get(self.API_TICKETS_SEARCH, params=params)
        response.raise_for_status()
        raw_tickets = self._extract_ticket_entries(response.json())
        return await self._process_raw_tickets_to_unified(raw_tickets)

    def _ticket_search_query(self, criteria: TicketSearchCriteria) -> str:
        query_parts = self._ticket_search_query_parts(criteria)
        return " AND ".join(query_parts) if query_parts else "*"

    def _ticket_search_query_parts(self, criteria: TicketSearchCriteria) -> list[str]:
        parts: list[str] = []
        entity_filters = (
            (criteria.queue, "group"),
            (criteria.state, "state"),
            (criteria.priority, "priority"),
        )
        for entity, field_name in entity_filters:
            if entity:
                entity_filter = entity.name or entity.id
                if entity_filter:
                    parts.append(f'{field_name}:"{entity_filter}"')
        if criteria.changed_at:
            changed_at = criteria.changed_at
            if changed_at.tzinfo is None:
                changed_at = changed_at.replace(tzinfo=UTC)
            changed_at_iso = changed_at.astimezone(UTC).isoformat().replace("+00:00", "Z")
            parts.append(f"updated_at:[{changed_at_iso} TO *]")
        return parts

    async def find_first_ticket(
        self,
        criteria: TicketSearchCriteria | None = None,
        **kwargs: Any,
    ) -> UnifiedTicket | None:
        tickets = await self.find_tickets(criteria, **kwargs)
        return tickets[0] if tickets else None

    async def _process_raw_tickets_to_unified(self, raw_tickets: list[Any]) -> list[UnifiedTicket]:
        unified: list[UnifiedTicket] = []
        for raw in raw_tickets:
            ticket = await self._coerce_to_ticket(raw)
            if ticket is None:
                continue
            if not ticket.articles:
                articles = await self._fetch_articles(ticket.id)
                ticket = merge_ticket_with_articles(ticket, articles)
            unified.append(zammad_ticket_to_unified_ticket(ticket))
        return unified

    async def get_ticket(self, ticket_id: str) -> UnifiedTicket | None:
        self._logger.info("Fetching Zammad ticket %s", ticket_id)
        ticket = await self._get_ticket(int(ticket_id))
        if ticket is None:
            return None
        return zammad_ticket_to_unified_ticket(ticket)

    async def create_ticket(self, ticket: UnifiedTicketDraft | None = None, **kwargs: Any) -> UnifiedTicket:
        ticket = ticket or UnifiedTicketDraft.model_validate(kwargs)
        payload = unified_ticket_to_zammad_create(ticket)
        response = await self.client.post(self.API_TICKETS, json=payload.model_dump(exclude_none=True))
        response.raise_for_status()
        ticket_id = self._extract_ticket_id(response.json())
        created = await self.get_ticket(ticket_id)
        if created is None:
            msg = f"Created Zammad ticket {ticket_id} but could not retrieve it"
            raise RuntimeError(msg)
        return created

    async def update_ticket(self, ticket_id: str, updates: UnifiedTicketDraft | None = None, **kwargs: Any) -> bool:
        if updates is None:
            updates = UnifiedTicketDraft.model_validate(kwargs)
        else:
            extra_dfs = kwargs.get("dynamic_fields")
            if isinstance(extra_dfs, dict) and extra_dfs:
                merged = dict(updates.dynamic_fields)
                merged.update({str(key): str(value) for key, value in extra_dfs.items()})
                updates = updates.model_copy(update={"dynamic_fields": merged})

        payload = unified_ticket_to_zammad_update(updates)
        if payload.has_updates():
            response = await self.client.put(
                self.API_TICKET_BY_ID.format(ticket_id=ticket_id),
                json=payload.to_api_payload(),
            )
            response.raise_for_status()

        if updates.notes:
            await self.add_note(ticket_id, updates.notes[-1])
        return True

    async def add_note(self, ticket_id: str, note: UnifiedNote | None = None, **kwargs: Any) -> bool:
        note = note or UnifiedNote.model_validate(kwargs)
        payload = unified_note_to_zammad_article(note, int(ticket_id))
        response = await self.client.post(
            self.API_TICKET_ARTICLES_CREATE.format(ticket_id=ticket_id),
            json=payload.model_dump(exclude_none=True),
        )
        response.raise_for_status()
        return True

    async def test_connection(self) -> None:
        response = await self.client.get(self.API_USERS_ME)
        response.raise_for_status()

    async def _coerce_to_ticket(self, payload: Any) -> ZammadTicket | None:
        ticket: ZammadTicket | None = None
        if isinstance(payload, dict):
            ticket = await self._hydrate_ticket(payload)
        elif isinstance(payload, int):
            ticket = await self._get_ticket(payload)
        elif isinstance(payload, str) and payload.isdigit():
            ticket = await self._get_ticket(int(payload))
        else:
            self._logger.warning("Skipping unsupported ticket payload: %s", payload)
        return ticket

    async def _hydrate_ticket(self, payload: dict[str, Any]) -> ZammadTicket:
        ticket = ZammadTicket.model_validate(payload)
        if not ticket.articles and ticket.article_ids:
            articles = await self._fetch_articles(ticket.id)
            ticket = merge_ticket_with_articles(ticket, articles)
        return ticket

    async def _get_ticket(self, ticket_id: int) -> ZammadTicket | None:
        url = self.API_TICKET_BY_ID.format(ticket_id=ticket_id)
        response = await self.client.get(url, params={"expand": "articles"})
        if response.status_code == httpx2.codes.NOT_FOUND:
            return None
        response.raise_for_status()
        ticket = ZammadTicket.model_validate(response.json())
        if not ticket.articles:
            articles = await self._fetch_articles(ticket.id)
            ticket = merge_ticket_with_articles(ticket, articles)
        return ticket

    async def _fetch_articles(self, ticket_id: int) -> list[ZammadArticle]:
        response = await self.client.get(self.API_TICKET_ARTICLES_LIST.format(ticket_id=ticket_id))
        response.raise_for_status()
        data = response.json()
        if isinstance(data, dict):
            articles_data: Iterable[Any] = data.get("articles", [])
        else:
            articles_data = data
        return [ZammadArticle.model_validate(item) for item in articles_data if isinstance(item, dict)]

    @staticmethod
    def _extract_ticket_entries(payload: Any) -> list[Any]:
        if isinstance(payload, list):
            return payload
        if isinstance(payload, dict):
            for key in ("tickets", "results", "objects"):
                items = payload.get(key)
                if isinstance(items, list):
                    return items
        return []

    @staticmethod
    def _extract_ticket_id(payload: Any) -> str:
        ticket_id = ZammadTicketsystemService._parse_ticket_id(payload)
        if ticket_id is None:
            raise ValueError("Unable to extract ticket id from response payload")
        return ticket_id

    @staticmethod
    def _parse_ticket_id(payload: Any) -> str | None:
        ticket_id: str | None = None
        if isinstance(payload, dict):
            if "id" in payload:
                ticket_id = str(payload["id"])
            elif "ticket_id" in payload:
                ticket_id = str(payload["ticket_id"])
        elif isinstance(payload, int):
            ticket_id = str(payload)
        elif isinstance(payload, str):
            ticket_id = payload
        return ticket_id
