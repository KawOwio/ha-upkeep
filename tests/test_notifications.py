"""Tests for built-in phone notifications."""

from datetime import date
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import Context, HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util import slugify
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.upkeep.const import (
    CONF_NOTIFY,
    CONF_NOTIFY_OVERDUE,
    CONF_NOTIFY_UNASSIGNED,
    DOMAIN,
    EVENT_TASK_DUE,
    EVENT_TASK_OVERDUE,
    EVENT_TASK_UPCOMING,
)
from custom_components.upkeep.manager import TaskManager

pytestmark = pytest.mark.freeze_time("2026-01-15 12:00:00+00:00")


@pytest.fixture
def phones(hass: HomeAssistant) -> list[ServiceCall]:
    """Two people, each with one Companion app phone; returns the notify calls."""
    calls: list[ServiceCall] = []
    mobile_entry = MockConfigEntry(domain="mobile_app")
    mobile_entry.add_to_hass(hass)
    dev_reg = dr.async_get(hass)
    ent_reg = er.async_get(hass)
    for person, phone, user in (
        ("alex", "Alex phone", "user-alex"),
        ("sam", "Sam's Pixel", "user-sam"),
    ):
        device = dev_reg.async_get_or_create(
            config_entry_id=mobile_entry.entry_id, identifiers={("mobile_app", phone)}, name=phone
        )
        tracker = ent_reg.async_get_or_create(
            "device_tracker", "mobile_app", phone, device_id=device.id
        )
        hass.states.async_set(
            f"person.{person}",
            "home",
            {"device_trackers": [tracker.entity_id], "user_id": user},
        )

        async def handler(call: ServiceCall) -> None:
            calls.append(call)

        hass.services.async_register("notify", f"mobile_app_{slugify(phone)}", handler)
    return calls


async def create(hass: HomeAssistant, **fields: Any) -> dict[str, Any]:
    result = await hass.services.async_call(
        DOMAIN, "create_task", fields, blocking=True, return_response=True
    )
    return result["task"]


def fire(hass: HomeAssistant, event: str, task: dict[str, Any]) -> None:
    hass.bus.async_fire(
        event, {"task_id": task["id"], "name": task["name"], "assignees": task["assignees"]}
    )


