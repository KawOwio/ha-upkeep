import { UpkeepPanel } from "./panel.ts";
import { UpkeepTaskDialog } from "./task-dialog.ts";
import { UpkeepTaskRow } from "./task-row.ts";
import { VERSION } from "./version.ts";

function define(name: string, element: CustomElementConstructor) {
  if (!customElements.get(name)) customElements.define(name, element);
}

define("upkeep-task-row", UpkeepTaskRow);
define("upkeep-task-dialog", UpkeepTaskDialog);
define("upkeep-panel", UpkeepPanel);

console.info(`%c UPKEEP %c ${VERSION} `, "background:#03a9f4;color:#fff", "");
