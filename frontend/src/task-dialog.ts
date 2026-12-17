import { LitElement, css, html, nothing } from "lit";

import {
  archiveTask,
  completeTask,
  createTask,
  deleteTask,
  fetchHistory,
  skipTask,
  snoozeTask,
  updateTask,
} from "./api.ts";
import { type DateFormat, dateFormat, formatDateTime, formatShortDate } from "./dates.ts";
import { sharedStyles } from "./styles.ts";
import type {
  Completion,
  HomeAssistant,
  IntervalUnit,
  Label,
  ScheduleType,
  Task,
  TaskInput,
} from "./types.ts";
import {
  addDaysIso,
  currentPerson,
  formatDue,
  personName,
  scheduleSummary,
  todayIso,
} from "./util.ts";

type Mode = "view" | "edit";

const SCHEDULES: { value: ScheduleType; label: string; help: string }[] = [
  { value: "floating", label: "Floating", help: "Next due counts from when it was last done." },
  { value: "fixed", label: "Fixed", help: "Follows the calendar, whenever it was done." },
  { value: "one_off", label: "One-off", help: "Done once." },
];
const UNITS: IntervalUnit[] = ["days", "weeks", "months", "years"];

interface Draft {
  name: string;
  description: string;
  icon: string;
  schedule_type: ScheduleType;
  interval_value: number;
  interval_unit: IntervalUnit;
  start_date: string;
  /** Floating tasks: anchor on when it was last done, or on when it is due. */
  floating_from: "due" | "done";
  last_done: string;
  due_date: string;
  warn_days: number;
  notify_upcoming: boolean;
  due_time: string;
  catch_up: boolean;
  area_id: string;
  assignees: string[];
  tags: string[]; // label ids or new tag names
}

function draftFrom(task?: Task): Draft {
  return {
    name: task?.name ?? "",
    description: task?.description ?? "",
    icon: task?.icon ?? "",
    schedule_type: task?.schedule_type ?? "floating",
    interval_value: task?.interval?.value ?? 1,
    interval_unit: task?.interval?.unit ?? "months",
    start_date:
      (task?.schedule_type === "floating" ? task.next_due : task?.start_date) ??
      task?.start_date ??
      todayIso(),
    floating_from: task?.last_completed ? "done" : "due",
    last_done: task?.last_completed ?? todayIso(),
    due_date: task?.due_date ?? "",
    warn_days: task?.warn_days ?? 7,
    notify_upcoming: task?.notify_upcoming ?? false,
    due_time: task?.due_time ?? "",
    catch_up: task?.catch_up ?? false,
    area_id: task?.area_id ?? "",
    assignees: [...(task?.assignees ?? [])],
    tags: [...(task?.labels ?? [])],
  };
}

/**
 * Task details and editor in one modal. Open with `task` for an existing task
 * (view mode) or with `task` undefined to create one (edit mode).
 */
export class UpkeepTaskDialog extends LitElement {
  static properties = {
    hass: { attribute: false },
    task: { attribute: false },
    labels: { attribute: false },
    canEdit: { type: Boolean, attribute: "can-edit" },
    _mode: { state: true },
    _draft: { state: true },
    _history: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _tagInput: { state: true },
  };

  hass!: HomeAssistant;
  task?: Task;
  labels: Map<string, Label> = new Map();
  canEdit = false;
  private _mode: Mode = "view";
  private _draft: Draft = draftFrom();
  private _history?: Completion[];
  private _error = "";
  private _busy = false;
  private _tagInput = "";

