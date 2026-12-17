"""Config and options flows for the Upkeep integration."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)
import voluptuous as vol

from .const import (
    CONF_NOTIFY,
    CONF_NOTIFY_OVERDUE,
    CONF_NOTIFY_UNASSIGNED,
    DEFAULT_NAME,
    DEFAULT_NOTIFY,
    DEFAULT_NOTIFY_OVERDUE,
    DEFAULT_NOTIFY_UNASSIGNED,
    DOMAIN,
    NOTIFY_UNASSIGNED_EVERYONE,
    NOTIFY_UNASSIGNED_NOBODY,
)

STEP_USER_DATA_SCHEMA = vol.Schema({vol.Required(CONF_NAME, default=DEFAULT_NAME): str})


class UpkeepConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle the UI config flow for Upkeep."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> UpkeepOptionsFlow:
        """Notification settings."""
        return UpkeepOptionsFlow()

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Handle the initial step started from the UI."""
        if user_input is not None:
            name = user_input[CONF_NAME].strip() or DEFAULT_NAME
            return self.async_create_entry(title=name, data={CONF_NAME: name})

        return self.async_show_form(step_id="user", data_schema=STEP_USER_DATA_SCHEMA)


class UpkeepOptionsFlow(OptionsFlow):
    """Choose who gets phone notifications."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Show the notification options."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)

        options = self.config_entry.options
        schema = vol.Schema(
            {
                vol.Required(CONF_NOTIFY, default=options.get(CONF_NOTIFY, DEFAULT_NOTIFY)): bool,
                vol.Required(
                    CONF_NOTIFY_OVERDUE,
                    default=options.get(CONF_NOTIFY_OVERDUE, DEFAULT_NOTIFY_OVERDUE),
                ): bool,
                vol.Required(
                    CONF_NOTIFY_UNASSIGNED,
                    default=options.get(CONF_NOTIFY_UNASSIGNED, DEFAULT_NOTIFY_UNASSIGNED),
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=[NOTIFY_UNASSIGNED_EVERYONE, NOTIFY_UNASSIGNED_NOBODY],
                        translation_key=CONF_NOTIFY_UNASSIGNED,
                        mode=SelectSelectorMode.LIST,
                    )
                ),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
