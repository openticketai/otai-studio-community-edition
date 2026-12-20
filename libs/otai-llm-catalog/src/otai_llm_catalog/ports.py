"""Typed lookup and document loading contracts."""

from pathlib import Path
from typing import Protocol, runtime_checkable

from pydantic import field_validator

from .catalog import LlmCatalogFile
from .domain import NonEmptyStr, ProfileId, ReasoningEffort, StrictModel


class CatalogLookup(StrictModel):
    model_id: NonEmptyStr
    provider: NonEmptyStr
    profile_id: ProfileId

    @field_validator("provider")
    @classmethod
    def lower_provider(cls, value: str) -> str:
        return value.lower()


class ResolvedCatalogModel(StrictModel):
    tag: NonEmptyStr
    reasoning: ReasoningEffort


@runtime_checkable
class LlmCatalogLookupPort(Protocol):
    @property
    def default_provider(self) -> str: ...

    def lookup(self, request: CatalogLookup) -> ResolvedCatalogModel: ...

    def provider_ids(self) -> frozenset[str]: ...

    def resolve_profile_model(self, model_id: str, profile_id: str, provider: str) -> str: ...

    def reasoning_for_profile(self, profile_id: str, model_id: str) -> ReasoningEffort: ...


@runtime_checkable
class CatalogSourcePort(Protocol):
    def load_catalog(self, path: Path) -> LlmCatalogFile: ...
