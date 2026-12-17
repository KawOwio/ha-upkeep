// Fails if the frontend VERSION differs from manifest.json, so the panel's
// stale-bundle check never misfires after a release.
import { readFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync(new URL("../../custom_components/upkeep/manifest.json", import.meta.url), "utf8"),
);
const source = readFileSync(new URL("../src/version.ts", import.meta.url), "utf8");
const match = source.match(/VERSION = "([^"]+)"/);
if (!match || match[1] !== manifest.version) {
  console.error(`frontend VERSION ${match?.[1]} != manifest version ${manifest.version}`);
  process.exit(1);
}
console.log(`version ${manifest.version} ok`);
