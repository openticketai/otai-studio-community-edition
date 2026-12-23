"""Store accepted ticket events in SQLite before Runtime answers."""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path

from otai_ts_connector import TicketSystemEvent


class EventInbox:
    def __init__(self, path: Path) -> None:
        self.path = path
        path.parent.mkdir(parents=True, exist_ok=True)
        with self._connect() as connection:
            connection.execute(
                "CREATE TABLE IF NOT EXISTS events (event_id TEXT PRIMARY KEY, payload TEXT NOT NULL)"
            )

    def store(self, event_id: str, event: TicketSystemEvent) -> bool:
        """Insert the event. Return False when this id was already stored."""
        payload = json.dumps({"event_type": event.event_type.value, "id": event.subject.id})
        with self._connect() as connection:
            try:
                connection.execute(
                    "INSERT INTO events (event_id, payload) VALUES (?, ?)",
                    (event_id, payload),
                )
            except sqlite3.IntegrityError:
                return False
        return True

    def _connect(self) -> sqlite3.Connection:
        connection = sqlite3.connect(self.path)
        connection.execute("PRAGMA journal_mode=WAL")
        return connection
