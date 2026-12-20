"""Validate every release before exposing any of its models to callers."""

from typing import Annotated, Self

from pydantic import Field, model_validator

from .domain import (
    AgentKind,
    CatalogModelType,
    HardwareCell,
    ModelDef,
    NonEmptyStr,
    ProfileId,
    ProviderDef,
    ProviderProfile,
    ReleaseSizeTier,
    ReleaseSpeedBand,
    SizeId,
    StrictModel,
    require_unique,
)


class CatalogRelease(StrictModel):
    version: Annotated[int, Field(ge=1)]
    released_at: NonEmptyStr
    providers: Annotated[tuple[ProviderDef, ...], Field(min_length=1)]
    size_tiers: Annotated[dict[SizeId, ReleaseSizeTier], Field(min_length=1)]
    speed_bands: Annotated[dict[ProfileId, ReleaseSpeedBand], Field(min_length=1)]
    cells: Annotated[tuple[HardwareCell, ...], Field(min_length=1)]
    agent_profiles: Annotated[dict[AgentKind, ProfileId], Field(min_length=1)]
    note: NonEmptyStr | None = None

    @model_validator(mode="after")
    def release_is_consistent(self) -> Self:
        require_unique((item.id for item in self.providers), label="provider ids")
        if sum(not item.is_cloud_provider for item in self.providers) != 1:
            raise ValueError("a release needs exactly one on-prem provider")
        require_unique(
            (tier.min_gb_ram for tier in self.size_tiers.values()), label="size tier memory bounds"
        )
        require_unique((band.min_tps for band in self.speed_bands.values()), label="speed band rates")
        require_unique(((cell.size, cell.speed) for cell in self.cells), label="size-speed cells")
        labels = {item.id: item.label for item in self.cells[0].profiles}
        missing = set(self.agent_profiles.values()) - labels.keys()
        if missing:
            raise ValueError(f"agent_profiles uses unknown profile ids: {sorted(missing)}")
        for cell in self.cells:
            if cell.size not in self.size_tiers or cell.speed not in self.speed_bands:
                raise ValueError(f"unknown cell size or speed: {cell.size}/{cell.speed}")
            if {item.id: item.label for item in cell.profiles} != labels:
                raise ValueError("profile ids and labels must match across cells")
            self._validate_choices(cell)
        return self

    def provider(self, provider_id: str) -> ProviderDef:
        for provider in self.providers:
            if provider.id == provider_id:
                return provider
        raise ValueError(f"Unknown provider {provider_id!r}")

    def model(self, provider_id: str, model_id: str) -> ModelDef:
        for model in self.provider(provider_id).models:
            if model.id == model_id:
                return model
        raise ValueError(f"Provider {provider_id!r} has no model {model_id!r}")

    def on_prem_provider(self) -> ProviderDef:
        return next(item for item in self.providers if not item.is_cloud_provider)

    def _chosen_model(self, provider_id: str, choice: ProviderProfile) -> ModelDef:
        model = self.model(provider_id, choice.model)
        if choice.thinking not in model.thinking_levels:
            raise ValueError(f"model {model.id!r} does not accept thinking {choice.thinking.value}")
        return model

    def _validate_choices(self, cell: HardwareCell) -> None:
        local = self.on_prem_provider().id
        weights: dict[str, float] = {}
        model_types: set[CatalogModelType] = set()
        for profile in cell.profiles:
            for provider_id, choice in profile.providers.items():
                model = self._chosen_model(provider_id, choice)
                model_types.add(model.type)
                if model.type is CatalogModelType.DECISION:
                    pinned = None if cell.decision is None else cell.decision.get(provider_id)
                    if pinned is None or pinned.model != choice.model:
                        raise ValueError("a decision profile must use the cell's decision model")
                if provider_id == local:
                    weights[model.tag] = model.vram_gb
        if len(model_types) > 1:
            raise ValueError("a cell cannot mix text and decision profiles")
        if cell.decision is not None:
            for provider_id, choice in cell.decision.items():
                model = self._chosen_model(provider_id, choice)
                if model.type is not CatalogModelType.DECISION:
                    raise ValueError(f"decision model {model.id!r} must have type decision")
                if provider_id == local:
                    weights[model.tag] = model.vram_gb
        total = sum(weights.values())
        budget = self.size_tiers[cell.size].min_gb_ram
        if total > budget:
            raise ValueError(
                f"cell {cell.size}/{cell.speed} on-prem weights use {total:g} GB > {budget:g} GB"
            )
