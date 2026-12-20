from otai_ts_connector.domain.catalog import (
    DynamicFieldItem,
    DynamicFieldValueItem,
    PriorityItem,
    QueueItem,
    ServiceItem,
    StateItem,
    TypeItem,
    dynamic_field_values_from_definition,
    priority_items_from_definition,
    queue_items_from_definition,
    service_items_from_definition,
    state_items_from_definition,
    type_items_from_definition,
)
from otai_ts_connector.domain.ticket_attribute import TicketAttribute
from otai_ts_connector.ports.outbound.ticket_attributes_service import TicketAttributesService


class AttributesCatalogReader:
    attributes: TicketAttributesService

    async def fetch_queues(self) -> list[QueueItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name="queue"))
        return queue_items_from_definition(definition)

    async def fetch_states(self) -> list[StateItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name="state"))
        return state_items_from_definition(definition)

    async def fetch_priorities(self) -> list[PriorityItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name="priority"))
        return priority_items_from_definition(definition)

    async def fetch_services(self) -> list[ServiceItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name="service"))
        return service_items_from_definition(definition)

    async def fetch_types(self) -> list[TypeItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name="type"))
        return type_items_from_definition(definition)

    async def fetch_dynamic_fields(self) -> list[DynamicFieldItem]:
        return await self.attributes.dynamic_field_rows()

    async def fetch_dynamic_field_values(self, name: str) -> list[DynamicFieldValueItem]:
        definition = await self.attributes.get_definition(TicketAttribute(name=name))
        return dynamic_field_values_from_definition(definition)
