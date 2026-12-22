import { LitElement, css, html, nothing } from "lit";

import { type IconEntry, searchIcons } from "./icon-picker-search.ts";

let iconList: Promise<IconEntry[]> | undefined;

/** Home Assistant serves the Material Design Icons index with its frontend. */
function loadIcons(): Promise<IconEntry[]> {
  iconList ??= fetch("/static/mdi/iconList.json")
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => []);
  return iconList;
}

/**
 * Searchable icon picker: type to filter Material Design Icons by name or
 * keyword and pick one from a grid. Fires `value-changed` with "mdi:<name>".
 */
export class UpkeepIconPicker extends LitElement {
  static properties = {
    value: { type: String },
    placeholder: { type: String },
    _query: { state: true },
    _open: { state: true },
    _results: { state: true },
  };

  value = "";
  placeholder = "mdi:wrench";
  private _query = "";
  private _open = false;
  private _results: string[] = [];
  private _icons: IconEntry[] = [];

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("value") && !this._open) this._query = this.value ?? "";
  }

  private async _show() {
    this._open = true;
    if (!this._icons.length) this._icons = await loadIcons();
    this._filter();
  }

  private _filter() {
    this._results = searchIcons(this._icons, this._query === this.value ? "" : this._query);
  }

  private _pick(icon: string) {
    this.value = icon;
    this._query = icon;
    this._open = false;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: icon } }));
  }

  private _onInput(e: InputEvent) {
    this._query = (e.target as HTMLInputElement).value;
    this._open = true;
    this._filter();
    // Typing a full name by hand still works without picking from the list.
    const typed = this._query.trim();
    const value = !typed ? "" : typed.includes(":") ? typed : `mdi:${typed}`;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  private _onFocusOut(e: FocusEvent) {
    if (!this.renderRoot.contains(e.relatedTarget as Node)) this._open = false;
  }

  /**
   * Keep focus in the search field while the grid is pressed. Safari doesn't
   * focus a clicked button, so the field would just blur and close the grid
   * before the click could pick the icon.
   */
  private _keepFocus(e: MouseEvent) {
    e.preventDefault();
  }

  render() {
    const current = this.value || this.placeholder;
    return html`<div class="field" @focusout=${this._onFocusOut}>
      <div class="input">
        <ha-icon .icon=${current}></ha-icon>
        <input
          role="combobox"
          aria-expanded=${this._open}
          aria-label="Icon"
          placeholder="Search icons, e.g. dog, filter, boiler"
          .value=${this._query}
          @focus=${this._show}
          @click=${this._show}
          @input=${this._onInput}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === "Escape") this._open = false;
            if (e.key === "Enter") {
              e.preventDefault();
              if (this._results[0]) this._pick(`mdi:${this._results[0]}`);
            }
          }}
        />
        ${this.value
          ? html`<button type="button" class="clear" aria-label="Clear icon"
              @click=${() => this._pick("")}>×</button>`
          : nothing}
      </div>
      ${this._open
        ? html`<div class="grid" role="listbox" @mousedown=${this._keepFocus}>
            ${this._results.length
              ? this._results.map(
                  (name) => html`<button type="button" role="option" title=${name}
                    aria-selected=${this.value === `mdi:${name}`}
                    class=${this.value === `mdi:${name}` ? "selected" : ""}
                    @click=${() => this._pick(`mdi:${name}`)}>
                    <ha-icon .icon=${`mdi:${name}`}></ha-icon>
                    <span>${name}</span>
                  </button>`,
                )
              : html`<div class="none">No icons found</div>`}
          </div>`
        : nothing}
    </div>`;
  }

  static styles = css`
    .field {
      position: relative;
    }
    .input {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-left: 12px;
      background: var(--input-fill-color, var(--secondary-background-color, #f5f5f5));
      border-bottom: 1px solid var(--input-idle-line-color, var(--divider-color, #949494));
      border-radius: 4px 4px 0 0;
      color: var(--secondary-text-color);
    }
    .input:focus-within {
      border-bottom: 2px solid var(--primary-color);
    }
    input {
      flex: 1;
      min-width: 0;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: none;
      outline: none;
      padding: 10px 12px 10px 0;
      min-height: 24px;
    }
    .clear {
      border: none;
      background: none;
      font-size: 18px;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 4px 12px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
      gap: 4px;
      max-height: 240px;
      overflow-y: auto;
      padding: 8px;
      margin-top: 4px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
    }
    .grid button {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      border: none;
      background: none;
      border-radius: 8px;
      padding: 8px 4px;
      cursor: pointer;
      color: var(--primary-text-color);
      font: inherit;
    }
    .grid button:hover,
    .grid button.selected {
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }
    .grid span {
      font-size: 10px;
      color: var(--secondary-text-color);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .none {
      grid-column: 1 / -1;
      color: var(--secondary-text-color);
      padding: 8px;
    }
  `;
}
