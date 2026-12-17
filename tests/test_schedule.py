"""Unit tests for the schedule maths (no Home Assistant needed)."""

from datetime import UTC, date, datetime

import pytest

from custom_components.upkeep.models import (
    Interval,
    IntervalUnit,
    ScheduleType,
    Task,
    TaskStatus,
)
from custom_components.upkeep.schedule import (
    ScheduleError,
    add_interval,
    add_months,
    compute_next_due,
    compute_status,
    days_until_due,
    next_due_after_completion,
    next_due_after_skip,
    occurrence_after,
    projected_due_dates,
)

NOW = datetime(2026, 1, 1, tzinfo=UTC)
TODAY = date(2026, 1, 15)


def make(schedule_type: ScheduleType, **kwargs) -> Task:
    return Task(
        id="t1",
        name="Task",
        schedule_type=schedule_type,
        created_at=NOW,
        updated_at=NOW,
        **kwargs,
    )


def every(value: int, unit: str) -> Interval:
    return Interval(value, IntervalUnit(unit))


@pytest.mark.parametrize(
    ("start", "months", "expected"),
    [
        (date(2026, 1, 31), 1, date(2026, 2, 28)),
        (date(2028, 1, 31), 1, date(2028, 2, 29)),
        (date(2026, 1, 31), 2, date(2026, 3, 31)),
        (date(2026, 11, 30), 3, date(2027, 2, 28)),
        (date(2028, 2, 29), 12, date(2029, 2, 28)),
        (date(2026, 5, 15), -5, date(2025, 12, 15)),
    ],
)
def test_add_months(start: date, months: int, expected: date) -> None:
    assert add_months(start, months) == expected


@pytest.mark.parametrize(
    ("interval", "expected"),
    [
        (every(10, "days"), date(2026, 1, 25)),
        (every(2, "weeks"), date(2026, 1, 29)),
        (every(1, "months"), date(2026, 2, 15)),
        (every(1, "years"), date(2027, 1, 15)),
    ],
)
def test_add_interval(interval: Interval, expected: date) -> None:
    assert add_interval(TODAY, interval) == expected


def test_occurrences_are_computed_from_the_anchor() -> None:
    """A schedule anchored on the 31st returns to the 31st after a short month."""
    anchor = date(2026, 1, 31)
    monthly = every(1, "months")
    assert occurrence_after(anchor, monthly, date(2026, 2, 1)) == date(2026, 2, 28)
    assert occurrence_after(anchor, monthly, date(2026, 2, 28)) == date(2026, 3, 31)
    assert occurrence_after(anchor, monthly, anchor) == date(2026, 2, 28)
    assert occurrence_after(anchor, monthly, anchor, inclusive=True) == anchor
    assert occurrence_after(anchor, monthly, date(2025, 6, 1)) == anchor


@pytest.mark.parametrize("unit", ["days", "weeks", "months", "years"])
def test_occurrence_after_is_first_strictly_later(unit: str) -> None:
    anchor = date(2024, 2, 29)
    interval = every(3, unit)
    for offset in range(0, 1500, 37):
        after = date.fromordinal(anchor.toordinal() + offset)
        result = occurrence_after(anchor, interval, after)
        assert result > after
        # No occurrence is skipped between `after` and the result.
        steps = 0
        while (occ := add_interval(anchor, interval, steps)) <= after:
            steps += 1
        assert occ == result


# Floating ----------------------------------------------------------------


def test_floating_first_due_is_start_date() -> None:
    task = make(ScheduleType.FLOATING, interval=every(6, "weeks"), start_date=date(2026, 2, 1))
    assert compute_next_due(task, TODAY) == date(2026, 2, 1)


def test_floating_counts_from_completion() -> None:
    task = make(ScheduleType.FLOATING, interval=every(6, "weeks"), next_due=date(2026, 1, 1))
    # Done two weeks late: next due is six weeks after the real completion.
    assert next_due_after_completion(task, date(2026, 1, 15), TODAY) == date(2026, 2, 26)
    # Done early: same rule.
    assert next_due_after_completion(task, date(2025, 12, 20), TODAY) == date(2026, 1, 31)


def test_floating_recompute_uses_last_completed() -> None:
    task = make(
        ScheduleType.FLOATING,
        interval=every(1, "months"),
        start_date=date(2025, 1, 1),
        last_completed=date(2026, 1, 10),
    )
    assert compute_next_due(task, TODAY) == date(2026, 2, 10)


def test_floating_requires_interval() -> None:
    with pytest.raises(ScheduleError):
        compute_next_due(make(ScheduleType.FLOATING), TODAY)


# Fixed -------------------------------------------------------------------


def boiler(**kwargs) -> Task:
    """Serviced every year on 1 March."""
    fields = {"next_due": date(2026, 3, 1), **kwargs}
    return make(
        ScheduleType.FIXED,
        interval=every(1, "years"),
        start_date=date(2026, 3, 1),
        **fields,
    )


def test_fixed_first_due_is_anchor() -> None:
    task = boiler(next_due=None)
    assert compute_next_due(task, TODAY) == date(2026, 3, 1)


def test_fixed_on_time() -> None:
    assert next_due_after_completion(boiler(), date(2026, 3, 1), TODAY) == date(2027, 3, 1)


