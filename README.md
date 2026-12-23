# OTAI Studio Community Edition

Python components for queue and priority classification. The Studio backend
configures agents and loads prompts. Runtime consumes ticket events and applies
eligible predictions through the connector. Supply a model catalog and an
async inference callable returning label log probabilities.

OTOBO and Znuny packages live under
[integrations/ticketsystem/otobo_znuny](integrations/ticketsystem/otobo_znuny/README.md).
Install the downloaded REST-API first, then classification display, human
review, and admin configuration.

Use Python 3.14 and uv from the checkout root:

```sh
uv sync --all-packages --locked
uv run --all-packages pytest
```

See [the integration tests](tests/integration/test_classification.py) for a
synthetic example. Enable Git checks with Node.js installed:
`git config --local core.hooksPath .githooks`.

[Apache-2.0](LICENSE) · [Connector notices](libs/otai-ts-connector/NOTICE)
