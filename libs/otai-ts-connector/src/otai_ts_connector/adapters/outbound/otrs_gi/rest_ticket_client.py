# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

import httpx2

from otai_ts_connector.adapters.outbound.gi import (
    Article,
    IdName,
    Ticket,
    TicketCreate,
    TicketSearch,
    TicketUpdate,
)
from otai_ts_connector.adapters.outbound.otrs_gi.catalog_client import api_script_root
from otai_ts_connector.adapters.outbound.otrs_gi.models import OtrsGiTSServiceParams

_JSON = "application/json"


class RestTicketClient:
    def __init__(self, params: OtrsGiTSServiceParams) -> None:
        self._params = params

    async def search_and_get(self, search: TicketSearch) -> list[Ticket]:
        body = await self._send("GET", "/v1/tickets", params=_search_params(search))
        raw = body.get("Ticket")
        rows = raw if isinstance(raw, list) else [raw]
        return [_ticket(row) for row in rows if isinstance(row, dict)]

    async def get_ticket(self, ticket_id: int) -> Ticket:
        return _ticket(await self._send("GET", f"/v1/tickets/{ticket_id}"))

    async def create_ticket(self, ticket: TicketCreate) -> Ticket:
        return _ticket(await self._send("POST", "/v1/tickets", json_body=_write_body(ticket)))

    async def update_ticket(self, ticket: TicketUpdate) -> Ticket:
        if ticket.id is None:
            raise ValueError("Ticket id is required")
        path = f"/v1/tickets/{ticket.id}"
        return _ticket(await self._send("PATCH", path, json_body=_patch_body(ticket)))

    async def _send(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, Any] | None = None,
        json_body: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        url = api_script_root(self._params.base_url) + path
        headers = {
            "Accept": _JSON,
            "Authorization": f"Bearer {self._params.access_token}",
        }
        timeout = httpx2.Timeout(30.0)
        async with httpx2.AsyncClient(timeout=timeout) as client:
            response = await client.request(method, url, params=params, json=json_body, headers=headers)
            response.raise_for_status()
            body = response.json()
        if not isinstance(body, dict):
            raise TypeError(f"Ticket call {path} returned no object")
        return body


def _search_params(search: TicketSearch) -> dict[str, Any]:
    params: dict[str, Any] = {"limit": search.limit}
    _put_name(params, "queue", search.queues)
    _put_name(params, "state", search.states)
    _put_name(params, "priority", search.priorities)
    _put_name(params, "type", search.types)
    return params


def _put_name(params: dict[str, Any], key: str, values: list[IdName] | None) -> None:
    if values:
        params[key] = values[0].name


def _named(value: Any) -> IdName | None:
    if not isinstance(value, dict):
        return None
    raw_id = value.get("id")
    name = value.get("name")
    if raw_id is None and not name:
        return None
    return IdName(id=int(raw_id) if raw_id is not None else None, name=str(name) if name else None)


def _when(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value.strip():
        return None
    parsed = datetime.fromisoformat(value.strip().replace(" ", "T", 1))
    if parsed.tzinfo is None:
        return parsed.replace(tzinfo=UTC)
    return parsed


def _ticket(row: dict[str, Any]) -> Ticket:
    ticket_id = row.get("id")
    if ticket_id is None:
        ticket_id = row["TicketID"]
    return Ticket(
        id=int(ticket_id),
        title=_field(row, "title", "Title"),
        number=_field(row, "TicketNumber"),
        queue=_named(row.get("queue")),
        state=_named(row.get("state")),
        priority=_named(row.get("priority")),
        type=_named(row.get("type")),
        service=_named(row.get("service")),
        owner=_named(row.get("owner")),
        dynamic_fields=row.get("dynamic_fields", {}),
        articles=_articles(row),
        created_at=_when(_field(row, "Created")),
        changed_at=_when(_field(row, "Changed")),
    )


def _articles(row: dict[str, Any]) -> list[Article]:
    raw = _field(row, "articles", "Article")
    items = raw if isinstance(raw, list) else []
    return [_article(item) for item in items if isinstance(item, dict)]


def _article(item: dict[str, Any]) -> Article:
    article_id = _field(item, "article_id", "ArticleID")
    return Article(
        subject=_field(item, "subject", "Subject"),
        body=_field(item, "body", "Body"),
        article_id=int(article_id) if article_id not in (None, "") else None,
        sender_type=_field(item, "sender_type", "SenderType"),
        content_type=_field(item, "content_type", "ContentType"),
    )


def _field(row: dict[str, Any], *keys: str) -> Any:
    for key in keys:
        if key in row and row[key] not in (None, ""):
            return row[key]
    return None


def _write_body(ticket: TicketCreate) -> dict[str, Any]:
    body = _names(ticket)
    body["title"] = ticket.title
    body["customer_user"] = ticket.customer_user
    if ticket.article is not None:
        body["article"] = {
            "subject": ticket.article.subject,
            "body": ticket.article.body,
            "content_type": ticket.article.content_type,
            "sender_type": ticket.article.sender_type,
        }
    return {key: value for key, value in body.items() if value is not None}


def _patch_body(ticket: TicketUpdate) -> dict[str, Any]:
    body = _names(ticket)
    body["title"] = ticket.title
    if ticket.dynamic_fields:
        body["dynamic_fields"] = dict(ticket.dynamic_fields)
    if ticket.article is not None:
        body["article"] = {"subject": ticket.article.subject, "body": ticket.article.body}
    return {key: value for key, value in body.items() if value is not None}


def _names(ticket: TicketCreate | TicketUpdate) -> dict[str, Any]:
    return {
        "queue": ticket.queue.name if ticket.queue else None,
        "state": ticket.state.name if ticket.state else None,
        "priority": ticket.priority.name if ticket.priority else None,
        "type": ticket.type.name if ticket.type else None,
        "service": ticket.service.name if ticket.service else None,
    }
