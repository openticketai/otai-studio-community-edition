# Adapted for Community Edition from otai-ts-connector 1.4.
from __future__ import annotations


class UnsupportedTicketSystemCapabilityError(RuntimeError):
    def __init__(self, capability: str, ticket_system_type: str) -> None:
        super().__init__(f"{ticket_system_type} does not support {capability}")
        self.capability = capability
        self.ticket_system_type = ticket_system_type


class TicketSystemObjectNotFoundError(LookupError):
    def __init__(self, kind: str, object_id: str) -> None:
        super().__init__(f"{kind} {object_id!r} was not found")
        self.kind = kind
        self.object_id = object_id
