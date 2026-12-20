"""Prompt documents, exact template identities and their accepted input shapes."""

from collections.abc import Mapping
from enum import StrEnum
from typing import Annotated

from pydantic import BaseModel, ConfigDict, PositiveInt, StringConstraints

type NonEmptyStr = Annotated[str, StringConstraints(min_length=1, strip_whitespace=True)]
type Sha256Hex = Annotated[str, StringConstraints(pattern=r"^[0-9a-f]{64}$")]


class PromptError(ValueError):
    """A prompt file, id or template is invalid."""


class PromptId(StrEnum):
    CLASSIFY_QUEUE = "classify_queue"
    CLASSIFY_PRIORITY = "classify_priority"
    CLASSIFY_REQUEST = "classify_request"
    LABEL_LINE = "label_line"


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, str_strip_whitespace=True)


class PromptFile(StrictModel):
    path: NonEmptyStr
    id: PromptId | None
    version: PositiveInt
    body: NonEmptyStr
    sha256: Sha256Hex


class PromptRef(StrictModel):
    id: PromptId
    version: PositiveInt
    sha256: Sha256Hex


class RenderedPrompt(StrictModel):
    text: NonEmptyStr
    ref: PromptRef

    @property
    def version(self) -> int:
        return self.ref.version


class NoVars(StrictModel):
    """The system prompt has no substitutions."""


class ClassifyRequestVars(StrictModel):
    labels: str
    ticket: str


class LabelLineVars(StrictModel):
    code: NonEmptyStr
    name: NonEmptyStr
    description: str


type PromptVariables = NoVars | ClassifyRequestVars | LabelLineVars

VARIABLES: Mapping[PromptId, type[PromptVariables]] = {
    PromptId.CLASSIFY_QUEUE: NoVars,
    PromptId.CLASSIFY_PRIORITY: NoVars,
    PromptId.CLASSIFY_REQUEST: ClassifyRequestVars,
    PromptId.LABEL_LINE: LabelLineVars,
}
