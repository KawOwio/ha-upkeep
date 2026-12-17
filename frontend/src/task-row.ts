import { LitElement, css, html, nothing } from "lit";

import { completeTask } from "./api.ts";
import { dateFormat } from "./dates.ts";
import { sharedStyles } from "./styles.ts";
import type { HomeAssistant, Label, Task } from "./types.ts";
import { formatDue, personName, type GroupBy } from "./util.ts";

const STATUS_ICON: Record<string, string> = {
  overdue: "mdi:alert-circle",
  due: "mdi:clock-alert-outline",
};

/** One task: icon, name, where/who/tags, due text and a Done button. */
export class UpkeepTaskRow extends LitElement {
  static properties = {
    hass: { attribute: false },
    task: { attribute: false },
    labels: { attribute: false },
    compact: { type: Boolean },
    groupBy: { attribute: false },
    groupKey: { attribute: false },
    _busy: { state: true },
  };

  hass!: HomeAssistant;
  task!: Task;
  labels: Map<string, Label> = new Map();
  compact = false;
  /** The grouping this row is shown under: the group's own room, person or tag is not repeated as a chip. */
  groupBy?: GroupBy;
  groupKey?: string;
  private _busy = false;

  private _open() {
    this.dispatchEvent(
      new CustomEvent("upkeep-open-task", {
        detail: { taskId: this.task.id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private async _done(ev: Event) {
    ev.stopPropagation();
    this._busy = true;
    try {
      await completeTask(this.hass, this.task.id);
    } finally {
      this._busy = false;
    }
  }

  render() {
    const task = this.task;
    const hidden = (by: GroupBy, id: string) => this.groupBy === by && (by === "area" || this.groupKey === id);
    const area =
      task.area_id && !hidden("area", task.area_id) ? this.hass.areas?.[task.area_id]?.name : undefined;
    const people = task.assignees
      .filter((p) => !hidden("person", p))
      .map((p) => personName(this.hass, p))
      .filter(Boolean);
    const tags = task.labels
      .filter((id) => !hidden("label", id))
      .map((id) => this.labels.get(id))
      .filter((l): l is Label => !!l);
    const canComplete = task.status !== "done" && !task.archived;
    return html`
      <div class="row s-${task.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._open()}>
        <div class="icon s-${task.status}">
          <ha-icon .icon=${STATUS_ICON[task.status] ?? task.icon ?? "mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${task.name}</div>
          ${this.compact
            ? nothing
            : html`<div class="meta">
                ${area ? html`<span class="chip"><ha-icon icon="mdi:sofa-outline"></ha-icon>${area}</span>` : nothing}
                ${people.map((p) => html`<span class="chip"><ha-icon icon="mdi:account"></ha-icon>${p}</span>`)}
                ${tags.map(
                  (t) => html`<span class="chip tag" style=${t.color ? `--tag-color: ${cssColor(t.color)}` : ""}
                    >${t.icon ? html`<ha-icon .icon=${t.icon}></ha-icon>` : nothing}${t.name}</span
                  >`,
                )}
              </div>`}
        </div>
        <div class="due-text s-${task.status}">${formatDue(task, dateFormat(this.hass.locale))}</div>
        ${canComplete
          ? html`<button class="icon-btn complete" title="Mark done" aria-label="Mark ${task.name} done"
              ?disabled=${this._busy} @click=${this._done}>
              <ha-icon icon="mdi:check"></ha-icon>
            </button>`
          : html`<span class="spacer"></span>`}
      </div>
    `;
  }

  static styles = [
    sharedStyles,
    css`
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 8px 8px 16px;
        cursor: pointer;
        min-height: 48px;
      }
      .row:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      }
      .icon {
        color: var(--state-icon-color, var(--paper-item-icon-color, #44739e));
        flex: none;
      }
      .icon.s-overdue {
        color: var(--upkeep-overdue);
      }
      .icon.s-due {
        color: var(--upkeep-due);
      }
      .main {
        flex: 1;
        min-width: 0;
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .row.s-done .name {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 4px;
      }
      .meta ha-icon {
        --mdc-icon-size: 14px;
      }
      .tag {
        background: color-mix(in srgb, var(--tag-color, var(--secondary-background-color)) 25%, transparent);
      }
      .complete {
        color: var(--primary-color);
      }
      .spacer {
        width: 40px;
        flex: none;
      }
    `,
  ];
}

/** HA label colours are theme names ("red") or hex; map names to theme variables. */
export function cssColor(color: string): string {
  return color.startsWith("#") || color.startsWith("rgb") ? color : `var(--${color}-color, ${color})`;
}
