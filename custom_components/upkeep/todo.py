"""A to-do list of tasks that are due, so they can be ticked off anywhere."""

from __future__ import annotations

from datetime import datetime

from homeassistant.components.todo import (
    TodoItem,
    TodoItemStatus,
    TodoListEntity,
    TodoListEntityFeature,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN
from .entity import UpkeepEntity
from .manager import TaskManager
from .models import ScheduleType, TaskStatus

_SHOWN = (TaskStatus.OVERDUE, TaskStatus.DUE)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Upkeep to-do list."""
    async_add_entities([UpkeepTodoList(entry, entry.runtime_data)])


class UpkeepTodoList(UpkeepEntity, TodoListEntity):
    """Due and overdue tasks; completing an item completes the task.

    New items become one-off tasks, so "add fix the hinge to Upkeep" works
    from voice assistants and the To-do panel.
    """

    _attr_translation_key = "due_tasks"
    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.SET_DUE_DATE_ON_ITEM
        | TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
    )

    def __init__(self, entry: ConfigEntry, manager: TaskManager) -> None:
        """Initialise."""
        super().__init__(entry, manager)
        self._attr_unique_id = f"{entry.entry_id}_todo"

    @property
    def todo_items(self) -> list[TodoItem]:
        """Tasks due today or overdue, oldest first."""
        tasks = sorted(
            (
                t
                for t in self.manager.tasks.values()
                if not t.archived and self.manager.status(t) in _SHOWN
            ),
            key=lambda t: (t.next_due, t.name),
        )
        return [
            TodoItem(
                uid=t.id,
                summary=t.name,
                status=TodoItemStatus.NEEDS_ACTION,
                due=t.next_due,
                description=t.description,
            )
            for t in tasks
        ]

    async def async_create_todo_item(self, item: TodoItem) -> None:
        """Create a one-off task."""
        await self.manager.async_create_task(
            {
                "name": item.summary,
                "schedule_type": ScheduleType.ONE_OFF,
                "due_date": item.due.date() if isinstance(item.due, datetime) else item.due,
                "description": item.description,
            }
        )

    async def async_update_todo_item(self, item: TodoItem) -> None:
        """Ticking an item completes the task; other edits are not supported here."""
        if item.uid is None or item.uid not in self.manager.tasks:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="task_not_found",
                translation_placeholders={"task_id": str(item.uid)},
            )
        if item.status == TodoItemStatus.COMPLETED:
            self.manager.async_complete(item.uid)

    async def async_added_to_hass(self) -> None:
        """Refresh on any task change."""
        self.async_on_remove(
            self.manager.async_add_listener(lambda *_: self.async_write_ha_state())
        )
