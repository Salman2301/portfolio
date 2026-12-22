// @ts-expect-error: the repo has no Node types, and vitest runs in Node.
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { actAt, COMMITS, commitAt, holdAt, LIVE, pageAt, REPLAY_SECONDS, REWRITE, stamp, START, TODAY } from "./history";

const git = (...args: string[]): string => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const hasHistory = COMMITS.every((c) => {
  try {
    git("cat-file", "-e", `${c.hash}^{commit}`);
    return true;
  } catch {
    return false;
  }
});

// A shallow clone (the deploy job's) has no history to check against.
describe.skipIf(!hasHistory)("the replayed commits, against git", () => {
  for (const c of COMMITS) {
    it(`${c.hash} is quoted as git holds it`, () => {
      expect(git("log", "-1", "--date=iso-strict", "--format=%ad%n%s", c.hash).trim()).toBe(`${c.date}\n${c.subject}`);
      expect(git("show", "--numstat", "--format=", c.hash, "--", c.file).trim()).toBe(`${c.added}\t${c.removed}\t${c.file}`);
      const lines = git("show", "--format=", c.hash, "--", c.file).split("\n");
      for (const d of c.diff) {
        const sign = d.sign === "+" ? "+" : "-";
        expect(lines.some((l) => l.startsWith(sign) && l.slice(1).trim() === d.code.trim()), d.code).toBe(true);
      }
    });
  }
});

describe("the replay", () => {
  it("runs from the opening card, by hand, with agents, to the visitor", () => {
    const acts = Array.from({ length: LIVE + 1 }, (_, i) => actAt(i));
    expect(acts).toEqual([
      "start",
      "by-hand",
      "by-hand",
      "by-hand",
      "with-agents",
      "with-agents",
      "with-agents",
      "with-agents",
      "you",
    ]);
    expect(actAt(LIVE + 3)).toBe("you");
    expect(commitAt(START)).toBeNull();
    expect(commitAt(LIVE)).toBeNull();
  });

  it("goes forward in time", () => {
    const dates = COMMITS.map((c) => Date.parse(c.date));
    expect([...dates].sort((a, b) => a - b)).toEqual(dates);
  });

  it("takes the ten seconds the opening card promises", () => {
    expect(REPLAY_SECONDS).toBe(10);
    expect(holdAt(LIVE + 1)).toBeGreaterThan(0);
  });

  it("states the gaps between commits as the clock has them", () => {
    const at = (hash: string) => Date.parse(COMMITS.find((c) => c.hash === hash)!.date);
    const minutes = (from: string, to: string) => Math.round((at(to) - at(from)) / 60_000);
    expect(minutes("e189752", "1b57c6d")).toBe(19);
    expect(minutes("1b57c6d", "7f9cf0e")).toBe(33);
    expect(minutes("7f9cf0e", "9a86d4d")).toBe(4);
    expect(Math.round(minutes("67778eb", "1802fcc") / 60 / 24)).toBe(3);
  });

  it("prints a date on the author's own clock", () => {
    expect(stamp("2023-12-24T03:27:13+05:30")).toBe("24 Dec 2023, 03:27");
  });
});

describe("the page at each commit", () => {
  it("ends as the page is today", () => {
    expect(pageAt(LIVE)).toEqual(TODAY);
    expect(pageAt(LIVE - 1)).toEqual(TODAY);
  });

  it("changes only what each commit says it changed", () => {
    for (let p = REWRITE + 1; p < LIVE; p++) {
      const before = pageAt(p - 1);
      const after = pageAt(p);
      const changed = (["lead", "open", "second", "latest", "project"] as const).filter(
        (k) => JSON.stringify(before[k]) !== JSON.stringify(after[k]),
      );
      expect(changed, COMMITS[p - 1].hash).toEqual(COMMITS[p - 1].changed);
    }
  });
});
