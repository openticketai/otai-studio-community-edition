"""Studio backend exposes GET /health without a token (CE-S01)."""

from pathlib import Path

from fastapi.testclient import TestClient
from studio_backend_ce.app import create_app
from studio_backend_ce.settings import StudioSettings


def test_health_needs_no_token(tmp_path: Path) -> None:
    settings = StudioSettings(
        api_credential="studio",
        database_path=tmp_path / "studio.db",
        host="127.0.0.1",
        port=8000,
        version="0.1.0",
    )
    response = TestClient(create_app(settings)).get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "studio-backend-ce", "version": "0.1.0"}
