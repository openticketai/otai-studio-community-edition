"""Sandboxed in-memory rendering. Ticket text is data, never a template."""

import hashlib
from collections.abc import Mapping

from jinja2 import DictLoader, StrictUndefined, TemplateError
from jinja2.meta import find_referenced_templates, find_undeclared_variables
from jinja2.sandbox import SandboxedEnvironment

from .models import PromptError, PromptFile


class JinjaRenderer:
    def __init__(self, files: list[PromptFile]) -> None:
        self._files = {item.path: item for item in files}
        self._env = SandboxedEnvironment(
            loader=DictLoader({item.path: f"{item.body}\n" for item in files}),
            undefined=StrictUndefined,
            trim_blocks=True,
            lstrip_blocks=True,
            autoescape=False,
            auto_reload=False,
        )

    def render(self, prompt: PromptFile, variables: Mapping[str, object]) -> str:
        try:
            text = self._env.get_template(prompt.path).render(variables).strip()
        except TemplateError as exc:
            raise PromptError(f"{prompt.path}: {exc}") from exc
        if not text:
            raise PromptError(f"{prompt.path}: rendered empty")
        return text

    def validate_and_hash(self, prompt: PromptFile, fields: set[str]) -> str:
        """Check variables across all includes and parents before accepting a prompt."""
        pending = [prompt.path]
        seen: set[str] = set()
        names: set[str] = set()
        while pending:
            path = pending.pop()
            if path in seen:
                continue
            seen.add(path)
            try:
                parsed = self._env.parse(f"{self._files[path].body}\n", name=path)
                names.update(find_undeclared_variables(parsed))
                for name in find_referenced_templates(parsed):
                    if name is None:
                        raise PromptError(f"{path}: dynamic include or extends is not allowed")
                    if name not in self._files:
                        raise PromptError(f"{path}: missing template {name}")
                    pending.append(name)
            except TemplateError as exc:
                raise PromptError(f"{path}: {exc}") from exc
        if names != fields:
            raise PromptError(
                f"{prompt.path}: template variables {sorted(names)} != model fields {sorted(fields)}"
            )
        return closure_sha256([self._files[path] for path in seen])


def closure_sha256(files: list[PromptFile]) -> str:
    digest = hashlib.sha256()
    for item in sorted(files, key=lambda prompt: prompt.path):
        digest.update(item.path.encode())
        digest.update(b"\0")
        digest.update(item.sha256.encode())
        digest.update(b"\0")
    return digest.hexdigest()
