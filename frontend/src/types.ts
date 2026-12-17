/** Shapes shared with the Python backend (see manager.serialize). */

export type ScheduleType = "floating" | "fixed" | "one_off";
export type IntervalUnit = "days" | "weeks" | "months" | "years";
export type TaskStatus = "overdue" | "due" | "upcoming" | "ok" | "snoozed" | "done";

export interface Interval {
  value: number;
  unit: IntervalUnit;
}

export interface Task {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  schedule_type: ScheduleType;
  interval: Interval | null;
  start_date: string | null;
  due_date: string | null;
  warn_days: number;
  notify_upcoming: boolean;
  /** "HH:MM" in Home Assistant's time zone; null means midday. */
  due_time: string | null;
  catch_up: boolean;
  area_id: string | null;
  device_id: string | null;
  assignees: string[];
  labels: string[];
  last_completed: string | null;
  next_due: string | null;
  snoozed_until: string | null;
  archived: boolean;
  created_at: string;
  updated_at: string;
  status: TaskStatus;
  days_until_due: number | null;
}

export interface Completion {
  completed_at: string;
  completed_by: string | null;
  note: string | null;
  due_at_completion: string | null;
}

export interface Label {
  label_id: string;
  name: string;
  color: string | null;
  icon: string | null;
}

/** Fields accepted by upkeep/tasks/create and upkeep/tasks/update. */
export type TaskInput = Partial<
  Pick<
    Task,
    | "name"
    | "description"
    | "icon"
    | "schedule_type"
    | "interval"
    | "start_date"
    | "due_date"
    | "warn_days"
    | "notify_upcoming"
    | "due_time"
    | "catch_up"
    | "area_id"
    | "device_id"
    | "assignees"
  >
> & { labels?: string[]; last_completed?: string | null };

/** The parts of Home Assistant's frontend `hass` object that Upkeep uses. */
export interface HomeAssistant {
  connection: {
    subscribeMessage<T>(
      callback: (message: T) => void,
      message: Record<string, unknown>,
    ): Promise<() => Promise<void>>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  states: Record<string, { entity_id: string; state: string; attributes: Record<string, any> }>;
  areas?: Record<string, { area_id: string; name: string; floor_id?: string | null; icon?: string | null }>;
  user?: { id: string; name: string; is_admin: boolean };
  language?: string;
  locale?: { language: string; date_format?: string };
}
