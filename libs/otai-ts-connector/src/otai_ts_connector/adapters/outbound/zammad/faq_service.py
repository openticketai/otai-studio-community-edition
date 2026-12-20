from __future__ import annotations

from otai_ts_connector.domain.errors import UnsupportedTicketSystemCapabilityError
from otai_ts_connector.domain.unified_faq import FaqUpdates, UnifiedFaqItem
from otai_ts_connector.ports.outbound.faq_service import FAQService

_TICKET_SYSTEM_TYPE = "zammad"


class ZammadFaqService(FAQService):
    async def search(
        self,
        query: str,
        *,
        limit: int = 5,
        visibility: list[str] | None = None,
    ) -> list[UnifiedFaqItem]:
        del query, limit, visibility
        return []

    async def get(self, faq_id: str) -> UnifiedFaqItem:
        del faq_id
        raise UnsupportedTicketSystemCapabilityError("faq.get", _TICKET_SYSTEM_TYPE)

    async def list_ids(self) -> list[str]:
        raise UnsupportedTicketSystemCapabilityError("faq.list_ids", _TICKET_SYSTEM_TYPE)

    async def update(self, faq_id: str, updates: FaqUpdates) -> UnifiedFaqItem:
        del faq_id, updates
        raise UnsupportedTicketSystemCapabilityError("faq.update", _TICKET_SYSTEM_TYPE)
