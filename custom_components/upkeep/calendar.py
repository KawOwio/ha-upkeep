"""Calendar of task due dates."""

from __future__ import annotations

from datetime import date, datetime, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .entity import UpkeepEntity
from .manager import TaskManager
from .models import Task
from .schedule import projected_due_dates


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Upkeep calendar."""
    async_add_entities([UpkeepCalendar(entry, entry.runtime_data)])


def _event(task: Task, day: date) -> CalendarEvent:
    return CalendarEvent(
        start=day,
        end=day + timedelta(days=1),
        summary=task.name,
        description=task.description,
        uid=f"{task.id}-{day.isoformat()}",
    )


class UpkeepCalendar(UpkeepEntity, CalendarEntity):
    """All-day events on each task's due dates."""

    _attr_translation_key = "due_dates"

    def __init__(self, entry: ConfigEntry, manager: TaskManager) -> None:
        """Initialise."""
        super().__init__(entry, manager)
        self._attr_unique_id = f"{entry.entry_id}_calendar"

    def _events(self, start: date, end: date) -> list[CalendarEvent]:
        events = [
            _event(task, day)
            for task in self.manager.tasks.values()
            for day in projected_due_dates(task, start, end)
        ]
        return sorted(events, key=lambda e: (e.start, e.summary))

    @property
    def event(self) -> CalendarEvent | None:
        """The next due task, or the earliest overdue one."""
        candidates = [
            _event(task, task.next_due)
            for task in self.manager.tasks.values()
            if task.next_due and not task.archived
        ]
        return min(candidates, key=lambda e: (e.start, e.summary), default=None)

    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        """Events between two datetimes."""
        start = dt_util.as_local(start_date).date()
        end = dt_util.as_local(end_date).date() + timedelta(days=1)
        return [
            e
            for e in self._events(start, end)
            if e.end_datetime_local > start_date and e.start_datetime_local < end_date
        ]

    async def async_added_to_hass(self) -> None:
        """Refresh on any task change."""
        self.async_on_remove(
            self.manager.async_add_listener(lambda *_: self.async_write_ha_state())
        )
