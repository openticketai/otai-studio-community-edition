"""Studio backend process configuration. Required values fail loudly when missing."""

from __future__ import annotations

import os
from pathlib import Path
from typing import NamedTuple

HOST = "0.0.0.0"
PORT = 8000
SERVICE = "studio-backend-ce"
VERSION = "0.1.0"


class StudioSettings(NamedTuple):
    api_credential: str
    database_path: Path
    host: str
    port: int
    version: str


def load_settings() -> StudioSettings:
    credential = os.environ["AI_STUDIO_STUDIO_API_TOKEN"].strip()
    if not credential:
        raise ValueError("AI_STUDIO_STUDIO_API_TOKEN is missing")
    database = os.environ["AI_STUDIO_DATABASE_PATH"].strip()
    if not database:
        raise ValueError("AI_STUDIO_DATABASE_PATH is missing")
    return StudioSettings(
        api_credential=credential,
        database_path=Path(database),
        host=HOST,
        port=PORT,
        version=VERSION,
    )
