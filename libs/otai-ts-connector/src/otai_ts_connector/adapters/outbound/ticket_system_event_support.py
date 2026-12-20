from otai_ts_connector.adapters.inbound.events import EventBus
from otai_ts_connector.domain.event_models import EventType
from otai_ts_connector.ports.inbound.event_listener import EventListener
from otai_ts_connector.ports.inbound.event_sink import TicketSystemEventSink


class TicketSystemEventSupport:
    def __init__(self) -> None:
        self.events: TicketSystemEventSink = EventBus()

    def subscribe(self, event_type: EventType, listener: EventListener) -> None:
        self.events.subscribe(event_type, listener)
