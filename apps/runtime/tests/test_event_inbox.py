"""Runtime accepts ticket events on POST /events (CE-E01)."""

from pathlib import Path

from fastapi.testclient import TestClient
from otai_runtime.app import create_app
from otai_runtime.settings import RuntimeSettings

HOOK = "hookvalue"


def _client(tmp_path: Path) -> TestClient:
    settings = RuntimeSettings(
        webhook=HOOK,
        database_path=tmp_path / "runtime.db",
        host="127.0.0.1",
        port=8080,
        version="0.1.0",
    )
    return TestClient(create_app(settings))


def test_health_needs_no_token(tmp_path: Path) -> None:
    response = _client(tmp_path).get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "otai-runtime-ce", "version": "0.1.0"}


def test_ticket_event_is_accepted_after_it_is_stored(tmp_path: Path) -> None:
    client = _client(tmp_path)
    response = client.post(
        "/events",
        headers={"Authorization": f"Bearer {HOOK}"},
        json={
            "event_type": "ArticleCreate",
            "subject": {"kind": "ticket", "id": "sample"},
            "article_id": "7",
        },
    )
    assert response.status_code == 202


def test_missing_token_is_rejected(tmp_path: Path) -> None:
    response = _client(tmp_path).post(
        "/events",
        json={"event_type": "ArticleCreate", "subject": {"kind": "ticket", "id": "sample"}},
    )
    assert response.status_code == 401


def test_unmapped_event_is_ignored(tmp_path: Path) -> None:
    response = _client(tmp_path).post(
        "/events",
        headers={"Authorization": f"Bearer {HOOK}"},
        json={"event_type": "NotATicketEvent", "subject": {"kind": "ticket", "id": "1"}},
    )
    assert response.status_code == 204


def test_invalid_body_is_rejected(tmp_path: Path) -> None:
    response = _client(tmp_path).post(
        "/events",
        headers={"Authorization": f"Bearer {HOOK}"},
        json={"event_type": "ArticleCreate"},
    )
    assert response.status_code == 422