  connectedCallback() {
    super.connectedCallback();
    this._mode = this.task ? "view" : "edit";
    this._draft = draftFrom(this.task);
    if (this.task) this._loadHistory();
    window.addEventListener("keydown", this._onKey);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKey);
  }

  private _onKey = (ev: KeyboardEvent) => {
    if (ev.key === "Escape") this._close();
  };

  private async _loadHistory() {
    try {
      this._history = await fetchHistory(this.hass, this.task!.id);
    } catch {
      this._history = [];
    }
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));
  }

  private async _run(action: () => Promise<unknown>, close = false) {
    this._busy = true;
    this._error = "";
    try {
      await action();
      if (close) this._close();
      else if (this.task) this._loadHistory();
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._busy = false;
    }
  }

  private _set<K extends keyof Draft>(key: K, value: Draft[K]) {
    this._draft = { ...this._draft, [key]: value };
  }

  private _input(d: Draft = this._draft): TaskInput {
    const recurring = d.schedule_type !== "one_off";
    const fromDone = d.schedule_type === "floating" && d.floating_from === "done";
    const input: TaskInput = {
      name: d.name.trim(),
      description: d.description.trim() || null,
      icon: d.icon.trim() || null,
      schedule_type: d.schedule_type,
      interval: recurring ? { value: Number(d.interval_value), unit: d.interval_unit } : null,
      start_date: recurring && !fromDone ? d.start_date || null : null,
      due_date: recurring ? null : d.due_date || null,
      warn_days: Number(d.warn_days),
      notify_upcoming: d.notify_upcoming,
      due_time: d.due_time || null,
      catch_up: d.schedule_type === "fixed" && d.catch_up,
      area_id: d.area_id || null,
      assignees: d.assignees,
      labels: d.tags,
    };
    if (d.schedule_type === "floating") {
      // Exactly one of "last done" or "first/next due" anchors a floating task.
      input.last_completed = fromDone ? d.last_done || null : null;
      if (fromDone) delete input.start_date;
    }
    return input;
  }

  /** Only the fields that changed, so an edit never resets a schedule by accident. */
  private _changes(): TaskInput {
    const before = this._input(draftFrom(this.task)) as Record<string, unknown>;
    const after = this._input() as Record<string, unknown>;
    const changes: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(after)) {
      if (JSON.stringify(value) !== JSON.stringify(before[key])) changes[key] = value;
    }
    return changes as TaskInput;
  }

  private async _save(ev: Event) {
    ev.preventDefault();
    if (!this._draft.name.trim()) {
      this._error = "Give the task a name.";
      return;
    }
    if (this._tagInput.trim()) this._addTag();
    if (this._draft.schedule_type === "floating" && this._draft.floating_from === "done") {
      if (!this._draft.last_done) {
        this._error = "Enter when it was last done.";
        return;
      }
      if (this._draft.last_done > todayIso()) {
        this._error = "The last done date can't be in the future.";
        return;
      }
    }
    await this._run(async () => {
      if (this.task) {
        const changes = this._changes();
        if (Object.keys(changes).length) this.task = await updateTask(this.hass, this.task.id, changes);
        this._mode = "view";
      } else {
        await createTask(this.hass, this._input());
        this._close();
      }
    });
  }

  private _addTag() {
    const value = this._tagInput.trim();
    if (!value) return;
    const existing = [...this.labels.values()].find(
      (l) => l.name.toLowerCase() === value.toLowerCase(),
    );
    const tag = existing?.label_id ?? value;
    if (!this._draft.tags.includes(tag)) this._set("tags", [...this._draft.tags, tag]);
    this._tagInput = "";
  }

  private _tagName(tag: string) {
    return this.labels.get(tag)?.name ?? tag;
  }

  render() {
    return html`
      <div class="scrim" @click=${this._close}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.task?.name ?? "New task"}>
        ${this._mode === "edit" ? this._renderEdit() : this._renderView()}
      </div>
    `;
  }

  private get _fmt(): DateFormat {
    return dateFormat(this.hass.locale);
  }

  private _dateField(label: string, value: string, onChange: (v: string) => void) {
    return html`<div class="field">
      <span>${label}</span>
      <upkeep-date-input .value=${value} .format=${this._fmt} label=${label}
        @value-changed=${(e: CustomEvent) => onChange(e.detail.value)}></upkeep-date-input>
    </div>`;
  }

  private _renderView() {
    const task = this.task!;
    const fmt = this._fmt;
    const area = task.area_id ? this.hass.areas?.[task.area_id]?.name : undefined;
    const me = currentPerson(this.hass);
    const live = !task.archived && task.status !== "done";
    return html`
      <header>
        <ha-icon .icon=${task.icon ?? "mdi:wrench"}></ha-icon>
        <h2>${task.name}</h2>
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          <div><span class="muted">Due</span><span class="due-text s-${task.status}">${formatDue(task, fmt)}${task.next_due && task.days_until_due !== null && Math.abs(task.days_until_due) < 14 ? html` <span class="muted">(${formatShortDate(task.next_due, fmt)})</span>` : nothing}</span></div>
          <div><span class="muted">Schedule</span><span>${scheduleSummary(task)}${task.due_time ? `, at ${task.due_time}` : ""}</span></div>
          ${task.last_completed ? html`<div><span class="muted">Last done</span><span>${formatShortDate(task.last_completed, fmt)}</span></div>` : nothing}
          ${area ? html`<div><span class="muted">Room</span><span>${area}</span></div>` : nothing}
          ${task.assignees.length ? html`<div><span class="muted">Who</span><span>${task.assignees.map((p) => personName(this.hass, p) ?? p).join(", ")}</span></div>` : nothing}
          ${task.labels.length ? html`<div><span class="muted">Tags</span><span>${task.labels.map((l) => this._tagName(l)).join(", ")}</span></div>` : nothing}
          ${task.archived ? html`<div><span class="muted">Archived</span><span>Yes</span></div>` : nothing}
        </div>
        ${task.description ? html`<p class="description">${task.description}</p>` : nothing}

        ${live
          ? html`<div class="actions">
              <button class="btn primary" ?disabled=${this._busy}
                @click=${() => this._run(() => completeTask(this.hass, task.id, me ? { completed_by: me } : {}), true)}>
                Mark done
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${() => this._run(() => snoozeTask(this.hass, task.id, addDaysIso(todayIso(), 1)), true)}>
                Snooze 1 day
              </button>
              <button class="btn" ?disabled=${this._busy}
                @click=${() => this._run(() => snoozeTask(this.hass, task.id, addDaysIso(todayIso(), 7)), true)}>
                Snooze 1 week
              </button>
              ${task.snoozed_until
                ? html`<button class="btn" ?disabled=${this._busy}
                    @click=${() => this._run(() => snoozeTask(this.hass, task.id, null))}>Unsnooze</button>`
                : nothing}
              ${task.schedule_type === "fixed"
                ? html`<button class="btn" ?disabled=${this._busy}
                    @click=${() => this._run(() => skipTask(this.hass, task.id), true)}>Skip this one</button>`
                : nothing}
            </div>`
          : nothing}

        <h3>History</h3>
        ${this._history === undefined
          ? html`<p class="muted">Loading…</p>`
          : this._history.length === 0
            ? html`<p class="muted">Not done yet.</p>`
            : html`<ul class="history">
                ${this._history.map(
                  (h) => html`<li>
                    <span>${formatDateTime(h.completed_at, fmt)}</span>
                    ${h.completed_by ? html`<span class="muted">by ${personName(this.hass, h.completed_by) ?? h.completed_by}</span>` : nothing}
                    ${h.due_at_completion && h.completed_at.slice(0, 10) > h.due_at_completion ? html`<span class="chip">late</span>` : nothing}
                    ${h.note ? html`<div class="muted note">${h.note}</div>` : nothing}
                  </li>`,
                )}
              </ul>`}
        ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
      </div>
      ${this.canEdit
        ? html`<footer>
            <button class="btn danger" ?disabled=${this._busy}
              @click=${() => {
                if (confirm(`Delete "${task.name}" and its history?`)) {
                  this._run(() => deleteTask(this.hass, task.id), true);
                }
              }}>Delete</button>
            <button class="btn" ?disabled=${this._busy}
              @click=${() => this._run(async () => { this.task = await archiveTask(this.hass, task.id, !task.archived); })}>
              ${task.archived ? "Restore" : "Archive"}
            </button>
            <span class="grow"></span>
            <button class="btn primary" @click=${() => { this._draft = draftFrom(this.task); this._mode = "edit"; }}>Edit</button>
          </footer>`
        : nothing}
    `;
  }

  private _renderFloatingAnchor() {
    const d = this._draft;
    const editing = !!this.task;
    const options: { value: Draft["floating_from"]; label: string }[] = [
      { value: "due", label: editing ? "Next due on" : "First due on" },
      { value: "done", label: "Last done on" },
    ];
    return html`<div class="anchor">
      <div class="segmented small" role="radiogroup" aria-label="Count from">
        ${options.map(
          (o) => html`<label class=${d.floating_from === o.value ? "selected" : ""}>
            <input type="radio" name="floating-from" .value=${o.value} .checked=${d.floating_from === o.value}
              @change=${() => this._set("floating_from", o.value)} />${o.label}
          </label>`,
        )}
      </div>
      ${d.floating_from === "done"
        ? this._dateField("Last done on", d.last_done, (v) => this._set("last_done", v))
        : this._dateField(editing ? "Next due on" : "First due on", d.start_date, (v) => this._set("start_date", v))}
      <p class="help">
        ${d.floating_from === "done"
          ? "Next due is worked out from this date plus the interval."
          : "Due on this date, then every interval after each time it's done."}
      </p>
    </div>`;
  }

  private _renderEdit() {
    const d = this._draft;
    const recurring = d.schedule_type !== "one_off";
    const areas = Object.values(this.hass.areas ?? {}).sort((a, b) => a.name.localeCompare(b.name));
    const persons = Object.keys(this.hass.states)
      .filter((id) => id.startsWith("person."))
      .sort((a, b) => (personName(this.hass, a) ?? a).localeCompare(personName(this.hass, b) ?? b));
    const unusedLabels = [...this.labels.values()].filter((l) => !d.tags.includes(l.label_id));
    return html`
      <form @submit=${this._save}>
        <header>
          <h2>${this.task ? "Edit task" : "New task"}</h2>
          <button type="button" class="icon-btn" aria-label="Close" @click=${this._close}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>
        <div class="content form">
          <label class="field">
            <span>Name</span>
            <input required .value=${d.name} placeholder="Descale kettle"
              @input=${(e: InputEvent) => this._set("name", (e.target as HTMLInputElement).value)} />
          </label>

          <div class="group">
            <span class="group-label">Repeats</span>
            <div class="segmented" role="radiogroup" aria-label="Repeats">
            ${SCHEDULES.map(
              (s) => html`<label class=${d.schedule_type === s.value ? "selected" : ""}>
                <input type="radio" name="schedule" .value=${s.value} .checked=${d.schedule_type === s.value}
                  @change=${() => this._set("schedule_type", s.value)} />${s.label}
              </label>`,
            )}
            </div>
            <p class="help">${SCHEDULES.find((s) => s.value === d.schedule_type)?.help}</p>
          </div>

          ${recurring
            ? html`<div class="inline">
                  <label class="field">
                    <span>Every</span>
                    <input type="number" min="1" max="1000" .value=${String(d.interval_value)}
                      @input=${(e: InputEvent) => this._set("interval_value", Number((e.target as HTMLInputElement).value))} />
                  </label>
                  <label class="field">
                    <span>Unit</span>
                    <select @change=${(e: Event) => this._set("interval_unit", (e.target as HTMLSelectElement).value as IntervalUnit)}>
                      ${UNITS.map((u) => html`<option value=${u} ?selected=${u === d.interval_unit}>${u}</option>`)}
                    </select>
                  </label>
                  ${d.schedule_type === "fixed"
                    ? this._dateField("Starting on", d.start_date, (v) => this._set("start_date", v))
                    : nothing}
                </div>
                ${d.schedule_type === "floating" ? this._renderFloatingAnchor() : nothing}
                ${d.schedule_type === "fixed"
                  ? html`<label class="check">
                      <input type="checkbox" .checked=${d.catch_up}
                        @change=${(e: Event) => this._set("catch_up", (e.target as HTMLInputElement).checked)} />
                      Catch up on missed dates one at a time
                    </label>`
                  : nothing}`
            : this._dateField("Due by (optional)", d.due_date, (v) => this._set("due_date", v))}

          <label class="field">
            <span>Time (optional)</span>
            <div class="days">
              <input type="time" .value=${d.due_time}
                @input=${(e: InputEvent) => this._set("due_time", (e.target as HTMLInputElement).value)} />
              ${d.due_time
                ? html`<button type="button" class="btn" @click=${() => this._set("due_time", "")}>Clear</button>`
                : nothing}
            </div>
            <p class="help">Notifications and automations run at this time on the day. Empty means midday.</p>
          </label>

          <div class="group">
            <span class="group-label">Coming up</span>
            <div class="days">
              <input type="number" min="0" max="365" aria-label="Days before it's due" .value=${String(d.warn_days)}
                @input=${(e: InputEvent) => this._set("warn_days", Number((e.target as HTMLInputElement).value))} />
              <span>days before it's due</span>
            </div>
            <label class="check">
              <input type="checkbox" .checked=${d.notify_upcoming}
                @change=${(e: Event) => this._set("notify_upcoming", (e.target as HTMLInputElement).checked)} />
              Send a phone notification when it's coming up
            </label>
          </div>

          <label class="field">
            <span>Room</span>
            <select @change=${(e: Event) => this._set("area_id", (e.target as HTMLSelectElement).value)}>
              <option value="" ?selected=${!d.area_id}>No room</option>
              ${areas.map((a) => html`<option value=${a.area_id} ?selected=${a.area_id === d.area_id}>${a.name}</option>`)}
            </select>
          </label>

          ${persons.length
            ? html`<fieldset class="people">
                <legend>Who</legend>
                ${persons.map(
                  (p) => html`<label class="check">
                    <input type="checkbox" .checked=${d.assignees.includes(p)}
                      @change=${(e: Event) =>
                        this._set(
                          "assignees",
                          (e.target as HTMLInputElement).checked
                            ? [...d.assignees, p]
                            : d.assignees.filter((x) => x !== p),
                        )} />
                    ${personName(this.hass, p)}
                  </label>`,
                )}
              </fieldset>`
            : nothing}

          <div class="field">
            <span>Tags</span>
            <div class="tags">
              ${d.tags.map(
                (t) => html`<span class="chip">${this._tagName(t)}${this.labels.has(t) ? nothing : html`<em> (new)</em>`}
                  <button type="button" class="chip-x" aria-label="Remove ${this._tagName(t)}"
                    @click=${() => this._set("tags", d.tags.filter((x) => x !== t))}>×</button></span>`,
              )}
              <input list="upkeep-labels" placeholder="Add a tag, e.g. Dog" .value=${this._tagInput}
                @input=${(e: InputEvent) => (this._tagInput = (e.target as HTMLInputElement).value)}
                @change=${() => this._addTag()}
                @keydown=${(e: KeyboardEvent) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    this._addTag();
                  }
                }} />
              <datalist id="upkeep-labels">
                ${unusedLabels.map((l) => html`<option value=${l.name}></option>`)}
              </datalist>
            </div>
            <p class="help">Pick an existing label or type a new tag; new tags are created as Home Assistant labels.</p>
          </div>

          <details>
            <summary>More options</summary>
            <div class="field">
              <span>Icon</span>
              <upkeep-icon-picker .value=${d.icon}
                @value-changed=${(e: CustomEvent) => this._set("icon", e.detail.value)}></upkeep-icon-picker>
            </div>
            <label class="field">
              <span>Notes</span>
              <textarea rows="3" .value=${d.description}
                @input=${(e: InputEvent) => this._set("description", (e.target as HTMLTextAreaElement).value)}></textarea>
            </label>
          </details>
          ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
        </div>
        <footer>
          <span class="grow"></span>
          <button type="button" class="btn" @click=${() => (this.task ? (this._mode = "view") : this._close())}>Cancel</button>
          <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task ? "Save" : "Add task"}</button>
        </footer>
      </form>
    `;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        z-index: 8;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
      }
      .dialog {
        position: relative;
        background: var(--card-background-color, var(--primary-background-color, #fff));
        color: var(--primary-text-color);
        border-radius: var(--ha-dialog-border-radius, 24px);
        width: min(560px, 100vw);
        max-height: min(90vh, 100%);
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      }
      form {
        display: flex;
        flex-direction: column;
        min-height: 0;
        flex: 1;
      }
      @media (max-width: 600px) {
        .dialog {
          width: 100vw;
          height: 100%;
          max-height: 100%;
          border-radius: 0;
          padding-top: env(safe-area-inset-top);
          padding-bottom: env(safe-area-inset-bottom);
        }
      }
      header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 16px 8px 24px;
      }
      header h2 {
        flex: 1;
        margin: 0;
        font-size: 22px;
        font-weight: 400;
      }
      .content {
        padding: 8px 24px 16px;
        overflow-y: auto;
        flex: 1;
      }
      footer {
        display: flex;
        gap: 8px;
        padding: 12px 24px 20px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .grow {
        flex: 1;
      }
      .facts {
        display: grid;
        gap: 8px;
      }
      .facts > div {
        display: grid;
        grid-template-columns: 96px 1fr;
      }
      .description {
        white-space: pre-wrap;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 20px 0 8px;
      }
      h3 {
        font-size: 14px;
        font-weight: 500;
        margin: 24px 0 8px;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .history {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 6px 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      .history .note {
        flex-basis: 100%;
      }
      .error {
        color: var(--error-color, #db4437);
      }
      .form {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
      }
      .field > span,
      legend {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      input:not([type="checkbox"]):not([type="radio"]),
      select,
      textarea {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
        border: none;
        border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
        border-radius: 4px 4px 0 0;
        padding: 10px 12px;
        min-height: 24px;
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-bottom: 2px solid var(--primary-color);
      }
      .days {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .days input[type="number"] {
        width: 80px;
      }
      .days input[type="time"] {
        width: 140px;
      }
      .inline {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      .inline .field:first-child {
        flex: 0 0 80px;
      }
      .anchor {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .anchor .help {
        margin: 0;
      }
      .segmented.small label {
        padding: 6px;
        font-size: 13px;
      }
      fieldset {
        border: none;
        margin: 0;
        padding: 0;
      }
      .segmented {
        display: flex;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 20px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
      }
      .group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .group-label {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .group .help {
        margin: 0;
      }
      .segmented label {
        flex: 1;
        text-align: center;
        padding: 8px;
        cursor: pointer;
      }
      .segmented label + label {
        border-left: 1px solid var(--divider-color, #e0e0e0);
      }
      .segmented label.selected {
        background: color-mix(in srgb, var(--primary-color) 18%, transparent);
        font-weight: 500;
      }
      .segmented input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }
      .help {
        margin: -8px 0 0;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .field .help {
        margin: 2px 0 0;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        column-gap: 16px;
      }
      .people legend {
        margin-bottom: 4px;
      }
      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .tags input {
        flex: 1;
        min-width: 140px;
      }
      .chip-x {
        border: none;
        background: none;
        color: inherit;
        padding: 0 0 0 2px;
        font-size: 14px;
      }
      details summary {
        cursor: pointer;
        color: var(--primary-color);
        margin-bottom: 12px;
      }
      details .field {
        margin-bottom: 12px;
      }
    `,
  ];
}
