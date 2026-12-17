/**
 * Date display and entry that follow the user's Home Assistant profile
 * settings (Profile > Date format), like HA's own UI does.
 */

export type DateOrder = "DMY" | "MDY" | "YMD";

export interface HaLocale {
  language: string;
  /** "language" | "system" | "DMY" | "MDY" | "YMD" */
  date_format?: string;
}

export interface DateFormat {
  order: DateOrder;
  separator: string;
  /** Locale used for month names, or undefined for the browser's own. */
  language: string | undefined;
}

const SAMPLE = new Date(2020, 11, 31); // day, month and year all differ

/** Work out the numeric date order and separator for an HA locale. */
export function dateFormat(locale?: HaLocale): DateFormat {
  const language = locale?.date_format === "system" ? undefined : locale?.language;
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(SAMPLE);
  } catch {
    parts = new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(SAMPLE);
  }
  const separator = parts.find((p) => p.type === "literal")?.value.trim() || "/";
  const explicit = locale?.date_format;
  let order: DateOrder;
  if (explicit === "DMY" || explicit === "MDY" || explicit === "YMD") {
    order = explicit;
  } else {
    const seq = parts
      .filter((p) => p.type === "day" || p.type === "month" || p.type === "year")
      .map((p) => p.type[0].toUpperCase())
      .join("");
    order = seq === "MDY" || seq === "YMD" ? seq : "DMY";
  }
  return { order, separator, language };
}

const pad = (n: number) => String(n).padStart(2, "0");

function split(iso: string): [number, number, number] {
  const [y, m, d] = iso.split("-").map(Number);
  return [y, m, d];
}

/** "17/12/2026", "12/17/2026" or "2026-12-17" style, per the user's settings. */
export function formatNumericDate(iso: string, fmt: DateFormat): string {
  const [y, m, d] = split(iso);
  const s = fmt.separator;
  switch (fmt.order) {
    case "DMY":
      return `${pad(d)}${s}${pad(m)}${s}${y}`;
    case "MDY":
      return `${pad(m)}${s}${pad(d)}${s}${y}`;
    case "YMD":
      return `${y}${s}${pad(m)}${s}${pad(d)}`;
  }
}

/** Placeholder such as "DD/MM/YYYY". */
export function datePlaceholder(fmt: DateFormat): string {
  const s = fmt.separator;
  return { DMY: `DD${s}MM${s}YYYY`, MDY: `MM${s}DD${s}YYYY`, YMD: `YYYY${s}MM${s}DD` }[fmt.order];
}

/** Parse typed text in the user's order into an ISO date, or null if invalid. */
export function parseDate(text: string, fmt: DateFormat): string | null {
  const nums = text.trim().split(/[^0-9]+/).filter(Boolean).map(Number);
  if (nums.length !== 3) return null;
  let d: number, m: number, y: number;
  switch (fmt.order) {
    case "DMY":
      [d, m, y] = nums;
      break;
    case "MDY":
      [m, d, y] = nums;
      break;
    case "YMD":
      [y, m, d] = nums;
      break;
  }
  if (y < 100) y += 2000;
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return null;
  }
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** Short date with a month name: "17 Dec" (DMY) or "Dec 17" (MDY), year if not this year. */
export function formatShortDate(iso: string, fmt: DateFormat, today = new Date()): string {
  const [y, m, d] = split(iso);
  if (fmt.order === "YMD") return formatNumericDate(iso, fmt);
  let month: string;
  try {
    month = new Intl.DateTimeFormat(fmt.language, { month: "short" }).format(new Date(y, m - 1, d));
  } catch {
    month = new Intl.DateTimeFormat(undefined, { month: "short" }).format(new Date(y, m - 1, d));
  }
  const year = y === today.getFullYear() ? "" : ` ${y}`;
  return fmt.order === "DMY" ? `${d} ${month}${year}` : `${month} ${d}${year ? `,${year}` : ""}`;
}

/** A timestamp as date + time, using the user's date order. */
export function formatDateTime(isoDateTime: string, fmt: DateFormat): string {
  const date = new Date(isoDateTime);
  const iso = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  let time: string;
  try {
    time = date.toLocaleTimeString(fmt.language, { hour: "2-digit", minute: "2-digit" });
  } catch {
    time = date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }
  return `${formatNumericDate(iso, fmt)} ${time}`;
}
