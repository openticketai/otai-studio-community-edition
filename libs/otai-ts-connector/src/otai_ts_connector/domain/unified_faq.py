# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import Field

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.ticket_system_refs import RelationToTicketSystemObject

type FaqLocaleTag = str


class UnifiedFaqMeta(StrictBaseModel):
    """FAQ metadata from the ticket system."""

    visibility: str | None = None
    number: str | None = None
    url: str | None = None
    path: str | None = None
    state: str | None = None
    category_id: str | None = None
    category_name: str | None = None
    keywords: str | None = None
    updated_at: datetime | None = None
    created_at: datetime | None = None
    content_hash: str | None = None
    is_active: bool | None = None


class UnifiedFaqItem(StrictBaseModel):
    """Ticket-system FAQ."""

    id: str
    question: str
    answer: str = ""
    language: FaqLocaleTag | None = None
    tags: list[str] = Field(default_factory=list)
    meta: UnifiedFaqMeta | None = None
    relations: list[RelationToTicketSystemObject] = Field(default_factory=list)
    extra_fields: dict[str, Any] = Field(default_factory=dict)


class FaqUpdates(StrictBaseModel):
    question: str | None = None
    answer: str | None = None
