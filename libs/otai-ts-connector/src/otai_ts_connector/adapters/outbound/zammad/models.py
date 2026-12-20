# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

import re
from datetime import datetime
from typing import Any

from pydantic import AnyHttpUrl, ConfigDict, Field
from pydantic import SecretStr as Token

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.strings import optional_nonempty
from otai_ts_connector.domain.unified_models import (
    MediaType,
    UnifiedEntity,
    UnifiedNote,
    UnifiedTicket,
    UnifiedTicketDraft,
    media_type_from_wire,
)

_ZAMMAD_CORE_TICKET_KEYS: frozenset[str] = frozenset(
    {
        "id",
        "number",
        "title",
        "group",
        "group_id",
        "priority",
        "priority_id",
        "state",
        "state_id",
        "customer",
        "customer_id",
        "organization",
        "organization_id",
        "owner",
        "owner_id",
        "note",
        "first_response_at",
        "first_response_escalation_at",
        "first_response_in_min",
        "first_response_diff_in_min",
        "close_at",
        "close_escalation_at",
        "close_in_min",
        "close_diff_in_min",
        "update_escalation_at",
        "update_in_min",
        "update_diff_in_min",
        "last_contact_at",
        "last_contact_agent_at",
        "last_contact_customer_at",
        "last_owner_update_at",
        "last_close_at",
        "create_article_type_id",
        "create_article_sender_id",
        "article_count",
        "escalation_at",
        "pending_time",
        "type",
        "time_unit",
        "preferences",
        "updated_by_id",
        "created_by_id",
        "created_at",
        "updated_at",
        "article_ids",
        "articles",
        "ticket_time_accounting_ids",
        "checklist_ids",
        "referencing_checklist_ids",
        "tags",
    }
)


class ZammadTSServiceParams(StrictBaseModel):
    base_url: AnyHttpUrl = Field(description="Base URL of the Zammad instance for API requests.")
    access_token: Token = Field(
        min_length=1, description="Personal access token used for authenticating against Zammad API."
    )
    timeout: float | None = Field(
        default=None,
        gt=0,
        description="Optional request timeout (in seconds) applied to HTTP requests.",
    )
    verify: bool | str = Field(
        default=True,
        description="TLS verification flag or path to CA bundle used for HTTPS requests.",
    )

    def auth_header(self) -> str:
        return f"Token token={self.access_token.get_secret_value()}"


class ZammadArticle(StrictBaseModel):
    model_config = ConfigDict(extra="ignore")

    id: int | None = None
    subject: str | None = None
    body: str | None = None
    type: str | None = None
    content_type: MediaType | None = None
    internal: bool | None = None
    sender_id: int | None = None


class ZammadTicket(StrictBaseModel):
    model_config = ConfigDict(extra="allow")
    id: int
    title: str | None = None
    group: str | None = None
    priority: str | None = None
    state: str | None = None
    owner: str | None = None
    owner_id: int | None = None
    group_id: int | None = None
    priority_id: int | None = None
    state_id: int | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None
    close_at: datetime | None = None
    article_ids: list[int] | None = None
    articles: list[ZammadArticle] | None = None


class ZammadArticleCreate(StrictBaseModel):
    ticket_id: int | None = None
    subject: str = ""
    body: str = ""
    type: str = "note"
    content_type: MediaType
    internal: bool = False
    # Zammad expects {"filename", "data", "mime-type"} — keep as plain dicts.
    attachments: list[dict[str, str]] | None = None


class ZammadTicketCreate(StrictBaseModel):
    title: str
    group: str | None = None
    priority: str | None = None
    article: ZammadArticleCreate
    customer: str | None = None
    owner: str | None = None


class ZammadTicketUpdate(StrictBaseModel):
    title: str | None = None
    group: str | None = None
    priority: str | None = None
    # Zammad object-attribute name → value (already sanitized for the API).
    object_attributes: dict[str, str] = Field(default_factory=dict)

    def has_updates(self) -> bool:
        core = self.model_dump(exclude={"object_attributes"})
        return any(value is not None for value in core.values()) or bool(self.object_attributes)

    def to_api_payload(self) -> dict[str, Any]:
        payload: dict[str, Any] = self.model_dump(
            exclude={"object_attributes"},
            exclude_none=True,
        )
        payload.update(self.object_attributes)
        return payload


def sanitize_zammad_attribute_name(name: str) -> str:
    """Zammad attribute names must be lowercase [a-z][a-z0-9_]*."""
    spaced = name.strip()
    spaced = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1_\2", spaced)
    spaced = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", spaced)
    lowered = re.sub(r"[^a-zA-Z0-9_]", "_", spaced).lower()
    collapsed = re.sub(r"_+", "_", lowered).strip("_")
    if not collapsed:
        return "otai_field"
    if not collapsed[0].isalpha():
        collapsed = f"otai_{collapsed}"
    return collapsed


def zammad_attribute_to_logical_name(name: str) -> str:
    parts = [part for part in name.strip().split("_") if part]
    if not parts:
        return name
    head = parts[0].upper()
    tail = "".join(part.capitalize() for part in parts[1:])
    return f"{head}{tail}"


