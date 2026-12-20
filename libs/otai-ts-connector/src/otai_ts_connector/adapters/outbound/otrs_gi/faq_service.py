from __future__ import annotations

import logging
from typing import Any

from otai_ts_connector.adapters.outbound.otrs_gi.catalog_client import (
    OtrsGiCatalogClient,
    as_item_list,
    optional_str,
)
from otai_ts_connector.domain.errors import TicketSystemObjectNotFoundError, UnsupportedTicketSystemCapabilityError
from otai_ts_connector.domain.unified_faq import FaqUpdates, UnifiedFaqItem, UnifiedFaqMeta
from otai_ts_connector.ports.outbound.faq_service import FAQService

_ALLOWED_VISIBILITY = {"public", "external", "internal"}
_OTOBO_PATH = "/otobo"


class OtrsGiFaqService(FAQService):
    def __init__(self, catalog: OtrsGiCatalogClient, *, base_url: str) -> None:
        self._catalog = catalog
        self._base_url = base_url
        self._logger = logging.getLogger(self.__class__.__name__)

    async def search(
        self,
        query: str,
        *,
        limit: int = 5,
        visibility: list[str] | None = None,
    ) -> list[UnifiedFaqItem]:
        results: list[UnifiedFaqItem] = []
        q = (query or "").strip()
        mapped = _map_faq_visibility(visibility)
        if q and mapped:
            body = await self._catalog.request(
                "faq-search",
                {"What": q, "Limit": max(1, min(int(limit or 5), 20)), "Visibility": mapped},
            )
            if not self._search_unavailable(body):
                results = self._items_from_body(body)
        return results

    async def get(self, faq_id: str) -> UnifiedFaqItem:
        body = await self._catalog.request("faq-get", {"ItemID": faq_id})
        if self._search_unavailable(body):
            raise UnsupportedTicketSystemCapabilityError("faq.get", "otobo")
        item = _first_item(body)
        faq_item = self._item_from_result(item) if item is not None else None
        if faq_item is None:
            raise TicketSystemObjectNotFoundError("faq", faq_id)
        return faq_item

    async def list_ids(self) -> list[str]:
        body = await self._catalog.request(
            "faq-search",
            {"What": "*", "Limit": 20, "Visibility": ["public", "external", "internal"]},
        )
        if self._search_unavailable(body):
            raise UnsupportedTicketSystemCapabilityError("faq.list_ids", "otobo")
        ids: list[str] = []
        for item in as_item_list(body.get("Item", [])):
            faq_id = item.get("ID", item.get("Id"))
            if faq_id is not None:
                ids.append(str(faq_id))
        return ids

    async def update(self, faq_id: str, updates: FaqUpdates) -> UnifiedFaqItem:
        payload: dict[str, Any] = {"ItemID": faq_id}
        if updates.question is not None:
            payload["Title"] = updates.question
        if updates.answer is not None:
            payload["Field1"] = updates.answer
        if len(payload) == 1:
            raise ValueError("FAQ updates must include question or answer")
        body = await self._catalog.request("faq-update", payload)
        if self._search_unavailable(body):
            raise UnsupportedTicketSystemCapabilityError("faq.update", "otobo")
        return await self.get(faq_id)

    def _search_unavailable(self, body: dict[str, Any]) -> bool:
        status = str(body.get("Status") or "").strip().lower()
        if status != "faq_unavailable":
            return False
        self._logger.warning(
            "FAQ search unavailable: %s",
            body.get("Message") or "FAQ package missing",
        )
        return True

    def _items_from_body(self, body: dict[str, Any]) -> list[UnifiedFaqItem]:
        results: list[UnifiedFaqItem] = []
        for item in as_item_list(body.get("Item", [])):
            faq_item = self._item_from_result(item)
            if faq_item is not None:
                results.append(faq_item)
        return results

    def _item_from_result(self, item: dict[str, Any]) -> UnifiedFaqItem | None:
        faq_id = item.get("ID", item.get("Id"))
        title = str(item.get("Title") or "").strip()
        if faq_id is None or not title:
            return None
        url = optional_str(item.get("URL"))
        path = optional_str(item.get("Path"))
        if not url and path:
            url = absolute_faq_url(self._base_url, path)
        if url and "yourhost.example.com" in url.lower():
            self._logger.warning(
                "FAQ URL uses default OTOBO FQDN yourhost.example.com (configure SysConfig FQDN / HttpType): %s",
                url,
            )
        state = optional_str(item.get("State"))
        return UnifiedFaqItem(
            id=str(faq_id),
            question=title,
            answer=_faq_answer(item),
            language=optional_str(item.get("Language")),
            tags=_faq_tags(item),
            meta=UnifiedFaqMeta(
                visibility=_faq_visibility_from_state(state),
                number=optional_str(item.get("Number")),
                url=url,
                path=path,
                state=state,
                category_id=optional_str(item.get("CategoryID")),
                category_name=optional_str(item.get("CategoryName")),
                keywords=optional_str(item.get("Keyword")),
            ),
        )


