"""The Upkeep integration: track recurring home maintenance tasks."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant

# Platforms are added here as features land (e.g. sensors for due tasks).
PLATFORMS: list[Platform] = []

type UpkeepConfigEntry = ConfigEntry[None]


async def async_setup_entry(hass: HomeAssistant, entry: UpkeepConfigEntry) -> bool:
    """Set up Upkeep from a config entry."""
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: UpkeepConfigEntry) -> bool:
    """Unload an Upkeep config entry."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
