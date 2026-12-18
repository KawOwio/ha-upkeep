"""Built-in phone notifications for due, overdue and coming-up tasks.

Due and overdue notifications are sent for every task; "coming up" ones only
for tasks with notify_upcoming set. A task's notification goes to the
Companion app phones of the people assigned to it. Each person's phones are
found through the device trackers linked to their person entity. Tasks with
nobody assigned follow the "unassigned" option.
"""

from __future__ import annotations

from datetime import date, timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util import dt as dt_util, slugify

from .const import (
    CONF_NOTIFY,
    CONF_NOTIFY_OVERDUE,
    CONF_NOTIFY_UNASSIGNED,
    DEFAULT_NOTIFY,
    DEFAULT_NOTIFY_OVERDUE,
    DEFAULT_NOTIFY_UNASSIGNED,
    EVENT_TASK_DUE,
    EVENT_TASK_OVERDUE,
    EVENT_TASK_UPCOMING,
    NOTIFY_UNASSIGNED_EVERYONE,
)

if TYPE_CHECKING:
    from . import UpkeepConfigEntry

_LOGGER = logging.getLogger(__name__)

MOBILE_APP = "mobile_app"
EVENT_NOTIFICATION_ACTION = "mobile_app_notification_action"
ACTION_DONE = "UPKEEP_DONE_"
ACTION_SNOOZE = "UPKEEP_SNOOZE_"

# Shown under the task name, which is the notification's title.
MESSAGES = {
    EVENT_TASK_DUE: "Due today",
    EVENT_TASK_OVERDUE: "Overdue",
}


def person_notify_services(hass: HomeAssistant, person_id: str) -> set[str]:
    """Notify services (without the domain) of the Companion app phones linked to a person."""
    state = hass.states.get(person_id)
    if state is None:
        return set()
    ent_reg = er.async_get(hass)
    dev_reg = dr.async_get(hass)
    services: set[str] = set()
    for tracker in state.attributes.get("device_trackers", []):
        entry = ent_reg.async_get(tracker)
        if entry is None or entry.platform != MOBILE_APP or entry.device_id is None:
            continue
        device = dev_reg.async_get(entry.device_id)
        if device is None or not device.name:
            continue
        service = f"mobile_app_{slugify(device.name)}"
        if hass.services.has_service("notify", service):
            services.add(service)
    return services


def notify_targets(hass: HomeAssistant, assignees: list[str], unassigned: str) -> set[str]:
    """Notify services for a task with these assignees."""
    people = list(assignees)
    if not people and unassigned == NOTIFY_UNASSIGNED_EVERYONE:
        people = hass.states.async_entity_ids("person")
    services: set[str] = set()
    for person in people:
        services |= person_notify_services(hass, person)
    return services


async def async_send(
    hass: HomeAssistant, services: set[str], title: str, message: str, data: dict[str, Any]
) -> None:
    """Send one notification to each phone; a failing phone doesn't stop the others."""
    for service in sorted(services):
        try:
            await hass.services.async_call(
                "notify",
                service,
                {"title": title, "message": message, "data": data},
                blocking=True,
            )
        except Exception:  # noqa: BLE001 - one broken phone must not block the rest
            _LOGGER.exception("Could not send an Upkeep notification with notify.%s", service)


def _task_data(task_id: str) -> dict[str, Any]:
    url = f"/upkeep?task={task_id}"
    return {
        "tag": f"upkeep_{task_id}",
        "group": "upkeep",
        "url": url,
        "clickAction": url,
        "actions": [
            {"action": f"{ACTION_DONE}{task_id}", "title": "Mark done"},
            {"action": f"{ACTION_SNOOZE}{task_id}", "title": "Snooze 1 day"},
        ],
    }


def _person_for_user(hass: HomeAssistant, user_id: str | None) -> str | None:
    if user_id is None:
        return None
    for state in hass.states.async_all("person"):
        if state.attributes.get("user_id") == user_id:
            return state.entity_id
    return None


@callback
def async_setup_notifications(hass: HomeAssistant, entry: UpkeepConfigEntry) -> None:
    """Send phone notifications on due/overdue events and handle their buttons."""

    async def on_status(event: Event) -> None:
        options = entry.options
        if not options.get(CONF_NOTIFY, DEFAULT_NOTIFY):
            return
        if event.event_type == EVENT_TASK_OVERDUE and not options.get(
            CONF_NOTIFY_OVERDUE, DEFAULT_NOTIFY_OVERDUE
        ):
            return
        data = event.data
        if event.event_type == EVENT_TASK_UPCOMING:
            if not data.get("notify_upcoming") or not data.get("next_due"):
                return
            days = (date.fromisoformat(data["next_due"]) - dt_util.now().date()).days
            message = f"Due {'tomorrow' if days == 1 else f'in {days} days'}"
        else:
            message = MESSAGES[event.event_type]
        services = notify_targets(
            hass,
            data.get("assignees", []),
            options.get(CONF_NOTIFY_UNASSIGNED, DEFAULT_NOTIFY_UNASSIGNED),
        )
        if services:
            await async_send(
                hass, services, data["name"], message, _task_data(data["task_id"])
            )

    @callback
    def on_action(event: Event) -> None:
        action: str = event.data.get("action", "")
        manager = entry.runtime_data
        try:
            if action.startswith(ACTION_DONE):
                manager.async_complete(
                    action.removeprefix(ACTION_DONE),
                    completed_by=_person_for_user(hass, event.context.user_id),
                )
            elif action.startswith(ACTION_SNOOZE):
                manager.async_snooze(
                    action.removeprefix(ACTION_SNOOZE), manager.today() + timedelta(days=1)
                )
        except Exception:  # noqa: BLE001 - e.g. the task was deleted since the notification
            _LOGGER.warning("Could not handle notification action %s", action, exc_info=True)

    for event_type in (EVENT_TASK_DUE, EVENT_TASK_OVERDUE, EVENT_TASK_UPCOMING):
        entry.async_on_unload(hass.bus.async_listen(event_type, on_status))
    entry.async_on_unload(hass.bus.async_listen(EVENT_NOTIFICATION_ACTION, on_action))
