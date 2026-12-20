# otai-llm-catalog

Resolve a queue or priority classifier's model reference to a provider tag and
reasoning effort. The library reads a caller-supplied YAML file. It does not
contact providers or bundle a production catalog.

Install with `python -m pip install .` on Python 3.14 or later. From this
directory, try the [synthetic catalog](tests/fixtures/catalog.yaml):

```python
from pathlib import Path
from otai_llm_catalog import CatalogLookup, LLMCatalog

catalog = LLMCatalog.from_path(Path("tests/fixtures/catalog.yaml"))
choice = CatalogLookup(
    model_id="0-0",
    provider="local",
    profile_id=catalog.live.agent_kind_profiles["queue_classification"],
)
resolved = catalog.lookup(choice)
assert resolved.tag == "synthetic:standard"
assert resolved.reasoning.value == "low"
```

Use `priority_classification` for the priority profile, or pass an explicit
profile ID. `model_id` is a cell reference, not a provider tag. The first
number indexes size tiers in declaration order; the second indexes speed
bands in ascending throughput order. A bare size index selects speed `0`.

Each release declares one local provider and optionally hosted providers.
Profiles select provider-owned models and a supported thinking level. A
profile's thinking level must agree across its providers. Only distinct
local weights count towards a cell's memory budget. A decision binding is
validated separately; `lookup` resolves the requested profile, never an
implicit alternative.

The highest version is active. Use `YamlCatalogSource().load_catalog(path)`
and `document.slice(version)` to inspect a specific release. Invalid release
data fails validation at load time. Unknown cells, profiles and unavailable
providers raise `ValueError`. Reload the file to pick up edits.

License: [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).