def test_fixed_late_jumps_to_next_future_occurrence() -> None:
    assert next_due_after_completion(boiler(), date(2026, 4, 20), TODAY) == date(2027, 3, 1)
    weekly_bins = make(
        ScheduleType.FIXED,
        interval=every(1, "weeks"),
        start_date=date(2026, 1, 6),  # a Tuesday
        next_due=date(2026, 1, 6),
    )
    # Missed two weeks; done on Thursday 22nd. Next is Tuesday 27th.
    assert next_due_after_completion(weekly_bins, date(2026, 1, 22), TODAY) == date(2026, 1, 27)


def test_fixed_early_covers_upcoming_occurrence() -> None:
    assert next_due_after_completion(boiler(), date(2026, 1, 10), TODAY) == date(2027, 3, 1)


def test_fixed_catch_up_steps_one_occurrence() -> None:
    task = make(
        ScheduleType.FIXED,
        interval=every(1, "weeks"),
        start_date=date(2026, 1, 6),
        next_due=date(2026, 1, 6),
        catch_up=True,
    )
    assert next_due_after_completion(task, date(2026, 1, 22), TODAY) == date(2026, 1, 13)


def test_fixed_month_end_anchor_survives_completions() -> None:
    task = make(
        ScheduleType.FIXED,
        interval=every(1, "months"),
        start_date=date(2026, 1, 31),
        next_due=date(2026, 1, 31),
    )
    task.next_due = next_due_after_completion(task, date(2026, 1, 31), TODAY)
    assert task.next_due == date(2026, 2, 28)
    task.next_due = next_due_after_completion(task, date(2026, 2, 28), TODAY)
    assert task.next_due == date(2026, 3, 31)


def test_fixed_recompute_after_completion() -> None:
    task = boiler(last_completed=date(2026, 3, 2))
    assert compute_next_due(task, TODAY) == date(2027, 3, 1)


def test_fixed_skip() -> None:
    assert next_due_after_skip(boiler(), TODAY) == date(2027, 3, 1)
    with pytest.raises(ScheduleError):
        next_due_after_skip(make(ScheduleType.FLOATING, interval=every(1, "days")), TODAY)


# One-off -----------------------------------------------------------------


def test_one_off() -> None:
    task = make(ScheduleType.ONE_OFF, due_date=date(2026, 1, 20))
    assert compute_next_due(task, TODAY) == date(2026, 1, 20)
    assert next_due_after_completion(task, TODAY, TODAY) is None
    task.last_completed = TODAY
    assert compute_next_due(task, TODAY) is None
    assert compute_status(task, TODAY) is TaskStatus.DONE


def test_one_off_without_date_is_someday() -> None:
    task = make(ScheduleType.ONE_OFF)
    assert compute_next_due(task, TODAY) is None
    assert compute_status(task, TODAY) is TaskStatus.OK
    assert days_until_due(task, TODAY) is None


# Status ------------------------------------------------------------------


@pytest.mark.parametrize(
    ("due", "expected"),
    [
        (date(2026, 1, 14), TaskStatus.OVERDUE),
        (date(2026, 1, 15), TaskStatus.DUE),
        (date(2026, 1, 22), TaskStatus.UPCOMING),
        (date(2026, 1, 23), TaskStatus.OK),
    ],
)
def test_status(due: date, expected: TaskStatus) -> None:
    task = make(ScheduleType.FLOATING, interval=every(1, "months"), next_due=due, warn_days=7)
    assert compute_status(task, TODAY) is expected


def test_snoozed_status_until_snooze_ends() -> None:
    task = make(
        ScheduleType.FLOATING,
        interval=every(1, "months"),
        next_due=date(2026, 1, 1),
        snoozed_until=date(2026, 1, 20),
    )
    assert compute_status(task, TODAY) is TaskStatus.SNOOZED
    assert compute_status(task, date(2026, 1, 20)) is TaskStatus.OVERDUE


def test_task_round_trips_through_dict() -> None:
    task = boiler(
        assignees=["person.alex"],
        labels=["dog"],
        area_id="kitchen",
        last_completed=date(2025, 3, 1),
    )
    assert Task.from_dict(task.as_dict()) == task


def test_projected_due_dates() -> None:
    fixed = make(
        ScheduleType.FIXED,
        interval=every(1, "months"),
        start_date=date(2025, 1, 31),
        next_due=date(2025, 1, 31),
    )
    # Overdue fixed tasks project from the window start, not from years back.
    assert projected_due_dates(fixed, date(2026, 1, 1), date(2026, 4, 1)) == [
        date(2026, 1, 31),
        date(2026, 2, 28),
        date(2026, 3, 31),
    ]
    floating = make(ScheduleType.FLOATING, interval=every(10, "days"), next_due=date(2026, 1, 5))
    assert projected_due_dates(floating, date(2026, 1, 10), date(2026, 2, 1)) == [
        date(2026, 1, 15),
        date(2026, 1, 25),
    ]
    archived = make(ScheduleType.ONE_OFF, next_due=date(2026, 1, 5), archived=True)
    assert projected_due_dates(archived, date(2026, 1, 1), date(2026, 2, 1)) == []
