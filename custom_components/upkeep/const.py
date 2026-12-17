"""Constants for the Upkeep integration."""

from datetime import time
from typing import Final

DOMAIN: Final = "upkeep"
DEFAULT_NAME: Final = "Upkeep"

STORAGE_KEY: Final = "upkeep.tasks"
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 1
SAVE_DELAY: Final = 1

DEFAULT_ICON: Final = "mdi:wrench"
DEFAULT_WARN_DAYS: Final = 7
# When due/overdue/upcoming events and notifications go out if a task has no time.
DEFAULT_DUE_TIME: Final = time(12, 0)
MAX_HISTORY: Final = 100

EVENT_TASK_DUE: Final = "upkeep_task_due"
EVENT_TASK_OVERDUE: Final = "upkeep_task_overdue"
EVENT_TASK_COMPLETED: Final = "upkeep_task_completed"
EVENT_TASK_UPCOMING: Final = "upkeep_task_upcoming"

# Fields shared by services and the websocket API.
ATTR_TASK_ID: Final = "task_id"
ATTR_NAME: Final = "name"
ATTR_DESCRIPTION: Final = "description"
ATTR_ICON: Final = "icon"
ATTR_SCHEDULE_TYPE: Final = "schedule_type"
ATTR_INTERVAL: Final = "interval"
ATTR_INTERVAL_VALUE: Final = "value"
ATTR_INTERVAL_UNIT: Final = "unit"
ATTR_START_DATE: Final = "start_date"
ATTR_DUE_DATE: Final = "due_date"
ATTR_LAST_COMPLETED: Final = "last_completed"
ATTR_WARN_DAYS: Final = "warn_days"
ATTR_NOTIFY_UPCOMING: Final = "notify_upcoming"
ATTR_DUE_TIME: Final = "due_time"
ATTR_CATCH_UP: Final = "catch_up"
ATTR_AREA_ID: Final = "area_id"
ATTR_DEVICE_ID: Final = "device_id"
ATTR_ASSIGNEES: Final = "assignees"
ATTR_LABELS: Final = "labels"
ATTR_COMPLETED_AT: Final = "completed_at"
ATTR_COMPLETED_BY: Final = "completed_by"
ATTR_NOTE: Final = "note"
ATTR_UNTIL: Final = "until"
ATTR_DAYS: Final = "days"

# Options: built-in phone notifications.
CONF_NOTIFY: Final = "notify"
CONF_NOTIFY_OVERDUE: Final = "notify_overdue"
CONF_NOTIFY_UNASSIGNED: Final = "notify_unassigned"
NOTIFY_UNASSIGNED_EVERYONE: Final = "everyone"
NOTIFY_UNASSIGNED_NOBODY: Final = "nobody"
DEFAULT_NOTIFY: Final = True
DEFAULT_NOTIFY_OVERDUE: Final = True
DEFAULT_NOTIFY_UNASSIGNED: Final = NOTIFY_UNASSIGNED_NOBODY
ATTR_PERSON: Final = "person"