async def test_assigned_task_goes_to_their_phone(
    hass: HomeAssistant, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    task = await create(hass, name="Walk dog", schedule_type="one_off", assignees=["person.sam"])
    fire(hass, EVENT_TASK_DUE, task)
    await hass.async_block_till_done()

    assert [c.service for c in phones] == ["mobile_app_sam_s_pixel"]
    call = phones[0].data
    assert call["title"] == "Walk dog"
    assert call["message"] == "Due today"
    assert call["data"]["url"] == f"/upkeep?task={task['id']}"
    assert [a["title"] for a in call["data"]["actions"]] == ["Mark done", "Snooze 1 day"]


async def test_unassigned_task_by_default_notifies_nobody(
    hass: HomeAssistant, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    task = await create(hass, name="Descale kettle", schedule_type="one_off")
    fire(hass, EVENT_TASK_DUE, task)
    await hass.async_block_till_done()
    assert phones == []


async def test_unassigned_task_goes_to_everyone_when_chosen(
    hass: HomeAssistant, entry: MockConfigEntry, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    hass.config_entries.async_update_entry(entry, options={CONF_NOTIFY_UNASSIGNED: "everyone"})
    task = await create(hass, name="Descale kettle", schedule_type="one_off")
    fire(hass, EVENT_TASK_OVERDUE, task)
    await hass.async_block_till_done()

    assert sorted(c.service for c in phones) == ["mobile_app_alex_phone", "mobile_app_sam_s_pixel"]
    assert phones[0].data["title"] == "Descale kettle"
    assert phones[0].data["message"] == "Overdue"


async def test_options_limit_notifications(
    hass: HomeAssistant, entry: MockConfigEntry, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    task = await create(hass, name="Descale kettle", schedule_type="one_off")

    hass.config_entries.async_update_entry(
        entry,
        options={CONF_NOTIFY: True, CONF_NOTIFY_OVERDUE: False, CONF_NOTIFY_UNASSIGNED: "nobody"},
    )
    fire(hass, EVENT_TASK_DUE, task)
    assigned = await create(
        hass, name="Walk dog", schedule_type="one_off", assignees=["person.alex"]
    )
    fire(hass, EVENT_TASK_OVERDUE, assigned)
    await hass.async_block_till_done()
    assert phones == []

    hass.config_entries.async_update_entry(entry, options={CONF_NOTIFY: False})
    fire(hass, EVENT_TASK_DUE, assigned)
    await hass.async_block_till_done()
    assert phones == []


async def test_notification_buttons(
    hass: HomeAssistant, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    task = await create(hass, name="Walk dog", schedule_type="one_off", due_date="2026-01-15")

    hass.bus.async_fire(
        "mobile_app_notification_action",
        {"action": f"UPKEEP_SNOOZE_{task['id']}"},
    )
    await hass.async_block_till_done()
    assert manager.get_task(task["id"]).snoozed_until == date(2026, 1, 16)

    hass.bus.async_fire(
        "mobile_app_notification_action",
        {"action": f"UPKEEP_DONE_{task['id']}"},
        context=Context(user_id="user-alex"),
    )
    await hass.async_block_till_done()
    history = manager.get_history(task["id"])
    assert len(history) == 1
    assert history[0].completed_by == "person.alex"

    # Unknown tasks and other apps' actions are ignored.
    hass.bus.async_fire("mobile_app_notification_action", {"action": "UPKEEP_DONE_missing"})
    hass.bus.async_fire("mobile_app_notification_action", {"action": "SOMETHING_ELSE"})
    await hass.async_block_till_done()


async def test_send_test_notification(
    hass: HomeAssistant, manager: TaskManager, phones: list[ServiceCall]
) -> None:
    result = await hass.services.async_call(
        DOMAIN,
        "send_test_notification",
        {"person": "person.alex"},
        blocking=True,
        return_response=True,
    )
    assert result == {"sent_to": ["notify.mobile_app_alex_phone"]}
    assert phones[0].data["message"] == "Notifications from Upkeep will arrive like this."

    result = await hass.services.async_call(
        DOMAIN, "send_test_notification", {}, blocking=True, return_response=True
    )
    assert len(result["sent_to"]) == 2


async def test_send_test_notification_without_phones(
    hass: HomeAssistant, manager: TaskManager
) -> None:
    hass.states.async_set("person.nobody", "home", {"device_trackers": []})
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "send_test_notification", {}, blocking=True)


async def test_coming_up_only_for_tasks_that_ask(
    hass: HomeAssistant,
    manager: TaskManager,
    phones: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
) -> None:
    """A task entering its warning window notifies only if notify_upcoming is set."""
    events = async_capture_events(hass, EVENT_TASK_UPCOMING)
    await create(
        hass,
        name="Service boiler",
        schedule_type="one_off",
        due_date="2026-01-25",
        warn_days=7,
        notify_upcoming=True,
        assignees=["person.alex"],
    )
    await create(
        hass,
        name="Clean gutters",
        schedule_type="one_off",
        due_date="2026-01-25",
        warn_days=7,
        assignees=["person.alex"],
    )
    # Created inside the window: no event yet.
    await create(
        hass,
        name="Already close",
        schedule_type="one_off",
        due_date="2026-01-20",
        notify_upcoming=True,
        assignees=["person.alex"],
    )
    await hass.async_block_till_done()
    assert events == []

    for when in ("2026-01-18 00:00:05+00:00", "2026-01-18 12:00:01+00:00"):
        freezer.move_to(when)
        async_fire_time_changed(hass)
        await hass.async_block_till_done()

    assert sorted(e.data["name"] for e in events) == ["Clean gutters", "Service boiler"]
    assert [(c.data["title"], c.data["message"]) for c in phones] == [
        ("Service boiler", "Due in 7 days")
    ]
