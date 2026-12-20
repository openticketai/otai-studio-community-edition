from __future__ import annotations

import builtins
from typing import Protocol, runtime_checkable

from otai_ts_connector.domain.catalog import DynamicFieldItem
from otai_ts_connector.domain.ticket_attribute import TicketAttribute
from otai_ts_connector.domain.ticket_attribute_models import UnifiedTicketAttributeDefinition


@runtime_checkable
class TicketAttributesService(Protocol):
    async def list(self) -> list[TicketAttribute]: ...

    async def get_definition(self, ticket_attribute: TicketAttribute) -> UnifiedTicketAttributeDefinition: ...

    async def dynamic_field_rows(self) -> builtins.list[DynamicFieldItem]: ...
