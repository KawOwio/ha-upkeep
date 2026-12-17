"""TaskManager: owns Upkeep's tasks, their storage and their schedule."""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, datetime
import logging
from typing import Any, Literal

from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    label_registry as lr,
)
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from homeassistant.util.ulid import ulid_now

from .const import (
    ATTR_INTERVAL,
    ATTR_LABELS,
    ATTR_SCHEDULE_TYPE,
    ATTR_START_DATE,
    DEFAULT_WARN_DAYS,
    DOMAIN,
    EVENT_TASK_COMPLETED,
    EVENT_TASK_DUE,
    EVENT_TASK_OVERDUE,
    EVENT_TASK_UPCOMING,
    MAX_HISTORY,
    SAVE_DELAY,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)
from .models import Completion, Interval, ScheduleType, Task, TaskStatus
from .schedule import (
    ScheduleError,
    compute_next_due,
    compute_status,
    days_until_due,
    next_due_after_completion,
    next_due_after_skip,
)

_LOGGER = logging.getLogger(__name__)

type ChangeAction = Literal["created", "updated", "removed"]
type ChangeListener = Callable[[ChangeAction, Task], None]

# Fields that change how next_due is computed.
_SCHEDULE_FIELDS = {"schedule_type", "interval", "start_date", "due_date", "last_completed"}


class UpkeepStore(Store[dict[str, Any]]):
    """Storage with a migration hook, so schema changes are migrations."""

    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: dict[str, Any]
    ) -> dict[str, Any]:
        # Version 1.1 is the first version; future migrations go here.
        return old_data


