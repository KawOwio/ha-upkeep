import { LitElement, css, html, nothing } from "lit";

import { fetchLabels, fetchVersion, subscribeTasks } from "./api.ts";
import { sharedStyles } from "./styles.ts";
import type { HomeAssistant, Label, Task } from "./types.ts";
import { dateFormat } from "./dates.ts";
import {
  type GroupBy,
  addDaysIso,
  byDueDate,
  currentPerson,
  dayHeading,
  groupTasks,
  overview,
  personName,
  projectDueDates,
  todayIso,
} from "./util.ts";
import { VERSION } from "./version.ts";

type View = "overview" | "list" | "calendar";
type Focus = "overdue" | "due" | "soon" | "later";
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
    _area: { state: true },
    _tag: { state: true },
    _focus: { state: true },
    _laterAll: { state: true },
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
  private _view: View = "overview";
  private _area = "";
  private _tag = "";
  private _focus?: Focus;
  private _laterAll = false;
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
      if (["overview", "list", "calendar"].includes(saved.view)) this._view = saved.view;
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
      if (this._area && t.area_id !== this._area) return false;
      if (this._tag && !t.labels.includes(this._tag)) return false;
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
          ${(
            [
              ["overview", "Overview"],
              ["list", "All tasks"],
              ["calendar", "Calendar"],
            ] as [View, string][]
          ).map(
            ([view, label]) => html`<button role="tab" aria-selected=${this._view === view}
              class=${this._view === view ? "active" : ""}
              @click=${() => { this._view = view; this._saveSettings(); }}>${label}</button>`,
          )}
        </div>
      </div>
      ${this._stale
        ? html`<div class="banner">Upkeep was updated. <button class="btn" @click=${() => location.reload()}>Reload</button></div>`
        : nothing}
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search tasks" .value=${this._search}
          @input=${(e: InputEvent) => (this._search = (e.target as HTMLInputElement).value)} />
        ${me
          ? html`<div class="pills" role="radiogroup" aria-label="Whose tasks">
              ${[false, true].map(
                (mine) => html`<button role="radio" aria-checked=${this._mine === mine}
                  class="pill ${this._mine === mine ? "on" : ""}"
                  @click=${() => { this._mine = mine; this._saveSettings(); }}>${mine ? "Only mine" : "Everyone"}</button>`,
              )}
            </div>`
          : nothing}
        ${this._renderFilterSelect("Room", this._area, (v) => (this._area = v), [
          ["", "All rooms"],
          ...Object.values(this.hass.areas ?? {})
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((a) => [a.area_id, a.name] as [string, string]),
        ])}
        ${this._labels.size
          ? this._renderFilterSelect("Tag", this._tag, (v) => (this._tag = v), [
              ["", "All tags"],
              ...[...this._labels.values()]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((l) => [l.label_id, l.name] as [string, string]),
            ])
          : nothing}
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
      </div>
      <div class="content">
        ${this._error
          ? html`<p class="empty error">${this._error}</p>`
          : this._tasks === undefined
            ? html`<p class="empty">Loading…</p>`
            : this._view === "overview"
              ? this._renderOverview(isAdmin)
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

  private _renderFilterSelect(
    label: string,
    value: string,
    set: (v: string) => void,
    options: [string, string][],
  ) {
    return html`<label class="pill select ${value ? "on" : ""}">
      <span class="sr">${label}</span>
      <select aria-label=${label} @change=${(e: Event) => set((e.target as HTMLSelectElement).value)}>
        ${options.map(([v, l]) => html`<option value=${v} ?selected=${v === value}>${l}</option>`)}
      </select>
    </label>`;
  }

  private _row(task: Task, opts: { emphasis?: boolean; hideDue?: boolean } = {}) {
    return html`<upkeep-task-row .hass=${this.hass} .task=${task} .labels=${this._labels}
      ?emphasis=${opts.emphasis} ?hide-due=${opts.hideDue}
      @upkeep-open-task=${(e: CustomEvent) => (this._dialogTask = e.detail.taskId)}></upkeep-task-row>`;
  }

  private _renderOverview(isAdmin: boolean) {
    if (!this._tasks!.length) return this._renderList(isAdmin);
    const today = todayIso();
    const fmt = dateFormat(this.hass.locale);
    const o = overview(this._visible, today);
    const focus = this._focus;
    const tiles: { key: Focus; n: number; label: string; icon: string }[] = [
      { key: "overdue", n: o.counts.overdue, label: "Overdue", icon: "mdi:alert-circle-outline" },
      { key: "due", n: o.counts.due, label: "Due today", icon: "mdi:clock-outline" },
      { key: "soon", n: o.counts.soon, label: "Next 7 days", icon: "mdi:calendar-week" },
      { key: "later", n: o.counts.later, label: "On track", icon: "mdi:check-circle-outline" },
    ];
    const attention = focus === "overdue" || focus === "due"
      ? o.attention.filter((t) => t.status === focus)
      : o.attention;
    const show = (section: "attention" | "soon" | "later") =>
      !focus ||
      (section === "attention" && (focus === "overdue" || focus === "due")) ||
      (section === "soon" && focus === "soon") ||
      (section === "later" && focus === "later");
    const laterShown = this._laterAll || focus === "later" ? o.later : o.later.slice(0, 5);
    return html`
      <div class="tiles">
        ${tiles.map(
          (t) => html`<button class="tile t-${t.key} ${focus === t.key ? "on" : ""}" aria-pressed=${focus === t.key}
            @click=${() => (this._focus = focus === t.key ? undefined : t.key)}>
            <span class="tile-icon"><ha-icon .icon=${t.icon}></ha-icon></span>
            <span><span class="tile-n">${t.n}</span><span class="tile-label">${t.label}</span></span>
          </button>`,
        )}
      </div>
      ${show("attention")
        ? html`<section>
            <h2><span class="dot t-overdue"></span>Needs attention <span class="count">${attention.length}</span></h2>
            ${attention.length
              ? html`<ha-card class="list">${attention.map((t) => this._row(t, { emphasis: true }))}</ha-card>`
              : html`<ha-card class="list"><p class="all-done"><ha-icon icon="mdi:party-popper"></ha-icon> Nothing needs doing right now.</p></ha-card>`}
          </section>`
        : nothing}
      <div class="columns ${focus ? "single" : ""}">
        ${show("soon")
          ? html`<section>
              <h2><span class="dot t-soon"></span>Coming up <span class="count">${o.soon.length}</span></h2>
              <ha-card class="list">
                ${o.soon.length
                  ? byDueDate(o.soon).map(
                      (day) => html`<div class="day-head">${dayHeading(day.date, fmt, today)}</div>
                        ${day.tasks.map((t) => this._row(t, { hideDue: true }))}`,
                    )
                  : html`<p class="all-done">Nothing in the next 7 days.</p>`}
              </ha-card>
            </section>`
          : nothing}
        ${show("later")
          ? html`<section>
              <h2><span class="dot t-later"></span>Later <span class="count">${o.later.length}</span></h2>
              <ha-card class="list">
                ${o.later.length
                  ? laterShown.map((t) => this._row(t))
                  : html`<p class="all-done">Nothing else planned.</p>`}
                ${laterShown.length < o.later.length
                  ? html`<button class="show-all" @click=${() => (this._laterAll = true)}>
                      Show all ${o.later.length}<ha-icon icon="mdi:chevron-down"></ha-icon>
                    </button>`
                  : nothing}
              </ha-card>
            </section>`
          : nothing}
      </div>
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
      .views {
        display: flex;
        white-space: nowrap;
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
        max-width: 1100px;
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
        max-width: 1100px;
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
      .tiles {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        margin-bottom: 8px;
      }
      .tile {
        --tint: var(--upkeep-ok);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        text-align: left;
        border-radius: var(--ha-card-border-radius, 12px);
        border: 1px solid var(--divider-color, #e0e0e0);
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
      }
      .tile.on {
        border: 2px solid var(--tint);
        padding: 13px 15px;
      }
      .tile-icon {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 14%, transparent);
      }
      .tile-n {
        display: block;
        font-size: 28px;
        line-height: 1.1;
        font-weight: 500;
      }
      .tile-label {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .t-overdue {
        --tint: var(--upkeep-overdue);
      }
      .t-due {
        --tint: var(--upkeep-due);
      }
      .t-soon {
        --tint: var(--upkeep-upcoming);
      }
      .t-later {
        --tint: var(--upkeep-ok);
      }
      .tile.t-overdue .tile-n {
        color: var(--tint);
      }
      .tile.t-due .tile-n {
        color: var(--tint);
      }
      section h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin: 20px 4px 10px;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--tint);
      }
      .list upkeep-task-row + upkeep-task-row,
      .list .day-head + upkeep-task-row {
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .day-head {
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        padding: 12px 16px 4px;
      }
      .columns {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0 20px;
      }
      .columns.single {
        grid-template-columns: minmax(0, 1fr);
      }
      .columns ha-card {
        margin-bottom: 0;
      }
      .all-done {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        padding: 16px;
        color: var(--secondary-text-color);
      }
      .show-all {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        border: none;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        background: none;
        color: var(--primary-color);
        padding: 12px 16px;
        text-align: left;
      }
      .pills {
        display: flex;
        gap: 6px;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 16px;
        padding: 5px 12px;
        font-size: 14px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
      }
      .pill.on {
        border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
        color: var(--primary-color);
        font-weight: 500;
      }
      .toolbar .pill.select select {
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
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
      @media (max-width: 500px) {
        .title {
          font-size: 18px;
          margin-left: 4px;
        }
        .views button {
          padding: 8px 6px;
          font-size: 14px;
        }
      }
      @media (max-width: 760px) {
        .tiles {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .columns {
          grid-template-columns: minmax(0, 1fr);
        }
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
