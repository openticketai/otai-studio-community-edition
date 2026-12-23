"""HTTP transport for the Community Edition Studio backend."""

from __future__ import annotations

from fastapi import FastAPI

from .settings import SERVICE, StudioSettings


def create_app(settings: StudioSettings) -> FastAPI:
    settings.database_path.parent.mkdir(parents=True, exist_ok=True)
    app = FastAPI()

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok", "service": SERVICE, "version": settings.version}

    return app
