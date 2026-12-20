from __future__ import annotations

from datetime import datetime
from mimetypes import MimeTypes
from typing import Any, ClassVar, Self

from pydantic import Base64Str, BaseModel, ConfigDict, Field, GetCoreSchemaHandler, model_validator
from pydantic_core import CoreSchema, PydanticCustomError, core_schema

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.strings import NonEmptyStr
from otai_ts_connector.domain.ticket_system_refs import RelationToTicketSystemObject


class MediaType(str):
    """IANA media type validated against the stdlib MIME registry."""

    __slots__ = ()
    _known_types: ClassVar[frozenset[str] | None] = None

    @classmethod
    def _init_types(cls) -> frozenset[str]:
        if cls._known_types is None:
            mime_types = MimeTypes()
            known: set[str] = set()
            for mapping in mime_types.types_map_inv:
                if isinstance(mapping, dict):
                    known.update(mapping)
            for mapping in mime_types.types_map:
                if isinstance(mapping, dict):
                    known.update(mapping.values())
            cls._known_types = frozenset(known)
        return cls._known_types

    @classmethod
    def _validate(cls, value: str, source_type: Any) -> MediaType:  # ruff: ignore[any-type, unused-class-method-argument]
        base = value.split(";", 1)[0].strip().lower()
        if base not in cls._init_types():
            raise PydanticCustomError("media_type_unsupported", "Provided media type is not valid")
        return cls(base)

    @classmethod
    def __get_pydantic_core_schema__(
        cls,
        source_type: Any,  # ruff: ignore[any-type]
        handler: GetCoreSchemaHandler,
    ) -> CoreSchema:
        return core_schema.with_info_before_validator_function(
            cls._validate,
            core_schema.str_schema(),
        )


def media_type_from_wire(value: str) -> MediaType:
    base = value.split(";", 1)[0].strip().lower()
    return MediaType(base)


type DynamicFieldValue = str


class UnifiedAttachment(BaseModel):
    """File attached to a ticket note/article (create path)."""

    filename: NonEmptyStr = Field(description="Attachment file name, e.g. chat-transcript.txt.")
    content_base64: Base64Str = Field(description="Base64-encoded file bytes.")
    content_type: MediaType = Field(description="MIME type of the attachment.")


class UnifiedNote(BaseModel):
    model_config = ConfigDict(extra="allow")

    body: NonEmptyStr = Field(
        description="Full text content of the note containing the detailed message or comment.",
    )
    content_type: MediaType = Field(
        description="MIME type of the note content indicating the format (e.g., 'text/plain', 'text/html').",
    )
    id: NonEmptyStr | None = Field(
        default=None,
        description="Unique identifier for the note when it exists in the ticket system.",
    )
    subject: NonEmptyStr | None = Field(
        default=None,
        description="Subject or title of the note providing a brief summary of its content.",
    )
    sender_type: NonEmptyStr | None = Field(
        default=None,
        description="Ticket-system sender type, normalized to lowercase (for example customer or agent).",
    )
    attachments: list[UnifiedAttachment] = Field(
        default_factory=list,
        description="Files attached to this note when creating a ticket/article.",
    )


class UnifiedEntity(StrictBaseModel):
    id: NonEmptyStr | None = Field(
        default=None,
        description="Unique identifier for the entity in the ticket system when available.",
    )
    name: NonEmptyStr | None = Field(
        default=None,
        description="Human-readable name or label for the entity used for display purposes.",
    )

    @model_validator(mode="after")
    def require_id_or_name(self) -> Self:
        if self.id is None and self.name is None:
            msg = "UnifiedEntity requires a non-empty id or name"
            raise ValueError(msg)
        return self


class UnifiedTicketBase(StrictBaseModel):
    subject: NonEmptyStr | None = Field(
        default=None,
        description="Subject or title of the ticket summarizing the main issue or request.",
    )
    queue: UnifiedEntity | None = Field(
        default=None,
        description="Queue or category to which this ticket is assigned for organizing and routing tickets.",
    )
    state: UnifiedEntity | None = Field(
        default=None,
        description="Ticket state in the ticket system (e.g. new, open, closed).",
    )
    priority: UnifiedEntity | None = Field(
        default=None,
        description="Priority level of the ticket indicating urgency and importance for handling.",
    )
    type: UnifiedEntity | None = Field(
        default=None, description="Ticket type in the ticket system (OTOBO/Znuny TypeID)."
    )
    service: UnifiedEntity | None = Field(
        default=None, description="Service associated with this ticket (OTOBO/Znuny ServiceID)."
    )
    customer: UnifiedEntity | None = Field(
        default=None, description="Customer or requester associated with this ticket."
    )
    owner: UnifiedEntity | None = Field(default=None, description="Agent currently responsible for the ticket.")
    notes: list[UnifiedNote] = Field(
        default_factory=list,
        description="Notes or comments associated with this ticket providing communication history.",
    )
    changed_at: datetime | None = Field(
        default=None,
        description="Timestamp of the ticket's most recent change in the ticket system.",
    )
    created_at: datetime | None = Field(
        default=None,
        description="Timestamp when the ticket was created in the ticket system.",
    )
    closed_at: datetime | None = Field(
        default=None,
        description="Timestamp when the ticket entered a closed state. Not ticket Changed.",
    )
    relations: list[RelationToTicketSystemObject] = Field(
        default_factory=list,
        description="Links from this ticket to other ticket-system objects.",
    )


class UnifiedTicketDraft(UnifiedTicketBase):
    body: NonEmptyStr | None = Field(
        default=None,
        description="Main body text of the ticket containing the detailed description or initial message.",
    )
    dynamic_fields: dict[str, DynamicFieldValue] = Field(
        default_factory=dict,
        description="Ticket DynamicField name → value map from the ticket system (when available).",
    )


class UnifiedTicket(UnifiedTicketDraft):
    id: NonEmptyStr = Field(description="Unique identifier for the ticket in the ticket system.")
    subject: NonEmptyStr = Field(
        description="Subject or title of the ticket summarizing the main issue or request.",
    )


class TicketSearchCriteria(UnifiedTicketBase):
    id: NonEmptyStr | None = None
    limit: int = Field(
        default=10,
        description="Maximum number of tickets to return in the search results for pagination.",
    )
    offset: int = Field(
        default=0,
        description="Number of tickets to skip before returning results for pagination and page navigation.",
    )
