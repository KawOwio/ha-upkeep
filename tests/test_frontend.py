"""Tests for the sidebar panel and the served frontend bundle."""

from http import HTTPStatus

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

from custom_components.upkeep.const import DOMAIN


async def test_panel_registered_and_removed(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    panel = hass.data[DATA_PANELS]["upkeep"]
    assert panel.sidebar_title == "Upkeep"
    assert panel.sidebar_icon == "mdi:hammer-wrench"
    assert panel.require_admin is False
    config = panel.config["_panel_custom"]
    assert config["name"] == "upkeep-panel"
    assert config["module_url"] == "/upkeep_static/upkeep.js?v=0.4.0"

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
    assert "upkeep-card" in body


async def test_card_resource_lifecycle(hass: HomeAssistant) -> None:
    """The bundle is added as a dashboard resource, updated, and removed with the entry."""
    assert await async_setup_component(hass, "lovelace", {})
    resources = hass.data[LOVELACE_DATA].resources
    await resources.async_load()
    resources.loaded = True
    old = await resources.async_create_item(
        {"res_type": "module", "url": "/upkeep_static/upkeep.js?v=0.0.1"}
    )
    other = await resources.async_create_item({"res_type": "module", "url": "/local/other.js"})

    entry = MockConfigEntry(domain=DOMAIN, title="Upkeep", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    urls = {item["id"]: item["url"] for item in resources.async_items()}
    assert urls == {old["id"]: "/upkeep_static/upkeep.js?v=0.4.0", other["id"]: "/local/other.js"}

    assert await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert [item["url"] for item in resources.async_items()] == ["/local/other.js"]
