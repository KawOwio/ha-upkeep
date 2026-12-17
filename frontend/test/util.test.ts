import assert from "node:assert/strict";
import { test } from "node:test";

import type { Task } from "../src/types.ts";
import {
  addInterval,
  byDueDate,
  formatDue,
  formatEvery,
  formatInterval,
  groupTasks,
  overview,
  projectDueDates,
} from "../src/util.ts";

function task(overrides: Partial<Task>): Task {
  return {
    id: "t",
    name: "Task",
    description: null,
    icon: null,
    schedule_type: "floating",
    interval: { value: 1, unit: "months" },
    start_date: null,
    due_date: null,
    warn_days: 7,
    notify_upcoming: false,
    due_time: null,
    catch_up: false,
    area_id: null,
    device_id: null,
    assignees: [],
    labels: [],
    last_completed: null,
    next_due: null,
    snoozed_until: null,
    archived: false,
    created_at: "",
    updated_at: "",
    status: "ok",
    days_until_due: null,
    ...overrides,
  };
}

const ctx = {
  areaName: (id: string) => ({ kitchen: "Kitchen", garden: "Garden" })[id],
  personName: (id: string) => ({ "person.alex": "Alex", "person.sam": "Sam" })[id],
  label: (id: string) => (id === "dog" ? { label_id: "dog", name: "Dog", color: null, icon: null } : undefined),
};

test("addInterval clamps month ends like the backend", () => {
  assert.equal(addInterval("2026-01-31", { value: 1, unit: "months" }), "2026-02-28");
  assert.equal(addInterval("2028-02-29", { value: 1, unit: "years" }), "2029-02-28");
  assert.equal(addInterval("2026-01-31", { value: 2, unit: "weeks" }), "2026-02-14");
});

test("projectDueDates for fixed tasks keeps the anchor day", () => {
  const fixed = task({ schedule_type: "fixed", start_date: "2026-01-31", next_due: "2026-02-28" });
  assert.deepEqual(projectDueDates(fixed, "2026-02-01", "2026-05-01"), [
    "2026-02-28",
    "2026-03-31",
    "2026-04-30",
  ]);
});

test("projectDueDates for floating and one-off tasks", () => {
  const floating = task({ interval: { value: 10, unit: "days" }, next_due: "2026-01-05" });
  assert.deepEqual(projectDueDates(floating, "2026-01-10", "2026-02-01"), ["2026-01-15", "2026-01-25"]);
  const once = task({ schedule_type: "one_off", interval: null, next_due: "2026-01-05" });
  assert.deepEqual(projectDueDates(once, "2026-01-01", "2026-02-01"), ["2026-01-05"]);
});

test("groupTasks by area puts tasks without a room last", () => {
  const groups = groupTasks(
    [
      task({ id: "a", name: "Oven", area_id: "kitchen" }),
      task({ id: "b", name: "Hedge", area_id: "garden" }),
      task({ id: "c", name: "Loose", area_id: null }),
    ],
    "area",
    ctx,
  );
  assert.deepEqual(groups.map((g) => g.title), ["Garden", "Kitchen", "No room"]);
});

test("groupTasks by person lists shared tasks under each person", () => {
  const groups = groupTasks(
    [task({ id: "a", assignees: ["person.alex", "person.sam"] }), task({ id: "b" })],
    "person",
    ctx,
  );
  assert.deepEqual(groups.map((g) => [g.title, g.tasks.length]), [["Alex", 1], ["Sam", 1], ["Unassigned", 1]]);
});

test("groupTasks by tag and by status", () => {
  const tagged = groupTasks([task({ labels: ["dog"] }), task({ id: "x" })], "label", ctx);
  assert.deepEqual(tagged.map((g) => g.title), ["Dog", "No tag"]);
  const byStatus = groupTasks([task({ status: "ok" }), task({ id: "y", status: "overdue" })], "status", ctx);
  assert.deepEqual(byStatus.map((g) => g.key), ["overdue", "ok"]);
});

test("formatDue and formatInterval", () => {
  assert.equal(formatDue(task({ next_due: "2026-01-10", days_until_due: -3, status: "overdue" })), "3 days overdue");
  assert.equal(formatDue(task({ next_due: "2026-01-10", days_until_due: 0, status: "due" })), "Today");
  assert.equal(formatDue(task({ next_due: "2026-01-10", days_until_due: 5, status: "upcoming" })), "In 5 days");
  assert.equal(formatInterval({ value: 1, unit: "weeks" }), "Every week");
  assert.equal(formatInterval({ value: 6, unit: "weeks" }), "Every 6 weeks");
});

test("projectDueDates always includes next_due even off the anchor grid", () => {
  const fixed = task({ schedule_type: "fixed", interval: { value: 3, unit: "months" }, start_date: "2026-01-10", next_due: "2026-02-01" });
  assert.deepEqual(projectDueDates(fixed, "2026-01-01", "2026-08-01"), ["2026-02-01", "2026-04-10", "2026-07-10"]);
});

test("formatEvery uses the singular for 1", () => {
  assert.equal(formatEvery(1, "weeks"), "week");
  assert.equal(formatEvery(3, "months"), "3 months");
});

test("overview splits tasks into attention, next 7 days and later", () => {
  const today = "2026-12-17";
  const tasks = [
    task({ id: "a", name: "Overdue", status: "overdue", next_due: "2026-12-10" }),
    task({ id: "b", name: "Today", status: "due", next_due: today }),
    task({ id: "c", name: "Tomorrow", status: "upcoming", next_due: "2026-12-18" }),
    task({ id: "d", name: "In a week", status: "ok", next_due: "2026-12-24" }),
    task({ id: "e", name: "Later", status: "ok", next_due: "2027-03-01" }),
    task({ id: "f", name: "Snoozed", status: "snoozed", next_due: "2026-12-18", snoozed_until: "2026-12-20" }),
    task({ id: "g", name: "Archived", status: "ok", next_due: "2026-12-18", archived: true }),
  ];
  const o = overview(tasks, today);
  assert.deepEqual(o.attention.map((t) => t.id), ["a", "b"]);
  assert.deepEqual(o.soon.map((t) => t.id), ["c", "d"]);
  assert.deepEqual(o.later.map((t) => t.id), ["f", "e"]);
  assert.deepEqual(o.counts, { overdue: 1, due: 1, soon: 2, later: 2 });
});

test("byDueDate groups consecutive tasks by date", () => {
  const groups = byDueDate([
    task({ id: "a", next_due: "2026-12-18" }),
    task({ id: "b", next_due: "2026-12-18" }),
    task({ id: "c", next_due: "2026-12-19" }),
  ]);
  assert.deepEqual(groups.map((g) => [g.date, g.tasks.length]), [["2026-12-18", 2], ["2026-12-19", 1]]);
});
