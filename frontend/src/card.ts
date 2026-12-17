import { LitElement, css, html, nothing } from "lit";

import { fetchLabels, subscribeTasks } from "./api.ts";
import { sharedStyles } from "./styles.ts";
import type { HomeAssistant, Label, Task, TaskStatus } from "./types.ts";
import { type GroupBy, currentPerson, groupTasks, overview, personName } from "./util.ts";

export interface UpkeepCardConfig {
  type: string;
  title?: string;
  group_by?: GroupBy;
  show?: TaskStatus[];
  areas?: string[];
  assignees?: string[];
  labels?: string[];
  mine_only?: boolean;
  max_items?: number;
  compact?: boolean;
  show_counts?: boolean;
}

const DEFAULT_SHOW: TaskStatus[] = ["overdue", "due", "upcoming"];
const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "overdue", label: "Overdue" },
  { value: "due", label: "Due today" },
  { value: "upcoming", label: "Coming up" },
  { value: "ok", label: "Later" },
  { value: "snoozed", label: "Snoozed" },
];

const LABELS: Record<string, string> = {
  title: "Title",
  group_by: "Group by",
  show: "Show tasks that are",
  areas: "Only these rooms",
  assignees: "Only these people",
  labels: "Only these tags",
  mine_only: "Only tasks assigned to the viewer",
  max_items: "Maximum tasks",
  compact: "Compact rows (hide room, people and tags)",
  show_counts: "Show counts (overdue, today, next 7 days)",
};

