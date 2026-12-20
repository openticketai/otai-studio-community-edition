from otai_ts_connector.adapters.outbound.otrs_gi.models import OtrsGiTSServiceParams
from otai_ts_connector.adapters.outbound.otrs_gi.otrs_gi_ticket_system_service import (
    GiClient,
    OtrsGiTicketSystemService,
)
from otai_ts_connector.adapters.outbound.otrs_gi.rest_ticket_client import RestTicketClient


class OtoboTicketSystemService(OtrsGiTicketSystemService):
    def __init__(
        self,
        params: OtrsGiTSServiceParams,
        client: GiClient | None = None,
    ) -> None:
        super().__init__(params=params, client=client)

    def _create_client(self) -> GiClient:
        return RestTicketClient(self._params)
