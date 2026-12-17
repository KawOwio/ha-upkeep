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
  addInterval,
  currentPerson,
  formatDue,
  formatEvery,
  personName,
  scheduleSummary,
  todayIso,
} from "./util.ts";

type Mode = "view" | "edit";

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
    _iconOpen: { state: true },
    _notesOpen: { state: true },
    _reminderOpen: { state: true },
    _menuOpen: { state: true },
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
  private _iconOpen = false;
  private _notesOpen = false;
  private _reminderOpen = false;
  private _menuOpen = false;
  /** Which recurring kind to restore when switching Once back to Repeats. */
  private _lastRecurring: ScheduleType = "floating";

  connectedCallback() {
    super.connectedCallback();
    this._mode = this.task ? "view" : "edit";
    this._draft = draftFrom(this.task);
    if (this.task && this.task.schedule_type !== "one_off") this._lastRecurring = this.task.schedule_type;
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
      <div class="dialog" @click=${() => (this._menuOpen = false)} role="dialog" aria-modal="true" aria-label=${this.task?.name ?? "New task"}>
        <div class="grab" aria-hidden="true"
          @touchstart=${this._dragStart} @touchmove=${this._dragMove} @touchend=${this._dragEnd}
          @touchcancel=${this._dragEnd}><span></span></div>
        ${this._mode === "edit" ? this._renderEdit() : this._renderView()}
      </div>
    `;
  }

  // Swipe the bottom sheet down by its handle to close it (phones only).
  private _dragY: number | null = null;
  private _dragDy = 0;

  private _sheet(): HTMLElement | null {
    return this.renderRoot.querySelector(".dialog");
  }

  private _dragStart = (e: TouchEvent) => {
    this._dragY = e.touches[0].clientY;
    this._dragDy = 0;
    const el = this._sheet();
    if (el) el.style.transition = "none";
  };

  private _dragMove = (e: TouchEvent) => {
    if (this._dragY === null) return;
    this._dragDy = Math.max(0, e.touches[0].clientY - this._dragY);
    const el = this._sheet();
    if (el) el.style.transform = `translateY(${this._dragDy}px)`;
    e.preventDefault();
  };

  private _dragEnd = () => {
    if (this._dragY === null) return;
    const el = this._sheet();
    const close = this._dragDy > 80;
    this._dragY = null;
    if (el) {
      el.style.transition = "";
      el.style.transform = "";
    }
    if (close) this._close();
  };

  private get _fmt(): DateFormat {
    return dateFormat(this.hass.locale);
  }

  private _renderView() {
    const task = this.task!;
    const fmt = this._fmt;
    const area = task.area_id ? this.hass.areas?.[task.area_id]?.name : undefined;
    const me = currentPerson(this.hass);
    const live = !task.archived && task.status !== "done";
    const nearDate =
      task.next_due && task.days_until_due !== null && Math.abs(task.days_until_due) < 14
        ? formatShortDate(task.next_due, fmt)
        : "";
    const fact = (icon: string, label: string, value: unknown) =>
      html`<div class="fact"><ha-icon icon=${icon}></ha-icon><span class="muted">${label}</span><span>${value}</span></div>`;
    const menu: { icon: string; label: string; danger?: boolean; run: () => void }[] = [
      ...(this.canEdit
        ? [
            {
              icon: "mdi:pencil-outline",
              label: "Edit",
              run: () => {
                this._draft = draftFrom(this.task);
                this._mode = "edit";
              },
            },
          ]
        : []),
      ...(live && task.snoozed_until
        ? [{ icon: "mdi:alarm-off", label: "Unsnooze", run: () => this._run(() => snoozeTask(this.hass, task.id, null)) }]
        : []),
      ...(live && task.schedule_type === "fixed"
        ? [{ icon: "mdi:skip-next", label: "Skip this one", run: () => this._run(() => skipTask(this.hass, task.id), true) }]
        : []),
      ...(this.canEdit
        ? [
            {
              icon: task.archived ? "mdi:archive-arrow-up-outline" : "mdi:archive-outline",
              label: task.archived ? "Restore" : "Archive",
              run: () =>
                this._run(async () => {
                  this.task = await archiveTask(this.hass, task.id, !task.archived);
                }),
            },
            {
              icon: "mdi:delete-outline",
              label: "Delete",
              danger: true,
              run: () => {
                if (confirm(`Delete "${task.name}" and its history?`)) {
                  this._run(() => deleteTask(this.hass, task.id), true);
                }
              },
            },
          ]
        : []),
    ];
    return html`
      <header class="view-header">
        <div class="bubble s-${task.status}"><ha-icon .icon=${task.icon ?? "mdi:wrench"}></ha-icon></div>
        <div class="title">
          <h2>${task.name}</h2>
          <div class="due-text s-${task.status}">
            ${formatDue(task, fmt)}${nearDate ? html` <span class="muted">· ${nearDate}</span>` : nothing}
          </div>
        </div>
        ${menu.length
          ? html`<div class="menu-wrap">
              <button class="icon-btn" aria-label="More" title="More" aria-haspopup="menu"
                aria-expanded=${this._menuOpen} @click=${(e: Event) => { e.stopPropagation(); this._menuOpen = !this._menuOpen; }}>
                <ha-icon icon="mdi:dots-vertical"></ha-icon>
              </button>
              ${this._menuOpen
                ? html`<div class="menu" role="menu">
                    ${menu.map(
                      (m) => html`<button role="menuitem" class=${m.danger ? "danger" : ""} ?disabled=${this._busy}
                        @click=${() => { this._menuOpen = false; m.run(); }}>
                        <ha-icon icon=${m.icon}></ha-icon>${m.label}
                      </button>`,
                    )}
                  </div>`
                : nothing}
            </div>`
          : nothing}
        <button class="icon-btn" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="content">
        <div class="facts">
          ${fact("mdi:repeat", "Schedule", `${scheduleSummary(task)}${task.due_time ? `, at ${task.due_time}` : ""}`)}
          ${task.last_completed ? fact("mdi:check-circle-outline", "Last done", formatShortDate(task.last_completed, fmt)) : nothing}
          ${task.snoozed_until ? fact("mdi:alarm-snooze", "Snoozed until", formatShortDate(task.snoozed_until, fmt)) : nothing}
          ${area ? fact("mdi:sofa-outline", "Room", area) : nothing}
          ${task.assignees.length ? fact("mdi:account-outline", "Who", task.assignees.map((p) => personName(this.hass, p) ?? p).join(", ")) : nothing}
          ${task.labels.length ? fact("mdi:tag-outline", "Tags", task.labels.map((l) => this._tagName(l)).join(", ")) : nothing}
          ${task.archived ? fact("mdi:archive-outline", "Archived", "Yes") : nothing}
        </div>
        ${task.description ? html`<p class="description">${task.description}</p>` : nothing}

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
      ${live
        ? html`<footer class="view-footer">
            <button class="btn" ?disabled=${this._busy}
              @click=${() => this._run(() => snoozeTask(this.hass, task.id, addDaysIso(todayIso(), 1)), true)}>
              Snooze 1 day
            </button>
            <button class="btn" ?disabled=${this._busy}
              @click=${() => this._run(() => snoozeTask(this.hass, task.id, addDaysIso(todayIso(), 7)), true)}>
              Snooze 1 week
            </button>
            <button class="btn primary done" ?disabled=${this._busy}
              @click=${() => this._run(() => completeTask(this.hass, task.id, me ? { completed_by: me } : {}), true)}>
              <ha-icon icon="mdi:check"></ha-icon>Mark done
            </button>
          </footer>`
        : nothing}
    `;
  }

  /** One line describing what the draft will do, shown in the footer. */
  private _summary(): string {
    const d = this._draft;
    const fmt = this._fmt;
    const at = d.due_time ? ` at ${d.due_time}` : "";
    if (d.schedule_type === "one_off") {
      return d.due_date ? `Due ${formatShortDate(d.due_date, fmt)}${at}` : "Once, no due date";
    }
    const every = formatEvery(Number(d.interval_value) || 1, d.interval_unit);
    if (d.schedule_type === "fixed") {
      return d.start_date
        ? `Every ${every} from ${formatShortDate(d.start_date, fmt)}${at}`
        : `Every ${every}`;
    }
    const due =
      d.floating_from === "done"
        ? d.last_done && addInterval(d.last_done, { value: Number(d.interval_value) || 1, unit: d.interval_unit })
        : d.start_date;
    return due
      ? `Due ${formatShortDate(due, fmt)}${at}, then every ${every} after it's done`
      : `Every ${every} after it's done`;
  }

  private _inlineDate(label: string, value: string, onChange: (v: string) => void) {
    return html`<upkeep-date-input class="inline-date" .value=${value} .format=${this._fmt} label=${label}
      @value-changed=${(e: CustomEvent) => onChange(e.detail.value)}></upkeep-date-input>`;
  }

  private _setRepeats(repeats: boolean) {
    const d = this._draft;
    if (repeats === (d.schedule_type !== "one_off")) return;
    if (!repeats) this._lastRecurring = d.schedule_type;
    this._set("schedule_type", repeats ? this._lastRecurring : "one_off");
  }

  private _renderSchedule() {
    const d = this._draft;
    const editing = !!this.task;
    const repeats = d.schedule_type !== "one_off";
    const value = Number(d.interval_value) || 1;
    return html`<div class="schedule">
      <div class="segmented small" role="radiogroup" aria-label="Repeats">
        ${[
          { on: true, label: "Repeats" },
          { on: false, label: "Once" },
        ].map(
          (o) => html`<label class=${repeats === o.on ? "selected" : ""}>
            <input type="radio" name="repeats" .checked=${repeats === o.on}
              @change=${() => this._setRepeats(o.on)} />${o.label}
          </label>`,
        )}
      </div>
      ${repeats
        ? html`<div class="sentence">
              <span>Every</span>
              <input class="num" type="number" min="1" max="1000" aria-label="Every" .value=${String(d.interval_value)}
                @input=${(e: InputEvent) => this._set("interval_value", Number((e.target as HTMLInputElement).value))} />
              <select aria-label="Unit"
                @change=${(e: Event) => this._set("interval_unit", (e.target as HTMLSelectElement).value as IntervalUnit)}>
                ${UNITS.map((u) => html`<option value=${u} ?selected=${u === d.interval_unit}>${value === 1 ? u.slice(0, -1) : u}</option>`)}
              </select>
              <select aria-label="Counted from"
                @change=${(e: Event) => this._set("schedule_type", (e.target as HTMLSelectElement).value as ScheduleType)}>
                <option value="floating" ?selected=${d.schedule_type === "floating"}>after it's done</option>
                <option value="fixed" ?selected=${d.schedule_type === "fixed"}>on a fixed schedule</option>
              </select>
            </div>
            ${d.schedule_type === "floating"
              ? d.floating_from === "done"
                ? html`<div class="sentence">
                    <span>Last done</span>
                    ${this._inlineDate("Last done", d.last_done, (v) => this._set("last_done", v))}
                    <button type="button" class="link" @click=${() => this._set("floating_from", "due")}>
                      Set the ${editing ? "next" : "first"} due date instead
                    </button>
                  </div>`
                : html`<div class="sentence">
                    <span>${editing ? "Next due" : "First due"}</span>
                    ${this._inlineDate("Due", d.start_date, (v) => this._set("start_date", v))}
                    <button type="button" class="link" @click=${() => this._set("floating_from", "done")}>
                      I know when it was last done
                    </button>
                  </div>`
              : html`<div class="sentence">
                    <span>Starting</span>
                    ${this._inlineDate("Starting", d.start_date, (v) => this._set("start_date", v))}
                  </div>
                  <label class="check small" title="If several dates are missed, marking it done moves to the next missed date instead of skipping to the future.">
                    <input type="checkbox" .checked=${d.catch_up}
                      @change=${(e: Event) => this._set("catch_up", (e.target as HTMLInputElement).checked)} />
                    Catch up on missed dates one at a time
                  </label>`}`
        : html`<div class="sentence">
            <span>Due</span>
            ${this._inlineDate("Due", d.due_date, (v) => this._set("due_date", v))}
            <span class="muted">optional</span>
          </div>`}
    </div>`;
  }

  private _renderWho() {
    const d = this._draft;
    const areas = Object.values(this.hass.areas ?? {}).sort((a, b) => a.name.localeCompare(b.name));
    const persons = Object.keys(this.hass.states)
      .filter((id) => id.startsWith("person."))
      .sort((a, b) => (personName(this.hass, a) ?? a).localeCompare(personName(this.hass, b) ?? b));
    const unusedLabels = [...this.labels.values()].filter((l) => !d.tags.includes(l.label_id));
    return html`<div class="who">
      <span class="section-label">Who &amp; where</span>
      <div class="chips">
        <label class="chip pick ${d.area_id ? "set" : "add"}">
          <ha-icon icon="mdi:sofa-outline"></ha-icon>
          <select aria-label="Room" @change=${(e: Event) => this._set("area_id", (e.target as HTMLSelectElement).value)}>
            <option value="" ?selected=${!d.area_id}>${d.area_id ? "No room" : "Room"}</option>
            ${areas.map((a) => html`<option value=${a.area_id} ?selected=${a.area_id === d.area_id}>${a.name}</option>`)}
          </select>
        </label>
        ${persons.map((p) => {
          const on = d.assignees.includes(p);
          return html`<button type="button" class="chip pick ${on ? "set" : "add"}" aria-pressed=${on}
            @click=${() => this._set("assignees", on ? d.assignees.filter((x) => x !== p) : [...d.assignees, p])}>
            <ha-icon icon=${on ? "mdi:account" : "mdi:account-plus-outline"}></ha-icon>${personName(this.hass, p)}
          </button>`;
        })}
        ${d.tags.map(
          (t) => html`<span class="chip pick set">
            <ha-icon icon="mdi:tag-outline"></ha-icon>${this._tagName(t)}${this.labels.has(t) ? nothing : html`<em>&nbsp;(new)</em>`}
            <button type="button" class="chip-x" aria-label="Remove ${this._tagName(t)}"
              @click=${() => this._set("tags", d.tags.filter((x) => x !== t))}>×</button>
          </span>`,
        )}
        <span class="chip pick add tag-input">
          <ha-icon icon="mdi:tag-plus-outline"></ha-icon>
          <input list="upkeep-labels" placeholder="tag" aria-label="Add a tag" .value=${this._tagInput}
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
        </span>
      </div>
    </div>`;
  }

  private _renderReminder() {
    const d = this._draft;
    const parts = [
      `Reminder at ${d.due_time || "12:00"}`,
      `coming up ${d.warn_days} day${Number(d.warn_days) === 1 ? "" : "s"} before`,
    ];
    if (d.notify_upcoming) parts.push("notifies early");
    return html`<details class="reminder" ?open=${this._reminderOpen}
      @toggle=${(e: Event) => (this._reminderOpen = (e.target as HTMLDetailsElement).open)}>
      <summary>
        <ha-icon icon="mdi:bell-outline"></ha-icon>
        <span><b>${parts[0]}</b> · ${parts.slice(1).join(" · ")}</span>
        <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
      </summary>
      <div class="reminder-body">
        <div class="sentence">
          <span>At</span>
          <input type="time" aria-label="Time" .value=${d.due_time}
            @input=${(e: InputEvent) => this._set("due_time", (e.target as HTMLInputElement).value)} />
          <span>on the day</span>
          ${d.due_time
            ? html`<button type="button" class="link" @click=${() => this._set("due_time", "")}>Use midday</button>`
            : html`<span class="muted">(empty = 12:00)</span>`}
        </div>
        <div class="sentence">
          <span>Coming up</span>
          <input class="num" type="number" min="0" max="365" aria-label="Days before it's due" .value=${String(d.warn_days)}
            @input=${(e: InputEvent) => this._set("warn_days", Number((e.target as HTMLInputElement).value))} />
          <span>days before</span>
        </div>
        <label class="check">
          <input type="checkbox" .checked=${d.notify_upcoming}
            @change=${(e: Event) => this._set("notify_upcoming", (e.target as HTMLInputElement).checked)} />
          Also send a phone notification when it's coming up
        </label>
      </div>
    </details>`;
  }

  private _renderEdit() {
    const d = this._draft;
    const showNotes = this._notesOpen || !!d.description;
    return html`
      <form @submit=${this._save}>
        <header class="edit-header">
          <button type="button" class="icon-choice" aria-label="Choose icon" title="Choose icon"
            aria-expanded=${this._iconOpen} @click=${() => (this._iconOpen = !this._iconOpen)}>
            <ha-icon .icon=${d.icon || "mdi:wrench"}></ha-icon>
            <span class="pencil"><ha-icon icon="mdi:pencil"></ha-icon></span>
          </button>
          <input class="name" required aria-label="Name" .value=${d.name}
            placeholder=${this.task ? "Task name" : "What needs doing?"}
            @input=${(e: InputEvent) => this._set("name", (e.target as HTMLInputElement).value)} />
          <button type="button" class="icon-btn" aria-label="Close" @click=${this._close}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>
        <div class="content form">
          ${this._iconOpen
            ? html`<upkeep-icon-picker .value=${d.icon}
                @value-changed=${(e: CustomEvent) => this._set("icon", e.detail.value)}></upkeep-icon-picker>`
            : nothing}
          ${this._renderSchedule()}
          ${this._renderWho()}
          ${this._renderReminder()}
          ${showNotes
            ? html`<textarea rows="3" aria-label="Notes" placeholder="Notes" .value=${d.description}
                @input=${(e: InputEvent) => this._set("description", (e.target as HTMLTextAreaElement).value)}></textarea>`
            : html`<button type="button" class="link add-notes" @click=${() => (this._notesOpen = true)}>+ Add notes</button>`}
          ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
        </div>
        <footer class="edit-footer">
          <span class="summary">${this._summary()}</span>
          <span class="buttons">
            <button type="button" class="btn" @click=${() => (this.task ? (this._mode = "view") : this._close())}>Cancel</button>
            <button type="submit" class="btn primary" ?disabled=${this._busy}>${this.task ? "Save" : "Add task"}</button>
          </span>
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
      .grab {
        display: none;
      }
      /* Phones: a bottom sheet that only grows as tall as its content and
         always leaves a strip of dimmed page above it (tap it to close), so
         the header never ends up under the status bar or notch. */
      @media (max-width: 600px) {
        :host {
          align-items: flex-end;
        }
        .dialog {
          width: 100vw;
          max-height: calc(100% - 64px - env(safe-area-inset-top, 0px));
          max-height: calc(100dvh - 64px - env(safe-area-inset-top, 0px));
          border-radius: 20px 20px 0 0;
          padding-bottom: env(safe-area-inset-bottom, 0px);
          transition: transform 0.2s ease;
          animation: sheet-up 0.22s ease-out;
        }
        .grab {
          display: flex;
          justify-content: center;
          padding: 8px 0 2px;
          touch-action: none;
          cursor: grab;
        }
        .grab span {
          width: 36px;
          height: 4px;
          border-radius: 2px;
          background: var(--divider-color, rgba(127, 127, 127, 0.4));
        }
        .edit-header {
          padding-top: 6px;
        }
        footer {
          padding-bottom: 12px;
        }
      }
      @keyframes sheet-up {
        from {
          transform: translateY(40%);
          opacity: 0.4;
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
        gap: 10px;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      }
      .description {
        white-space: pre-wrap;
      }
      .view-header {
        align-items: flex-start;
        gap: 14px;
        padding-top: 20px;
      }
      .view-header .icon-btn {
        margin-top: 2px;
      }
      .view-header .bubble {
        --tint: var(--upkeep-ok);
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 16%, transparent);
        --mdc-icon-size: 24px;
      }
      .bubble.s-overdue {
        --tint: var(--upkeep-overdue);
      }
      .bubble.s-due {
        --tint: var(--upkeep-due);
      }
      .bubble.s-upcoming {
        --tint: var(--upkeep-upcoming);
      }
      .bubble.s-snoozed,
      .bubble.s-done {
        --tint: var(--upkeep-muted);
      }
      .view-header .title {
        flex: 1;
        min-width: 0;
      }
      .view-header h2 {
        font-size: 20px;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .view-header .due-text {
        font-size: 14px;
        margin-top: 2px;
        white-space: normal;
      }
      .view-header .due-text .muted {
        font-weight: 400;
      }
      .menu-wrap {
        position: relative;
      }
      .menu {
        position: absolute;
        right: 0;
        top: 44px;
        z-index: 2;
        min-width: 180px;
        padding: 6px 0;
        border-radius: 12px;
        background: var(--card-background-color, var(--primary-background-color, #fff));
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
        border: 1px solid var(--divider-color);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 10px 16px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        text-align: left;
        --mdc-icon-size: 20px;
      }
      .menu button ha-icon {
        color: var(--secondary-text-color);
      }
      .menu button:hover {
        background: var(--secondary-background-color);
      }
      .menu button.danger,
      .menu button.danger ha-icon {
        color: var(--error-color, #db4437);
      }
      .facts .fact {
        display: grid;
        grid-template-columns: 24px 104px 1fr;
        align-items: center;
        gap: 8px;
        --mdc-icon-size: 18px;
      }
      .fact ha-icon {
        color: var(--secondary-text-color);
      }
      .view-footer {
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .view-footer .done {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 6px 18px;
        --mdc-icon-size: 18px;
      }
      @media (max-width: 600px) {
        .view-footer .btn {
          flex: 1 1 0;
          padding: 6px 8px;
        }
        .view-footer .done {
          order: -1;
          flex-basis: 100%;
          min-height: 44px;
        }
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
        gap: 18px;
      }
      input:not([type="checkbox"]):not([type="radio"]),
      select,
      textarea {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
        border: none;
        border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
        border-radius: 8px 8px 0 0;
        padding: 8px 12px;
        min-height: 24px;
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-bottom: 2px solid var(--primary-color);
      }
      .edit-header {
        padding: 20px 16px 4px 24px;
        gap: 14px;
      }
      .icon-choice {
        position: relative;
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .icon-choice .pencil {
        position: absolute;
        right: -2px;
        bottom: -2px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--card-background-color, #fff);
        color: var(--secondary-text-color);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 12px;
      }
      .edit-header input.name {
        flex: 1;
        min-width: 0;
        font-size: 22px;
        background: none;
        border-radius: 0;
        padding: 8px 0;
        border-bottom: 2px solid var(--primary-color);
      }
      .schedule {
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
      .sentence {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .sentence input.num {
        width: 64px;
        box-sizing: border-box;
      }
      .sentence input[type="time"] {
        width: 120px;
      }
      .inline-date {
        width: 190px;
      }
      .link {
        border: none;
        background: none;
        padding: 4px 0;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        color: var(--primary-color);
      }
      .add-notes {
        align-self: flex-start;
      }
      .section-label {
        display: block;
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin-bottom: 8px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chip.pick {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border-radius: 16px;
        padding: 4px 12px;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color, #ddd);
        background: none;
        --mdc-icon-size: 18px;
      }
      .chip.pick.set {
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
        border-color: color-mix(in srgb, var(--primary-color) 35%, transparent);
      }
      .chip.pick.add {
        border-style: dashed;
        color: var(--secondary-text-color);
      }
      .chip.pick select,
      .chip.pick input {
        background: none;
        border: none;
        padding: 2px 0;
        min-height: 0;
        font-size: 14px;
        color: inherit;
        cursor: pointer;
      }
      .tag-input input {
        width: 60px;
        cursor: text;
      }
      .tag-input:focus-within input {
        width: 140px;
      }
      .chip-x {
        border: none;
        background: none;
        color: inherit;
        padding: 0 0 0 4px;
        font-size: 15px;
        cursor: pointer;
      }
      .reminder {
        border-radius: 12px;
        background: var(--secondary-background-color, #f5f5f5);
      }
      .reminder summary {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        cursor: pointer;
        font-size: 14px;
        color: var(--secondary-text-color);
      }
      .reminder summary::-webkit-details-marker {
        display: none;
      }
      .reminder summary b {
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .reminder summary span {
        flex: 1;
      }
      .reminder[open] .chevron {
        transform: rotate(180deg);
      }
      .reminder-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 0 14px 14px;
      }
      .reminder-body input:not([type="checkbox"]) {
        background: var(--card-background-color, #fff);
      }
      .segmented {
        display: inline-flex;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 20px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
      }
      .segmented label {
        text-align: center;
        padding: 6px 18px;
        font-size: 14px;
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
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
        font-size: 14px;
      }
      .check.small {
        font-size: 13px;
        color: var(--secondary-text-color);
        min-height: 24px;
      }
      textarea {
        resize: vertical;
      }
      .edit-footer {
        align-items: center;
        flex-wrap: wrap;
      }
      .summary {
        flex: 1 1 200px;
        font-size: 13px;
        color: var(--secondary-text-color);
        line-height: 1.35;
      }
      .buttons {
        display: flex;
        gap: 8px;
        margin-left: auto;
      }
    `,
  ];
}
