import assert from "node:assert/strict";
import { test } from "node:test";

import {
  dateFormat,
  datePlaceholder,
  formatNumericDate,
  formatShortDate,
  parseDate,
} from "../src/dates.ts";
import { searchIcons } from "../src/icon-picker-search.ts";

test("explicit HA date format wins over the language", () => {
  const dmy = dateFormat({ language: "en", date_format: "DMY" });
  assert.equal(dmy.order, "DMY");
  assert.equal(formatNumericDate("2026-12-17", dmy), "17/12/2026");
  assert.equal(datePlaceholder(dmy), "DD/MM/YYYY");
  const ymd = dateFormat({ language: "en", date_format: "YMD" });
  assert.equal(formatNumericDate("2026-01-05", ymd), "2026/01/05");
});

test("language default follows the locale's own order", () => {
  assert.equal(dateFormat({ language: "en", date_format: "language" }).order, "MDY");
  assert.equal(dateFormat({ language: "en-GB", date_format: "language" }).order, "DMY");
  const de = dateFormat({ language: "de", date_format: "language" });
  assert.equal(de.order, "DMY");
  assert.equal(formatNumericDate("2026-12-17", de), "17.12.2026");
});

test("parseDate reads typed dates in the user's order", () => {
  const dmy = dateFormat({ language: "en", date_format: "DMY" });
  assert.equal(parseDate("17/12/2026", dmy), "2026-12-17");
  assert.equal(parseDate("1.2.26", dmy), "2026-02-01");
  assert.equal(parseDate("31/02/2026", dmy), null);
  assert.equal(parseDate("12/2026", dmy), null);
  const mdy = dateFormat({ language: "en", date_format: "MDY" });
  assert.equal(parseDate("12/17/2026", mdy), "2026-12-17");
});

test("formatShortDate puts the day first for DMY", () => {
  const today = new Date(2026, 0, 1);
  const dmy = dateFormat({ language: "en", date_format: "DMY" });
  assert.equal(formatShortDate("2026-12-17", dmy, today), "17 Dec");
  assert.equal(formatShortDate("2027-03-01", dmy, today), "1 Mar 2027");
  const mdy = dateFormat({ language: "en", date_format: "MDY" });
  assert.equal(formatShortDate("2027-03-01", mdy, today), "Mar 1, 2027");
});

test("searchIcons ranks name matches before keyword matches", () => {
  const icons = [
    { name: "paw", keywords: ["dog", "pet"] },
    { name: "dog", keywords: ["animal"] },
    { name: "dog-side", keywords: [] },
    { name: "hot-dog", keywords: [] },
  ];
  assert.deepEqual(searchIcons(icons, "dog"), ["dog", "dog-side", "hot-dog", "paw"]);
  assert.deepEqual(searchIcons(icons, "mdi:paw"), ["paw"]);
});
