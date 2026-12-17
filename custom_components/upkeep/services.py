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
from homeassistant.helpers import config_validation as cv, entity_registry as er
import voluptuous as vol

from .const import (
    ATTR_COMPLETED_AT,
    ATTR_COMPLETED_BY,
    ATTR_DAYS,
    ATTR_NOTE,
    ATTR_PERSON,
    ATTR_TASK_ID,
    ATTR_UNTIL,
    DOMAIN,
    NOTIFY_UNASSIGNED_EVERYONE,
)
from .manager import TaskManager
from .notifications import async_send, notify_targets
from .schema import CREATE_FIELDS, TASK_FIELDS

SERVICE_COMPLETE = "complete"
SERVICE_SNOOZE = "snooze"
SERVICE_SKIP = "skip"
SERVICE_CREATE_TASK = "create_task"
SERVICE_UPDATE_TASK = "update_task"
SERVICE_ARCHIVE_TASK = "archive_task"
SERVICE_TEST_NOTIFICATION = "send_test_notification"

ATTR_ARCHIVED = "archived"

ATTR_ENTITY_ID = "entity_id"

# A task is picked by its id or by its sensor entity.
_TASK_ID = {
    vol.Exclusive(ATTR_TASK_ID, "task"): cv.string,
    vol.Exclusive(ATTR_ENTITY_ID, "task"): cv.entity_id,
}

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

TEST_NOTIFICATION_SCHEMA = vol.Schema({vol.Optional(ATTR_PERSON): cv.entity_domain("person")})


def get_manager(hass: HomeAssistant) -> TaskManager:
    """Return the loaded Upkeep manager or raise a user-facing error."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")
    return entries[0].runtime_data


def resolve_task_id(hass: HomeAssistant, data: dict) -> str:
    """Task id from a call's task_id or entity_id."""
    if task_id := data.get(ATTR_TASK_ID):
        return task_id
    if (entity_id := data.get(ATTR_ENTITY_ID)) is None:
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="task_required")
    entry = er.async_get(hass).async_get(entity_id)
    if (
        entry is None
        or entry.platform != DOMAIN
        or entry.domain != "sensor"
        or entry.config_entry_id is None
        or not entry.unique_id.startswith(f"{entry.config_entry_id}_")
    ):
        raise ServiceValidationError(
            translation_domain=DOMAIN,
            translation_key="entity_not_task",
            translation_placeholders={"entity_id": entity_id},
        )
    return entry.unique_id.removeprefix(f"{entry.config_entry_id}_")


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register Upkeep's service actions."""

    async def complete(call: ServiceCall) -> None:
        get_manager(hass).async_complete(
            resolve_task_id(hass, call.data),
            completed_at=call.data.get(ATTR_COMPLETED_AT),
            completed_by=call.data.get(ATTR_COMPLETED_BY),
            note=call.data.get(ATTR_NOTE),
        )

    async def snooze(call: ServiceCall) -> None:
        manager = get_manager(hass)
        until = call.data.get(ATTR_UNTIL) or manager.today() + timedelta(days=call.data[ATTR_DAYS])
        manager.async_snooze(resolve_task_id(hass, call.data), until)

    async def skip(call: ServiceCall) -> None:
        get_manager(hass).async_skip(resolve_task_id(hass, call.data))

    async def create_task(call: ServiceCall) -> ServiceResponse:
        manager = get_manager(hass)
        task = await manager.async_create_task(dict(call.data))
        return {"task": manager.serialize(task)}

    async def update_task(call: ServiceCall) -> ServiceResponse:
        manager = get_manager(hass)
        data = dict(call.data)
        task_id = resolve_task_id(hass, data)
        data.pop(ATTR_TASK_ID, None)
        data.pop(ATTR_ENTITY_ID, None)
        task = await manager.async_update_task(task_id, data)
        return {"task": manager.serialize(task)}

    async def archive_task(call: ServiceCall) -> None:
        task_id = resolve_task_id(hass, call.data)
        get_manager(hass).async_set_archived(task_id, call.data[ATTR_ARCHIVED])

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

    async def send_test_notification(call: ServiceCall) -> ServiceResponse:
        get_manager(hass)
        person = call.data.get(ATTR_PERSON)
        services = notify_targets(hass, [person] if person else [], NOTIFY_UNASSIGNED_EVERYONE)
        if not services:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="no_phones")
        await async_send(
            hass,
            services,
            "Upkeep",
            "Notifications from Upkeep will arrive like this.",
            {"tag": "upkeep_test", "url": "/upkeep", "clickAction": "/upkeep"},
        )
        return {"sent_to": [f"notify.{service}" for service in sorted(services)]}

    hass.services.async_register(
        DOMAIN,
        SERVICE_TEST_NOTIFICATION,
        send_test_notification,
        schema=TEST_NOTIFICATION_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
