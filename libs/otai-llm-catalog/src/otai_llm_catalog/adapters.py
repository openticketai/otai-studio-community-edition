"""Read an explicit catalog path and resolve a configured classification model."""

from pathlib import Path
from typing import Self

import yaml
from pydantic import model_validator

from .catalog import LiveCatalog, LlmCatalogFile
from .domain import ReasoningEffort, StrictModel
from .ports import CatalogLookup, CatalogSourcePort, ResolvedCatalogModel


class YamlCatalogSource:
    def load_catalog(self, path: Path) -> LlmCatalogFile:
        with path.open(encoding="utf-8") as handle:
            return LlmCatalogFile.model_validate(yaml.safe_load(handle))


class LLMCatalog(StrictModel):
    path: Path
    live: LiveCatalog

    @classmethod
    def from_source(cls, path: Path, *, source: CatalogSourcePort) -> Self:
        return cls(path=path, live=source.load_catalog(path).live())

    @classmethod
    def from_path(cls, path: Path) -> Self:
        return cls.from_source(path.resolve(), source=YamlCatalogSource())

    @property
    def default_provider(self) -> str:
        return self.live.default_provider

    @model_validator(mode="after")
    def default_provider_must_exist(self) -> Self:
        if self.default_provider not in self.provider_ids():
            raise ValueError(f"Invalid default LLM provider: {self.default_provider!r}")
        return self

    def provider_ids(self) -> frozenset[str]:
        return frozenset(
            provider for cell in self.live.release.cells for provider in cell.profiles[0].providers
        )

    def lookup(self, request: CatalogLookup) -> ResolvedCatalogModel:
        cell = self.live.cell(request.model_id)
        profile = cell.profile(request.profile_id)
        choice = profile.providers.get(request.provider)
        if choice is None:
            raise ValueError(f"LLM profile {profile.id!r} is unavailable for provider {request.provider!r}")
        model = self.live.release.model(request.provider, choice.model)
        return ResolvedCatalogModel(tag=model.tag, reasoning=choice.thinking)

    def resolve_profile_model(self, model_id: str, profile_id: str, provider: str) -> str:
        return self.lookup(CatalogLookup(model_id=model_id, profile_id=profile_id, provider=provider)).tag

    def reasoning_for_profile(self, profile_id: str, model_id: str) -> ReasoningEffort:
        return self.live.reasoning_for(profile_id, model_id)
