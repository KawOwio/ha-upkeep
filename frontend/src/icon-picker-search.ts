/** Icon search used by the icon picker. No DOM, so it can be unit tested. */

export interface IconEntry {
  name: string;
  keywords?: string[];
}

export function searchIcons(icons: IconEntry[], query: string, limit = 60): string[] {
  const q = query.trim().toLowerCase().replace(/^mdi:/, "");
  if (!q) return icons.slice(0, limit).map((i) => i.name);
  const starts: string[] = [];
  const contains: string[] = [];
  const keyword: string[] = [];
  for (const icon of icons) {
    if (icon.name.startsWith(q)) starts.push(icon.name);
    else if (icon.name.includes(q)) contains.push(icon.name);
    else if (icon.keywords?.some((k) => k.toLowerCase().includes(q))) keyword.push(icon.name);
    if (starts.length >= limit) break;
  }
  return [...starts, ...contains, ...keyword].slice(0, limit);
}
