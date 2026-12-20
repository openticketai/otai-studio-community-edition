from __future__ import annotations

from typing import Protocol, runtime_checkable

from otai_ts_connector.domain.unified_faq import FaqUpdates, UnifiedFaqItem


@runtime_checkable
class FAQService(Protocol):
    """Hydrate, search, and write FAQ items."""

    async def search(
        self,
        query: str,
        *,
        limit: int = 5,
        visibility: list[str] | None = None,
    ) -> list[UnifiedFaqItem]: ...

    async def get(self, faq_id: str) -> UnifiedFaqItem: ...

    async def list_ids(self) -> list[str]: ...

    async def update(self, faq_id: str, updates: FaqUpdates) -> UnifiedFaqItem: ...
