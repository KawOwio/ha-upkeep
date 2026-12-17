import { UpkeepCard } from "./card.ts";
import { UpkeepDateInput } from "./date-input.ts";
import { UpkeepIconPicker } from "./icon-picker.ts";
import { UpkeepPanel } from "./panel.ts";
import { UpkeepTaskDialog } from "./task-dialog.ts";
import { UpkeepTaskRow } from "./task-row.ts";
import { VERSION } from "./version.ts";

function define(name: string, element: CustomElementConstructor) {
  if (!customElements.get(name)) customElements.define(name, element);
}

define("upkeep-date-input", UpkeepDateInput);
define("upkeep-icon-picker", UpkeepIconPicker);
define("upkeep-task-row", UpkeepTaskRow);
define("upkeep-task-dialog", UpkeepTaskDialog);
define("upkeep-panel", UpkeepPanel);
define("upkeep-card", UpkeepCard);

const cards = ((window as any).customCards ??= []) as { type: string }[];
if (!cards.some((c) => c.type === "upkeep-card")) {
  cards.push({
    type: "upkeep-card",
    name: "Upkeep",
    description: "Home maintenance tasks that are due, with one-tap Done.",
    preview: false,
    documentationURL: "https://github.com/KawOwio/ha-upkeep",
  } as any);
}

console.info(`%c UPKEEP %c ${VERSION} `, "background:#03a9f4;color:#fff", "");
