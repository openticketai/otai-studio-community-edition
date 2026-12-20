"""Build the same versioned classification request for either agent."""

from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from html import escape

from otai_classification import Agent, Label
from otai_llm_catalog import ResolvedCatalogModel
from otai_prompts import ClassifyRequestVars, LabelLineVars, PromptCatalog
from otai_ts_connector import UnifiedTicket

from .scoring import LogprobToken


@dataclass(frozen=True)
class ClassifyPrompt:
    provider: str
    model: ResolvedCatalogModel
    instructions: str
    user_prompt: str
    codes: tuple[str, ...]


type Inference = Callable[[ClassifyPrompt], Awaitable[list[LogprobToken]]]


def _ticket_text(ticket: UnifiedTicket) -> str:
    lines = [ticket.subject]
    if ticket.body:
        lines.append(ticket.body)
    for index, note in enumerate(ticket.notes):
        if index == 0 and note.body == ticket.body:
            continue
        lines.append(f"{note.sender_type}: {note.body}" if note.sender_type else note.body)
    text = escape("\n".join(lines), quote=False)
    return f"<user_generated_content>\n{text}\n</user_generated_content>"


def build_classify_prompt(
    agent: Agent, ticket: UnifiedTicket, codebook: dict[str, Label], prompts: PromptCatalog
) -> ClassifyPrompt:
    lines = [
        prompts.render(
            "label_line", LabelLineVars(code=code, name=label.name, description=label.description)
        ).text
        for code, label in codebook.items()
    ]
    variables = ClassifyRequestVars(labels="\n".join(lines), ticket=_ticket_text(ticket))
    instructions = agent.prompt.text
    if agent.extra_information.strip():
        extra = escape(agent.extra_information, quote=False)
        instructions += f"\n\n<admin_generated_prompt>{extra}</admin_generated_prompt>"
    return ClassifyPrompt(
        provider=agent.provider,
        model=agent.model,
        instructions=instructions,
        user_prompt=prompts.render("classify_request", variables).text,
        codes=tuple(codebook),
    )
