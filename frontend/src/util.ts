/** Pure helpers shared by the panel and the card. No DOM, no Lit. */

import type { HomeAssistant, Interval, Label, Task, TaskStatus } from "./types.ts";

export type GroupBy = "status" | "area" | "person" | "label" | "none";

export interface Group {
  key: string;
  title: string;
  tasks: Task[];
}

export interface GroupContext {
  areaName(areaId: string): string | undefined;
  personName(entityId: string): string | undefined;
  label(labelId: string): Label | undefined;
}

export const STATUS_ORDER: TaskStatus[] = ["overdue", "due", "upcoming", "ok", "snoozed", "done"];

export const STATUS_TITLES: Record<TaskStatus, string> = {
  overdue: "Overdue",
  due: "Due today",
  upcoming: "Coming up",
  ok: "Later",
  snoozed: "Snoozed",
  done: "Done",
};

const NO_GROUP = "\uffff"; // sorts "No room" etc. last

/** Most urgent first, then by date, then by name. */
export function compareTasks(a: Task, b: Task): number {
  const status = STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status);
  if (status !== 0) return status;
  const due = (a.next_due ?? "9999") < (b.next_due ?? "9999") ? -1 : (a.next_due ?? "9999") > (b.next_due ?? "9999") ? 1 : 0;
  if (due !== 0) return due;
  return a.name.localeCompare(b.name);
}

export function groupTasks(tasks: Task[], by: GroupBy, ctx: GroupContext): Group[] {
  const groups = new Map<string, Group>();
  const add = (key: string, title: string, task: Task) => {
    let group = groups.get(key);
    if (!group) {
      group = { key, title, tasks: [] };
      groups.set(key, group);
    }
    group.tasks.push(task);
  };

  for (const task of tasks) {
    switch (by) {
      case "none":
        add("all", "All tasks", task);
        break;
      case "status":
        add(task.status, STATUS_TITLES[task.status], task);
        break;
      case "area": {
        const name = task.area_id ? ctx.areaName(task.area_id) : undefined;
        if (task.area_id && name) add(task.area_id, name, task);
        else add(NO_GROUP, "No room", task);
        break;
      }
      case "person": {
        const people = task.assignees.filter((p) => ctx.personName(p));
        if (!people.length) add(NO_GROUP, "Unassigned", task);
        for (const person of people) add(person, ctx.personName(person)!, task);
        break;
      }
      case "label": {
        const labels = task.labels.map((id) => ctx.label(id)).filter((l): l is Label => !!l);
        if (!labels.length) add(NO_GROUP, "No tag", task);
        for (const label of labels) add(label.label_id, label.name, task);
        break;
      }
    }
  }

  const result = [...groups.values()];
  for (const group of result) group.tasks.sort(compareTasks);
  if (by === "status") {
    result.sort((a, b) => STATUS_ORDER.indexOf(a.key as TaskStatus) - STATUS_ORDER.indexOf(b.key as TaskStatus));
  } else {
    result.sort((a, b) => {
      if (a.key === NO_GROUP) return 1;
      if (b.key === NO_GROUP) return -1;
      return a.title.localeCompare(b.title);
    });
  }
  return result;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function formatInterval(interval: Interval | null): string {
  if (!interval) return "";
  const unit = interval.unit.replace(/s$/, "");
  return interval.value === 1 ? `Every ${unit}` : `Every ${interval.value} ${interval.unit}`;
}

export function formatDate(iso: string, locale?: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}

/** Short due text for a task, e.g. "3 days overdue", "Today", "In 5 days". */
export function formatDue(task: Task, locale?: string): string {
  if (task.status === "done") return "Done";
  if (task.status === "snoozed" && task.snoozed_until) {
    return `Snoozed until ${formatDate(task.snoozed_until, locale)}`;
  }
  const days = task.days_until_due;
  if (days === null || task.next_due === null) return "No due date";
  if (days < 0) return `${plural(-days, "day")} overdue`;
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days < 14) return `In ${days} days`;
  return formatDate(task.next_due, locale);
}

export function scheduleSummary(task: Task): string {
  switch (task.schedule_type) {
    case "floating":
      return `${formatInterval(task.interval)} after done`;
    case "fixed":
      return `${formatInterval(task.interval)}, on schedule`;
    case "one_off":
      return "One-off";
  }
}

/** The person entity linked to the signed-in user, if any. */
export function currentPerson(hass: HomeAssistant): string | undefined {
  const userId = hass.user?.id;
  if (!userId) return undefined;
  return Object.values(hass.states).find(
    (s) => s.entity_id.startsWith("person.") && s.attributes.user_id === userId,
  )?.entity_id;
}

export function personName(hass: HomeAssistant, entityId: string): string | undefined {
  const state = hass.states[entityId];
  return state ? (state.attributes.friendly_name as string) ?? entityId : undefined;
}

export function todayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function addDaysIso(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Mirror of schedule.add_interval: months clamp to the month's last day. */
export function addInterval(iso: string, interval: Interval, times = 1): string {
  const date = parseIso(iso);
  const value = interval.value * times;
  if (interval.unit === "days" || interval.unit === "weeks") {
    date.setUTCDate(date.getUTCDate() + value * (interval.unit === "weeks" ? 7 : 1));
    return toIso(date);
  }
  const months = value * (interval.unit === "years" ? 12 : 1);
  const day = date.getUTCDate();
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, lastDay));
  return toIso(target);
}

/** Mirror of schedule.projected_due_dates: due dates in [start, end). */
export function projectDueDates(task: Task, start: string, end: string, limit = 400): string[] {
  if (!task.next_due || task.archived) return [];
  if (task.schedule_type === "one_off" || !task.interval) {
    return task.next_due >= start && task.next_due < end ? [task.next_due] : [];
  }
  const interval = task.interval;
  const dates: string[] = [];
  if (task.schedule_type === "fixed") {
    const anchor = task.start_date ?? task.next_due;
    let steps = 0;
    let current = task.next_due;
    while (current < end && dates.length < limit) {
      if (current >= start) dates.push(current);
      const previous = current;
      while (current <= previous && steps < 100000) current = addInterval(anchor, interval, ++steps);
    }
    return dates;
  }
  let current = task.next_due;
  while (current < end && dates.length < limit) {
    if (current >= start) dates.push(current);
    current = addInterval(current, interval);
  }
  return dates;
}
