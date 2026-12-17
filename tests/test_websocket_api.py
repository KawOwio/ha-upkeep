"""Tests for the websocket API used by the panel and card."""

from typing import Any

from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.upkeep.manager import TaskManager

pytestmark = pytest.mark.freeze_time("2026-01-15 12:00:00+00:00")

FILTER = {
    "type": "upkeep/tasks/create",
    "name": "Replace water filter",
    "schedule_type": "floating",
    "interval": {"value": 3, "unit": "months"},
    "labels": ["Kitchen stuff"],
}


async def test_crud_round_trip(
    hass: HomeAssistant, manager: TaskManager, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(FILTER)
    created = (await client.receive_json())["result"]
    assert created["name"] == "Replace water filter"
    assert created["status"] == "due"
    assert created["days_until_due"] == 0

    await client.send_json_auto_id(
        {"type": "upkeep/tasks/update", "task_id": created["id"], "warn_days": 14}
    )
    assert (await client.receive_json())["result"]["warn_days"] == 14

    await client.send_json_auto_id({"type": "upkeep/tasks/complete", "task_id": created["id"]})
    completed = (await client.receive_json())["result"]
    assert completed["next_due"] == "2026-04-15"

    await client.send_json_auto_id({"type": "upkeep/tasks/history", "task_id": created["id"]})
    assert len((await client.receive_json())["result"]["history"]) == 1

    await client.send_json_auto_id(
        {"type": "upkeep/tasks/snooze", "task_id": created["id"], "until": "2026-05-01"}
    )
    assert (await client.receive_json())["result"]["status"] == "snoozed"

    await client.send_json_auto_id({"type": "upkeep/tasks/list"})
    assert len((await client.receive_json())["result"]["tasks"]) == 1

    await client.send_json_auto_id({"type": "upkeep/tasks/delete", "task_id": created["id"]})
    assert (await client.receive_json())["success"]
    assert not manager.tasks


async def test_subscribe_pushes_changes(
    hass: HomeAssistant, manager: TaskManager, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "upkeep/tasks/subscribe"})
    assert (await client.receive_json())["success"]
    initial = await client.receive_json()
    assert initial["event"] == {"action": "initial", "tasks": []}

    task = await manager.async_create_task({"name": "Bleed radiators", "schedule_type": "one_off"})
    event: dict[str, Any] = (await client.receive_json())["event"]
    assert event["action"] == "created"
    assert event["task"]["id"] == task.id

    await manager.async_remove_task(task.id)
    event = (await client.receive_json())["event"]
    assert event == {"action": "removed", "task": {"id": task.id}}


async def test_errors(
    hass: HomeAssistant, manager: TaskManager, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "upkeep/tasks/complete", "task_id": "missing"})
    response = await client.receive_json()
    assert not response["success"]
    assert response["error"]["code"] == "invalid"

    await client.send_json_auto_id(
        {"type": "upkeep/tasks/create", "name": "No interval", "schedule_type": "fixed"}
    )
    assert not (await client.receive_json())["success"]


async def test_non_admin_can_complete_but_not_edit(
    hass: HomeAssistant,
    manager: TaskManager,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    task = await manager.async_create_task({"name": "Water plants", "schedule_type": "one_off"})
    client = await hass_ws_client(hass, hass_read_only_access_token)

    await client.send_json_auto_id(FILTER)
    response = await client.receive_json()
    assert response["error"]["code"] == "unauthorized"

    await client.send_json_auto_id({"type": "upkeep/tasks/complete", "task_id": task.id})
    assert (await client.receive_json())["success"]


async def test_version(
    hass: HomeAssistant, manager: TaskManager, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "upkeep/version"})
    assert (await client.receive_json())["result"] == {"version": "0.5.1"}
