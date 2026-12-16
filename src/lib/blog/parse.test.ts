import { describe, expect, it } from "vitest";
import { formatDate, parseFrontmatter, publishedPosts, readingTime, slugFromPath, toPost, type Post } from "./parse";

describe("parseFrontmatter", () => {
  it("reads strings, quoted strings, lists and booleans", () => {
    const { data, body } = parseFrontmatter(
      `---\ntitle: "Hello: world"\ndate: 2026-12-17\ntags: [a, "b c"]\ndraft: true\n---\n\n# Body\n`,
    );
    expect(data).toEqual({ title: "Hello: world", date: "2026-12-17", tags: ["a", "b c"], draft: true });
    expect(body.trim()).toBe("# Body");
  });

  it("returns the whole source as body when there is no front matter", () => {
    expect(parseFrontmatter("just text")).toEqual({ data: {}, body: "just text" });
  });
});

describe("readingTime", () => {
  it("is at least one minute", () => {
    expect(readingTime("short")).toBe(1);
  });
  it("counts about 220 words a minute and ignores image URLs", () => {
    const words = Array.from({ length: 1100 }, () => "word").join(" ");
    expect(readingTime(`${words} ![alt](https://example.com/very/long/url.png)`)).toBe(5);
  });
});

describe("toPost", () => {
  const ok = `---\ntitle: T\ndescription: D\ndate: 2026-01-02\n---\nbody`;

  it("builds a post with its slug from the file name", () => {
    const post = toPost("/src/posts/my-post.md", ok);
    expect(post.slug).toBe("my-post");
    expect(post.draft).toBe(false);
    expect(post.tags).toEqual([]);
  });

  it("reads the picture's size and what it shows", () => {
    const post = toPost(
      "/src/posts/p.md",
      `---\ntitle: T\ndescription: D\ndate: 2026-01-02\nimage: /a.jpg\nimageSize: [1600, 1000]\nimageAlt: "A board: two flows"\n---\n`,
    );
    expect(post.imageSize).toEqual([1600, 1000]);
    expect(post.imageAlt).toBe("A board: two flows");
  });

  it("drops a picture size that is not two positive numbers", () => {
    const sized = (value: string) =>
      toPost("/src/posts/p.md", `---\ntitle: T\ndescription: D\ndate: 2026-01-02\nimageSize: ${value}\n---\n`).imageSize;
    expect(sized("[1600]")).toBeUndefined();
    expect(sized("[wide, tall]")).toBeUndefined();
    expect(sized("[0, 1000]")).toBeUndefined();
    expect(sized("1600x1000")).toBeUndefined();
    expect(toPost("/src/posts/p.md", ok).imageSize).toBeUndefined();
  });

  it("rejects a post without a title or with a bad date", () => {
    expect(() => toPost("/x.md", `---\ndescription: D\ndate: 2026-01-02\n---\n`)).toThrow(/title/);
    expect(() => toPost("/x.md", `---\ntitle: T\ndescription: D\ndate: 2 Jan 2026\n---\n`)).toThrow(/YYYY-MM-DD/);
  });
});

describe("publishedPosts", () => {
  const p = (slug: string, date: string, draft = false) => ({ slug, date, draft }) as Post;

  it("drops drafts and sorts newest first", () => {
    const out = publishedPosts([p("old", "2024-01-01"), p("draft", "2027-01-01", true), p("new", "2026-12-17")]);
    expect(out.map((x) => x.slug)).toEqual(["new", "old"]);
  });
});

describe("helpers", () => {
  it("slugFromPath strips folders and .md", () => {
    expect(slugFromPath("/src/posts/vibeboard.md")).toBe("vibeboard");
  });
  it("formatDate does not shift the day across time zones", () => {
    expect(formatDate("2026-12-17")).toBe("17 December 2026");
  });
});

describe("the posts in src/posts", () => {
  const sources = import.meta.glob("/src/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<
    string,
    string
  >;
  const files = Object.keys(sources);

  it("all parse, and slugs are unique", () => {
    const posts = files.map((f) => toPost(f, sources[f]));
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
  });

  it("include the vibeboard post", () => {
    expect(files).toContain("/src/posts/vibeboard.md");
  });

  it("never include a phone number", () => {
    for (const f of files) expect(sources[f]).not.toMatch(/\+91|979.?109.?7309/);
  });
});
