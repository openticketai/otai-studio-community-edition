# Adapted for Community Edition from otai-ts-connector 1.4.
from pydantic import Field

from otai_ts_connector.adapters.outbound.gi import Article, IdName, Ticket
from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.strings import NonEmptyStr, optional_nonempty
from otai_ts_connector.domain.unified_models import (
    MediaType,
    UnifiedEntity,
    UnifiedNote,
    UnifiedTicket,
    media_type_from_wire,
)


def _to_unified_entity(id_name: IdName | None) -> UnifiedEntity | None:
    if id_name is None:
        return None
    return UnifiedEntity(
        id=str(id_name.id) if id_name.id is not None else None,
        name=id_name.name,
    )


def unified_entity_to_id_name(unified_entity: UnifiedEntity) -> IdName:
    entity_id: int | None = None
    if unified_entity.id:
        entity_id = int(unified_entity.id)
    return IdName(
        id=entity_id,
        name=unified_entity.name,
    )


def gi_article_to_unified_note(article: Article) -> UnifiedNote | None:
    body = optional_nonempty(article.body)
    if body is None:
        return None
    content_type = media_type_from_wire(article.content_type) if article.content_type else MediaType("text/plain")
    return UnifiedNote(
        id=str(article.article_id) if article.article_id is not None else None,
        body=body,
        subject=optional_nonempty(article.subject),
        content_type=content_type,
        sender_type=optional_nonempty(article.sender_type),
    )


def gi_ticket_to_unified_ticket(ticket: Ticket) -> UnifiedTicket:
    title = optional_nonempty(ticket.title)
    if title is None:
        msg = f"GI ticket {ticket.id} has no title"
        raise ValueError(msg)
    notes = [note for article in ticket.articles or [] if (note := gi_article_to_unified_note(article)) is not None]
    return UnifiedTicket(
        id=str(ticket.id),
        subject=title,
        queue=_to_unified_entity(ticket.queue),
        state=_to_unified_entity(ticket.state),
        priority=_to_unified_entity(ticket.priority),
        type=_to_unified_entity(ticket.type),
        service=_to_unified_entity(getattr(ticket, "service", None)),
        owner=_to_unified_entity(ticket.owner),
        notes=notes,
        body=notes[0].body if notes else None,
        dynamic_fields=dict(ticket.dynamic_fields or {}),
        changed_at=ticket.changed_at,
        created_at=ticket.created_at,
    )


class OtrsGiTSServiceParams(StrictBaseModel):
    access_token: str = Field(min_length=1, repr=False)
    base_url: NonEmptyStr
