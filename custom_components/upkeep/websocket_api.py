"""Websocket commands used by the Upkeep panel and card."""

from __future__ import annotations

from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.loader import async_get_integration
import voluptuous as vol

from .const import (
    ATTR_COMPLETED_AT,
    ATTR_COMPLETED_BY,
    ATTR_NOTE,
    ATTR_TASK_ID,
    ATTR_UNTIL,
    DOMAIN,
)
from .manager import ChangeAction, TaskManager
from .models import Task
from .schema import CREATE_FIELDS, TASK_FIELDS
from .services import get_manager

_TASK_ID = {vol.Required(ATTR_TASK_ID): str}


@callback
def async_setup_websocket_api(hass: HomeAssistant) -> None:
    """Register Upkeep's websocket commands."""
    for command in (
        ws_version,
        ws_list,
        ws_subscribe,
        ws_create,
        ws_update,
        ws_delete,
        ws_archive,
        ws_complete,
        ws_snooze,
        ws_skip,
        ws_history,
    ):
        websocket_api.async_register_command(hass, command)


def _manager_or_error(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> TaskManager | None:
    try:
        return get_manager(hass)
    except HomeAssistantError:
        connection.send_error(msg["id"], "not_loaded", "Upkeep is not set up")
        return None


def _run(
    connection: websocket_api.ActiveConnection, msg: dict[str, Any], action: Any
) -> Any | None:
    """Run a manager action, turning validation errors into websocket errors."""
    try:
        return action()
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return None


@websocket_api.websocket_command({vol.Required("type"): "upkeep/version"})
@websocket_api.async_response
async def ws_version(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return the backend version, so the frontend can detect a stale bundle."""
    integration = await async_get_integration(hass, DOMAIN)
    connection.send_result(msg["id"], {"version": str(integration.version)})


@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/list"})
@callback
def ws_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List all tasks."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    connection.send_result(
        msg["id"], {"tasks": [manager.serialize(t) for t in manager.tasks.values()]}
    )


@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send all tasks, then push each change as it happens."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    msg_id = msg["id"]

    @callback
    def forward(action: ChangeAction, task: Task) -> None:
        payload = {"id": task.id} if action == "removed" else manager.serialize(task)
        connection.send_message(
            websocket_api.event_message(msg_id, {"action": action, "task": payload})
        )

    connection.subscriptions[msg_id] = manager.async_add_listener(forward)
    connection.send_result(msg_id)
    connection.send_message(
        websocket_api.event_message(
            msg_id,
            {"action": "initial", "tasks": [manager.serialize(t) for t in manager.tasks.values()]},
        )
    )


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/create", **CREATE_FIELDS})
@websocket_api.async_response
async def ws_create(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Create a task."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    data = {k: v for k, v in msg.items() if k not in ("id", "type")}
    try:
        task = await manager.async_create_task(data)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "upkeep/tasks/update", **_TASK_ID, **TASK_FIELDS}
)
@websocket_api.async_response
async def ws_update(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Update a task."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    data = {k: v for k, v in msg.items() if k not in ("id", "type", ATTR_TASK_ID)}
    try:
        task = await manager.async_update_task(msg[ATTR_TASK_ID], data)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/delete", **_TASK_ID})
@websocket_api.async_response
async def ws_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Delete a task and its history."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    try:
        await manager.async_remove_task(msg[ATTR_TASK_ID])
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): "upkeep/tasks/archive",
        **_TASK_ID,
        vol.Optional("archived", default=True): bool,
    }
)
@callback
def ws_archive(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Archive or restore a task."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    task = _run(
        connection, msg, lambda: manager.async_set_archived(msg[ATTR_TASK_ID], msg["archived"])
    )
    if task is not None:
        connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "upkeep/tasks/complete",
        **_TASK_ID,
        vol.Optional(ATTR_COMPLETED_AT): cv.datetime,
        vol.Optional(ATTR_COMPLETED_BY): cv.entity_domain("person"),
        vol.Optional(ATTR_NOTE): str,
    }
)
@callback
def ws_complete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Mark a task done. Any signed-in user may do this."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    task = _run(
        connection,
        msg,
        lambda: manager.async_complete(
            msg[ATTR_TASK_ID],
            completed_at=msg.get(ATTR_COMPLETED_AT),
            completed_by=msg.get(ATTR_COMPLETED_BY),
            note=msg.get(ATTR_NOTE),
        ),
    )
    if task is not None:
        connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "upkeep/tasks/snooze",
        **_TASK_ID,
        vol.Required(ATTR_UNTIL): vol.Any(None, cv.date),
    }
)
@callback
def ws_snooze(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Snooze a task until a date, or unsnooze it with null. Any user may do this."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    task = _run(connection, msg, lambda: manager.async_snooze(msg[ATTR_TASK_ID], msg[ATTR_UNTIL]))
    if task is not None:
        connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/skip", **_TASK_ID})
@callback
def ws_skip(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Skip the current occurrence of a fixed task. Any user may do this."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    task = _run(connection, msg, lambda: manager.async_skip(msg[ATTR_TASK_ID]))
    if task is not None:
        connection.send_result(msg["id"], manager.serialize(task))


@websocket_api.websocket_command({vol.Required("type"): "upkeep/tasks/history", **_TASK_ID})
@callback
def ws_history(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return a task's completions, newest first."""
    if (manager := _manager_or_error(hass, connection, msg)) is None:
        return
    history = _run(connection, msg, lambda: manager.get_history(msg[ATTR_TASK_ID]))
    if history is not None:
        connection.send_result(msg["id"], {"history": [e.as_dict() for e in history]})
