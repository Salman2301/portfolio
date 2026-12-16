import { describe, expect, it } from "vitest";
import { parseContributions, toWeeks } from "./contributions";

const html = `
<h2 id="js-contribution-activity-description">
  3,653
  contributions
    in the last year
</h2>
<table><tbody><tr>
<td tabindex="0" data-ix="0" data-date="2025-12-16" id="contribution-day-component-2-0" data-level="0" class="ContributionCalendar-day"></td>
<td tabindex="0" data-ix="0" data-date="2025-12-14" id="contribution-day-component-0-0" data-level="4" class="ContributionCalendar-day"></td>
</tr></tbody></table>
<tool-tip for="contribution-day-component-0-0" popover="manual" class="sr-only">1,204 contributions on December 14th.</tool-tip>
<tool-tip for="contribution-day-component-2-0" popover="manual" class="sr-only">No contributions on December 16th.</tool-tip>
`;

describe("GitHub contributions", () => {
  it("reads every day with its shade and count, oldest first", () => {
    const c = parseContributions(html);
    expect(c.total).toBe(3653);
    expect(c.days).toEqual([
      { date: "2025-12-14", level: 4, count: 1204 },
      { date: "2025-12-16", level: 0, count: 0 },
    ]);
  });

  it("returns nothing, not an error, for a page without a calendar", () => {
    expect(parseContributions("<html></html>")).toEqual({ total: 0, days: [] });
  });

  it("lays the days out in Sunday-first weeks", () => {
    const days = ["2025-12-16", "2025-12-17", "2025-12-20", "2025-12-21"].map((date) => ({ date, level: 1, count: 1 }));
    // 16 Dec 2025 is a Tuesday: two empty slots, then Tue, Wed and Sat end the week.
    const weeks = toWeeks(days);
    expect(weeks.length).toBe(2);
    expect(weeks[0].slice(0, 2)).toEqual([null, null]);
    expect(weeks[1][0]?.date).toBe("2025-12-21");
  });
});
