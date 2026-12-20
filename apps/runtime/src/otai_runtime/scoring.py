"""Map model log probabilities back to enabled ticket-system destinations."""

import math
from dataclasses import dataclass
from typing import Annotated

from otai_classification import Label
from pydantic import BaseModel, ConfigDict, Field


class LogprobToken(BaseModel):
    model_config = ConfigDict(frozen=True, allow_inf_nan=False)
    token: str
    logprob: Annotated[float, Field(le=0)]


@dataclass(frozen=True)
class Prediction:
    label: Label
    confidence: float


def label_code(index: int) -> str:
    """A through Z, then AA, AB, ... in catalog order."""
    if index < 0:
        raise ValueError("Negative label index")
    code = ""
    while index >= 0:
        index, digit = divmod(index, 26)
        code = chr(ord("A") + digit) + code
        index -= 1
    return code


def classify(codebook: dict[str, Label], tokens: list[LogprobToken]) -> Prediction:
    scores: dict[str, float] = {}
    for item in tokens:
        code = item.token.strip().upper()
        if code in codebook and (code not in scores or item.logprob > scores[code]):
            scores[code] = item.logprob
    if not scores:
        raise ValueError("Model returned no recognized label code")
    winner = max(scores, key=scores.__getitem__)
    peak = scores[winner]
    # Top-k providers omit some alternatives. Keep them below the weakest observed token.
    missing = min(item.logprob for item in tokens) - 1.0
    total = math.fsum(math.exp(scores.get(code, missing) - peak) for code in codebook)
    return Prediction(codebook[winner], 1.0 / total)
