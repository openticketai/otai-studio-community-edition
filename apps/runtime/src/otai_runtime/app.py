"""HTTP transport for Community Edition Runtime."""

from __future__ import annotations

import hmac
import uuid

from fastapi import FastAPI, Header, HTTPException, Request, Response
from otai_ts_connector.adapters.inbound.events.ingress import event_from_payload

from .inbox import EventInbox
from .settings import SERVICE, RuntimeSettings


def create_app(settings: RuntimeSettings) -> FastAPI:
    inbox = EventInbox(settings.database_path)
    app = FastAPI()

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok", "service": SERVICE, "version": settings.version}

    @app.post("/events")
    async def events(
        request: Request,
        response: Response,
        authorization: str | None = Header(default=None),
        x_otai_event_id: str | None = Header(default=None),
    ) -> Response:
        presented = _bearer(authorization)
        if presented is None or not hmac.compare_digest(settings.webhook, presented):
            raise HTTPException(
                status_code=401, detail={"code": "unauthorized", "message": "invalid credential"}
            )
        try:
            payload = await request.json()
        except ValueError as exc:
            raise HTTPException(
                status_code=422, detail={"code": "unprocessable", "message": "body is not JSON"}
            ) from exc
        if not isinstance(payload, dict):
            raise HTTPException(
                status_code=422, detail={"code": "unprocessable", "message": "body must be an object"}
            )
        if "event_type" not in payload or "subject" not in payload:
            raise HTTPException(
                status_code=422, detail={"code": "unprocessable", "message": "body is not a ticket event"}
            )
        try:
            event = event_from_payload(payload)
        except KeyError, TypeError, ValueError:
            response.status_code = 204
            return response
        event_id = (
            x_otai_event_id.strip() if x_otai_event_id and x_otai_event_id.strip() else str(uuid.uuid4())
        )
        inbox.store(event_id, event)
        response.status_code = 202
        return response

    return app


def _bearer(authorization: str | None) -> str | None:
    if authorization is None:
        return None
    scheme, _, value = authorization.partition(" ")
    if scheme.lower() != "bearer" or not value.strip():
        return None
    return value.strip()
