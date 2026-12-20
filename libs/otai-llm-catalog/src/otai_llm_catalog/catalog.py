"""Project a versioned document into the numeric cell references used by agents."""

from functools import cached_property
from typing import Annotated, Self

from pydantic import Field, model_validator

from .domain import AgentKind, HardwareCell, ProfileId, ReasoningEffort, StrictModel, require_unique
from .release import CatalogRelease


class LiveCatalog(StrictModel):
    release: CatalogRelease

    @property
    def version(self) -> int:
        return self.release.version

    @property
    def default_provider(self) -> str:
        return self.release.on_prem_provider().id

    @property
    def agent_kind_profiles(self) -> dict[AgentKind, ProfileId]:
        return dict(self.release.agent_profiles)

    @cached_property
    def _cells(self) -> dict[str, HardwareCell]:
        # Size indexes follow declaration order so appending a tier preserves existing ids.
        sizes = {name: index for index, name in enumerate(self.release.size_tiers)}
        bands = self.release.speed_bands
        speeds = {name: index for index, name in enumerate(sorted(bands, key=lambda key: bands[key].min_tps))}
        return {f"{sizes[cell.size]}-{speeds[cell.speed]}": cell for cell in self.release.cells}

    def cell(self, cell_id: str) -> HardwareCell:
        key = cell_id.strip()
        if key.isdecimal():
            key = f"{key}-0"
        if key not in self._cells:
            raise ValueError(f"Unknown LLM cell {key!r}")
        return self._cells[key]

    def reasoning_for(self, profile_id: str, cell_id: str) -> ReasoningEffort:
        return self.cell(cell_id).profile(profile_id.strip()).thinking()

    def providers_for(self, cell_id: str, profile_id: str) -> dict[str, str]:
        profile = self.cell(cell_id).profile(profile_id)
        return {key: self.release.model(key, choice.model).tag for key, choice in profile.providers.items()}


class LlmCatalogFile(StrictModel):
    releases: Annotated[tuple[CatalogRelease, ...], Field(min_length=1)]

    @model_validator(mode="after")
    def version_numbers_must_be_unique(self) -> Self:
        require_unique((item.version for item in self.releases), label="catalog releases")
        return self

    def latest(self) -> CatalogRelease:
        return max(self.releases, key=lambda item: item.version)

    def release(self, version: int) -> CatalogRelease:
        for item in self.releases:
            if item.version == version:
                return item
        raise ValueError(f"Unknown LLM catalog version {version}")

    def live(self) -> LiveCatalog:
        return LiveCatalog(release=self.latest())

    def slice(self, version: int) -> LiveCatalog:
        return LiveCatalog(release=self.release(version))
