from __future__ import annotations

from enum import StrEnum

from otai_ts_connector.domain.base_model import StrictBaseModel


class TicketSystemObjectKind(StrEnum):
    ticket = "ticket"
    faq = "faq"


class TicketSystemObjectRef(StrictBaseModel):
    kind: TicketSystemObjectKind
    id: str


class RelationToTicketSystemObject(StrictBaseModel):
    source: TicketSystemObjectRef
    target: TicketSystemObjectRef
    relation_kind: str
