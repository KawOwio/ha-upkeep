"""Due date maths for Upkeep tasks.

Pure functions with no Home Assistant imports. All dates are calendar dates in
the Home Assistant instance's local time zone; callers pass in "today".
"""

from __future__ import annotations

import calendar
from datetime import date, timedelta

from .models import Interval, IntervalUnit, ScheduleType, Task, TaskStatus


class ScheduleError(ValueError):
    """Raised when a schedule action does not apply to a task."""


def add_months(start: date, months: int) -> date:
    """Add months, clamping to the last day of the month (31 Jan + 1 = 28/29 Feb)."""
    month_index = start.year * 12 + (start.month - 1) + months
    year, month = divmod(month_index, 12)
    month += 1
    day = min(start.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)


def add_interval(start: date, interval: Interval, times: int = 1) -> date:
    """Add an interval to a date a number of times."""
    value = interval.value * times
    match interval.unit:
        case IntervalUnit.DAYS:
            return start + timedelta(days=value)
        case IntervalUnit.WEEKS:
            return start + timedelta(weeks=value)
        case IntervalUnit.MONTHS:
            return add_months(start, value)
        case IntervalUnit.YEARS:
            return add_months(start, 12 * value)
    raise ScheduleError(f"Unknown interval unit {interval.unit}")


def _rough_steps(anchor: date, interval: Interval, target: date) -> int:
    """Estimate how many steps from anchor reach target (may be off by one)."""
    match interval.unit:
        case IntervalUnit.DAYS | IntervalUnit.WEEKS:
            step_days = interval.value * (7 if interval.unit is IntervalUnit.WEEKS else 1)
            return (target - anchor).days // step_days
        case _:
            months = (target.year - anchor.year) * 12 + target.month - anchor.month
            per_step = interval.value * (12 if interval.unit is IntervalUnit.YEARS else 1)
            return months // per_step


def occurrence_after(
    anchor: date, interval: Interval, after: date, *, inclusive: bool = False
) -> date:
    """Return the first occurrence of anchor + k * interval (k >= 0) after a date.

    Each occurrence is computed from the anchor, not from the previous one, so
    a schedule anchored on the 31st lands on the 31st whenever the month has one.
    """
    steps = max(0, _rough_steps(anchor, interval, after) - 1)
    while True:
        candidate = add_interval(anchor, interval, steps)
        if candidate > after or (inclusive and candidate == after):
            return candidate
        steps += 1


def _anchor(task: Task, today: date) -> date:
    return task.start_date or today


def compute_next_due(task: Task, today: date) -> date | None:
    """Work out next_due from a task's settings and last completion.

    Used when a task is created or its schedule is edited.
    """
    match task.schedule_type:
        case ScheduleType.ONE_OFF:
            return None if task.last_completed else task.due_date
        case ScheduleType.FLOATING:
            if task.interval is None:
                raise ScheduleError("A floating task needs an interval")
            if task.last_completed:
                return add_interval(task.last_completed, task.interval)
            return task.start_date or today
        case ScheduleType.FIXED:
            if task.interval is None:
                raise ScheduleError("A fixed task needs an interval")
            anchor = _anchor(task, today)
            if task.last_completed and task.last_completed >= anchor:
                return occurrence_after(anchor, task.interval, task.last_completed)
            return anchor
    raise ScheduleError(f"Unknown schedule type {task.schedule_type}")


def next_due_after_completion(task: Task, completed_on: date, today: date) -> date | None:
    """Work out next_due once a task is marked done on a given date."""
    match task.schedule_type:
        case ScheduleType.ONE_OFF:
            return None
        case ScheduleType.FLOATING:
            assert task.interval is not None
            return add_interval(completed_on, task.interval)
        case ScheduleType.FIXED:
            assert task.interval is not None
            anchor = _anchor(task, today)
            current = task.next_due or anchor
            if task.catch_up:
                # Step one occurrence at a time; every occurrence matters.
                return occurrence_after(anchor, task.interval, current)
            # Late completion jumps past missed occurrences; early completion
            # covers the upcoming occurrence.
            return occurrence_after(anchor, task.interval, max(current, completed_on))
    raise ScheduleError(f"Unknown schedule type {task.schedule_type}")


def next_due_after_skip(task: Task, today: date) -> date:
    """Drop the current occurrence of a fixed task without completing it."""
    if task.schedule_type is not ScheduleType.FIXED:
        raise ScheduleError("Only fixed tasks can skip an occurrence")
    assert task.interval is not None
    anchor = _anchor(task, today)
    return occurrence_after(anchor, task.interval, task.next_due or anchor)


def compute_status(task: Task, today: date) -> TaskStatus:
    """Return where a task stands today."""
    if task.schedule_type is ScheduleType.ONE_OFF and task.last_completed:
        return TaskStatus.DONE
    if task.snoozed_until and task.snoozed_until > today:
        return TaskStatus.SNOOZED
    if task.next_due is None:
        return TaskStatus.OK
    if task.next_due < today:
        return TaskStatus.OVERDUE
    if task.next_due == today:
        return TaskStatus.DUE
    if (task.next_due - today).days <= task.warn_days:
        return TaskStatus.UPCOMING
    return TaskStatus.OK


def days_until_due(task: Task, today: date) -> int | None:
    """Days until next_due; negative when overdue."""
    if task.next_due is None:
        return None
    return (task.next_due - today).days


def projected_due_dates(task: Task, start: date, end: date, limit: int = 366) -> list[date]:
    """Due dates of a task falling in [start, end), for calendar views.

    The first is the real next_due; later ones assume each occurrence is done
    on time, which is exact for fixed tasks and a forecast for floating ones.
    """
    if task.next_due is None or task.archived:
        return []
    dates: list[date] = []
    current = task.next_due
    if task.schedule_type is ScheduleType.ONE_OFF or task.interval is None:
        return [current] if start <= current < end else []
    anchor = task.start_date or current
    if task.schedule_type is ScheduleType.FIXED and current < start:
        # Jump straight to the window instead of stepping through it.
        current = occurrence_after(anchor, task.interval, start, inclusive=True)
    while current < end and len(dates) < limit:
        if current >= start:
            dates.append(current)
        if task.schedule_type is ScheduleType.FIXED:
            current = occurrence_after(anchor, task.interval, current)
        else:
            current = add_interval(current, task.interval)
    return dates
