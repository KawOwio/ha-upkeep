"""Sensors: one date sensor per task, plus overdue and due-soon counts."""

from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DEFAULT_ICON
from .entity import UpkeepEntity
from .manager import ChangeAction, TaskManager
from .models import Task, TaskStatus

_DUE_SOON = {TaskStatus.DUE, TaskStatus.UPCOMING}


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up Upkeep sensors and keep per-task sensors in step with tasks."""
    manager: TaskManager = entry.runtime_data
    async_add_entities(
        [
            UpkeepCountSensor(entry, manager, "overdue", {TaskStatus.OVERDUE}),
            UpkeepCountSensor(entry, manager, "due_soon", _DUE_SOON),
        ]
    )
    async_add_entities(UpkeepTaskSensor(entry, manager, task) for task in manager.tasks.values())

    @callback
    def on_change(action: ChangeAction, task: Task) -> None:
        if action == "created":
            async_add_entities([UpkeepTaskSensor(entry, manager, task)])
        elif action == "removed":
            registry = er.async_get(hass)
            unique_id = f"{entry.entry_id}_{task.id}"
            if entity_id := registry.async_get_entity_id("sensor", entry.domain, unique_id):
                registry.async_remove(entity_id)

    entry.async_on_unload(manager.async_add_listener(on_change))


class UpkeepTaskSensor(UpkeepEntity, SensorEntity):
    """Next due date of one task."""

    _attr_device_class = SensorDeviceClass.DATE

    def __init__(self, entry: ConfigEntry, manager: TaskManager, task: Task) -> None:
        """Initialise."""
        super().__init__(entry, manager)
        self.task_id = task.id
        self._attr_unique_id = f"{entry.entry_id}_{task.id}"
        self._area_id = task.area_id
        self._read(task)

    @callback
    def _read(self, task: Task) -> None:
        self._attr_name = task.name
        self._attr_icon = task.icon or DEFAULT_ICON
        self._attr_available = not task.archived

    @property
    def _task(self) -> Task | None:
        return self.manager.tasks.get(self.task_id)

    @property
    def native_value(self) -> date | None:
        """Next due date."""
        return task.next_due if (task := self._task) else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Task details for automations and cards."""
        if (task := self._task) is None:
            return {}
        return {
            "task_id": task.id,
            "status": str(self.manager.status(task)),
            "schedule_type": str(task.schedule_type),
            "interval": task.interval.as_dict() if task.interval else None,
            "last_completed": task.last_completed,
            "snoozed_until": task.snoozed_until,
            "due_time": task.due_time.strftime("%H:%M") if task.due_time else None,
            "assignees": task.assignees,
            "labels": task.labels,
        }

    async def async_added_to_hass(self) -> None:
        """Follow changes to this task."""
        self.async_on_remove(self.manager.async_add_listener(self._on_change))
        self._sync_area(force=True)

    @callback
    def _on_change(self, action: ChangeAction, task: Task) -> None:
        if task.id != self.task_id or action == "removed":
            return
        self._read(task)
        self._sync_area()
        self.async_write_ha_state()

    @callback
    def _sync_area(self, force: bool = False) -> None:
        """Put the entity in the task's room, so it shows on HA's area pages."""
        task = self._task
        if task is None or (task.area_id == self._area_id and not force):
            return
        self._area_id = task.area_id
        registry = er.async_get(self.hass)
        entry = registry.async_get(self.entity_id)
        if entry is not None and entry.area_id != task.area_id:
            registry.async_update_entity(self.entity_id, area_id=task.area_id)


class UpkeepCountSensor(UpkeepEntity, SensorEntity):
    """How many tasks are in a set of statuses."""

    _attr_native_unit_of_measurement = "tasks"

    def __init__(
        self,
        entry: ConfigEntry,
        manager: TaskManager,
        key: str,
        statuses: set[TaskStatus],
    ) -> None:
        """Initialise."""
        super().__init__(entry, manager)
        self._statuses = statuses
        self._attr_translation_key = key
        self._attr_unique_id = f"{entry.entry_id}_{key}"

    def _matching(self) -> list[Task]:
        return sorted(
            (
                task
                for task in self.manager.tasks.values()
                if not task.archived and self.manager.status(task) in self._statuses
            ),
            key=lambda t: (t.next_due or date.max, t.name),
        )

    @property
    def native_value(self) -> int:
        """Number of matching tasks."""
        return len(self._matching())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Names and ids of the matching tasks."""
        return {
            "tasks": [
                {"task_id": t.id, "name": t.name, "next_due": t.next_due} for t in self._matching()
            ]
        }

    async def async_added_to_hass(self) -> None:
        """Update on any task change."""
        self.async_on_remove(
            self.manager.async_add_listener(lambda *_: self.async_write_ha_state())
        )
