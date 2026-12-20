"""Immutable configuration handed from Studio to the classification workflow."""

from enum import StrEnum
from typing import Annotated, Self

from otai_llm_catalog import ResolvedCatalogModel
from otai_prompts import RenderedPrompt
from pydantic import BaseModel, ConfigDict, Field, PositiveInt, StringConstraints, model_validator

type Text = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
type Floor = Annotated[float, Field(gt=0, le=1)]


class Target(StrEnum):
    QUEUE = "queue"
    PRIORITY = "priority"


class Trigger(StrEnum):
    CREATED = "ticket_created"
    NOTES = "notes"
    SUBJECT = "subject"
    QUEUE = "queue"
    PRIORITY = "priority"


class Label(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    external_id: Text
    name: Text
    description: str


class Policy(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    target: Target
    active: bool
    floor: Floor
    triggers: tuple[Trigger, ...]
    extra_information: str

    @model_validator(mode="after")
    def validate_triggers(self) -> Self:
        if Trigger(self.target.value) in self.triggers:
            raise ValueError("An agent cannot trigger on its own writeback")
        if len(set(self.triggers)) != len(self.triggers):
            raise ValueError("Duplicate trigger")
        return self


class Agent(Policy):
    version: PositiveInt
    provider: Text
    model: ResolvedCatalogModel
    prompt: RenderedPrompt
    labels: tuple[Label, ...]

    @model_validator(mode="after")
    def validate_configuration(self) -> Self:
        if self.prompt.ref.id != f"classify_{self.target}":
            raise ValueError("Prompt does not match the target")
        if self.active and not self.labels:
            raise ValueError("Active classification requires enabled labels")
        if len({item.external_id for item in self.labels}) != len(self.labels):
            raise ValueError("Duplicate destination ID")
        if len({item.name.casefold() for item in self.labels}) != len(self.labels):
            raise ValueError("Ambiguous destination name")
        return self
