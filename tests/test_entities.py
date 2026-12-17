"""Tests for Upkeep's sensors, calendar and to-do list."""

from datetime import date
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.todo import DOMAIN as TODO_DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar, entity_registry as er
import pytest
from pytest_homeassistant_custom_component.common import async_fire_time_changed
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.upkeep.const import DOMAIN
from custom_components.upkeep.manager import TaskManager

pytestmark = pytest.mark.freeze_time("2026-01-15 12:00:00+00:00")


async def create(hass: HomeAssistant, **fields: Any) -> dict[str, Any]:
    result = await hass.services.async_call(
        DOMAIN, "create_task", fields, blocking=True, return_response=True
    )
    await hass.async_block_till_done()
    return result["task"]


async def test_task_sensor_lifecycle(hass: HomeAssistant, manager: TaskManager) -> None:
    kitchen = ar.async_get(hass).async_create("Kitchen")
    task = await create(
        hass,
        name="Descale kettle",
        schedule_type="floating",
        interval={"value": 6, "unit": "weeks"},
        start_date="2026-01-20",
        area_id=kitchen.id,
    )
    state = hass.states.get("sensor.upkeep_descale_kettle")
    assert state is not None
    assert state.state == "2026-01-20"
    assert state.attributes["status"] == "upcoming"
    assert state.attributes["device_class"] == "date"
    registry = er.async_get(hass)
    assert registry.async_get("sensor.upkeep_descale_kettle").area_id == kitchen.id

    # Complete by entity id instead of task id.
    await hass.services.async_call(
        DOMAIN, "complete", {"entity_id": "sensor.upkeep_descale_kettle"}, blocking=True
    )
    await hass.async_block_till_done()
    assert hass.states.get("sensor.upkeep_descale_kettle").state == "2026-02-26"

    await hass.services.async_call(DOMAIN, "archive_task", {"task_id": task["id"]}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.upkeep_descale_kettle").state == "unavailable"

    await manager.async_remove_task(task["id"])
    await hass.async_block_till_done()
    assert hass.states.get("sensor.upkeep_descale_kettle") is None
    assert registry.async_get("sensor.upkeep_descale_kettle") is None


async def test_entity_id_must_be_a_task(hass: HomeAssistant, manager: TaskManager) -> None:
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "complete", {"entity_id": "sensor.upkeep_overdue_tasks"}, blocking=True
        )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "complete", {}, blocking=True)


async def test_count_sensors_follow_midnight(
    hass: HomeAssistant, manager: TaskManager, freezer: FrozenDateTimeFactory
) -> None:
    await create(hass, name="Hinge", schedule_type="one_off", due_date="2026-01-16")
    await create(hass, name="Later", schedule_type="one_off", due_date="2026-03-01")
    assert hass.states.get("sensor.upkeep_overdue_tasks").state == "0"
    soon = hass.states.get("sensor.upkeep_tasks_due_soon")
    assert soon.state == "1"
    assert soon.attributes["tasks"][0]["name"] == "Hinge"

    freezer.move_to("2026-01-17 00:00:05+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.upkeep_overdue_tasks").state == "1"
    assert hass.states.get("sensor.upkeep_tasks_due_soon").state == "0"


async def test_calendar_projects_due_dates(hass: HomeAssistant, manager: TaskManager) -> None:
    await create(
        hass,
        name="Bins",
        schedule_type="fixed",
        interval={"value": 1, "unit": "weeks"},
        start_date="2026-01-20",
    )
    await create(hass, name="Hinge", schedule_type="one_off", due_date="2026-01-18")
    state = hass.states.get("calendar.upkeep_due_dates")
    assert state.attributes["message"] == "Hinge"

    result = await hass.services.async_call(
        "calendar",
        "get_events",
        {
            "entity_id": "calendar.upkeep_due_dates",
            "start_date_time": "2026-01-15T00:00:00",
            "end_date_time": "2026-02-04T00:00:00",
        },
        blocking=True,
        return_response=True,
    )
    events = result["calendar.upkeep_due_dates"]["events"]
    assert [(e["summary"], e["start"]) for e in events] == [
        ("Hinge", "2026-01-18"),
        ("Bins", "2026-01-20"),
        ("Bins", "2026-01-27"),
        ("Bins", "2026-02-03"),
    ]


async def test_todo_list(
    hass: HomeAssistant, manager: TaskManager, hass_ws_client: WebSocketGenerator
) -> None:
    task = await create(
        hass, name="Water filter", schedule_type="floating", interval={"value": 3, "unit": "months"}
    )
    await create(hass, name="Not yet", schedule_type="one_off", due_date="2026-06-01")
    assert hass.states.get("todo.upkeep_due_tasks").state == "1"

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "todo/item/list", "entity_id": "todo.upkeep_due_tasks"})
    items = (await client.receive_json())["result"]["items"]
    assert [i["summary"] for i in items] == ["Water filter"]

    await hass.services.async_call(
        TODO_DOMAIN,
        "update_item",
        {"entity_id": "todo.upkeep_due_tasks", "item": "Water filter", "status": "completed"},
        blocking=True,
    )
    await hass.async_block_till_done()
    assert manager.tasks[task["id"]].next_due == date(2026, 4, 15)
    assert hass.states.get("todo.upkeep_due_tasks").state == "0"

    await hass.services.async_call(
        TODO_DOMAIN,
        "add_item",
        {"entity_id": "todo.upkeep_due_tasks", "item": "Fix hinge", "due_date": "2026-01-15"},
        blocking=True,
    )
    await hass.async_block_till_done()
    created = [t for t in manager.tasks.values() if t.name == "Fix hinge"]
    assert created and created[0].due_date == date(2026, 1, 15)
    assert hass.states.get("todo.upkeep_due_tasks").state == "1"
