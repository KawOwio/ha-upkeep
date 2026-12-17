"""Tests for the sidebar panel and the served frontend bundle."""

from http import HTTPStatus

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator


async def test_panel_registered_and_removed(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    panel = hass.data[DATA_PANELS]["upkeep"]
    assert panel.sidebar_title == "Upkeep"
    assert panel.sidebar_icon == "mdi:hammer-wrench"
    assert panel.require_admin is False
    config = panel.config["_panel_custom"]
    assert config["name"] == "upkeep-panel"
    assert config["module_url"] == "/upkeep_static/upkeep.js?v=0.1.0"

    assert await hass.config_entries.async_unload(entry.entry_id)
    assert "upkeep" not in hass.data[DATA_PANELS]

    # Setting up again re-adds the panel without re-registering the static path.
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert "upkeep" in hass.data[DATA_PANELS]


async def test_bundle_is_served(
    hass: HomeAssistant, entry: MockConfigEntry, hass_client: ClientSessionGenerator
) -> None:
    client = await hass_client()
    response = await client.get("/upkeep_static/upkeep.js")
    assert response.status == HTTPStatus.OK
    body = await response.text()
    assert "upkeep-panel" in body
