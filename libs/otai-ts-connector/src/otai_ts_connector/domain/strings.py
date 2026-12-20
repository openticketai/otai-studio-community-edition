"""Stripped string aliases and coercion for wire/dict values."""

from __future__ import annotations

from typing import Annotated

from pydantic import StringConstraints, TypeAdapter

type StripStr = Annotated[str, StringConstraints(strip_whitespace=True)]
type NonEmptyStr = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]

_strip_adapter = TypeAdapter(StripStr)


def coerce_strip_str(value: object) -> str:
    """Coerce arbitrary wire/dict values to a Pydantic-stripped string."""
    if value is None:
        return _strip_adapter.validate_python("")
    return _strip_adapter.validate_python(value)


def optional_nonempty(value: str | None) -> str | None:
    if value is None:
        return None
    stripped = value.strip()
    return stripped or None