_DEFAULT_FIELD_CAPTIONS = {
    1: "Symptom",
    2: "Problem",
    3: "Solution",
}


def _faq_answer(item: dict[str, Any]) -> str:
    blocks: list[str] = []
    for index in range(1, 7):
        value = str(item.get(f"Field{index}") or "").strip()
        if not value:
            continue
        caption = str(item.get(f"Field{index}Caption") or "").strip()
        if not caption:
            caption = _DEFAULT_FIELD_CAPTIONS.get(index, f"Field{index}")
        blocks.append(f"## {caption}\n\n{value}")
    if blocks:
        return "\n\n".join(blocks)
    return str(item.get("Snippet") or "").strip()


def _faq_tags(item: dict[str, Any]) -> list[str]:
    tags: list[str] = []
    raw_tags = item.get("Tags") or item.get("Tag")
    if isinstance(raw_tags, list):
        tags.extend(str(tag).strip() for tag in raw_tags if str(tag).strip())
    elif raw_tags:
        tags.extend(part.strip() for part in str(raw_tags).split(",") if part.strip())
    keyword = item.get("Keyword") or item.get("Keywords")
    if keyword:
        for part in str(keyword).split(","):
            token = part.strip()
            if token and token not in tags:
                tags.append(token)
    return tags


_STATE_VISIBILITY = {
    "external": "external",
    "public": "public",
    "internal": "internal",
    "customer": "external",
}


def _faq_visibility_from_state(state: str | None) -> str | None:
    if not state:
        return None
    normalized = state.strip().lower().split("(", 1)[0].strip()
    mapped = _STATE_VISIBILITY.get(normalized)
    return mapped if mapped is not None else state.strip()


def _map_faq_visibility(visibility: list[str] | None) -> list[str]:
    vis_in = [str(v).strip().lower() for v in (visibility or []) if str(v).strip()]
    if not vis_in:
        vis_in = ["public", "customer"]
    mapped: list[str] = []
    for key in vis_in:
        otobo = "external" if key == "customer" else key
        if otobo in _ALLOWED_VISIBILITY and otobo not in mapped:
            mapped.append(otobo)
    return mapped


def _first_item(body: dict[str, Any]) -> dict[str, Any] | None:
    items = as_item_list(body.get("Item", []))
    if items:
        return items[0]
    if body.get("ID") is not None or body.get("Id") is not None or body.get("Title"):
        return body
    return None


def absolute_faq_url(base_url: str, path: str) -> str | None:
    base = base_url.rstrip("/")
    for marker in ("nph-genericinterface", "otai-api.pl"):
        if marker in base:
            base = base.split(marker, 1)[0].rstrip("/")
            break
    if path.startswith(("otobo/", f"{_OTOBO_PATH}/")) and base.endswith(_OTOBO_PATH):
        base = base[: -len(_OTOBO_PATH)]
    clean = path if path.startswith("/") else f"/{path}"
    if not base:
        return clean
    if base.endswith(_OTOBO_PATH) and clean.startswith(f"{_OTOBO_PATH}/"):
        return base[: -len(_OTOBO_PATH)] + clean
    return f"{base}{clean}"
