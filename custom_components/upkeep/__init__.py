"""The Upkeep integration: track recurring home maintenance tasks."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN
from .frontend import async_register_panel, async_remove_card_resource, async_remove_panel
from .manager import TaskManager
from .notifications import async_setup_notifications
from .services import async_setup_services
from .websocket_api import async_setup_websocket_api

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS: list[Platform] = [Platform.CALENDAR, Platform.SENSOR, Platform.TODO]

type UpkeepConfigEntry = ConfigEntry[TaskManager]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register services and websocket commands once per Home Assistant run."""
    async_setup_services(hass)
    async_setup_websocket_api(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: UpkeepConfigEntry) -> bool:
    """Set up Upkeep from a config entry."""
    manager = TaskManager(hass)
    manager.entry_id = entry.entry_id
    await manager.async_load()
    entry.runtime_data = manager
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    async_setup_notifications(hass, entry)
    await async_register_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: UpkeepConfigEntry) -> bool:
    """Unload an Upkeep config entry."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        async_remove_panel(hass)
        await entry.runtime_data.async_unload()
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: UpkeepConfigEntry) -> None:
    """Clean up when Upkeep is deleted: drop the dashboard resource."""
    await async_remove_card_resource(hass)
