# Acceptance tests

The [Midscene cases](e2e/cases/agents/) specify future UI behavior. They require
a web test runner and an isolated helpdesk fixture; neither is included yet.
Each URL must open a fresh synthetic ticket with the indicated permissions
and a deterministic classifier result. Never point these tests at live data.

- `QUEUE_ALLOWED_URL`: queue reviewer allowed to move from Inbox to Workplace.
- `QUEUE_RESTRICTED_URL`: same suggestion, no permission to move to Workplace.
- `PRIORITY_TIE_URL`: suggestion mode, higher priority preferred, High and Critical tied.
- `PRIORITY_FAILED_URL`: same settings, no valid classifier result.

Run the [classification integration tests](integration/test_classification.py)
with `uv run --all-packages pytest tests/integration` from the checkout root.
UI checks do not replace server-side permission or domain tests.
