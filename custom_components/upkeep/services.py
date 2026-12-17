"""Upkeep service actions."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
import voluptuous as vol

from .const import (
    ATTR_COMPLETED_AT,
    ATTR_COMPLETED_BY,
    ATTR_DAYS,
    ATTR_NOTE,
    ATTR_TASK_ID,
    ATTR_UNTIL,
    DOMAIN,
)
from .manager import TaskManager
from .schema import CREATE_FIELDS, TASK_FIELDS

SERVICE_COMPLETE = "complete"
SERVICE_SNOOZE = "snooze"
SERVICE_SKIP = "skip"
SERVICE_CREATE_TASK = "create_task"
SERVICE_UPDATE_TASK = "update_task"
SERVICE_ARCHIVE_TASK = "archive_task"

ATTR_ARCHIVED = "archived"

_TASK_ID = {vol.Required(ATTR_TASK_ID): cv.string}

COMPLETE_SCHEMA = vol.Schema(
    {
        **_TASK_ID,
        vol.Optional(ATTR_COMPLETED_AT): cv.datetime,
        vol.Optional(ATTR_COMPLETED_BY): cv.entity_domain("person"),
        vol.Optional(ATTR_NOTE): cv.string,
    }
)
SNOOZE_SCHEMA = vol.All(
    vol.Schema(
        {
            **_TASK_ID,
            vol.Exclusive(ATTR_UNTIL, "snooze"): cv.date,
            vol.Exclusive(ATTR_DAYS, "snooze"): vol.All(
                vol.Coerce(int), vol.Range(min=1, max=3650)
            ),
        }
    ),
    cv.has_at_least_one_key(ATTR_UNTIL, ATTR_DAYS),
)
SKIP_SCHEMA = vol.Schema(_TASK_ID)
CREATE_SCHEMA = vol.Schema(CREATE_FIELDS)
UPDATE_SCHEMA = vol.Schema({**_TASK_ID, **TASK_FIELDS})
ARCHIVE_SCHEMA = vol.Schema({**_TASK_ID, vol.Optional(ATTR_ARCHIVED, default=True): cv.boolean})


def get_manager(hass: HomeAssistant) -> TaskManager:
    """Return the loaded Upkeep manager or raise a user-facing error."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")
    return entries[0].runtime_data


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register Upkeep's service actions."""

    async def complete(call: ServiceCall) -> None:
        get_manager(hass).async_complete(
            call.data[ATTR_TASK_ID],
            completed_at=call.data.get(ATTR_COMPLETED_AT),
            completed_by=call.data.get(ATTR_COMPLETED_BY),
            note=call.data.get(ATTR_NOTE),
        )

    async def snooze(call: ServiceCall) -> None:
        manager = get_manager(hass)
        until = call.data.get(ATTR_UNTIL) or manager.today() + timedelta(days=call.data[ATTR_DAYS])
        manager.async_snooze(call.data[ATTR_TASK_ID], until)

    async def skip(call: ServiceCall) -> None:
        get_manager(hass).async_skip(call.data[ATTR_TASK_ID])

    async def create_task(call: ServiceCall) -> ServiceResponse:
        manager = get_manager(hass)
        task = await manager.async_create_task(dict(call.data))
        return {"task": manager.serialize(task)}

    async def update_task(call: ServiceCall) -> ServiceResponse:
        manager = get_manager(hass)
        data = dict(call.data)
        task = await manager.async_update_task(data.pop(ATTR_TASK_ID), data)
        return {"task": manager.serialize(task)}

    async def archive_task(call: ServiceCall) -> None:
        get_manager(hass).async_set_archived(call.data[ATTR_TASK_ID], call.data[ATTR_ARCHIVED])

    hass.services.async_register(DOMAIN, SERVICE_COMPLETE, complete, schema=COMPLETE_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_SNOOZE, snooze, schema=SNOOZE_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_SKIP, skip, schema=SKIP_SCHEMA)
    hass.services.async_register(
        DOMAIN,
        SERVICE_CREATE_TASK,
        create_task,
        schema=CREATE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_UPDATE_TASK,
        update_task,
        schema=UPDATE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(DOMAIN, SERVICE_ARCHIVE_TASK, archive_task, schema=ARCHIVE_SCHEMA)