export function navigate(path: string) {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

/** Dashboard card: what needs doing now, with one-tap Done. */
export class UpkeepCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _tasks: { state: true },
    _labels: { state: true },
    _error: { state: true },
  };

  hass!: HomeAssistant;
  private _config!: UpkeepCardConfig;
  private _tasks?: Task[];
  private _labels = new Map<string, Label>();
  private _error = "";
  private _unsub?: Promise<() => Promise<void>>;

  static getStubConfig(): Omit<UpkeepCardConfig, "type"> {
    return { title: "Home maintenance", group_by: "none", show: DEFAULT_SHOW };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "group_by",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "none", label: "Nothing" },
                { value: "area", label: "Room" },
                { value: "person", label: "Person" },
                { value: "label", label: "Tag" },
                { value: "status", label: "Status" },
              ],
            },
          },
        },
        { name: "show", selector: { select: { multiple: true, options: STATUS_OPTIONS } } },
        { name: "areas", selector: { area: { multiple: true } } },
        { name: "assignees", selector: { entity: { multiple: true, filter: { domain: "person" } } } },
        { name: "labels", selector: { label: { multiple: true } } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "max_items", selector: { number: { min: 1, max: 100, mode: "box" } } },
            { name: "mine_only", selector: { boolean: {} } },
          ],
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_counts", selector: { boolean: {} } },
            { name: "compact", selector: { boolean: {} } },
          ],
        },
      ],
      computeLabel: (schema: { name: string }) => LABELS[schema.name] ?? schema.name,
      assertConfig: (config: UpkeepCardConfig) => validate(config),
    };
  }

  setConfig(config: UpkeepCardConfig) {
    validate(config);
    this._config = config;
  }

  getCardSize(): number {
    const rows = Math.min(this._filtered().length, this._config?.max_items ?? 8);
    return 1 + Math.max(1, rows);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hass && !this._unsub) this._subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsub?.then((unsub) => unsub()).catch(() => undefined);
    this._unsub = undefined;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass && !this._unsub && this.isConnected) this._subscribe();
  }

  private _subscribe() {
    this._unsub = subscribeTasks(this.hass, (tasks) => {
      this._tasks = tasks;
      this._error = "";
    });
    this._unsub.catch((err) => {
      this._error = err?.message ?? "Upkeep is not set up.";
      this._unsub = undefined;
    });
    fetchLabels(this.hass).then((labels) => {
      this._labels = new Map(labels.map((l) => [l.label_id, l]));
    });
  }

  /** Tasks matching the card's room, people and tag filters, whatever their status. */
  private _scoped(): Task[] {
    const c = this._config;
    if (!c || !this._tasks) return [];
    const me = c.mine_only && this.hass ? currentPerson(this.hass) : undefined;
    return this._tasks.filter(
      (t) =>
        !t.archived &&
        (!c.areas?.length || (t.area_id !== null && c.areas.includes(t.area_id))) &&
        (!c.assignees?.length || t.assignees.some((a) => c.assignees!.includes(a))) &&
        (!c.labels?.length || t.labels.some((l) => c.labels!.includes(l))) &&
        (!c.mine_only || (me !== undefined && t.assignees.includes(me))),
    );
  }

  private _filtered(): Task[] {
    const show = this._config?.show?.length ? this._config.show : DEFAULT_SHOW;
    return this._scoped().filter((t) => show.includes(t.status));
  }

  render() {
    if (!this._config || !this.hass) return nothing;
    const title = this._config.title;
    const tasks = this._filtered();
    const overdue = tasks.filter((t) => t.status === "overdue").length;
    const showCounts = this._config.show_counts ?? true;
    const counts = overview(this._scoped()).counts;
    const groups = groupTasks(tasks, this._config.group_by ?? "none", {
      areaName: (id) => this.hass.areas?.[id]?.name,
      personName: (id) => personName(this.hass, id),
      label: (id) => this._labels.get(id),
    });
    let remaining = this._config.max_items ?? Infinity;
    const shown = groups
      .map((g) => {
        const slice = g.tasks.slice(0, Math.max(0, remaining));
        remaining -= slice.length;
        return { ...g, tasks: slice };
      })
      .filter((g) => g.tasks.length);
    const hidden = tasks.length - shown.reduce((n, g) => n + g.tasks.length, 0);
    const showGroupTitles = (this._config.group_by ?? "none") !== "none";

    return html`<ha-card>
      ${title
        ? html`<div class="card-header">
            <span>${title}</span>
            ${overdue && !showCounts ? html`<span class="badge">${overdue} overdue</span>` : nothing}
          </div>`
        : nothing}
      ${showCounts && this._tasks
        ? html`<div class="counts ${title ? "" : "no-title"}">
            ${[
              { n: counts.overdue, label: "Overdue", cls: "overdue" },
              { n: counts.due, label: "Today", cls: "due" },
              { n: counts.soon, label: "Next 7 days", cls: "soon" },
            ].map(
              (c) => html`<div class="count c-${c.cls} ${c.n ? "" : "zero"}">
                <span class="n">${c.n}</span><span class="l">${c.label}</span>
              </div>`,
            )}
          </div>`
        : nothing}
      <div class="body ${title ? "" : "no-title"}">
        ${this._error
          ? html`<p class="empty">${this._error}</p>`
          : this._tasks === undefined
            ? html`<p class="empty">Loading…</p>`
            : !tasks.length
              ? html`<p class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon> Nothing to do right now</p>`
              : shown.map(
                  (g) => html`${showGroupTitles ? html`<div class="group">${g.title}</div>` : nothing}
                    ${g.tasks.map(
                      (t) => html`<upkeep-task-row .hass=${this.hass} .task=${t} .labels=${this._labels}
                        ?compact=${this._config.compact} ?emphasis=${t.status === "overdue" || t.status === "due"} .groupBy=${this._config.group_by} .groupKey=${g.key}
                        @upkeep-open-task=${() => navigate(`/upkeep?task=${t.id}`)}></upkeep-task-row>`,
                    )}`,
                )}
      </div>
      <div class="footer">
        ${hidden > 0 ? html`<span class="muted">+${hidden} more</span>` : html`<span></span>`}
        <button class="btn link" @click=${() => navigate("/upkeep")}>Open Upkeep</button>
      </div>
    </ha-card>`;
  }

  static styles = [
    sharedStyles,
    css`
      ha-card {
        overflow: hidden;
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 16px 16px 4px;
        font-size: var(--ha-card-header-font-size, 20px);
        color: var(--ha-card-header-color, var(--primary-text-color));
      }
      .badge {
        font-size: 12px;
        font-weight: 500;
        color: var(--text-primary-color, #fff);
        background: var(--upkeep-overdue);
        border-radius: 10px;
        padding: 2px 8px;
      }
      .body {
        flex: 1;
      }
      .counts {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        padding: 8px 16px 4px;
      }
      .counts.no-title {
        padding-top: 16px;
      }
      .count {
        --tint: var(--upkeep-upcoming);
        border-radius: 12px;
        padding: 8px 12px;
        background: color-mix(in srgb, var(--tint) 10%, transparent);
      }
      .count.zero {
        --tint: var(--secondary-text-color);
        opacity: 0.7;
      }
      .c-overdue:not(.zero) {
        --tint: var(--upkeep-overdue);
      }
      .c-due:not(.zero) {
        --tint: var(--upkeep-due);
      }
      .count .n {
        display: block;
        font-size: 22px;
        font-weight: 500;
        line-height: 1.2;
        color: var(--tint);
      }
      .count .l {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .body.no-title {
        padding-top: 8px;
      }
      .group {
        padding: 12px 16px 0;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .empty {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        color: var(--secondary-text-color);
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 8px 8px 16px;
        font-size: 13px;
      }
      .link {
        border: none;
        color: var(--primary-color);
        font-weight: 500;
      }
    `,
  ];
}

function validate(config: UpkeepCardConfig) {
  if (!config) throw new Error("Invalid configuration");
  const groups = ["none", "area", "person", "label", "status"];
  if (config.group_by && !groups.includes(config.group_by)) {
    throw new Error(`group_by must be one of ${groups.join(", ")}`);
  }
  const statuses = STATUS_OPTIONS.map((s) => s.value as string).concat("done");
  for (const s of config.show ?? []) {
    if (!statuses.includes(s)) throw new Error(`Unknown status in show: ${s}`);
  }
  if (config.max_items !== undefined && !(Number(config.max_items) >= 1)) {
    throw new Error("max_items must be 1 or more");
  }
}
