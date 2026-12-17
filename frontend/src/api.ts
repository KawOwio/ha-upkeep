/** Websocket calls to the Upkeep backend. */

import type { Completion, HomeAssistant, Label, Task, TaskInput } from "./types.ts";

type SubscribeEvent =
  | { action: "initial"; tasks: Task[] }
  | { action: "created" | "updated"; task: Task }
  | { action: "removed"; task: { id: string } };

/** Keep `onChange` up to date with every task; returns an unsubscribe function. */
export function subscribeTasks(
  hass: HomeAssistant,
  onChange: (tasks: Task[]) => void,
): Promise<() => Promise<void>> {
  const tasks = new Map<string, Task>();
  return hass.connection.subscribeMessage<SubscribeEvent>((event) => {
    if (event.action === "initial") {
      tasks.clear();
      for (const task of event.tasks) tasks.set(task.id, task);
    } else if (event.action === "removed") {
      tasks.delete(event.task.id);
    } else {
      tasks.set(event.task.id, event.task);
    }
    onChange([...tasks.values()]);
  }, { type: "upkeep/tasks/subscribe" });
}

export const createTask = (hass: HomeAssistant, input: TaskInput) =>
  hass.callWS<Task>({ type: "upkeep/tasks/create", ...input });

export const updateTask = (hass: HomeAssistant, taskId: string, input: TaskInput) =>
  hass.callWS<Task>({ type: "upkeep/tasks/update", task_id: taskId, ...input });

export const deleteTask = (hass: HomeAssistant, taskId: string) =>
  hass.callWS<null>({ type: "upkeep/tasks/delete", task_id: taskId });

export const archiveTask = (hass: HomeAssistant, taskId: string, archived = true) =>
  hass.callWS<Task>({ type: "upkeep/tasks/archive", task_id: taskId, archived });

export const completeTask = (
  hass: HomeAssistant,
  taskId: string,
  extra: { completed_by?: string; note?: string } = {},
) => hass.callWS<Task>({ type: "upkeep/tasks/complete", task_id: taskId, ...extra });

export const snoozeTask = (hass: HomeAssistant, taskId: string, until: string | null) =>
  hass.callWS<Task>({ type: "upkeep/tasks/snooze", task_id: taskId, until });

export const skipTask = (hass: HomeAssistant, taskId: string) =>
  hass.callWS<Task>({ type: "upkeep/tasks/skip", task_id: taskId });

export const fetchHistory = async (hass: HomeAssistant, taskId: string) =>
  (await hass.callWS<{ history: Completion[] }>({ type: "upkeep/tasks/history", task_id: taskId }))
    .history;

export const fetchVersion = async (hass: HomeAssistant) =>
  (await hass.callWS<{ version: string }>({ type: "upkeep/version" })).version;

export async function fetchLabels(hass: HomeAssistant): Promise<Label[]> {
  try {
    return await hass.callWS<Label[]>({ type: "config/label_registry/list" });
  } catch {
    return [];
  }
}
