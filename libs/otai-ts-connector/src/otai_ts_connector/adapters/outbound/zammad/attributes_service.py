from __future__ import annotations

import builtins
from typing import Any

import httpx2

from otai_ts_connector.adapters.outbound.zammad.object_attributes import (
    ZammadObjectAttribute,
    find_ticket_attribute,
    list_ticket_object_attributes,
)
from otai_ts_connector.domain.catalog import DynamicFieldItem
from otai_ts_connector.domain.ticket_attribute import (
    NATIVE_TICKET_ATTRIBUTE_ORDER,
    TicketAttribute,
)
from otai_ts_connector.domain.ticket_attribute_models import (
    CategoricalTicketAttribute,
    TextTicketAttribute,
    UnifiedAttributeValueOption,
    UnifiedTicketAttributeDefinition,
)
from otai_ts_connector.ports.outbound.ticket_attributes_service import TicketAttributesService

_EMPTY_NATIVES = frozenset({"service", "type"})
_LIST_ENDPOINTS: dict[str, str] = {
    "queue": "/api/v1/groups",
    "state": "/api/v1/ticket_states",
    "priority": "/api/v1/ticket_priorities",
}


class ZammadTicketAttributesService(TicketAttributesService):
    def __init__(self, client: httpx2.AsyncClient) -> None:
        self._client = client

    async def list(self) -> list[TicketAttribute]:
        natives = [TicketAttribute(name=name) for name in NATIVE_TICKET_ATTRIBUTE_ORDER]
        fields = await self.dynamic_field_rows()
        return natives + [TicketAttribute(name=field.external_id) for field in fields]

    async def get_definition(self, ticket_attribute: TicketAttribute) -> UnifiedTicketAttributeDefinition:
        name = ticket_attribute.name
        if name in _EMPTY_NATIVES:
            return CategoricalTicketAttribute()
        if name in _LIST_ENDPOINTS:
            return await self._native_list_definition(name)
        return await self._dynamic_field_definition(name)

    async def dynamic_field_rows(self) -> builtins.list[DynamicFieldItem]:
        attrs = await list_ticket_object_attributes(self._client)
        return [_field_item(attr) for attr in attrs]

    async def _native_list_definition(self, name: str) -> CategoricalTicketAttribute:
        response = await self._client.get(_LIST_ENDPOINTS[name])
        response.raise_for_status()
        raw = response.json()
        items = raw if isinstance(raw, list) else []
        options = [_native_option(name, item, idx) for idx, item in enumerate(items) if isinstance(item, dict)]
        return CategoricalTicketAttribute(options=options)

    async def _dynamic_field_definition(self, name: str) -> UnifiedTicketAttributeDefinition:
        attr = await find_ticket_attribute(self._client, name)
        if attr is None:
            return CategoricalTicketAttribute()
        extra = _attr_extra(attr)
        if attr.data_type != "select":
            return TextTicketAttribute(description=attr.display or name, extra_fields=extra)
        options = [
            UnifiedAttributeValueOption(key=key, value=label) for key, label in sorted(attr.option_map().items())
        ]
        return CategoricalTicketAttribute(options=options, extra_fields=extra)


def _field_item(attr: ZammadObjectAttribute) -> DynamicFieldItem:
    return DynamicFieldItem(
        external_id=attr.name,
        name=attr.display or attr.name,
        field_type=attr.data_type,
        is_dropdown=attr.data_type == "select",
        is_active=attr.active,
        metadata={"id": attr.id, "object": attr.object},
    )


def _attr_extra(attr: ZammadObjectAttribute) -> dict[str, Any]:
    return {
        "label": attr.display or attr.name,
        "field_type": attr.data_type,
        "is_dropdown": attr.data_type == "select",
        "is_active": attr.active,
        "metadata": {"id": attr.id, "object": attr.object},
    }


def _native_option(kind: str, item: dict[str, Any], idx: int) -> UnifiedAttributeValueOption:
    note = item.get("note") or item.get("description")
    note_text = note if isinstance(note, str) else None
    extra: dict[str, Any] = {
        "description": note_text,
        "comment": note_text,
        "is_active": bool(item.get("active", True)),
    }
    if kind == "queue":
        extra["position"] = idx
        extra["metadata"] = {"assignment_timeout": item.get("assignment_timeout")}
        fallback = f"Queue {idx + 1}"
    elif kind == "priority":
        extra["rank"] = item.get("default_create", 0)
        extra["metadata"] = {"ui_icon": item.get("ui_icon"), "ui_color": item.get("ui_color")}
        fallback = "unknown"
    else:
        extra["metadata"] = {"state_type_id": item.get("state_type_id")}
        fallback = "unknown"
    return UnifiedAttributeValueOption(
        key=str(item.get("id")),
        value=str(item.get("name", fallback)),
        extra_fields=extra,
    )
