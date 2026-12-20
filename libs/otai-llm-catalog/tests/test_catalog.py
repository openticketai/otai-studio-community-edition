from pathlib import Path

import pytest
from pydantic import ValidationError

from otai_llm_catalog import (
    CatalogLookup,
    CatalogSourcePort,
    LLMCatalog,
    LlmCatalogLookupPort,
    ReasoningEffort,
    ResolvedCatalogModel,
    YamlCatalogSource,
)

FIXTURE = Path(__file__).parent / "fixtures" / "catalog.yaml"


def test_classification_profiles_resolve_provider_specific_tags() -> None:
    source = YamlCatalogSource()
    assert isinstance(source, CatalogSourcePort)
    catalog = LLMCatalog.from_source(FIXTURE, source=source)
    assert isinstance(catalog, LlmCatalogLookupPort)
    assert catalog.provider_ids() == {"local", "hosted"}
    assert catalog.default_provider == "local"
    profiles = catalog.live.agent_kind_profiles
    queue = CatalogLookup(model_id="0-0", provider=" Local ", profile_id=profiles["queue_classification"])
    priority = CatalogLookup(model_id="0", provider="local", profile_id=profiles["priority_classification"])
    assert catalog.lookup(queue) == ResolvedCatalogModel(
        tag="synthetic:standard", reasoning=ReasoningEffort.LOW
    )
    assert catalog.lookup(priority) == ResolvedCatalogModel(
        tag="synthetic:small", reasoning=ReasoningEffort.NONE
    )
    assert catalog.resolve_profile_model("0-0", "quality", "hosted") == "synthetic/remote"
    assert catalog.reasoning_for_profile("fast", "0-0") is ReasoningEffort.NONE


def test_local_only_installation(tmp_path: Path) -> None:
    text = FIXTURE.read_text(encoding="utf-8")
    start = text.index("      - id: hosted")
    local_only = text[:start] + text[text.index("    size_tiers:") :]
    path = tmp_path / "local.yaml"
    path.write_text(
        "\n".join(line for line in local_only.splitlines() if "hosted:" not in line), encoding="utf-8"
    )
    assert LLMCatalog.from_path(path).provider_ids() == {"local"}


def test_latest_release_by_version_and_explicit_slice(tmp_path: Path) -> None:
    text = FIXTURE.read_text(encoding="utf-8")
    newer = (
        text.removeprefix("releases:\n")
        .replace("version: 1", "version: 2")
        .replace("synthetic:small", "new:small")
    )
    path = tmp_path / "versions.yaml"
    path.write_text(text + newer, encoding="utf-8")
    document = YamlCatalogSource().load_catalog(path)
    assert document.slice(1).providers_for("0-0", "fast")["local"] == "synthetic:small"
    assert LLMCatalog.from_path(path).resolve_profile_model("0-0", "fast", "local") == "new:small"
    with pytest.raises(ValueError, match="version"):
        document.slice(3)


@pytest.mark.parametrize(
    ("model_id", "profile", "provider", "message"),
    [
        ("1-0", "quality", "local", "cell"),
        ("synthetic:small", "fast", "local", "cell"),
        ("0-0", "unknown", "local", "profile"),
        ("0-0", "quality", "other", "provider"),
        ("0-0", "quality", " ", "provider"),
    ],
)
def test_invalid_lookup_never_substitutes_another_model(
    model_id: str, profile: str, provider: str, message: str
) -> None:
    catalog = LLMCatalog.from_path(FIXTURE)
    with pytest.raises(ValueError, match=message):
        catalog.resolve_profile_model(model_id, profile, provider)


@pytest.mark.parametrize(
    ("original", "replacement", "message"),
    [
        ("model: small", "model: unknown", "model"),
        ("model: small, thinking: none", "model: small, thinking: low", "thinking"),
        ("hosted: {model: standard", "hosted: {model: small", "model"),
        ("priority_classification: fast", "priority_classification: missing", "profile"),
        ("id: fast", "id: quality", "unique"),
        ("speed: slow", "speed: unknown", "speed"),
        ("vram_gb: 3", "vram_gb: 8", "GB"),
        ("type: text", "type: decision", "decision"),
    ],
)
def test_invalid_release_fails_at_load(tmp_path: Path, original: str, replacement: str, message: str) -> None:
    path = tmp_path / "invalid.yaml"
    path.write_text(FIXTURE.read_text(encoding="utf-8").replace(original, replacement), encoding="utf-8")
    with pytest.raises(ValidationError, match=message):
        LLMCatalog.from_path(path)


def test_missing_or_empty_catalog_fails(tmp_path: Path) -> None:
    path = tmp_path / "empty.yaml"
    with pytest.raises(FileNotFoundError):
        LLMCatalog.from_path(path)
    path.touch()
    with pytest.raises(ValidationError):
        LLMCatalog.from_path(path)
