# Adapted for Community Edition from otai-ts-connector 1.4.
from otai_ts_connector.adapters.inbound.connection import (
    TicketSystemAuthType,
    TicketSystemConnectionConfig,
    TicketSystemConnectionSettings,
    TicketSystemType,
)
from otai_ts_connector.adapters.inbound.events import EventBus, WebhookIngress
from otai_ts_connector.adapters.inbound.factory import (
    BuildTicketSystemParams,
    build_ticket_system,
    create_ticket_system_client,
)
from otai_ts_connector.adapters.outbound.otrs_gi import (
    OtoboTicketSystemService,
    OtrsGiTSServiceParams,
    ZnunyTicketSystemService,
)
from otai_ts_connector.adapters.outbound.zammad import ZammadTicketsystemService, ZammadTSServiceParams
from otai_ts_connector.domain.base_model import StrictBaseModel
from otai_ts_connector.domain.catalog import (
    DynamicFieldItem,
    DynamicFieldValueItem,
    PriorityItem,
    QueueItem,
    ServiceItem,
    StateItem,
    TypeItem,
)
from otai_ts_connector.domain.errors import (
    TicketSystemObjectNotFoundError,
    UnsupportedTicketSystemCapabilityError,
)
from otai_ts_connector.domain.event_models import (
    TICKET_EVENT_TYPES,
    EventType,
    FAQChanged,
    TicketAttributeChanged,
    TicketCreated,
    TicketDeleted,
    TicketSystemEvent,
)
from otai_ts_connector.domain.ticket_attribute import TicketAttribute
from otai_ts_connector.domain.ticket_attribute_models import (
    CategoricalTicketAttribute,
    TextTicketAttribute,
    UnifiedAttributeValueOption,
    UnifiedTicketAttributeDefinition,
)
from otai_ts_connector.domain.ticket_event_map import (
    NOTES_ATTRIBUTE,
    TicketEventMapping,
    map_native_event,
    map_zammad_ticket_update,
)
from otai_ts_connector.domain.ticket_system_refs import (
    RelationToTicketSystemObject,
    TicketSystemObjectKind,
    TicketSystemObjectRef,
)
from otai_ts_connector.domain.unified_faq import (
    FaqLocaleTag,
    FaqUpdates,
    UnifiedFaqItem,
    UnifiedFaqMeta,
)
from otai_ts_connector.domain.unified_models import (
    TicketSearchCriteria,
    UnifiedAttachment,
    UnifiedEntity,
    UnifiedNote,
    UnifiedTicket,
    UnifiedTicketBase,
    UnifiedTicketDraft,
)
from otai_ts_connector.ports.inbound.event_listener import EventListener
from otai_ts_connector.ports.outbound.faq_service import FAQService
from otai_ts_connector.ports.outbound.ticket_attributes_service import TicketAttributesService
from otai_ts_connector.ports.outbound.ticket_system_service import TicketSystemService

__all__ = [
    "NOTES_ATTRIBUTE",
    "TICKET_EVENT_TYPES",
    "BuildTicketSystemParams",
    "CategoricalTicketAttribute",
    "DynamicFieldItem",
    "DynamicFieldValueItem",
    "EventBus",
    "EventListener",
    "EventType",
    "FAQChanged",
    "FAQService",
    "FaqLocaleTag",
    "FaqUpdates",
    "OtoboTicketSystemService",
    "OtrsGiTSServiceParams",
    "PriorityItem",
    "QueueItem",
    "RelationToTicketSystemObject",
    "ServiceItem",
    "StateItem",
    "StrictBaseModel",
    "TextTicketAttribute",
    "TicketAttribute",
    "TicketAttributeChanged",
    "TicketAttributesService",
    "TicketCreated",
    "TicketDeleted",
    "TicketEventMapping",
    "TicketSearchCriteria",
    "TicketSystemAuthType",
    "TicketSystemConnectionConfig",
    "TicketSystemConnectionSettings",
    "TicketSystemEvent",
    "TicketSystemObjectKind",
    "TicketSystemObjectNotFoundError",
    "TicketSystemObjectRef",
    "TicketSystemType",
    "TicketSystemService",
    "TypeItem",
    "UnifiedAttributeValueOption",
    "UnifiedAttachment",
    "UnifiedEntity",
    "UnifiedFaqItem",
    "UnifiedFaqMeta",
    "UnifiedNote",
    "UnifiedTicket",
    "UnifiedTicketAttributeDefinition",
    "UnifiedTicketBase",
    "UnifiedTicketDraft",
    "UnsupportedTicketSystemCapabilityError",
    "WebhookIngress",
    "ZammadTSServiceParams",
    "ZammadTicketsystemService",
    "ZnunyTicketSystemService",
    "build_ticket_system",
    "create_ticket_system_client",
    "map_native_event",
    "map_zammad_ticket_update",
]
