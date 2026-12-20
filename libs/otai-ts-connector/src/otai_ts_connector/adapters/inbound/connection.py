# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

from enum import StrEnum

from pydantic import AnyHttpUrl, Field

from otai_ts_connector.domain.base_model import StrictBaseModel


class TicketSystemType(StrEnum):
    ZAMMAD = "zammad"
    OTOBO = "otobo"
    ZNUNY = "znuny"


class TicketSystemAuthType(StrEnum):
    TOKEN = "token"


class TicketSystemConnectionSettings(StrictBaseModel):
    """Token connections do not use additional settings."""


class TicketSystemConnectionConfig(StrictBaseModel):
    ticket_system_type: TicketSystemType
    base_url: AnyHttpUrl
    auth_type: TicketSystemAuthType
    credential: str = Field(min_length=1, repr=False)
    settings: TicketSystemConnectionSettings