class TaskManager:
    """Keeps tasks in memory, persists them and recomputes due states."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialise."""
        self.hass = hass
        self._store = UpkeepStore(
            hass, STORAGE_VERSION, STORAGE_KEY, minor_version=STORAGE_MINOR_VERSION
        )
        self.tasks: dict[str, Task] = {}
        self._history: dict[str, list[Completion]] = {}
        self._statuses: dict[str, TaskStatus] = {}
        self._listeners: list[ChangeListener] = []
        self._unsubs: list[CALLBACK_TYPE] = []

    # ------------------------------------------------------------------ setup

    async def async_load(self) -> None:
        """Load tasks from storage and start the daily recompute."""
        data = await self._store.async_load() or {}
        for raw in data.get("tasks", []):
            try:
                task = Task.from_dict(raw)
            except (KeyError, ValueError) as err:
                _LOGGER.warning("Skipping unreadable task %s: %s", raw.get("id"), err)
                continue
            self.tasks[task.id] = task
        for task_id, entries in data.get("history", {}).items():
            if task_id in self.tasks:
                self._history[task_id] = [Completion.from_dict(e) for e in entries]

        # Seed statuses without firing events, so a restart does not re-notify.
        today = self.today()
        for task in self.tasks.values():
            self._statuses[task.id] = compute_status(task, today)

        self._unsubs.append(
            async_track_time_change(self.hass, self._async_midnight, hour=0, minute=0, second=5)
        )
        self._unsubs.append(
            self.hass.bus.async_listen(ar.EVENT_AREA_REGISTRY_UPDATED, self._async_area_updated)
        )
        self._unsubs.append(
            self.hass.bus.async_listen(lr.EVENT_LABEL_REGISTRY_UPDATED, self._async_label_updated)
        )
        self._unsubs.append(
            self.hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, self._async_device_updated)
        )

    async def async_unload(self) -> None:
        """Stop listeners and flush pending writes."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        await self._store.async_save(self._data_to_save())

    @callback
    def _data_to_save(self) -> dict[str, Any]:
        return {
            "tasks": [task.as_dict() for task in self.tasks.values()],
            "history": {
                task_id: [entry.as_dict() for entry in entries]
                for task_id, entries in self._history.items()
                if entries
            },
        }

    @callback
    def _schedule_save(self) -> None:
        self._store.async_delay_save(self._data_to_save, SAVE_DELAY)

    # -------------------------------------------------------------- listening

    @callback
    def async_add_listener(self, listener: ChangeListener) -> CALLBACK_TYPE:
        """Call listener(action, task) whenever a task changes."""
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            self._listeners.remove(listener)

        return remove

    @callback
    def _changed(self, action: ChangeAction, task: Task) -> None:
        if action == "removed":
            self._statuses.pop(task.id, None)
        else:
            self._check_transition(task, self.today())
        self._schedule_save()
        for listener in list(self._listeners):
            listener(action, task)

    # ----------------------------------------------------------------- reads

    @staticmethod
    def today() -> date:
        """Today in the Home Assistant time zone."""
        return dt_util.now().date()

    def get_task(self, task_id: str) -> Task:
        """Return a task or raise a user-facing error."""
        if (task := self.tasks.get(task_id)) is None:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="task_not_found",
                translation_placeholders={"task_id": task_id},
            )
        return task

    def get_history(self, task_id: str) -> list[Completion]:
        """Completions for a task, newest first."""
        self.get_task(task_id)
        return list(self._history.get(task_id, []))

    def status(self, task: Task) -> TaskStatus:
        """Current status of a task."""
        return compute_status(task, self.today())

    def serialize(self, task: Task) -> dict[str, Any]:
        """Task as sent to the frontend: stored fields plus computed state."""
        today = self.today()
        return {
            **task.as_dict(),
            "status": str(compute_status(task, today)),
            "days_until_due": days_until_due(task, today),
        }

    # ---------------------------------------------------------------- writes

    async def async_create_task(self, data: dict[str, Any]) -> Task:
        """Create a task from validated fields."""
        now = dt_util.utcnow()
        task = Task(
            id=ulid_now(),
            name=data["name"],
            schedule_type=ScheduleType(data[ATTR_SCHEDULE_TYPE]),
            created_at=now,
            updated_at=now,
            warn_days=DEFAULT_WARN_DAYS,
        )
        self._apply(task, data)
        if task.schedule_type is not ScheduleType.ONE_OFF and task.start_date is None:
            task.start_date = self.today()
        self._validate(task)
        task.next_due = compute_next_due(task, self.today())
        self.tasks[task.id] = task
        self._changed("created", task)
        return task

    async def async_update_task(self, task_id: str, data: dict[str, Any]) -> Task:
        """Update a task's editable fields."""
        task = self.get_task(task_id)
        original = Task.from_dict(task.as_dict())
        self._apply(task, data)
        if task.schedule_type is not ScheduleType.ONE_OFF and task.start_date is None:
            task.start_date = self.today()
        try:
            self._validate(task)
        except ServiceValidationError:
            self.tasks[task_id] = original
            raise
        if _SCHEDULE_FIELDS & data.keys():
            task.next_due = compute_next_due(task, self.today())
        task.updated_at = dt_util.utcnow()
        self._changed("updated", task)
        return task

    async def async_remove_task(self, task_id: str) -> None:
        """Delete a task and its history."""
        task = self.get_task(task_id)
        del self.tasks[task_id]
        self._history.pop(task_id, None)
        self._changed("removed", task)

    @callback
    def async_set_archived(self, task_id: str, archived: bool = True) -> Task:
        """Archive (hide) or restore a task, keeping its history."""
        task = self.get_task(task_id)
        task.archived = archived
        task.updated_at = dt_util.utcnow()
        self._changed("updated", task)
        return task

    @callback
    def async_complete(
        self,
        task_id: str,
        *,
        completed_at: datetime | None = None,
        completed_by: str | None = None,
        note: str | None = None,
    ) -> Task:
        """Mark a task done and move its next due date on."""
        task = self.get_task(task_id)
        completed_at = completed_at or dt_util.now()
        if completed_at.tzinfo is None:
            completed_at = completed_at.replace(tzinfo=dt_util.get_default_time_zone())
        completed_on = dt_util.as_local(completed_at).date()
        today = self.today()

        entry = Completion(
            completed_at=completed_at,
            completed_by=completed_by,
            note=note,
            due_at_completion=task.next_due,
        )
        history = self._history.setdefault(task_id, [])
        history.append(entry)
        history.sort(key=lambda e: e.completed_at, reverse=True)
        del history[MAX_HISTORY:]

        task.next_due = next_due_after_completion(task, completed_on, today)
        if task.last_completed is None or completed_on > task.last_completed:
            task.last_completed = completed_on
        task.snoozed_until = None
        task.updated_at = dt_util.utcnow()

        self.hass.bus.async_fire(
            EVENT_TASK_COMPLETED,
            {
                **self._event_data(task),
                "completed_at": completed_at.isoformat(),
                "completed_by": completed_by,
                "note": note,
            },
        )
        self._changed("updated", task)
        return task

    @callback
    def async_snooze(self, task_id: str, until: date | None) -> Task:
        """Hide a task until a date without changing its schedule; None unsnoozes."""
        task = self.get_task(task_id)
        if until is not None and until <= self.today():
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="snooze_in_past"
            )
        task.snoozed_until = until
        task.updated_at = dt_util.utcnow()
        self._changed("updated", task)
        return task

    @callback
    def async_skip(self, task_id: str) -> Task:
        """Drop the current occurrence of a fixed task without logging it."""
        task = self.get_task(task_id)
        try:
            task.next_due = next_due_after_skip(task, self.today())
        except ScheduleError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="skip_not_fixed"
            ) from err
        task.snoozed_until = None
        task.updated_at = dt_util.utcnow()
        self._changed("updated", task)
        return task

    # --------------------------------------------------------------- helpers

    def _apply(self, task: Task, data: dict[str, Any]) -> None:
        for key, value in data.items():
            if key == ATTR_LABELS:
                value = self._resolve_labels(value)
            elif key == ATTR_INTERVAL and value is not None:
                value = Interval.from_dict(value)
            elif key == ATTR_SCHEDULE_TYPE:
                value = ScheduleType(value)
            elif key == ATTR_START_DATE and value is None and task.start_date:
                continue  # Recurring tasks keep their anchor date.
            if key in Task.__dataclass_fields__ and key not in {"id", "created_at"}:
                setattr(task, key, value)

    def _validate(self, task: Task) -> None:
        if task.schedule_type is not ScheduleType.ONE_OFF and task.interval is None:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="interval_required"
            )
        if task.last_completed and task.last_completed > self.today():
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="last_completed_in_future"
            )

    @callback
    def _resolve_labels(self, values: list[str]) -> list[str]:
        """Map label ids or tag names to label ids, creating labels for new names."""
        registry = lr.async_get(self.hass)
        label_ids: list[str] = []
        for value in values:
            label = registry.async_get_label(value) or registry.async_get_label_by_name(value)
            if label is None:
                label = registry.async_create(value)
            if label.label_id not in label_ids:
                label_ids.append(label.label_id)
        return label_ids

    @staticmethod
    def _event_data(task: Task) -> dict[str, Any]:
        return {
            "task_id": task.id,
            "name": task.name,
            "next_due": task.next_due.isoformat() if task.next_due else None,
            "area_id": task.area_id,
            "assignees": list(task.assignees),
            "labels": list(task.labels),
            "notify_upcoming": task.notify_upcoming,
        }

    @callback
    def _check_transition(self, task: Task, today: date) -> bool:
        """Fire due/overdue/upcoming events when a task moves into those states."""
        new = compute_status(task, today)
        old = self._statuses.get(task.id)
        self._statuses[task.id] = new
        if new == old or task.archived:
            return new != old
        if new is TaskStatus.DUE:
            self.hass.bus.async_fire(EVENT_TASK_DUE, self._event_data(task))
        elif new is TaskStatus.OVERDUE:
            self.hass.bus.async_fire(EVENT_TASK_OVERDUE, self._event_data(task))
        elif new is TaskStatus.UPCOMING and old is not None:
            # Not when a task is created or loaded already inside its warning window.
            self.hass.bus.async_fire(EVENT_TASK_UPCOMING, self._event_data(task))
        return True

    @callback
    def async_recompute(self) -> None:
        """Re-evaluate every task's status for today; notify on changes."""
        today = self.today()
        for task in list(self.tasks.values()):
            if self._check_transition(task, today):
                for listener in list(self._listeners):
                    listener("updated", task)

    @callback
    def _async_midnight(self, _now: datetime) -> None:
        self.async_recompute()

    @callback
    def _async_area_updated(self, event: Event[ar.EventAreaRegistryUpdatedData]) -> None:
        if event.data["action"] == "remove":
            self._clear_field("area_id", event.data["area_id"])

    @callback
    def _async_device_updated(self, event: Event[dr.EventDeviceRegistryUpdatedData]) -> None:
        if event.data["action"] == "remove":
            self._clear_field("device_id", event.data["device_id"])

    @callback
    def _async_label_updated(self, event: Event[lr.EventLabelRegistryUpdatedData]) -> None:
        if event.data["action"] != "remove":
            return
        label_id = event.data["label_id"]
        for task in self.tasks.values():
            if label_id in task.labels:
                task.labels.remove(label_id)
                self._changed("updated", task)

    @callback
    def _clear_field(self, field: str, value: str) -> None:
        for task in self.tasks.values():
            if getattr(task, field) == value:
                setattr(task, field, None)
                self._changed("updated", task)
