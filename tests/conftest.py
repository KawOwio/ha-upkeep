"""Shared fixtures for Upkeep tests."""

from collections.abc import AsyncGenerator

from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.upkeep.const import DEFAULT_NAME, DOMAIN
from custom_components.upkeep.manager import TaskManager


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Let Home Assistant load integrations from custom_components/."""
    return


@pytest.fixture
async def entry(hass: HomeAssistant) -> AsyncGenerator[MockConfigEntry]:
    """A loaded Upkeep config entry."""
    await hass.config.async_set_time_zone("Europe/London")
    entry = MockConfigEntry(domain=DOMAIN, title=DEFAULT_NAME, data={CONF_NAME: DEFAULT_NAME})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    yield entry


@pytest.fixture
def manager(entry: MockConfigEntry) -> TaskManager:
    """The loaded entry's task manager."""
    return entry.runtime_data
