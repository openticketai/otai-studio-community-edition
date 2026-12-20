from __future__ import annotations

from typing import Any

from pydantic import Field

from otai_ts_connector.domain.base_model import StrictBaseModel


class UnifiedAttributeValueOption(StrictBaseModel):
    key: str
    value: str
    extra_fields: dict[str, Any] = Field(default_factory=dict)


class UnifiedTicketAttributeDefinition(StrictBaseModel):
    extra_fields: dict[str, Any] = Field(default_factory=dict)


class CategoricalTicketAttribute(UnifiedTicketAttributeDefinition):
    options: list[UnifiedAttributeValueOption] = Field(default_factory=list)


class TextTicketAttribute(UnifiedTicketAttributeDefinition):
    description: str | None = None
    max_length: int = 500
