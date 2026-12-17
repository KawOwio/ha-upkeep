"""Tests for the Upkeep config flow."""

from homeassistant import config_entries
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.upkeep.const import DEFAULT_NAME, DOMAIN


async def test_user_flow_creates_entry(hass: HomeAssistant) -> None:
    """The user step shows a form and creates an entry on submit."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert result["errors"] is None

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_NAME: "My home"}
    )
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "My home"
    assert result["data"] == {CONF_NAME: "My home"}


async def test_blank_name_falls_back_to_default(hass: HomeAssistant) -> None:
    """A whitespace-only name uses the default title."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_NAME: "   "})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == DEFAULT_NAME


async def test_single_instance_only(hass: HomeAssistant) -> None:
    """A second setup attempt is aborted."""
    MockConfigEntry(domain=DOMAIN, data={CONF_NAME: DEFAULT_NAME}).add_to_hass(hass)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_options_flow(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """The options flow stores the notification settings."""
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "init"

    options = {"notify": True, "notify_overdue": False, "notify_unassigned": "everyone"}
    result = await hass.config_entries.options.async_configure(result["flow_id"], options)
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options == options
