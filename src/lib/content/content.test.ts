import { describe, expect, it } from "vitest";
import { BOOK, SNEAK_PEEK, chapterEntry, splitBlurb, wordCount } from "./book";
import { PROJECTS, featuredProjects } from "./projects";
import { RECOMMENDATIONS, RECOMMENDATIONS_URL, SOURCE_URLS } from "./recommendations";
import { EXPERIENCE } from "./resume";
import { SKILL_GROUPS } from "../constant/tool";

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

describe("book helpers", () => {
  it("split the blurb into its story and its promise without losing a word", () => {
    const { story, promise } = splitBlurb(BOOK.blurb);
    expect(story).toBe("A crab in an open bucket could climb out at any moment, yet the others pull it back every time.");
    expect(promise.startsWith("This book is about the crab inside you")).toBe(true);
    expect(`${story} ${promise}`).toBe(BOOK.blurb);
  });

  it("keep a one-sentence blurb whole", () => {
    expect(splitBlurb("Just one sentence.")).toEqual({ story: "Just one sentence.", promise: "" });
  });

  it("read the number off a numbered chapter and leave the others alone", () => {
    expect(chapterEntry("1. The Crab story")).toEqual({ number: "1", title: "The Crab story" });
    expect(chapterEntry("Introduction")).toEqual({ number: "", title: "Introduction" });
    expect(chapterEntry("Closing: climb again")).toEqual({ number: "", title: "Closing: climb again" });
    expect(BOOK.contents.map(chapterEntry).filter((c) => c.number).map((c) => c.number)).toEqual(["1", "2", "3", "4", "5", "6"]);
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

describe("featured projects", () => {
  const pictured = PROJECTS.filter((p) => p.image);

  it("each show something: a picture, or the apps of a family", () => {
    expect(featuredProjects().map((p) => p.slug)).toEqual(["vibeboard", "wix-apps", "terminal"]);
    for (const p of featuredProjects()) expect(Boolean(p.image) || Boolean(p.apps?.length)).toBe(true);
  });

  it("say how big the picture is and what it shows", () => {
    expect(pictured.length).toBeGreaterThan(1);
    for (const p of pictured) {
      expect(p.imageSize?.every((n) => n > 0)).toBe(true);
      expect(p.imageAlt?.length).toBeGreaterThan(20);
    }
  });
});

describe("Wix apps", () => {
  const apps = PROJECTS.find((p) => p.slug === "wix-apps")?.apps ?? [];
  // The icon files the site serves; only their paths are read here.
  const icons = Object.keys(import.meta.glob("/static/asset/wix/*.png"));

  it("are the nine with a public listing", () => {
    expect(apps.map((a) => a.name)).toEqual([
      ...["Printwell", "Searchwell", "Tablewell", "Flipwell", "Revealwell"],
      ...["Talkwell", "Homewell", "Praisewell", "Try On AI"],
    ]);
  });

  it("each link to their own App Market listing", () => {
    for (const a of apps) expect(a.href).toMatch(/^https:\/\/www\.wix\.com\/app-market\/salman2301-[a-z0-9-]+$/);
    expect(new Set(apps.map((a) => a.href)).size).toBe(apps.length);
  });

  it("each have an icon file and a one-line description", () => {
    for (const a of apps) {
      expect(icons).toContain(`/static${a.icon}`);
      expect(a.line.length).toBeGreaterThan(20);
      expect(a.line.length).toBeLessThan(60);
    }
    expect(new Set(apps.map((a) => a.icon)).size).toBe(apps.length);
  });
});

describe("recommendations", () => {
  it("come from LinkedIn or Fiverr, with who wrote each one and when", () => {
    expect(RECOMMENDATIONS_URL).toMatch(/^https:\/\/www\.linkedin\.com\/in\/asalman2301\//);
    expect(SOURCE_URLS.Fiverr).toBe("https://www.fiverr.com/salman2301");
    expect(RECOMMENDATIONS[0].source).toBe("LinkedIn");
    expect(RECOMMENDATIONS.length).toBeGreaterThan(0);
    for (const r of RECOMMENDATIONS) {
      expect(r.name.trim()).toBe(r.name);
      expect(r.name.length).toBeGreaterThan(3);
      expect(r.headline.length).toBeGreaterThan(3);
      expect(r.relation).toContain("Salman");
      expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("are quoted whole: from the first sentence to the last full stop", () => {
    for (const r of RECOMMENDATIONS) {
      expect(r.text.trim()).toBe(r.text);
      expect(r.text).toMatch(/^[A-Z]/);
      expect(r.text).toMatch(/[.!?]$/);
      expect(r.text).not.toMatch(/…|\.\.\./);
    }
  });
});

describe("skills", () => {
  const names = SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.name));

  it("are grouped, with no empty group and no repeated group", () => {
    expect(SKILL_GROUPS.length).toBeGreaterThan(3);
    expect(new Set(SKILL_GROUPS.map((g) => g.id)).size).toBe(SKILL_GROUPS.length);
    for (const g of SKILL_GROUPS) expect(g.items.length).toBeGreaterThan(0);
  });

  it("list each skill once", () => {
    expect(new Set(names).size).toBe(names.length);
  });

  it("keep every skill the resume PDF listed", () => {
    const resume = [
      ...["JavaScript", "TypeScript", "CSS", "SQL", "Node.js", "Python", "Go", "Rust"],
      ...["React", "Svelte", "SvelteKit", "Next.js", "Radix", "Tailwind CSS", "React Query", "Express"],
      ...["Chart.js", "Stripe", "Yup", "Zod", "React Hook Form", "Mongoose", "Knex"],
      ...["Git", "VS Code", "Docker", "PostgreSQL", "Neovim", "Bash", "GCP", "AWS"],
    ];
    expect(resume.filter((skill) => !names.includes(skill))).toEqual([]);
  });

  it("mark a few as the ones reached for first, not all of them", () => {
    const core = SKILL_GROUPS.flatMap((g) => g.items).filter((i) => i.core);
    expect(core.length).toBeGreaterThan(3);
    expect(core.length).toBeLessThan(names.length / 2);
  });
});

describe("retired names", () => {
  // The old company name, the two client app names, CrossFitOS and hookflock
  // must not come back anywhere in the site's content or pages.
  const sources = import.meta.glob(
    ["/src/**/*.{ts,svelte,md,html}", "!/src/**/*.test.ts"],
    { query: "?raw", import: "default", eager: true },
  ) as Record<string, string>;

  it("scans the site's source", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(30);
  });

  // The text files served as they are: the web manifest, robots.txt and the like.
  const served = import.meta.glob("/static/**/*.{webmanifest,txt,xml,json,svg,html}", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;
  Object.assign(sources, served);

  it("scans the served text files too", () => {
    expect(Object.keys(served)).toContain("/static/site.webmanifest");
    expect(served["/static/site.webmanifest"]).toContain("Salman");
  });

  it.each(["MontoCode", "montotech", "Taxado", "Bonsai", "CrossFit", "hookflock"])("%s is gone", (name) => {
    const hits = Object.entries(sources)
      .filter(([, text]) => text.toLowerCase().includes(name.toLowerCase()))
      .map(([path]) => path);
    expect(hits).toEqual([]);
  });
});
