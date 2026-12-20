# Adapted for Community Edition from otai-ts-connector 1.4.
from typing import assert_never

from pydantic import AnyHttpUrl, Field

from otai_ts_connector.adapters.inbound.connection import TicketSystemConnectionConfig, TicketSystemType
from otai_ts_connector.adapters.outbound.otrs_gi import (
    OtoboTicketSystemService,
    OtrsGiTSServiceParams,
    ZnunyTicketSystemService,
)
from otai_ts_connector.adapters.outbound.zammad import ZammadTicketsystemService, ZammadTSServiceParams
from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.ports.outbound.ticket_system_service import TicketSystemService


class BuildTicketSystemParams(StrictBaseModel):
    kind: TicketSystemType
    base_url: AnyHttpUrl
    access_token: str = Field(min_length=1, repr=False)


def build_ticket_system(params: BuildTicketSystemParams) -> TicketSystemService:
    connection = params.model_dump(mode="json", exclude={"kind"})
    match params.kind:
        case TicketSystemType.OTOBO:
            return OtoboTicketSystemService(OtrsGiTSServiceParams.model_validate(connection))
        case TicketSystemType.ZNUNY:
            return ZnunyTicketSystemService(OtrsGiTSServiceParams.model_validate(connection))
        case TicketSystemType.ZAMMAD:
            return ZammadTicketsystemService(ZammadTSServiceParams.model_validate(connection))
        case _:
            assert_never(params.kind)


def create_ticket_system_client(config: TicketSystemConnectionConfig) -> TicketSystemService:
    key = config.credential
    return build_ticket_system(
        BuildTicketSystemParams(kind=config.ticket_system_type, base_url=config.base_url, access_token=key)
    )
