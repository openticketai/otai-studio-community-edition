# otai-ts-connector

Async Python 3.14+ client for OTOBO, Znuny and Zammad. Install from this
directory with `python -m pip install .`. This library does not run a server.

Call `build_ticket_system` with `BuildTicketSystemParams` containing `kind`,
`base_url` and `access_token`. Supply the token from your application's
secret store. Use the installation base URL, including any installation path.
OTOBO and Znuny require the `otai-api.pl/v1` REST endpoints and a bearer
token. The stock GenericInterface alone is insufficient. Zammad
uses `/api/v1` and a personal access token. Call `await service.aclose()`
when finished with a `ZammadTicketsystemService`.

`TicketSystemService` exposes `get_ticket`, `find_tickets`, `find_first_ticket`,
`create_ticket`, `update_ticket`, `add_note` and `test_connection`. Fetches
return `UnifiedTicket` objects. Send only the intended changes in a
`UnifiedTicketDraft`. Use `UnifiedEntity(name=...)` for portable queue and
priority writes. OTOBO and Znuny also resolve IDs through the attribute
catalogue. Zammad maps queues to groups. An update appends only the last
note in a draft. Use `add_note` for individual notes.

Use `service.attributes.list()` and `get_definition(TicketAttribute(name=...))`
to read native and custom fields. `service.faq` requires FAQ support on
OTOBO or Znuny. Zammad FAQ search returns no items; other FAQ operations
raise `UnsupportedTicketSystemCapabilityError`.

Register async `on_event(event)` listeners with `service.subscribe`. Create
`WebhookIngress` with `service.events` and a shared secret. **Verify the
incoming token with `ingress.verify()` and reject failures before calling
`await ingress.handle(payload)`**. The latter expects an `event_type` and a
`subject` with `kind` (`ticket` or `faq`) and string `id`. It dispatches one
event. For Zammad `ticket.update`, first use `map_zammad_ticket_update` with
the changed field names, then dispatch each mapped attribute separately.

Run `pytest`, `ruff check src tests`, `ruff format --check src tests` and
`mypy src` with the `dev` dependency group installed. Tests mock HTTP and
use synthetic records.

Adapted from otai-ts-connector 1.4 for Community Edition. See `LICENSE` and
`NOTICE` for Apache-2.0 terms and attribution.
