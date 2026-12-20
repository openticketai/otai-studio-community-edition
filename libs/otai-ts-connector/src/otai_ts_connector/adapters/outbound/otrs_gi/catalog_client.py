# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

from typing import Any

import httpx2

from otai_ts_connector.adapters.outbound.otrs_gi.models import OtrsGiTSServiceParams

_GI_SCRIPT = "/nph-genericinterface.pl"
_API_SCRIPT = "/otai-api.pl"
_GET = "GET"
_ID_SLOT = "{id}"
_NAME_SLOT = "{name}"
_FAQ_SEARCH = "faq-search"
_JSON = "application/json"
_ID_KEYS = ("ItemID", "TicketID", "ID")

_ROUTES: dict[str, tuple[str, str]] = {
    "queue-list": (_GET, "/v1/queues"),
    "state-list": (_GET, "/v1/states"),
    "priority-list": (_GET, "/v1/priorities"),
    "service-list": (_GET, "/v1/services"),
    "type-list": (_GET, "/v1/types"),
    "dynamic-field-list": (_GET, "/v1/dynamic-fields"),
    "dynamic-field-values": (_GET, "/v1/dynamic-fields/{name}/values"),
    "faq-search": (_GET, "/v1/faqs"),
    "faq-get": (_GET, "/v1/faqs/{id}"),
    "faq-update": ("PATCH", "/v1/faqs/{id}"),
}


def api_script_root(base_url: str) -> str:
    base = base_url.rstrip("/")
    if _GI_SCRIPT in base:
        return base.split(_GI_SCRIPT, 1)[0] + _API_SCRIPT
    if base.endswith(_API_SCRIPT):
        return base
    return base + _API_SCRIPT


class OtrsGiCatalogClient:
    def __init__(self, params: OtrsGiTSServiceParams) -> None:
        self._params = params

    async def request(
        self,
        endpoint: str,
        data: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        method, path, payload = self._resolve(endpoint, data)
        url = api_script_root(self._params.base_url) + path
        headers = {"Accept": _JSON, "Authorization": f"Bearer {self._params.access_token}"}
        body = await _http(method, url, payload, headers)
        if body.status_code == 401:
            raise RuntimeError(f"Catalogue call {endpoint} failed: AuthFail")
        body.raise_for_status()
        return _checked_body(endpoint, body.json())

    async def items(self, endpoint: str) -> list[dict[str, Any]]:
        body = await self.request(endpoint)
        raw = body.get("Item")
        return as_item_list(raw)

    def _resolve(
        self,
        endpoint: str,
        data: dict[str, Any] | None,
    ) -> tuple[str, str, dict[str, Any]]:
        method, path = _ROUTES[endpoint]
        payload = _public_payload(data)
        path = _bind_path(path, payload, _ID_SLOT, "id", _ID_KEYS)
        path = _bind_path(path, payload, _NAME_SLOT, "name", ("Name",))
        _adjust_payload(endpoint, payload)
        return method, path, payload


async def _http(method: str, url: str, payload: dict[str, Any], headers: dict[str, str]) -> Any:
    timeout = httpx2.Timeout(30.0)
    async with httpx2.AsyncClient(timeout=timeout) as client:
        if method == _GET:
            return await client.get(url, params=_query(payload), headers=headers)
        headers["Content-Type"] = _JSON
        return await client.request(method, url, json=payload, headers=headers)


def _public_payload(data: dict[str, Any] | None) -> dict[str, Any]:
    payload = dict(data) if data is not None else {}
    for key in ("UserLogin", "Password", "SessionID"):
        if key in payload:
            del payload[key]
    return payload


def _bind_path(path: str, payload: dict[str, Any], slot: str, key: str, sources: tuple[str, ...]) -> str:
    if slot not in path:
        return path
    return path.format(**{key: _pop_first(payload, sources)})


def _pop_first(payload: dict[str, Any], sources: tuple[str, ...]) -> Any:
    for source in sources:
        if source in payload:
            return payload.pop(source)
    raise KeyError(sources[0])


def _adjust_payload(endpoint: str, payload: dict[str, Any]) -> None:
    visibility = payload.get("Visibility")
    if endpoint == _FAQ_SEARCH and isinstance(visibility, list):
        payload["Visibility"] = ",".join(str(item) for item in visibility)


def _checked_body(endpoint: str, body: Any) -> dict[str, Any]:
    if not isinstance(body, dict):
        raise RuntimeError(f"Catalogue call {endpoint} returned no object")
    _raise_catalogue_error(endpoint, body)
    return body


def _raise_catalogue_error(endpoint: str, body: dict[str, Any]) -> None:
    if "Error" in body:
        raise RuntimeError(f"Catalogue call {endpoint} failed: {body['Error']}")
    if "detail" in body and "Item" not in body and "Ticket" not in body:
        raise RuntimeError(f"Catalogue call {endpoint} failed: {body['detail']}")


def _query(payload: dict[str, Any]) -> dict[str, Any]:
    return {key: value for key, value in payload.items() if value is not None}


def optional_str(value: Any) -> str | None:
    if value is None:
        return None
    text = str(value).strip()
    if not text:
        return None
    return text


def parent_external_id(item: dict[str, Any]) -> str | None:
    parent = item.get("ParentID")
    if parent is None:
        parent = item.get("ParentId")
    if parent is None:
        return None
    text = str(parent).strip()
    if not text or text == "0":
        return None
    return text


def as_item_list(raw: Any) -> list[dict[str, Any]]:
    if isinstance(raw, dict):
        return [raw]
    if isinstance(raw, list):
        return [item for item in raw if isinstance(item, dict)]
    return []
