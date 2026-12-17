import { LitElement, css, html, nothing } from "lit";

import { fetchLabels, fetchVersion, subscribeTasks } from "./api.ts";
import { sharedStyles } from "./styles.ts";
import type { HomeAssistant, Label, Task } from "./types.ts";
import {
  type GroupBy,
  addDaysIso,
  currentPerson,
  groupTasks,
  personName,
  projectDueDates,
  todayIso,
} from "./util.ts";
import { VERSION } from "./version.ts";

type View = "list" | "calendar";
type Show = "active" | "all" | "archived";

const GROUP_OPTIONS: { value: GroupBy; label: string }[] = [
  { value: "area", label: "Room" },
  { value: "person", label: "Person" },
  { value: "label", label: "Tag" },
  { value: "status", label: "Status" },
  { value: "none", label: "None" },
];

const STORAGE_KEY = "upkeep-panel-settings";

/** The Upkeep sidebar panel. */
export class UpkeepPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    route: { attribute: false },
    panel: { attribute: false },
    _tasks: { state: true },
    _labels: { state: true },
    _groupBy: { state: true },
    _mine: { state: true },
    _show: { state: true },
    _search: { state: true },
    _view: { state: true },
    _month: { state: true },
    _dialogTask: { state: true },
    _creating: { state: true },
    _stale: { state: true },
    _error: { state: true },
  };

  hass!: HomeAssistant;
  narrow = false;
  route?: unknown;
  panel?: unknown;
  private _tasks?: Task[];
  private _labels = new Map<string, Label>();
  private _groupBy: GroupBy = "area";
  private _mine = false;
  private _show: Show = "active";
  private _search = "";
  private _view: View = "list";
  private _month = todayIso().slice(0, 7);
  private _dialogTask?: string;
  private _creating = false;
  private _stale = false;
  private _error = "";
  private _unsub?: Promise<() => Promise<void>>;

  constructor() {
    super();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
      if (GROUP_OPTIONS.some((o) => o.value === saved.groupBy)) this._groupBy = saved.groupBy;
      this._mine = !!saved.mine;
      if (saved.view === "calendar") this._view = "calendar";
    } catch {
      // Ignore unreadable settings.
    }
  }

  private _saveSettings() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ groupBy: this._groupBy, mine: this._mine, view: this._view }),
    );
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hass) this._subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsub?.then((unsub) => unsub()).catch(() => undefined);
    this._unsub = undefined;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass && !this._unsub) this._subscribe();
    if (changed.has("route") || changed.has("_tasks")) this._openFromUrl();
  }

  /** The dashboard card links to /upkeep?task=<id>; open that task's dialog. */
  private _openFromUrl() {
    const taskId = new URLSearchParams(location.search).get("task");
    if (!taskId || !this._tasks?.some((t) => t.id === taskId)) return;
    this._dialogTask = taskId;
    history.replaceState(history.state, "", location.pathname);
  }

  private _subscribe() {
    this._unsub = subscribeTasks(this.hass, (tasks) => {
      this._tasks = tasks;
      if (tasks.some((t) => t.labels.some((l) => !this._labels.has(l)))) this._refreshLabels();
    });
    this._unsub.catch((err) => {
      this._error = err?.message ?? "Could not load Upkeep tasks.";
      this._unsub = undefined;
    });
    this._refreshLabels();
    fetchVersion(this.hass)
      .then((version) => (this._stale = version !== VERSION))
      .catch(() => undefined);
  }

  private _labelsLoading = false;
  private async _refreshLabels() {
    if (this._labelsLoading) return;
    this._labelsLoading = true;
    try {
      const labels = await fetchLabels(this.hass);
      this._labels = new Map(labels.map((l) => [l.label_id, l]));
    } finally {
      this._labelsLoading = false;
    }
  }

  private get _visible(): Task[] {
    const me = this._mine ? currentPerson(this.hass) : undefined;
    const search = this._search.trim().toLowerCase();
    return (this._tasks ?? []).filter((t) => {
      if (this._show === "active" && (t.archived || t.status === "done")) return false;
      if (this._show === "archived" && !t.archived) return false;
      if (this._mine && me && !t.assignees.includes(me)) return false;
      if (search && !t.name.toLowerCase().includes(search)) return false;
      return true;
    });
  }

  render() {
    if (!this.hass) return nothing;
    const isAdmin = !!this.hass.user?.is_admin;
    const me = currentPerson(this.hass);
    return html`
      <div class="header">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Upkeep</div>
        <div class="views" role="tablist">
          <button role="tab" aria-selected=${this._view === "list"} class=${this._view === "list" ? "active" : ""}
            @click=${() => { this._view = "list"; this._saveSettings(); }}>List</button>
          <button role="tab" aria-selected=${this._view === "calendar"} class=${this._view === "calendar" ? "active" : ""}
            @click=${() => { this._view = "calendar"; this._saveSettings(); }}>Calendar</button>
        </div>
      </div>
      ${this._stale
        ? html`<div class="banner">Upkeep was updated. <button class="btn" @click=${() => location.reload()}>Reload</button></div>`
        : nothing}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${(e: InputEvent) => (this._search = (e.target as HTMLInputElement).value)} />
        ${this._view === "list"
          ? html`<label>Group by
              <select @change=${(e: Event) => { this._groupBy = (e.target as HTMLSelectElement).value as GroupBy; this._saveSettings(); }}>
                ${GROUP_OPTIONS.map((o) => html`<option value=${o.value} ?selected=${o.value === this._groupBy}>${o.label}</option>`)}
              </select>
            </label>
            <label>Show
              <select @change=${(e: Event) => (this._show = (e.target as HTMLSelectElement).value as Show)}>
                <option value="active" ?selected=${this._show === "active"}>Active</option>
                <option value="all" ?selected=${this._show === "all"}>All</option>
                <option value="archived" ?selected=${this._show === "archived"}>Archived</option>
              </select>
            </label>`
          : nothing}
        ${me
          ? html`<label class="check"><input type="checkbox" .checked=${this._mine}
              @change=${(e: Event) => { this._mine = (e.target as HTMLInputElement).checked; this._saveSettings(); }} />
              My tasks</label>`
          : nothing}
      </div>
      <div class="content">
        ${this._error
          ? html`<p class="empty error">${this._error}</p>`
          : this._tasks === undefined
            ? html`<p class="empty">Loading…</p>`
            : this._view === "list"
              ? this._renderList(isAdmin)
              : this._renderCalendar()}
      </div>
      ${isAdmin
        ? html`<button class="fab" @click=${() => (this._creating = true)} aria-label="Add task">
            <ha-icon icon="mdi:plus"></ha-icon><span>Add task</span>
          </button>`
        : nothing}
      ${this._renderDialog(isAdmin)}
    `;
  }

  private _renderList(isAdmin: boolean) {
    const tasks = this._visible;
    if (!this._tasks!.length) {
      return html`<div class="empty">
        <ha-icon icon="mdi:hammer-wrench"></ha-icon>
        <p>No maintenance tasks yet.</p>
        ${isAdmin ? html`<button class="btn primary" @click=${() => (this._creating = true)}>Add your first task</button>` : nothing}
      </div>`;
    }
    if (!tasks.length) return html`<p class="empty">Nothing matches.</p>`;
    const groups = groupTasks(tasks, this._groupBy, {
      areaName: (id) => this.hass.areas?.[id]?.name,
      personName: (id) => personName(this.hass, id),
      label: (id) => this._labels.get(id),
    });
    return html`${groups.map(
      (g) => html`<ha-card class="group">
        <h2>${g.title} <span class="count">${g.tasks.length}</span></h2>
        ${g.tasks.map(
          (t) => html`<upkeep-task-row .hass=${this.hass} .task=${t} .labels=${this._labels}
            .groupBy=${this._groupBy} .groupKey=${g.key} @upkeep-open-task=${(e: CustomEvent) => (this._dialogTask = e.detail.taskId)}></upkeep-task-row>`,
        )}
      </ha-card>`,
    )}`;
  }

  private _renderCalendar() {
    const [year, month] = this._month.split("-").map(Number);
    const first = new Date(year, month - 1, 1);
    const startOffset = (first.getDay() + 6) % 7; // weeks start on Monday
    const gridStart = addDaysIso(`${this._month}-01`, -startOffset);
    const gridEnd = addDaysIso(gridStart, 42);
    const byDay = new Map<string, Task[]>();
    for (const task of this._visible) {
      for (const day of projectDueDates(task, gridStart, gridEnd)) {
        byDay.set(day, [...(byDay.get(day) ?? []), task]);
      }
    }
    const today = todayIso();
    const days = Array.from({ length: 42 }, (_, i) => addDaysIso(gridStart, i));
    const shift = (delta: number) => {
      const d = new Date(year, month - 1 + delta, 1);
      this._month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    };
    const locale = this.hass.locale?.language;
    return html`<ha-card class="calendar">
      <div class="cal-head">
        <button class="icon-btn" aria-label="Previous month" @click=${() => shift(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h2>${first.toLocaleDateString(locale, { month: "long", year: "numeric" })}</h2>
        <button class="icon-btn" aria-label="Next month" @click=${() => shift(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        <button class="btn" @click=${() => (this._month = today.slice(0, 7))}>Today</button>
      </div>
      <div class="grid">
        ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => html`<div class="dow">${d}</div>`)}
        ${days.map((day) => {
          const tasks = byDay.get(day) ?? [];
          const other = day.slice(0, 7) !== this._month;
          return html`<div class="day ${other ? "other" : ""} ${day === today ? "today" : ""}">
            <div class="num">${Number(day.slice(8))}</div>
            ${tasks.slice(0, 4).map(
              (t) => html`<button class="event ${day < today ? "overdue" : t.next_due === day ? t.status : "future"}"
                title=${t.name} @click=${() => (this._dialogTask = t.id)}>${t.name}</button>`,
            )}
            ${tasks.length > 4 ? html`<div class="more">+${tasks.length - 4} more</div>` : nothing}
          </div>`;
        })}
      </div>
      <p class="muted note">Future dates of floating tasks assume each one is done on time.</p>
    </ha-card>`;
  }

  private _renderDialog(isAdmin: boolean) {
    if (this._creating) {
      return html`<upkeep-task-dialog .hass=${this.hass} .labels=${this._labels} can-edit
        @closed=${() => (this._creating = false)}></upkeep-task-dialog>`;
    }
    const task = this._dialogTask ? this._tasks?.find((t) => t.id === this._dialogTask) : undefined;
    if (!task) return nothing;
    return html`<upkeep-task-dialog .hass=${this.hass} .task=${task} .labels=${this._labels}
      ?can-edit=${isAdmin} @closed=${() => (this._dialogTask = undefined)}></upkeep-task-dialog>`;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--header-height, 56px);
        padding: 0 12px 0 4px;
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        border-bottom: var(--app-header-border-bottom, none);
        position: sticky;
        top: 0;
        z-index: 4;
      }
      .title {
        flex: 1;
        font-size: 20px;
        margin-left: 12px;
      }
      .views button {
        border: none;
        background: none;
        color: inherit;
        opacity: 0.75;
        padding: 8px 12px;
        border-bottom: 2px solid transparent;
      }
      .views button.active {
        opacity: 1;
        border-bottom-color: currentColor;
      }
      .banner {
        display: flex;
        align-items: center;
        gap: 12px;
        justify-content: center;
        padding: 8px;
        background: var(--warning-color, #ffa600);
        color: #000;
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 20px;
        max-width: 960px;
        margin: 16px auto 0;
        padding: 0 16px;
      }
      .toolbar label {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--secondary-text-color);
      }
      .toolbar select,
      .search {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        padding: 6px 10px;
      }
      .search {
        flex: 1;
        min-width: 160px;
      }
      .check input {
        margin: 0;
      }
      .content {
        max-width: 960px;
        margin: 0 auto;
        padding: 16px 16px 96px;
      }
      ha-card {
        display: block;
        margin-bottom: 16px;
        overflow: hidden;
      }
      .group h2 {
        margin: 0;
        padding: 16px 16px 4px;
        font-size: 16px;
        font-weight: 500;
      }
      .count {
        color: var(--secondary-text-color);
        font-weight: 400;
        margin-left: 4px;
      }
      .group upkeep-task-row + upkeep-task-row {
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .empty {
        text-align: center;
        color: var(--secondary-text-color);
        padding: 48px 16px;
      }
      .empty ha-icon {
        --mdc-icon-size: 64px;
        opacity: 0.5;
      }
      .error {
        color: var(--error-color);
      }
      .fab {
        position: fixed;
        right: calc(24px + env(safe-area-inset-right));
        bottom: calc(24px + env(safe-area-inset-bottom));
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 20px 0 16px;
        height: 56px;
        border: none;
        border-radius: 16px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        font-weight: 500;
        z-index: 5;
      }
      .cal-head {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
      }
      .cal-head h2 {
        flex: 1;
        text-align: center;
        margin: 0;
        font-size: 18px;
        font-weight: 400;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .dow {
        text-align: center;
        font-size: 12px;
        color: var(--secondary-text-color);
        padding: 6px 0;
      }
      .day {
        min-height: 96px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        border-left: 1px solid var(--divider-color, #e0e0e0);
        padding: 4px;
        overflow: hidden;
      }
      .day:nth-child(7n + 1) {
        border-left: none;
      }
      .day.other {
        background: var(--secondary-background-color, #fafafa);
        color: var(--secondary-text-color);
      }
      .day.today .num {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .num {
        font-size: 12px;
        margin-bottom: 2px;
      }
      .event {
        display: block;
        width: 100%;
        text-align: left;
        border: none;
        border-radius: 4px;
        padding: 1px 4px;
        margin-top: 2px;
        font-size: 11px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--primary-text-color);
        background: color-mix(in srgb, var(--upkeep-upcoming) 18%, transparent);
      }
      .event.overdue {
        background: color-mix(in srgb, var(--upkeep-overdue) 22%, transparent);
      }
      .event.due {
        background: color-mix(in srgb, var(--upkeep-due) 25%, transparent);
      }
      .event.future {
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
      }
      .more {
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .note {
        font-size: 12px;
        padding: 8px 16px;
        margin: 0;
      }
      @media (max-width: 600px) {
        .day {
          min-height: 64px;
        }
        .event {
          font-size: 10px;
        }
      }
    `,
  ];
}
