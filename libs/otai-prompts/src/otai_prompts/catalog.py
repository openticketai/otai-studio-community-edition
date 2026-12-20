"""Load and validate a prompt directory once for preview and classification."""

from importlib import resources
from pathlib import Path
from typing import Self

from .jinja_renderer import JinjaRenderer
from .markdown_source import load_all
from .models import VARIABLES, PromptError, PromptFile, PromptId, PromptRef, PromptVariables, RenderedPrompt


class PromptCatalog:
    def __init__(self, files: list[PromptFile]) -> None:
        self._renderer = JinjaRenderer(files)
        self._by_id = _index_ids(files)
        self._refs = {
            key: PromptRef(
                id=key,
                version=prompt.version,
                sha256=self._renderer.validate_and_hash(prompt, set(VARIABLES[key].model_fields)),
            )
            for key, prompt in self._by_id.items()
        }

    @classmethod
    def bundled(cls) -> Self:
        with resources.as_file(resources.files("otai_prompts").joinpath("prompts")) as root:
            return cls.from_dir(root)

    @classmethod
    def from_dir(cls, prompts_dir: Path) -> Self:
        return cls(load_all(prompts_dir))

    def render(self, prompt_id: str, variables: PromptVariables) -> RenderedPrompt:
        try:
            key = PromptId(prompt_id)
        except ValueError as exc:
            raise PromptError(f"unknown prompt id {prompt_id!r}") from exc
        expected = VARIABLES[key]
        if type(variables) is not expected:
            raise TypeError(f"{key}: expected {expected.__name__}, got {type(variables).__name__}")
        text = self._renderer.render(self._by_id[key], variables.model_dump())
        return RenderedPrompt(text=text, ref=self._refs[key])


def _index_ids(files: list[PromptFile]) -> dict[PromptId, PromptFile]:
    found: dict[PromptId, PromptFile] = {}
    for item in files:
        if item.id is None:
            continue
        previous = found.get(item.id)
        if previous is not None:
            raise PromptError(f"duplicate prompt id {item.id}: {previous.path} and {item.path}")
        found[item.id] = item
    missing = set(PromptId) - set(found)
    if missing:
        raise PromptError(f"prompt id has no file: {', '.join(sorted(missing))}")
    return found
