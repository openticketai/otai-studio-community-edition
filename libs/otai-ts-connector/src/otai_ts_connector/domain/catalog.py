# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations

from typing import Annotated, Any, ClassVar, Self

from pydantic import BaseModel, BeforeValidator, ConfigDict

from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.ticket_attribute_models import (
    CategoricalTicketAttribute,
    UnifiedAttributeValueOption,
    UnifiedTicketAttributeDefinition,
)


def _empty_text_to_none(value: object) -> object:
    if value is None:
        return None
    text = str(value).strip()
    return text or None


def _int_or_none(value: object) -> object:
    return value if isinstance(value, int) else None


def _dict_or_none(value: object) -> object:
    return value if isinstance(value, dict) else None


OptionalCatalogText = Annotated[str | None, BeforeValidator(_empty_text_to_none)]
OptionalCatalogInt = Annotated[int | None, BeforeValidator(_int_or_none)]
OptionalCatalogMetadata = Annotated[dict[str, Any] | None, BeforeValidator(_dict_or_none)]


class IncomingOptionFields(BaseModel):
    """Known keys from option.extra_fields. Unknown ticket-system keys are ignored."""

    model_config = ConfigDict(frozen=True, extra="ignore")

    description: OptionalCatalogText = None
    comment: OptionalCatalogText = None
    is_active: bool = True
    metadata: OptionalCatalogMetadata = None


class IncomingQueueFields(IncomingOptionFields):
    position: OptionalCatalogInt = None
    parent_external_id: OptionalCatalogText = None


class IncomingPriorityFields(IncomingOptionFields):
    rank: OptionalCatalogInt = None


class CatalogEntryItem(StrictBaseModel):
    external_id: str
    name: str
    description: OptionalCatalogText = None
    comment: OptionalCatalogText = None
    is_active: bool = True
    metadata: OptionalCatalogMetadata = None

    incoming_fields: ClassVar[type[IncomingOptionFields]] = IncomingOptionFields

    @classmethod
    def from_option(cls, option: UnifiedAttributeValueOption) -> Self:
        incoming = cls.incoming_fields.model_validate(option.extra_fields)
        return cls.model_validate(
            {
                **incoming.model_dump(),
                "external_id": option.key,
                "name": option.value,
                "description": incoming.description or incoming.comment,
            },
        )


class StateItem(CatalogEntryItem):
    pass


class QueueItem(CatalogEntryItem):
    position: OptionalCatalogInt = None
    parent_external_id: OptionalCatalogText = None

    incoming_fields = IncomingQueueFields


class PriorityItem(CatalogEntryItem):
    rank: OptionalCatalogInt = None

    incoming_fields = IncomingPriorityFields


class ServiceItem(CatalogEntryItem):
    pass


class TypeItem(CatalogEntryItem):
    pass


class DynamicFieldItem(CatalogEntryItem):
    field_type: str
    is_dropdown: bool = False


class DynamicFieldValueItem(CatalogEntryItem):
    pass


def _categorical_options(
    definition: UnifiedTicketAttributeDefinition,
) -> list[UnifiedAttributeValueOption]:
    if not isinstance(definition, CategoricalTicketAttribute):
        return []
    return definition.options


def _items_from_definition[T: CatalogEntryItem](
    definition: UnifiedTicketAttributeDefinition,
    item_cls: type[T],
) -> list[T]:
    return [item_cls.from_option(option) for option in _categorical_options(definition)]


def queue_items_from_definition(definition: UnifiedTicketAttributeDefinition) -> list[QueueItem]:
    return _items_from_definition(definition, QueueItem)


def state_items_from_definition(definition: UnifiedTicketAttributeDefinition) -> list[StateItem]:
    return _items_from_definition(definition, StateItem)


def priority_items_from_definition(definition: UnifiedTicketAttributeDefinition) -> list[PriorityItem]:
    return _items_from_definition(definition, PriorityItem)


def service_items_from_definition(definition: UnifiedTicketAttributeDefinition) -> list[ServiceItem]:
    return _items_from_definition(definition, ServiceItem)


def type_items_from_definition(definition: UnifiedTicketAttributeDefinition) -> list[TypeItem]:
    return _items_from_definition(definition, TypeItem)


def dynamic_field_values_from_definition(
    definition: UnifiedTicketAttributeDefinition,
) -> list[DynamicFieldValueItem]:
    return _items_from_definition(definition, DynamicFieldValueItem)
