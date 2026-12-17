"""Data models for Upkeep tasks and their completion history.

These are plain dataclasses with no Home Assistant imports so they can be
unit tested on their own and serialised straight into the storage file.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, time
from enum import StrEnum
from typing import Any


class ScheduleType(StrEnum):
    """How a task's next due date is worked out."""

    FLOATING = "floating"
    """Next due counts from when the task was last completed."""

    FIXED = "fixed"
    """Due on a calendar schedule, regardless of when it was completed."""

    ONE_OFF = "one_off"
    """Done once, optionally by a due date."""


class IntervalUnit(StrEnum):
    """Unit of a repeat interval."""

    DAYS = "days"
    WEEKS = "weeks"
    MONTHS = "months"
    YEARS = "years"


class TaskStatus(StrEnum):
    """Where a task stands today."""

    OVERDUE = "overdue"
    DUE = "due"
    UPCOMING = "upcoming"
    OK = "ok"
    SNOOZED = "snoozed"
    DONE = "done"


@dataclass(frozen=True, slots=True)
class Interval:
    """A repeat interval such as 6 weeks."""

    value: int
    unit: IntervalUnit

    def as_dict(self) -> dict[str, Any]:
        """Serialise."""
        return {"value": self.value, "unit": str(self.unit)}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Interval:
        """Deserialise."""
        return cls(value=int(data["value"]), unit=IntervalUnit(data["unit"]))


def _date_or_none(value: str | None) -> date | None:
    return date.fromisoformat(value) if value else None


def _iso(value: date | datetime | None) -> str | None:
    return value.isoformat() if value else None


@dataclass(slots=True)
class Completion:
    """One time a task was done."""

    completed_at: datetime
    completed_by: str | None = None
    note: str | None = None
    due_at_completion: date | None = None

    def as_dict(self) -> dict[str, Any]:
        """Serialise."""
        return {
            "completed_at": self.completed_at.isoformat(),
            "completed_by": self.completed_by,
            "note": self.note,
            "due_at_completion": _iso(self.due_at_completion),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Completion:
        """Deserialise."""
        return cls(
            completed_at=datetime.fromisoformat(data["completed_at"]),
            completed_by=data.get("completed_by"),
            note=data.get("note"),
            due_at_completion=_date_or_none(data.get("due_at_completion")),
        )


@dataclass(slots=True)
class Task:
    """A maintenance task."""

    id: str
    name: str
    schedule_type: ScheduleType
    created_at: datetime
    updated_at: datetime
    description: str | None = None
    icon: str | None = None
    interval: Interval | None = None
    start_date: date | None = None
    due_date: date | None = None
    warn_days: int = 7
    notify_upcoming: bool = False
    due_time: time | None = None
    catch_up: bool = False
    area_id: str | None = None
    device_id: str | None = None
    assignees: list[str] = field(default_factory=list)
    labels: list[str] = field(default_factory=list)
    last_completed: date | None = None
    next_due: date | None = None
    snoozed_until: date | None = None
    archived: bool = False

    def as_dict(self) -> dict[str, Any]:
        """Serialise."""
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "icon": self.icon,
            "schedule_type": str(self.schedule_type),
            "interval": self.interval.as_dict() if self.interval else None,
            "start_date": _iso(self.start_date),
            "due_date": _iso(self.due_date),
            "warn_days": self.warn_days,
            "notify_upcoming": self.notify_upcoming,
            "due_time": self.due_time.strftime("%H:%M") if self.due_time else None,
            "catch_up": self.catch_up,
            "area_id": self.area_id,
            "device_id": self.device_id,
            "assignees": list(self.assignees),
            "labels": list(self.labels),
            "last_completed": _iso(self.last_completed),
            "next_due": _iso(self.next_due),
            "snoozed_until": _iso(self.snoozed_until),
            "archived": self.archived,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat(),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Task:
        """Deserialise."""
        interval = data.get("interval")
        return cls(
            id=data["id"],
            name=data["name"],
            description=data.get("description"),
            icon=data.get("icon"),
            schedule_type=ScheduleType(data["schedule_type"]),
            interval=Interval.from_dict(interval) if interval else None,
            start_date=_date_or_none(data.get("start_date")),
            due_date=_date_or_none(data.get("due_date")),
            warn_days=int(data.get("warn_days", 7)),
            notify_upcoming=bool(data.get("notify_upcoming", False)),
            due_time=time.fromisoformat(data["due_time"]) if data.get("due_time") else None,
            catch_up=bool(data.get("catch_up", False)),
            area_id=data.get("area_id"),
            device_id=data.get("device_id"),
            assignees=list(data.get("assignees") or []),
            labels=list(data.get("labels") or []),
            last_completed=_date_or_none(data.get("last_completed")),
            next_due=_date_or_none(data.get("next_due")),
            snoozed_until=_date_or_none(data.get("snoozed_until")),
            archived=bool(data.get("archived", False)),
            created_at=datetime.fromisoformat(data["created_at"]),
            updated_at=datetime.fromisoformat(data["updated_at"]),
        )
