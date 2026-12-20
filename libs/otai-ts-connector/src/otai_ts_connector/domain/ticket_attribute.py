from __future__ import annotations

from otai_ts_connector.domain.base_model import StrictBaseModel

NATIVE_TICKET_ATTRIBUTE_NAMES: frozenset[str] = frozenset({"queue", "state", "priority", "service", "type"})
NATIVE_TICKET_ATTRIBUTE_ORDER: tuple[str, ...] = (
    "queue",
    "state",
    "priority",
    "service",
    "type",
)


class TicketAttribute(StrictBaseModel):
    name: str

    @property
    def is_native(self) -> bool:
        return self.name in NATIVE_TICKET_ATTRIBUTE_NAMES
