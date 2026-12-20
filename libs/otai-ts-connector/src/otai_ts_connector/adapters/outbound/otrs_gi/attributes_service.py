from __future__ import annotations

import builtins
from typing import Any

from otai_ts_connector.adapters.outbound.otrs_gi.catalog_client import (
    OtrsGiCatalogClient,
    as_item_list,
    optional_str,
    parent_external_id,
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

_NATIVE_ENDPOINTS: dict[str, str] = {
    "queue": "queue-list",
    "state": "state-list",
    "priority": "priority-list",
    "service": "service-list",
    "type": "type-list",
}


class OtrsGiTicketAttributesService(TicketAttributesService):
    def __init__(self, catalog: OtrsGiCatalogClient) -> None:
        self._catalog = catalog

    async def list(self) -> list[TicketAttribute]:
        natives = [TicketAttribute(name=name) for name in NATIVE_TICKET_ATTRIBUTE_ORDER]
        fields = await self.dynamic_field_rows()
        return natives + [TicketAttribute(name=field.external_id) for field in fields]

    async def get_definition(self, ticket_attribute: TicketAttribute) -> UnifiedTicketAttributeDefinition:
        if ticket_attribute.is_native:
            return await self._native_definition(ticket_attribute.name)
        return await self._dynamic_field_definition(ticket_attribute.name)

    async def native_name(self, name: str, external_id: str) -> str:
        for item in await self._catalog.items(_NATIVE_ENDPOINTS[name]):
            if str(item.get("ID", item.get("Id", ""))) == external_id and item.get("Name"):
                return str(item["Name"])
        raise LookupError(f"{name} {external_id} is not in the ticket system catalogue")

    async def dynamic_field_rows(self) -> builtins.list[DynamicFieldItem]:
        items = await self._catalog.items("dynamic-field-list")
        return [_dynamic_field_item(item) for item in items if item.get("Name")]

    async def _native_definition(self, name: str) -> CategoricalTicketAttribute:
        items = await self._catalog.items(_NATIVE_ENDPOINTS[name])
        options = [_named_option(item, include_parent=name == "queue") for item in items if item.get("Name")]
        return CategoricalTicketAttribute(options=options)

    async def _dynamic_field_definition(self, name: str) -> UnifiedTicketAttributeDefinition:
        row = await self._field_row(name)
        extra = _field_extra(row) if row is not None else {}
        if row is not None and not row.is_dropdown:
            return TextTicketAttribute(description=row.name or None, extra_fields=extra)
        options = await self._value_options(name)
        return CategoricalTicketAttribute(options=options, extra_fields=extra)

    async def _field_row(self, name: str) -> DynamicFieldItem | None:
        for row in await self.dynamic_field_rows():
            if row.external_id == name:
                return row
        return None

    async def _value_options(self, name: str) -> builtins.list[UnifiedAttributeValueOption]:
        body = await self._catalog.request("dynamic-field-values", {"Name": name})
        items = as_item_list(body.get("Item", []))
        return [_value_option(item) for item in items if _has_key_or_value(item)]


def _named_option(item: dict[str, Any], *, include_parent: bool) -> UnifiedAttributeValueOption:
    comment = optional_str(item.get("Comment"))
    extra: dict[str, Any] = {
        "comment": comment,
        "description": comment,
        "is_active": bool(item.get("Valid", 1)),
    }
    if include_parent:
        extra["parent_external_id"] = parent_external_id(item)
    return UnifiedAttributeValueOption(
        key=str(item.get("ID", item.get("Id", ""))),
        value=str(item.get("Name", "")),
        extra_fields=extra,
    )


def _dynamic_field_item(item: dict[str, Any]) -> DynamicFieldItem:
    comment = optional_str(item.get("Comment"))
    return DynamicFieldItem(
        external_id=str(item.get("Name", "")),
        name=str(item.get("Label") or item.get("Name") or ""),
        description=comment,
        comment=comment,
        field_type=str(item.get("FieldType", "")),
        is_dropdown=bool(item.get("IsDropdown")),
        is_active=bool(item.get("Valid", 1)),
    )


def _field_extra(row: DynamicFieldItem) -> dict[str, Any]:
    return {
        "label": row.name,
        "field_type": row.field_type,
        "is_dropdown": row.is_dropdown,
        "is_active": row.is_active,
        "metadata": row.metadata,
    }


def _has_key_or_value(item: dict[str, Any]) -> bool:
    return item.get("Key") is not None or item.get("Value") is not None


def _value_option(item: dict[str, Any]) -> UnifiedAttributeValueOption:
    comment = optional_str(item.get("Comment"))
    return UnifiedAttributeValueOption(
        key=str(item.get("Key", item.get("Value", ""))),
        value=str(item.get("Value", item.get("Key", ""))),
        extra_fields={"comment": comment, "description": comment},
    )