def _dynamic_fields_from_zammad_ticket(ticket: ZammadTicket) -> dict[str, str]:
    extras = ticket.__pydantic_extra__ or {}
    result: dict[str, str] = {}
    for key, value in extras.items():
        if key in _ZAMMAD_CORE_TICKET_KEYS:
            continue
        if value is None or isinstance(value, (dict, list)):
            continue
        logical = zammad_attribute_to_logical_name(str(key))
        result[logical] = str(value)
    return result


def _object_attributes_from_dynamic_fields(dynamic_fields: dict[str, str] | None) -> dict[str, str]:
    if not dynamic_fields:
        return {}
    return {sanitize_zammad_attribute_name(str(key)): str(value) for key, value in dynamic_fields.items()}


def _value_from_unified_entity(entity: UnifiedEntity | None) -> str | None:
    if entity is None:
        return None
    if entity.name is not None:
        return entity.name
    return entity.id


def _unified_entity_from_value(value: str | None, native_id: int | None) -> UnifiedEntity | None:
    cleaned = optional_nonempty(value)
    if cleaned is None and native_id is None:
        return None
    return UnifiedEntity(id=str(native_id) if native_id is not None else cleaned, name=cleaned)


def zammad_article_to_unified_note(article: ZammadArticle) -> UnifiedNote | None:
    body = optional_nonempty(article.body)
    if body is None:
        return None
    sender_types = {1: "agent", 2: "customer", 3: "system"}
    return UnifiedNote(
        id=str(article.id) if article.id is not None else None,
        subject=optional_nonempty(article.subject),
        body=body,
        content_type=article.content_type if article.content_type is not None else MediaType("text/plain"),
        sender_type=sender_types.get(article.sender_id) if article.sender_id is not None else None,
    )


def zammad_ticket_to_unified_ticket(ticket: ZammadTicket) -> UnifiedTicket:
    title = optional_nonempty(ticket.title)
    if title is None:
        msg = f"Zammad ticket {ticket.id} has no title"
        raise ValueError(msg)
    notes = [note for article in ticket.articles or [] if (note := zammad_article_to_unified_note(article)) is not None]
    owner_id = str(ticket.owner_id) if ticket.owner_id is not None else None
    owner_name = optional_nonempty(ticket.owner)
    return UnifiedTicket(
        id=str(ticket.id),
        subject=title,
        queue=_unified_entity_from_value(ticket.group, ticket.group_id),
        state=_unified_entity_from_value(ticket.state, ticket.state_id),
        priority=_unified_entity_from_value(ticket.priority, ticket.priority_id),
        owner=UnifiedEntity(id=owner_id, name=owner_name) if owner_id is not None or owner_name is not None else None,
        changed_at=ticket.updated_at,
        created_at=ticket.created_at,
        closed_at=ticket.close_at,
        notes=notes,
        body=notes[0].body if notes else None,
        dynamic_fields=_dynamic_fields_from_zammad_ticket(ticket),
    )


def unified_note_to_zammad_article(note: UnifiedNote, ticket_id: int | None = None) -> ZammadArticleCreate:
    attachments: list[dict[str, str]] | None = None
    if note.attachments:
        attachments = [
            {
                "filename": att.filename,
                "data": att.content_base64,
                "mime-type": att.content_type,
            }
            for att in note.attachments
        ]
    return ZammadArticleCreate(
        ticket_id=ticket_id,
        subject=note.subject if note.subject is not None else "",
        body=note.body,
        content_type=media_type_from_wire(str(note.content_type)),
        attachments=attachments,
    )


def unified_ticket_to_zammad_create(ticket: UnifiedTicketDraft) -> ZammadTicketCreate:
    if ticket.subject is None:
        msg = "Ticket subject is required to create a Zammad ticket"
        raise ValueError(msg)
    if ticket.notes:
        article_note = ticket.notes[0]
    else:
        article_body = ticket.body if ticket.body is not None else ticket.subject
        article_note = UnifiedNote(
            subject=ticket.subject,
            body=article_body,
            content_type=MediaType("text/plain"),
        )
    return ZammadTicketCreate(
        title=ticket.subject,
        group=_value_from_unified_entity(ticket.queue),
        priority=_value_from_unified_entity(ticket.priority),
        article=unified_note_to_zammad_article(article_note),
        customer=_value_from_unified_entity(ticket.customer),
        owner=_value_from_unified_entity(ticket.owner),
    )


def unified_ticket_to_zammad_update(ticket: UnifiedTicketDraft) -> ZammadTicketUpdate:
    title = ticket.subject
    return ZammadTicketUpdate(
        title=title,
        group=_value_from_unified_entity(ticket.queue),
        priority=_value_from_unified_entity(ticket.priority),
        object_attributes=_object_attributes_from_dynamic_fields(ticket.dynamic_fields),
    )


def merge_ticket_with_articles(ticket: ZammadTicket, articles: list[ZammadArticle] | None) -> ZammadTicket:
    payload: dict[str, Any] = {}
    if articles is not None:
        payload["articles"] = articles
    if not payload:
        return ticket
    return ticket.model_copy(update=payload)
