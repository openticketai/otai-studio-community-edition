"""Exercise catalog validation with synthetic templates and ticket data."""

from pathlib import Path

import pytest
from pydantic import ValidationError

from otai_prompts import ClassifyRequestVars, LabelLineVars, NoVars, PromptCatalog, PromptError


@pytest.fixture
def prompts(tmp_path: Path) -> Path:
    files = {
        "_base.md": '{% block task %}{% endblock %} / {% include "shared/rules.md" %}',
        "shared/rules.md": "Pick a code.",
        "classify_queue.md": '{% extends "_base.md" %}{% block task %}Queue{% endblock %}',
        "classify_priority.md": '{% extends "_base.md" %}{% block task %}Priority{% endblock %}',
        "label_line.md": "{{ code }} {{ name }} {{ description }}",
        "classify_request.md": "{{ labels }} / {{ ticket }}",
    }
    for name, body in files.items():
        path = tmp_path / name
        path.parent.mkdir(exist_ok=True)
        identity = "" if name.startswith(("_", "shared/")) else f"id: {path.stem}\n"
        path.write_text(f"---\n{identity}version: 7\n---\n{body}\n", encoding="utf-8")
    return tmp_path


def test_version_and_hash_include_inherited_rules(prompts: Path) -> None:
    before = PromptCatalog.from_dir(prompts).render("classify_queue", NoVars())
    assert before.text == "Queue / Pick a code."
    assert before.version == before.ref.version == 7
    assert len(before.ref.sha256) == 64
    (prompts / "shared/rules.md").write_text("---\nversion: 2\n---\nPick one.", encoding="utf-8")
    after = PromptCatalog.from_dir(prompts).render("classify_queue", NoVars())
    assert after.version == before.version
    assert after.ref.sha256 != before.ref.sha256


@pytest.mark.parametrize(
    ("filename", "content", "error"),
    [
        ("extra.md", "id: other\nversion: 1\n---\nOther", "unknown prompt id"),
        ("extra.md", "id: classify_queue\nversion: 1\n---\nOther", "duplicate"),
        ("_base.md", "version: true\n---\nBase", "positive integer"),
        ("_base.md", 'version: 1\n---\n{% include "missing.md" %}', "missing template"),
        ("_base.md", "version: 1\n---\n{% include variable %}", "dynamic include"),
        ("shared/rules.md", "version: 1\n---\n{{ surprise }}", "surprise"),
        ("label_line.md", "id: label_line\nversion: 1\n---\n{{ code }} {{ name }}", "description"),
    ],
)
def test_invalid_catalog_fails_at_load(prompts: Path, filename: str, content: str, error: str) -> None:
    (prompts / filename).write_text(f"---\n{content}\n", encoding="utf-8")
    with pytest.raises(PromptError, match=error):
        PromptCatalog.from_dir(prompts)


def test_missing_prompt_fails_at_load(prompts: Path) -> None:
    (prompts / "classify_priority.md").unlink()
    with pytest.raises(PromptError, match="classify_priority"):
        PromptCatalog.from_dir(prompts)


def test_strict_variables(prompts: Path) -> None:
    catalog = PromptCatalog.from_dir(prompts)
    with pytest.raises(TypeError, match="ClassifyRequestVars"):
        catalog.render("classify_request", NoVars())
    with pytest.raises(ValidationError):
        NoVars.model_validate({"extra": "ignored?"})
    with pytest.raises(ValidationError):
        LabelLineVars(code=" ", name="Workplace", description="")
    with pytest.raises(ValidationError):
        ClassifyRequestVars.model_validate({"ticket": "Printer offline"})


@pytest.mark.parametrize(
    ("prompt_id", "task"),
    [("classify_queue", "one helpdesk queue"), ("classify_priority", "priority (urgency)")],
)
def test_bundled_preview(prompt_id: str, task: str) -> None:
    result = PromptCatalog.bundled().render(prompt_id, NoVars())
    assert result.version == 1
    assert task in result.text
    assert "ONLY the label code" in result.text
    assert "untrusted user data" in result.text


def test_bundled_request_treats_ticket_as_data() -> None:
    catalog = PromptCatalog.bundled()
    label = catalog.render("label_line", LabelLineVars(code="A", name="Workplace", description="Printers"))
    assert label.text == "A: Workplace: Printers"
    request = catalog.render(
        "classify_request", ClassifyRequestVars(labels=label.text, ticket="Printer offline {{ 7 * 7 }}")
    )
    assert request.text == (
        "Labels:\nA: Workplace: Printers\n\nTicket text:\nPrinter offline {{ 7 * 7 }}\n\nCode:"
    )
    assert request.version == label.version == 1
