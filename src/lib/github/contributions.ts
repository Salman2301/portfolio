// Reads the public contribution calendar GitHub draws on a profile
// (github.com/users/<name>/contributions) into plain data the site can draw itself.

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  /** GitHub's own shade, 0 (none) to 4 (most). */
  level: number;
  count: number;
}

export interface Contributions {
  total: number;
  days: ContributionDay[];
}

export function parseContributions(html: string): Contributions {
  // Each day's count is in the tooltip that points at its cell by id.
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*)/g)) {
    const n = /^([\d,]+) contributions?/.exec(m[2].trim());
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /data-level="(\d)"/.exec(tag)?.[1];
    if (!date || level == null) continue;
    const id = /\bid="([^"]+)"/.exec(tag)?.[1] ?? "";
    days.push({ date, level: Number(level), count: counts.get(id) ?? 0 });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const stated = /([\d,]+)\s+contributions?\s+in the last year/.exec(html)?.[1];
  const total = stated ? Number(stated.replace(/,/g, "")) : days.reduce((s, d) => s + d.count, 0);
  return { total, days };
}

/** The days in weeks, Sunday first, as GitHub lays them out: one column a week. */
export function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];
  days.forEach((d, i) => {
    const weekday = new Date(`${d.date}T00:00:00Z`).getUTCDay();
    if (i === 0) for (let k = 0; k < weekday; k++) week.push(null);
    week.push(d);
    if (weekday === 6) { weeks.push(week); week = []; }
  });
  if (week.length) weeks.push(week);
  return weeks;
}
