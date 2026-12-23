"""Runtime process configuration. Required values fail loudly when missing."""

from __future__ import annotations

import os
from pathlib import Path
from typing import NamedTuple

HOST = "0.0.0.0"
PORT = 8080
SERVICE = "otai-runtime-ce"
VERSION = "0.1.0"


class RuntimeSettings(NamedTuple):
    webhook: str
    database_path: Path
    host: str
    port: int
    version: str


def load_settings() -> RuntimeSettings:
    webhook = os.environ["AI_STUDIO_WEBHOOK_TOKEN"].strip()
    if not webhook:
        raise ValueError("AI_STUDIO_WEBHOOK_TOKEN is missing")
    database = os.environ["AI_STUDIO_DATABASE_PATH"].strip()
    if not database:
        raise ValueError("AI_STUDIO_DATABASE_PATH is missing")
    return RuntimeSettings(
        webhook=webhook,
        database_path=Path(database),
        host=HOST,
        port=PORT,
        version=VERSION,
    )
