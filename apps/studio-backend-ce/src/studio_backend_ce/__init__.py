"""Configure classifiers, preview instructions and publish runtime snapshots."""

from otai_classification import Agent, Target
from otai_llm_catalog import CatalogLookup, LLMCatalog
from otai_prompts import NoVars, PromptCatalog, RenderedPrompt
from otai_ts_connector import CategoricalTicketAttribute, TicketAttribute, TicketAttributesService

from .domain import ClassificationDraft, Settings, catalog_options

__all__ = ["ClassificationDraft", "ClassificationStudio", "Settings"]


class ClassificationStudio:
    def __init__(self, models: LLMCatalog, prompts: PromptCatalog) -> None:
        self.models = models
        self.prompts = prompts

    async def destinations(
        self, target: Target, attributes: TicketAttributesService
    ) -> CategoricalTicketAttribute:
        definition = await attributes.get_definition(TicketAttribute(name=target.value))
        if not isinstance(definition, CategoricalTicketAttribute):
            raise ValueError("Classification requires a categorical ticket attribute")
        return definition

    def create(self, settings: Settings, definition: CategoricalTicketAttribute) -> ClassificationDraft:
        options = catalog_options(definition, previous=(), initial=True)
        return ClassificationDraft(version=1, settings=settings, options=options)

    def preview(self, target: Target) -> RenderedPrompt:
        return self.prompts.render(f"classify_{target}", NoVars())

    def publish(self, draft: ClassificationDraft) -> Agent:
        settings = draft.settings
        profiles = self.models.live.agent_kind_profiles
        profile = (
            profiles["queue_classification"]
            if settings.target is Target.QUEUE
            else profiles["priority_classification"]
        )
        lookup = CatalogLookup(model_id=settings.model_id, provider=settings.provider, profile_id=profile)
        return Agent(
            target=settings.target,
            version=draft.version,
            active=settings.active,
            triggers=settings.triggers,
            floor=settings.floor,
            extra_information=settings.extra_information,
            provider=lookup.provider,
            model=self.models.lookup(lookup),
            prompt=self.preview(settings.target),
            labels=tuple(o.label() for o in draft.options if o.enabled),
        )
