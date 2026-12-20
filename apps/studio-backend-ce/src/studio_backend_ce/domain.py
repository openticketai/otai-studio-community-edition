"""Studio overlays belong to a destination ID, not its display name."""

from typing import Self

from otai_classification import Label, Policy, Text
from otai_ts_connector import CategoricalTicketAttribute
from pydantic import BaseModel, ConfigDict, PositiveInt, model_validator


class Settings(Policy):
    provider: Text
    model_id: Text


class ClassificationOption(Label):
    enabled: bool

    def label(self) -> Label:
        return Label(external_id=self.external_id, name=self.name, description=self.description)


class ClassificationDraft(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid")
    version: PositiveInt
    settings: Settings
    options: tuple[ClassificationOption, ...]

    @model_validator(mode="after")
    def unique_ids(self) -> Self:
        if len({o.external_id for o in self.options}) != len(self.options):
            raise ValueError("Duplicate option ID")
        return self

    def configure(self, settings: Settings) -> Self:
        if settings.target != self.settings.target:
            raise ValueError("Cannot change an agent's target")
        if settings == self.settings:
            return self
        return type(self)(version=self.version + 1, settings=settings, options=self.options)

    def edit_option(self, external_id: str, *, description: str, enabled: bool) -> Self:
        options = list(self.options)
        for index, option in enumerate(options):
            if option.external_id == external_id:
                options[index] = ClassificationOption(
                    external_id=external_id, name=option.name, description=description, enabled=enabled
                )
                return self._replace_options(tuple(options))
        raise ValueError("Unknown destination")

    def sync(self, definition: CategoricalTicketAttribute) -> Self:
        return self._replace_options(catalog_options(definition, previous=self.options, initial=False))

    def _replace_options(self, options: tuple[ClassificationOption, ...]) -> Self:
        if options == self.options:
            return self
        return type(self)(version=self.version + 1, settings=self.settings, options=options)


def catalog_options(
    definition: CategoricalTicketAttribute, *, previous: tuple[ClassificationOption, ...], initial: bool
) -> tuple[ClassificationOption, ...]:
    by_id = {item.external_id: item for item in previous}
    options = []
    for row in definition.options:
        if row.extra_fields.get("is_active") is False:
            continue
        overlay = by_id.get(row.key)
        description = row.extra_fields.get("description")
        options.append(
            ClassificationOption(
                external_id=row.key,
                name=row.value,
                description=overlay.description if overlay else ("" if description is None else description),
                enabled=overlay.enabled if overlay else initial,
            )
        )
    return tuple(options)
