import { LitElement, css, html, nothing } from "lit";

import { completeTask } from "./api.ts";
import { dateFormat } from "./dates.ts";
import { sharedStyles } from "./styles.ts";
import type { HomeAssistant, Label, Task } from "./types.ts";
import { currentPerson, formatDue, formatInterval, personName, type GroupBy } from "./util.ts";

/**
 * One task: its icon tinted by status, the name, one grey line with where,
 * who, tags and schedule, the due text and a Done button.
 */
export class UpkeepTaskRow extends LitElement {
  static properties = {
    hass: { attribute: false },
    task: { attribute: false },
    labels: { attribute: false },
    compact: { type: Boolean },
    emphasis: { type: Boolean },
    hideDue: { type: Boolean, attribute: "hide-due" },
    groupBy: { attribute: false },
    groupKey: { attribute: false },
    _busy: { state: true },
  };

  hass!: HomeAssistant;
  task!: Task;
  labels: Map<string, Label> = new Map();
  compact = false;
  /** Needs doing now: a filled Done button instead of a check icon. */
  emphasis = false;
  /** The section already says when it's due (e.g. a day heading). */
  hideDue = false;
  /** The grouping this row is shown under: the group's own room, person or tag is not repeated. */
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
      const me = currentPerson(this.hass);
      await completeTask(this.hass, this.task.id, me ? { completed_by: me } : {});
    } finally {
      this._busy = false;
    }
  }

  private _details(): string {
    const task = this.task;
    const hidden = (by: GroupBy, id: string) =>
      this.groupBy === by && (by === "area" || this.groupKey === id);
    const parts: string[] = [];
    if (task.area_id && !hidden("area", task.area_id)) {
      const area = this.hass.areas?.[task.area_id]?.name;
      if (area) parts.push(area);
    }
    for (const p of task.assignees) {
      const name = !hidden("person", p) && personName(this.hass, p);
      if (name) parts.push(name);
    }
    for (const id of task.labels) {
      const label = !hidden("label", id) && this.labels.get(id);
      if (label) parts.push(label.name);
    }
    const every = formatInterval(task.interval);
    if (every) parts.push(every.toLowerCase());
    return parts.join(" · ");
  }

  render() {
    const task = this.task;
    const canComplete = task.status !== "done" && !task.archived;
    const details = this.compact ? "" : this._details();
    let due = formatDue(task, dateFormat(this.hass.locale));
    if (task.due_time && (task.status === "due" || task.days_until_due === 1)) due += ` ${task.due_time}`;
    return html`
      <div class="row s-${task.status}" @click=${this._open} role="button" tabindex="0"
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._open()}>
        <div class="bubble s-${task.status}">
          <ha-icon .icon=${task.icon ?? "mdi:wrench"}></ha-icon>
        </div>
        <div class="main">
          <div class="name">${task.name}</div>
          ${details ? html`<div class="meta">${details}</div>` : nothing}
          ${this.hideDue ? nothing : html`<div class="due-under s-${task.status}">${due}</div>`}
        </div>
        ${this.hideDue ? nothing : html`<div class="due s-${task.status}">${due}</div>`}
        ${canComplete
          ? this.emphasis
            ? html`<button class="done" ?disabled=${this._busy} aria-label="Mark ${task.name} done"
                @click=${this._done}><ha-icon icon="mdi:check"></ha-icon><span>Done</span></button>`
            : html`<button class="check" title="Mark done" aria-label="Mark ${task.name} done"
                ?disabled=${this._busy} @click=${this._done}><ha-icon icon="mdi:check"></ha-icon></button>`
          : nothing}
      </div>
    `;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .due-under {
        display: none;
        font-size: 13px;
        margin-top: 2px;
        color: var(--secondary-text-color);
      }
      .due-under.s-overdue,
      .due-under.s-due {
        color: var(--tint);
        font-weight: 500;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 10px 16px;
        cursor: pointer;
        min-height: 48px;
      }
      .row:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      }
      .bubble {
        --tint: var(--upkeep-ok);
        flex: none;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 14%, transparent);
        --mdc-icon-size: 20px;
      }
      .s-overdue {
        --tint: var(--upkeep-overdue);
      }
      .s-due {
        --tint: var(--upkeep-due);
      }
      .s-upcoming {
        --tint: var(--upkeep-upcoming);
      }
      .s-snoozed,
      .s-done {
        --tint: var(--upkeep-muted);
      }
      .main {
        flex: 1;
        min-width: 0;
      }
      .name,
      .meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .meta {
        font-size: 13px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }
      .row.s-done .name {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
      .due {
        flex: none;
        font-size: 13px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .due.s-overdue,
      .due.s-due {
        --tint: var(--upkeep-overdue);
        color: var(--tint);
        font-weight: 500;
        padding: 3px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--tint) 12%, transparent);
      }
      .due.s-due {
        --tint: var(--upkeep-due);
      }
      .done {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        border-radius: 18px;
        padding: 6px 14px 6px 10px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        font-weight: 500;
        --mdc-icon-size: 18px;
      }
      .check {
        flex: none;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid var(--divider-color, #ddd);
        background: none;
        color: var(--primary-color);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 18px;
      }
      .check:hover {
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
      }
      /* Narrow rows (phones, small cards): due text moves under the name. */
      @container (max-width: 480px) {
        .row > .due {
          display: none;
        }
        .due-under {
          display: block;
        }
        .done span {
          display: none;
        }
        .done {
          padding: 6px 8px;
        }
      }
    `,
  ];
}

/** HA label colours are theme names ("red") or hex; map names to theme variables. */
export function cssColor(color: string): string {
  return color.startsWith("#") || color.startsWith("rgb") ? color : `var(--${color}-color, ${color})`;
}
