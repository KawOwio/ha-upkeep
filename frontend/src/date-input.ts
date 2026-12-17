import { LitElement, css, html } from "lit";

import { type DateFormat, dateFormat, datePlaceholder, formatNumericDate, parseDate } from "./dates.ts";

/**
 * A date field that shows and accepts dates in the user's HA date format
 * (e.g. DD/MM/YYYY), with a calendar button for the browser's date picker.
 * Fires `value-changed` with an ISO date, or "" when cleared.
 */
export class UpkeepDateInput extends LitElement {
  static properties = {
    value: { type: String },
    format: { attribute: false },
    label: { type: String },
    _text: { state: true },
    _invalid: { state: true },
  };

  value = "";
  format: DateFormat = dateFormat();
  label = "";
  private _text = "";
  private _invalid = false;

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("value") || changed.has("format")) {
      this._text = this.value ? formatNumericDate(this.value, this.format) : "";
      this._invalid = false;
    }
  }

  private _emit(value: string) {
    this.value = value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  private _commit() {
    const text = this._text.trim();
    if (!text) {
      this._emit("");
      return;
    }
    const iso = parseDate(text, this.format);
    if (iso) {
      this._emit(iso);
      this._text = formatNumericDate(iso, this.format);
      this._invalid = false;
    } else {
      this._invalid = true;
    }
  }

  private _openPicker() {
    const picker = this.renderRoot.querySelector<HTMLInputElement>("input[type=date]");
    if (!picker) return;
    picker.value = this.value;
    try {
      picker.showPicker();
    } catch {
      picker.focus();
    }
  }

  render() {
    return html`<div class="wrap ${this._invalid ? "invalid" : ""}">
        <input
          type="text"
          inputmode="numeric"
          aria-label=${this.label}
          placeholder=${datePlaceholder(this.format)}
          .value=${this._text}
          @input=${(e: InputEvent) => (this._text = (e.target as HTMLInputElement).value)}
          @change=${this._commit}
          @blur=${this._commit}
        />
        <button type="button" aria-label="Pick a date" @click=${this._openPicker}>
          <ha-icon icon="mdi:calendar"></ha-icon>
        </button>
        <input
          type="date"
          tabindex="-1"
          aria-hidden="true"
          @change=${(e: Event) => {
            const iso = (e.target as HTMLInputElement).value;
            if (iso) this._emit(iso);
          }}
        />
      </div>
      ${this._invalid
        ? html`<div class="error">Use the format ${datePlaceholder(this.format)}</div>`
        : ""}`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      align-items: center;
      position: relative;
      background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
      border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
      border-radius: 4px 4px 0 0;
    }
    .wrap:focus-within {
      border-bottom: 2px solid var(--primary-color);
    }
    .wrap.invalid {
      border-bottom: 2px solid var(--error-color, #db4437);
    }
    input[type="text"] {
      flex: 1;
      min-width: 0;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: none;
      outline: none;
      padding: 10px 12px;
      min-height: 24px;
    }
    button {
      border: none;
      background: none;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 6px 10px;
      display: flex;
    }
    input[type="date"] {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      border: none;
      padding: 0;
      pointer-events: none;
    }
    .error {
      color: var(--error-color, #db4437);
      font-size: 12px;
      margin-top: 2px;
    }
  `;
}
