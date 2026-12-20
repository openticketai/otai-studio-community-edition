"""Load versioned Markdown prompts and fragments with YAML frontmatter."""

import hashlib
import re
from pathlib import Path, PurePosixPath

import yaml

from .models import PromptError, PromptFile, PromptId

_FRONTMATTER = re.compile(r"\A---\r?\n(.*?)\r?\n---\r?\n(.*)\Z", re.DOTALL)
_ALLOWED_KEYS = frozenset({"id", "version"})


def load_all(prompts_dir: Path) -> list[PromptFile]:
    root = prompts_dir.resolve()
    if not root.is_dir():
        raise PromptError(f"prompts directory does not exist: {root}")
    paths = sorted(path for path in root.rglob("*.md") if path.is_file())
    if not paths:
        raise PromptError(f"no prompt files in {root}")
    return [_parse_file(root, path) for path in paths]


def _parse_file(root: Path, path: Path) -> PromptFile:
    relative = path.resolve().relative_to(root).as_posix()
    text = path.read_text(encoding="utf-8")
    match = _FRONTMATTER.match(text)
    if match is None:
        raise PromptError(f"{relative}: missing frontmatter")
    try:
        loaded = yaml.safe_load(match.group(1))
    except yaml.YAMLError as exc:
        raise PromptError(f"{relative}: malformed frontmatter") from exc
    if not isinstance(loaded, dict):
        raise PromptError(f"{relative}: frontmatter must be a mapping")
    unknown = set(loaded) - _ALLOWED_KEYS
    if unknown:
        names = ", ".join(sorted(str(key) for key in unknown))
        raise PromptError(f"{relative}: unknown frontmatter keys: {names}")
    version = loaded.get("version")
    if isinstance(version, bool) or not isinstance(version, int) or version < 1:
        raise PromptError(f"{relative}: version must be a positive integer")
    body = match.group(2).strip()
    if not body:
        raise PromptError(f"{relative}: empty body")
    return PromptFile(
        path=relative,
        id=_prompt_id(relative, loaded.get("id")),
        version=version,
        body=body,
        sha256=hashlib.sha256(text.encode()).hexdigest(),
    )


def _prompt_id(relative: str, raw: object) -> PromptId | None:
    if PurePosixPath(relative).name.startswith("_") or relative.startswith("shared/"):
        if raw is not None:
            raise PromptError(f"{relative}: fragments must not declare id")
        return None
    if not isinstance(raw, str) or not raw.strip():
        raise PromptError(f"{relative}: id is required")
    try:
        return PromptId(raw.strip())
    except ValueError as exc:
        raise PromptError(f"{relative}: unknown prompt id {raw.strip()!r}") from exc
