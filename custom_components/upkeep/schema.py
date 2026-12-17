"""Validation schemas shared by services and the websocket API."""

from __future__ import annotations

from typing import Any

from homeassistant.helpers import config_validation as cv
import voluptuous as vol

from .const import (
    ATTR_AREA_ID,
    ATTR_ASSIGNEES,
    ATTR_CATCH_UP,
    ATTR_DESCRIPTION,
    ATTR_DEVICE_ID,
    ATTR_DUE_DATE,
    ATTR_DUE_TIME,
    ATTR_ICON,
    ATTR_INTERVAL,
    ATTR_INTERVAL_UNIT,
    ATTR_INTERVAL_VALUE,
    ATTR_LABELS,
    ATTR_LAST_COMPLETED,
    ATTR_NAME,
    ATTR_NOTIFY_UPCOMING,
    ATTR_SCHEDULE_TYPE,
    ATTR_START_DATE,
    ATTR_WARN_DAYS,
)
from .models import IntervalUnit, ScheduleType


def _optional_str(value: Any) -> str | None:
    if value is None:
        return None
    value = cv.string(value).strip()
    return value or None


def _person_list(value: Any) -> list[str]:
    persons = cv.entity_ids(value) if value else []
    for entity_id in persons:
        if not entity_id.startswith("person."):
            raise vol.Invalid(f"{entity_id} is not a person entity")
    return persons


def _label_list(value: Any) -> list[str]:
    """Labels are label ids or tag names; names are created as HA labels."""
    if not value:
        return []
    return [label for label in (_optional_str(v) for v in cv.ensure_list(value)) if label]


INTERVAL_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_INTERVAL_VALUE): vol.All(vol.Coerce(int), vol.Range(min=1, max=1000)),
        vol.Required(ATTR_INTERVAL_UNIT): vol.All(cv.string, vol.Coerce(IntervalUnit)),
    }
)

# Every editable task field, all optional; create adds requirements on top.
TASK_FIELDS: dict[vol.Marker, Any] = {
    vol.Optional(ATTR_NAME): vol.All(cv.string, vol.Strip, vol.Length(min=1, max=255)),
    vol.Optional(ATTR_DESCRIPTION): _optional_str,
    vol.Optional(ATTR_ICON): vol.Any(None, cv.icon),
    vol.Optional(ATTR_SCHEDULE_TYPE): vol.All(cv.string, vol.Coerce(ScheduleType)),
    vol.Optional(ATTR_INTERVAL): vol.Any(None, INTERVAL_SCHEMA),
    vol.Optional(ATTR_START_DATE): vol.Any(None, cv.date),
    vol.Optional(ATTR_DUE_DATE): vol.Any(None, cv.date),
    # When it was last done, for tasks that were done before being added.
    vol.Optional(ATTR_LAST_COMPLETED): vol.Any(None, cv.date),
    vol.Optional(ATTR_WARN_DAYS): vol.All(vol.Coerce(int), vol.Range(min=0, max=365)),
    vol.Optional(ATTR_NOTIFY_UPCOMING): cv.boolean,
    vol.Optional(ATTR_DUE_TIME): vol.Any(None, cv.time),
    vol.Optional(ATTR_CATCH_UP): cv.boolean,
    vol.Optional(ATTR_AREA_ID): _optional_str,
    vol.Optional(ATTR_DEVICE_ID): _optional_str,
    vol.Optional(ATTR_ASSIGNEES): _person_list,
    vol.Optional(ATTR_LABELS): _label_list,
}

_REQUIRED_ON_CREATE = (ATTR_NAME, ATTR_SCHEDULE_TYPE)
CREATE_FIELDS: dict[vol.Marker, Any] = {
    key: value for key, value in TASK_FIELDS.items() if key.schema not in _REQUIRED_ON_CREATE
}
for _field in _REQUIRED_ON_CREATE:
    CREATE_FIELDS[vol.Required(_field)] = TASK_FIELDS[vol.Optional(_field)]
