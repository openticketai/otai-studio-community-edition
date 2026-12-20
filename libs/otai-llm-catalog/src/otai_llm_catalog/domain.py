"""Provider-owned models and the profile choices in one hardware cell."""

from collections import Counter
from collections.abc import Iterable
from enum import StrEnum
from typing import Annotated, Literal, Self

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator, model_validator

type NonEmptyStr = Annotated[str, StringConstraints(min_length=1, strip_whitespace=True)]
type ProfileId = Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_]*$")]
type SizeId = Annotated[str, StringConstraints(pattern=r"^[1-9][0-9]*gb$")]
type AgentKind = Literal["queue_classification", "priority_classification"]
type PositiveFloat = Annotated[float, Field(gt=0)]
type NonNegativeFloat = Annotated[float, Field(ge=0)]


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, str_strip_whitespace=True, allow_inf_nan=False)


class CatalogModelType(StrEnum):
    TEXT = "text"
    DECISION = "decision"


class ReasoningEffort(StrEnum):
    NONE = "none"
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    XHIGH = "xhigh"

    def think_enabled(self) -> bool:
        return self is not ReasoningEffort.NONE


def require_unique[T](values: Iterable[T], *, label: str) -> None:
    duplicates = [value for value, count in Counter(values).items() if count > 1]
    if duplicates:
        raise ValueError(f"{label} must be unique, duplicates: {duplicates}")


class ModelDef(StrictModel):
    id: ProfileId
    tag: NonEmptyStr
    name: NonEmptyStr
    type: CatalogModelType
    params_b: PositiveFloat
    active_params_b: PositiveFloat
    vram_gb: NonNegativeFloat
    thinking_levels: Annotated[tuple[ReasoningEffort, ...], Field(min_length=1)]
    quantization: NonEmptyStr | None = None

    @field_validator("thinking_levels")
    @classmethod
    def thinking_levels_are_unique(cls, value: tuple[ReasoningEffort, ...]) -> tuple[ReasoningEffort, ...]:
        require_unique(value, label="thinking_levels")
        return value


class ProviderDef(StrictModel):
    id: ProfileId
    label: NonEmptyStr
    is_cloud_provider: bool
    models: Annotated[tuple[ModelDef, ...], Field(min_length=1)]

    @model_validator(mode="after")
    def model_ids_and_tags_are_unique(self) -> Self:
        require_unique((item.id for item in self.models), label=f"provider {self.id} model ids")
        require_unique((item.tag for item in self.models), label=f"provider {self.id} tags")
        return self


class ProviderProfile(StrictModel):
    model: ProfileId
    thinking: ReasoningEffort


class CellProfile(StrictModel):
    id: ProfileId
    label: NonEmptyStr
    providers: Annotated[dict[ProfileId, ProviderProfile], Field(min_length=1)]

    @model_validator(mode="after")
    def one_thinking_level(self) -> Self:
        if len({choice.thinking for choice in self.providers.values()}) != 1:
            raise ValueError(f"profile {self.id!r} must use one thinking level for every provider")
        return self

    def thinking(self) -> ReasoningEffort:
        return next(iter(self.providers.values())).thinking


class ReleaseSizeTier(StrictModel):
    min_gb_ram: PositiveFloat
    note: NonEmptyStr


class ReleaseSpeedBand(StrictModel):
    min_tps: NonNegativeFloat


class HardwareCell(StrictModel):
    size: SizeId
    speed: ProfileId
    profiles: Annotated[tuple[CellProfile, ...], Field(min_length=1)]
    note: NonEmptyStr | None = None
    decision: Annotated[dict[ProfileId, ProviderProfile], Field(min_length=1)] | None = None

    @model_validator(mode="after")
    def consistent_profiles(self) -> Self:
        require_unique((item.id for item in self.profiles), label=f"cell {self.size}/{self.speed} profiles")
        providers = self.profiles[0].providers.keys()
        if any(profile.providers.keys() != providers for profile in self.profiles):
            raise ValueError(f"cell {self.size}/{self.speed} profiles must name the same providers")
        return self

    def profile(self, profile_id: str) -> CellProfile:
        for profile in self.profiles:
            if profile.id == profile_id:
                return profile
        raise ValueError(f"Unknown LLM profile {profile_id!r}")
