# Upkeep for Home Assistant

A custom Home Assistant integration for tracking recurring home maintenance,
consumable replacements and service intervals.


## Sidebar panel

After setup, **Upkeep** appears in the sidebar for every user:

- List of tasks grouped by room, person, tag or status, with search, "My tasks"
  (tasks assigned to the person linked to your user) and archived tasks.
- Month calendar of due dates.
- Tap a task for its details and history, to mark it done, snooze or skip it.
- Admins can add, edit, archive and delete tasks. Tags are picked from existing
  labels or typed in; new tags become Home Assistant labels.

## Task types

| Type | Next due after it's done |
| --- | --- |
| Floating | Counts from when it was last done (descale the kettle 6 weeks after you last did) |
| Fixed | Follows the calendar regardless of when it was done (boiler service every 1 March). Done late, it moves to the next date after today |
| One-off | Done once; optional due date |

Tasks can be grouped by room (Home Assistant areas), by person (person
entities) and by tags. Tags are Home Assistant labels; a new tag name such as
"Dog" is created as a label automatically.

## Installation

### HACS (custom repository)

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/KawOwio/ha-upkeep` with category **Integration**.
3. Install **Upkeep** and restart Home Assistant.

### Manual

Copy `custom_components/upkeep` into your Home Assistant `config/custom_components/`
folder and restart.

## Setup

Go to **Settings → Devices & services → Add integration** and search for **Upkeep**.

## Dashboard card

Add the **Upkeep** card from the card picker, or in YAML:

```yaml
type: custom:upkeep-card
title: Home maintenance
group_by: none        # none, area, person, label or status
show: [overdue, due, upcoming]
# Optional filters
areas: [kitchen]
assignees: [person.alex]
labels: [dog]
mine_only: false      # only tasks assigned to whoever is viewing
max_items: 8
compact: false        # hide room, people and tag chips
```

Each row has a one-tap ✓ to mark it done; tapping the task opens it in the
Upkeep panel. The card has a visual editor.

The integration adds its script to your dashboard resources automatically. If
your dashboards are in YAML mode, add it yourself:

```yaml
lovelace:
  resources:
    - url: /upkeep_static/upkeep.js
      type: module
```

## Entities

| Entity | State |
| --- | --- |
| `sensor.upkeep_<task>` | Next due date of each task; attributes include `status`, `last_completed`, `assignees`, `labels`. The entity is placed in the task's room |
| `sensor.upkeep_overdue_tasks` | Number of overdue tasks |
| `sensor.upkeep_tasks_due_soon` | Number of tasks due today or within their warning window |
| `calendar.upkeep_due_dates` | All-day events on each task's due dates (future dates of floating tasks are a forecast) |
| `todo.upkeep_due_tasks` | Tasks due today or overdue. Ticking one off completes the task; adding an item creates a one-off task |

## Service actions

| Action | What it does |
| --- | --- |
| `upkeep.create_task` | Create a task (returns the task) |
| `upkeep.update_task` | Change a task's settings |
| `upkeep.complete` | Mark done; optional `completed_at`, `completed_by`, `note` |
| `upkeep.snooze` | Hide until a date (`until`) or for `days` |
| `upkeep.skip` | Skip the current occurrence of a fixed task |
| `upkeep.archive_task` | Archive or restore a task, keeping its history |

Actions that act on one task take either `task_id` or the task's sensor as `entity_id`.

Example:

```yaml
action: upkeep.create_task
data:
  name: Give the dogs their worming tablet
  schedule_type: fixed
  interval: { value: 3, unit: months }
  start_date: "2027-01-05"
  labels: [Dog]
  assignees: [person.alex]
```

### Phone notifications

Upkeep notifies people on their phones by itself, no automation needed. When a
task becomes due or overdue, each person assigned to it gets a notification on
their Companion app phone. The task's name is the title, with "Due today",
"Overdue" or "Due in 3 days" under it, and **Mark done** and **Snooze 1 day**
buttons.
A person's phones are the Companion app devices tracked by their person entity
(Settings → People). Tasks with nobody assigned send no notification unless you
choose otherwise.

To be reminded ahead of time, tick **Send a phone notification when it's coming
up** on the task; it fires when the task enters its "coming up" window (the
days-before setting next to it).

Change this under Settings → Devices & services → Upkeep → **Configure**. To
check that notifications arrive, run the **Upkeep: Send test notification**
action (Developer tools → Actions), optionally for one person.

### Task time

Each task can have a time of day (optional). Its notifications go out at that
time, and the due, overdue and coming-up events fire then too. Without a
time, they happen at 12:00.

### Let automations do a task

The **Upkeep - do a task automatically** blueprint
(`blueprints/automation/upkeep/run_task.yaml`) runs actions when a task becomes
due, and can mark it done when something happens.

[![Import the blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FKawOwio%2Fha-upkeep%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fupkeep%2Frun_task.yaml)

For example, with a robot mower:

1. Create a task "Mow the lawn", every 1 week, time 10:00.
2. Import the blueprint and create an automation from it:
   - **Task**: Upkeep Mow the lawn
   - **When it's due, do**: Lawn mower: Start mowing
   - **Mark done when**: the mower's state changes to Docked
3. At 10:00 on the due day the mower starts; when it docks, the task is marked
   done and the next one is scheduled. It only marks the task done while it's
   due or overdue, so other mowing runs don't count.

For your own automations, `upkeep.complete` accepts the task's sensor as
`entity_id`, and every event carries the task's `entity_id`, so an event
trigger can filter on one task.

Events for your own automations: `upkeep_task_upcoming`, `upkeep_task_due`,
`upkeep_task_overdue`,
`upkeep_task_completed`. The blueprint in
`blueprints/automation/upkeep/notify_due.yaml` sends custom notifications from
these events; turn off the built-in notifications if you use it, or you'll get
two.

## Development

```bash
python3.13 -m venv .venv
. .venv/bin/activate
pip install -r requirements_test.txt
pytest
```

Frontend (TypeScript + Lit, bundled with esbuild into
`custom_components/upkeep/frontend/upkeep.js`, which is committed so HACS
users need no build step):

```bash
cd frontend
npm ci
npm run build      # or: npm run watch
npm run typecheck
npm test
```

CI runs the tests, ruff, the frontend checks (including that the committed bundle matches the source), Home Assistant's `hassfest` validation and HACS validation
on every pull request.
