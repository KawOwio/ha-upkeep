"""Serve the bundled frontend and register the Upkeep sidebar panel."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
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
    """Add Upkeep to the sidebar for every user."""
    await async_register_static_path(hass)
    if PANEL_URL_PATH in hass.data.get(frontend.DATA_PANELS, {}):
        return
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=await async_module_url(hass),
        embed_iframe=False,
        require_admin=False,
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    """Remove the sidebar entry."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
