import { describe, expect, it } from "vitest";
import { BOOK, SNEAK_PEEK, wordCount } from "./book";
import { PROJECTS, featuredProjects } from "./projects";
import { EXPERIENCE } from "./resume";

describe("book", () => {
  it("has the Gumroad link, price and page count", () => {
    expect(BOOK.buyUrl).toBe("https://salman2301.gumroad.com/l/the-crab-inside-you");
    expect(BOOK.price).toBe("$4.99");
    expect(BOOK.pages).toBe(247);
  });

  it("keeps the sneak peek to the introduction and the opening of chapter 1", () => {
    expect(SNEAK_PEEK.map((s) => s.heading)).toEqual(["Introduction", "1. The Crab story"]);
    // A short excerpt, not the book: stays well under 600 words.
    expect(wordCount(SNEAK_PEEK)).toBeLessThan(600);
    const text = SNEAK_PEEK.flatMap((s) => s.paragraphs).join(" ");
    expect(text).not.toMatch(/1\.1 Where does the crab story come from/);
  });
});

describe("projects", () => {
  it("have unique slugs", () => {
    expect(new Set(PROJECTS.map((p) => p.slug)).size).toBe(PROJECTS.length);
  });

  it("feature vibeboard first, linking its GitHub repo", () => {
    const [first] = featuredProjects();
    expect(first.slug).toBe("vibeboard");
    expect(first.links.some((l) => l.href === "https://github.com/Salman2301/vibeboard")).toBe(true);
  });

  it("only link to https URLs or site pages", () => {
    for (const p of PROJECTS) {
      for (const l of p.links) expect(l.href).toMatch(/^(https:\/\/|\/)/);
    }
  });
});

describe("resume", () => {
  it("starts with the current job", () => {
    expect(EXPERIENCE[0].company).toBe("Buildway AI");
    expect(EXPERIENCE[0].link).toBe("https://buildway.ai");
    expect(EXPERIENCE[0].end).toBe("Present");
  });

  it("describes the two client apps without their names", () => {
    const points = EXPERIENCE[0].points.join(" ");
    expect(points).toContain("Legal AI app for Alawyer");
    expect(points).toContain("Mental health app");
  });
});

describe("retired names", () => {
  // The old company name, the two client app names and CrossFitOS must not
  // come back anywhere in the site's content or pages.
  const sources = import.meta.glob(
    ["/src/**/*.{ts,svelte,md,html}", "!/src/**/*.test.ts"],
    { query: "?raw", import: "default", eager: true },
  ) as Record<string, string>;

  it("scans the site's source", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(30);
  });

  it.each(["MontoCode", "montotech", "Taxado", "Bonsai", "CrossFit"])("%s is gone", (name) => {
    const hits = Object.entries(sources)
      .filter(([, text]) => text.toLowerCase().includes(name.toLowerCase()))
      .map(([path]) => path);
    expect(hits).toEqual([]);
  });
});
