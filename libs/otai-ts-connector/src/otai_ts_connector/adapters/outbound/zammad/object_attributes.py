from __future__ import annotations

import httpx2
from pydantic import ConfigDict, Field, ValidationError, field_validator

from otai_ts_connector.adapters.outbound.zammad.models import sanitize_zammad_attribute_name
from otai_ts_connector.domain.base_model import StrictBaseModel

OBJECT_MANAGER_ATTRIBUTES_PATH = "/api/v1/object_manager_attributes"


class ZammadDataOption(StrictBaseModel):
    model_config = ConfigDict(extra="allow")

    options: dict[str, str] = Field(default_factory=dict)

    @field_validator("options", mode="before")
    @classmethod
    def coerce_options(cls, value: object) -> dict[str, str]:
        if value is None:
            return {}
        if isinstance(value, dict):
            return {str(key): str(label) for key, label in value.items()}
        if isinstance(value, list):
            return _options_from_entries(value)
        raise ValueError("Zammad data_option.options must be a dict or list")


class ZammadObjectAttribute(StrictBaseModel):
    model_config = ConfigDict(extra="allow")

    id: int | str | None = None
    name: str
    display: str | None = None
    data_type: str = ""
    object: str
    active: bool = True
    data_option: ZammadDataOption | None = None

    def option_map(self) -> dict[str, str]:
        if self.data_option is None:
            return {}
        return self.data_option.options


def _options_from_entries(entries: list[object]) -> dict[str, str]:
    out: dict[str, str] = {}
    for entry in entries:
        if isinstance(entry, dict):
            key = entry.get("value") or entry.get("name") or entry.get("key")
            if key is None:
                continue
            label = entry.get("name") or entry.get("value") or entry.get("key") or key
            out[str(key)] = str(label)
            continue
        if entry is not None:
            out[str(entry)] = str(entry)
    return out


def parse_ticket_object_attributes(raw: object) -> list[ZammadObjectAttribute]:
    if not isinstance(raw, list):
        return []
    parsed: list[ZammadObjectAttribute] = []
    for item in raw:
        try:
            attr = ZammadObjectAttribute.model_validate(item)
        except ValidationError:
            continue
        if attr.object == "Ticket":
            parsed.append(attr)
    return parsed


async def list_ticket_object_attributes(client: httpx2.AsyncClient) -> list[ZammadObjectAttribute]:
    response = await client.get(OBJECT_MANAGER_ATTRIBUTES_PATH)
    response.raise_for_status()
    return parse_ticket_object_attributes(response.json())


async def find_ticket_attribute(client: httpx2.AsyncClient, name: str) -> ZammadObjectAttribute | None:
    wanted = name.strip()
    if not wanted:
        return None
    attributes = await list_ticket_object_attributes(client)
    by_name = {attr.name: attr for attr in attributes}
    sanitized = sanitize_zammad_attribute_name(wanted)
    return by_name.get(wanted) or by_name.get(sanitized)
