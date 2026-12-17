"""Tests for the task manager, services and storage."""

from datetime import date, time, timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import Event, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar, label_registry as lr
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.upkeep.const import (
    DOMAIN,
    EVENT_TASK_COMPLETED,
    EVENT_TASK_DUE,
    EVENT_TASK_OVERDUE,
    STORAGE_KEY,
)
from custom_components.upkeep.manager import TaskManager
from custom_components.upkeep.models import ScheduleType, TaskStatus

pytestmark = pytest.mark.freeze_time("2026-01-15 12:00:00+00:00")


async def create(hass: HomeAssistant, **fields: Any) -> dict[str, Any]:
    result = await hass.services.async_call(
        DOMAIN, "create_task", fields, blocking=True, return_response=True
    )
    return result["task"]


async def test_create_floating_task(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(
        hass,
        name="Descale kettle",
        schedule_type="floating",
        interval={"value": 6, "unit": "weeks"},
    )
    assert task["schedule_type"] == "floating"
    assert task["start_date"] == "2026-01-15"
    assert task["next_due"] == "2026-01-15"
    assert task["status"] == "due"
    assert manager.tasks[task["id"]].name == "Descale kettle"


async def test_recurring_task_needs_interval(hass: HomeAssistant, manager: TaskManager) -> None:
    with pytest.raises(ServiceValidationError):
        await create(hass, name="Oops", schedule_type="fixed")


async def test_complete_moves_due_date_and_fires_event(
    hass: HomeAssistant, manager: TaskManager
) -> None:
    events = async_capture_events(hass, EVENT_TASK_COMPLETED)
    task = await create(
        hass, name="Filter", schedule_type="floating", interval={"value": 3, "unit": "months"}
    )
    await hass.services.async_call(
        DOMAIN,
        "complete",
        {"task_id": task["id"], "completed_by": "person.alex", "note": "Used spare filter"},
        blocking=True,
    )
    stored = manager.tasks[task["id"]]
    assert stored.last_completed == date(2026, 1, 15)
    assert stored.next_due == date(2026, 4, 15)
    assert len(events) == 1
    assert events[0].data["completed_by"] == "person.alex"
    history = manager.get_history(task["id"])
    assert history[0].note == "Used spare filter"
    assert history[0].due_at_completion == date(2026, 1, 15)


async def test_complete_backdated(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(
        hass, name="Gutters", schedule_type="floating", interval={"value": 1, "unit": "years"}
    )
    await hass.services.async_call(
        DOMAIN,
        "complete",
        {"task_id": task["id"], "completed_at": "2025-11-01T10:00:00"},
        blocking=True,
    )
    assert manager.tasks[task["id"]].next_due == date(2026, 11, 1)


async def test_one_off_done(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(hass, name="Fix hinge", schedule_type="one_off", due_date="2026-01-20")
    assert task["status"] == "upcoming"
    await hass.services.async_call(DOMAIN, "complete", {"task_id": task["id"]}, blocking=True)
    assert manager.status(manager.tasks[task["id"]]) is TaskStatus.DONE


async def test_snooze_and_skip(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(
        hass,
        name="Bins",
        schedule_type="fixed",
        interval={"value": 1, "unit": "weeks"},
        start_date="2026-01-13",
    )
    tid = task["id"]
    assert manager.status(manager.tasks[tid]) is TaskStatus.OVERDUE

    await hass.services.async_call(DOMAIN, "snooze", {"task_id": tid, "days": 2}, blocking=True)
    assert manager.tasks[tid].snoozed_until == date(2026, 1, 17)
    assert manager.status(manager.tasks[tid]) is TaskStatus.SNOOZED

    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "snooze", {"task_id": tid, "until": "2026-01-10"}, blocking=True
        )

    await hass.services.async_call(DOMAIN, "skip", {"task_id": tid}, blocking=True)
    assert manager.tasks[tid].next_due == date(2026, 1, 20)
    assert manager.tasks[tid].snoozed_until is None


async def test_skip_rejects_floating(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(
        hass, name="Kettle", schedule_type="floating", interval={"value": 1, "unit": "weeks"}
    )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "skip", {"task_id": task["id"]}, blocking=True)


async def test_unknown_task(hass: HomeAssistant, manager: TaskManager) -> None:
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "complete", {"task_id": "nope"}, blocking=True)


async def test_custom_tags_become_labels(hass: HomeAssistant, manager: TaskManager) -> None:
    registry = lr.async_get(hass)
    existing = registry.async_create("Outdoor")
    task = await create(
        hass,
        name="Dog medicine",
        schedule_type="fixed",
        interval={"value": 1, "unit": "months"},
        labels=["Dog", existing.label_id, "dog"],
    )
    dog = registry.async_get_label_by_name("Dog")
    assert dog is not None
    assert task["labels"] == [dog.label_id, existing.label_id]


async def test_update_recomputes_schedule(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(
        hass, name="Smoke alarms", schedule_type="floating", interval={"value": 1, "unit": "months"}
    )
    result = await hass.services.async_call(
        DOMAIN,
        "update_task",
        {"task_id": task["id"], "schedule_type": "fixed", "start_date": "2026-02-01"},
        blocking=True,
        return_response=True,
    )
    assert result["task"]["next_due"] == "2026-02-01"
    # Name-only edits keep the due date.
    await hass.services.async_call(
        DOMAIN, "update_task", {"task_id": task["id"], "name": "Test smoke alarms"}, blocking=True
    )
    assert manager.tasks[task["id"]].next_due == date(2026, 2, 1)


async def test_update_invalid_rolls_back(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(hass, name="Hinge", schedule_type="one_off")
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "update_task", {"task_id": task["id"], "schedule_type": "fixed"}, blocking=True
        )
    assert manager.tasks[task["id"]].schedule_type is ScheduleType.ONE_OFF


async def test_archive(hass: HomeAssistant, manager: TaskManager) -> None:
    task = await create(hass, name="Old", schedule_type="one_off")
    await hass.services.async_call(DOMAIN, "archive_task", {"task_id": task["id"]}, blocking=True)
    assert manager.tasks[task["id"]].archived


async def tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, when: str) -> None:
    freezer.move_to(when)
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def test_due_and_overdue_events_fire_at_midday(
    hass: HomeAssistant, manager: TaskManager, freezer: FrozenDateTimeFactory
) -> None:
    due: list[Event] = async_capture_events(hass, EVENT_TASK_DUE)
    overdue: list[Event] = async_capture_events(hass, EVENT_TASK_OVERDUE)
    task = await create(hass, name="Tomorrow", schedule_type="one_off", due_date="2026-01-16")
    assert not due

    await tick(hass, freezer, "2026-01-16 00:00:05+00:00")
    assert manager.get_task(task["id"]).next_due == date(2026, 1, 16)
    assert not due  # Status changes at midnight, the event waits for midday.

    await tick(hass, freezer, "2026-01-16 12:00:01+00:00")
    assert [e.data["name"] for e in due] == ["Tomorrow"]
    assert due[0].data["entity_id"] == "sensor.upkeep_tomorrow"

    await tick(hass, freezer, "2026-01-17 00:00:05+00:00")
    await tick(hass, freezer, "2026-01-17 12:00:01+00:00")
    assert [e.data["name"] for e in overdue] == ["Tomorrow"]


async def test_events_fire_at_the_task_time(
    hass: HomeAssistant, manager: TaskManager, freezer: FrozenDateTimeFactory
) -> None:
    due: list[Event] = async_capture_events(hass, EVENT_TASK_DUE)
    early = await create(
        hass, name="Mow lawn", schedule_type="one_off", due_date="2026-01-16", due_time="08:30"
    )
    done_first = await create(
        hass, name="Water plants", schedule_type="one_off", due_date="2026-01-16", due_time="18:00"
    )
    assert manager.get_task(early["id"]).due_time == time(8, 30)

    await tick(hass, freezer, "2026-01-16 00:00:05+00:00")
    await tick(hass, freezer, "2026-01-16 08:29:00+00:00")
    assert not due
    await tick(hass, freezer, "2026-01-16 08:30:01+00:00")
    assert [e.data["name"] for e in due] == ["Mow lawn"]
    assert due[0].data["due_time"] == "08:30"

    # Done before its time: no event.
    manager.async_complete(done_first["id"])
    await tick(hass, freezer, "2026-01-16 18:00:01+00:00")
    assert [e.data["name"] for e in due] == ["Mow lawn"]


async def test_task_created_due_today_after_its_time_fires_now(
    hass: HomeAssistant, manager: TaskManager
) -> None:
    due: list[Event] = async_capture_events(hass, EVENT_TASK_DUE)
    await create(hass, name="Now", schedule_type="one_off", due_date="2026-01-15", due_time="09:00")
    await hass.async_block_till_done()
    assert [e.data["name"] for e in due] == ["Now"]


async def test_registry_removals_clear_references(
    hass: HomeAssistant, manager: TaskManager
) -> None:
    area = ar.async_get(hass).async_create("Kitchen")
    task = await create(
        hass,
        name="Clean oven",
        schedule_type="floating",
        interval={"value": 3, "unit": "months"},
        area_id=area.id,
        labels=["Deep clean"],
    )
    ar.async_get(hass).async_delete(area.id)
    label = lr.async_get(hass).async_get_label_by_name("Deep clean")
    lr.async_get(hass).async_delete(label.label_id)
    await hass.async_block_till_done()
    stored = manager.tasks[task["id"]]
    assert stored.area_id is None
    assert stored.labels == []


async def test_tasks_persist_across_reload(
    hass: HomeAssistant, entry: MockConfigEntry, hass_storage: dict[str, Any]
) -> None:
    task = await create(
        hass, name="Descale", schedule_type="floating", interval={"value": 6, "unit": "weeks"}
    )
    await hass.services.async_call(DOMAIN, "complete", {"task_id": task["id"]}, blocking=True)

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass_storage[STORAGE_KEY]["data"]["tasks"][0]["name"] == "Descale"

    reloaded: TaskManager = entry.runtime_data
    assert reloaded.tasks[task["id"]].next_due == date(2026, 1, 15) + timedelta(weeks=6)
    assert len(reloaded.get_history(task["id"])) == 1


async def test_services_fail_when_not_loaded(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    await hass.config_entries.async_unload(entry.entry_id)
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "complete", {"task_id": "x"}, blocking=True)


async def test_floating_task_from_last_done(hass: HomeAssistant, manager: TaskManager) -> None:
    """A floating task can be anchored on when it was last done instead of a due date."""
    task = await create(
        hass,
        name="Replace smoke alarm battery",
        schedule_type="floating",
        interval={"value": 6, "unit": "months"},
        last_completed="2025-10-01",
    )
    assert task["last_completed"] == "2025-10-01"
    assert task["next_due"] == "2026-04-01"

    # Switching to a due date clears the last-done anchor.
    result = await hass.services.async_call(
        DOMAIN,
        "update_task",
        {"task_id": task["id"], "last_completed": None, "start_date": "2026-02-01"},
        blocking=True,
        return_response=True,
    )
    assert result["task"]["next_due"] == "2026-02-01"

    with pytest.raises(ServiceValidationError):
        await create(
            hass,
            name="Future",
            schedule_type="floating",
            interval={"value": 1, "unit": "months"},
            last_completed="2026-02-01",
        )


async def test_restart_before_the_task_time_still_fires(
    hass: HomeAssistant, entry: MockConfigEntry, freezer: FrozenDateTimeFactory
) -> None:
    due: list[Event] = async_capture_events(hass, EVENT_TASK_DUE)
    await create(
        hass, name="Evening", schedule_type="one_off", due_date="2026-01-16", due_time="18:00"
    )
    await create(
        hass, name="Morning", schedule_type="one_off", due_date="2026-01-16", due_time="07:00"
    )
    await tick(hass, freezer, "2026-01-16 08:00:00+00:00")

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await tick(hass, freezer, "2026-01-16 18:00:01+00:00")
    # The morning event was due before the restart; it isn't repeated.
    assert [e.data["name"] for e in due if e.data["name"] == "Evening"] == ["Evening"]
    assert len([e for e in due if e.data["name"] == "Evening"]) == 1
