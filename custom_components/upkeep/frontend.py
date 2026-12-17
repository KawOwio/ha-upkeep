"""Serve the bundled frontend: the Upkeep sidebar panel and dashboard card."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

STATIC_URL = "/upkeep_static"
BUNDLE = "upkeep.js"
PANEL_URL_PATH = "upkeep"
PANEL_ELEMENT = "upkeep-panel"
PANEL_TITLE = "Upkeep"
PANEL_ICON = "mdi:hammer-wrench"

_FRONTEND_DIR = Path(__file__).parent / "frontend"
_DATA_STATIC = f"{DOMAIN}_static_registered"
_LOGGER = logging.getLogger(__name__)


async def async_module_url(hass: HomeAssistant) -> str:
    """URL of the bundle, versioned so browsers fetch a new one after upgrades."""
    integration = await async_get_integration(hass, DOMAIN)
    return f"{STATIC_URL}/{BUNDLE}?v={integration.version}"


async def async_register_static_path(hass: HomeAssistant) -> None:
    """Serve the frontend folder. Static paths cannot be removed, so do it once."""
    if hass.data.get(_DATA_STATIC):
        return
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(_FRONTEND_DIR), cache_headers=False)]
    )
    hass.data[_DATA_STATIC] = True


async def async_register_panel(hass: HomeAssistant) -> None:
    """Add Upkeep to the sidebar and make the dashboard card available."""
    await async_register_static_path(hass)
    module_url = await async_module_url(hass)
    await async_register_card_resource(hass, module_url)
    if PANEL_URL_PATH in hass.data.get(frontend.DATA_PANELS, {}):
        return
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=module_url,
        embed_iframe=False,
        require_admin=False,
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    """Remove the sidebar entry and stop loading the card."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)


def _storage_resources(hass: HomeAssistant) -> ResourceStorageCollection | None:
    """Lovelace's resource collection, when dashboards are in storage mode."""
    data = hass.data.get(LOVELACE_DATA)
    if data is None or not isinstance(data.resources, ResourceStorageCollection):
        return None
    return data.resources


def _our_resources(resources: ResourceStorageCollection) -> list[dict]:
    prefix = f"{STATIC_URL}/{BUNDLE}"
    return [item for item in resources.async_items() if item.get("url", "").startswith(prefix)]


async def async_register_card_resource(hass: HomeAssistant, module_url: str) -> None:
    """Add the bundle as a dashboard resource so `custom:upkeep-card` works.

    Only storage-mode dashboards can be changed from here; YAML-mode users add
    the resource themselves (see README). The URL is updated on upgrades.
    """
    if (resources := _storage_resources(hass)) is None:
        _LOGGER.info(
            "Dashboards are in YAML mode; add %s as a module resource to use the Upkeep card",
            f"{STATIC_URL}/{BUNDLE}",
        )
        return
    if not resources.loaded:
        await resources.async_load()
        resources.loaded = True
    existing = _our_resources(resources)
    if not existing:
        await resources.async_create_item({"res_type": "module", "url": module_url})
        return
    first, *duplicates = existing
    if first["url"] != module_url:
        await resources.async_update_item(first["id"], {"res_type": "module", "url": module_url})
    for item in duplicates:
        await resources.async_delete_item(item["id"])


async def async_remove_card_resource(hass: HomeAssistant) -> None:
    """Remove the dashboard resource when Upkeep is removed."""
    if (resources := _storage_resources(hass)) is None:
        return
    if not resources.loaded:
        await resources.async_load()
        resources.loaded = True
    for item in _our_resources(resources):
        await resources.async_delete_item(item["id"])
