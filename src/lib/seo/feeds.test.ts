import { describe, expect, it } from "vitest";
import { buildRss, buildSitemap, escapeXml, jsonLd } from "./feeds";
import { absoluteUrl } from "../site";
import type { PostMeta } from "../blog/parse";

const post = (over: Partial<PostMeta> = {}): PostMeta => ({
  slug: "hello",
  title: "Tom & Jerry <3",
  description: "A \"quoted\" post",
  date: "2026-12-17",
  tags: ["a&b"],
  draft: false,
  ...over,
});

describe("absoluteUrl", () => {
  it("joins paths to the site and drops trailing slashes", () => {
    expect(absoluteUrl("/")).toBe("https://salman2301.com/");
    expect(absoluteUrl("/book/")).toBe("https://salman2301.com/book");
    expect(absoluteUrl("blog/x")).toBe("https://salman2301.com/blog/x");
    expect(absoluteUrl("https://dev.to/x")).toBe("https://dev.to/x");
  });
});

describe("escapeXml", () => {
  it("escapes the five XML characters", () => {
    expect(escapeXml(`<a href="x">Tom & 'Jerry'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; &apos;Jerry&apos;&lt;/a&gt;",
    );
  });
});

describe("buildSitemap", () => {
  it("lists absolute URLs with optional lastmod", () => {
    const xml = buildSitemap([{ path: "/" }, { path: "/book", lastmod: "2026-12-17" }]);
    expect(xml).toContain("<loc>https://salman2301.com/</loc></url>");
    expect(xml).toContain("<loc>https://salman2301.com/book</loc><lastmod>2026-12-17</lastmod>");
    expect(xml.startsWith('<?xml version="1.0"')).toBe(true);
  });
});

describe("buildRss", () => {
  it("escapes titles and uses RFC 822 dates", () => {
    const xml = buildRss([post()]);
    expect(xml).toContain("<title>Tom &amp; Jerry &lt;3</title>");
    expect(xml).toContain("<pubDate>Thu, 17 Dec 2026 09:00:00 GMT</pubDate>");
    expect(xml).toContain("<link>https://salman2301.com/blog/hello</link>");
    expect(xml).toContain("<category>a&amp;b</category>");
    expect(xml).toContain("<lastBuildDate>Thu, 17 Dec 2026 09:00:00 GMT</lastBuildDate>");
  });

  it("works with no posts", () => {
    expect(buildRss([])).not.toContain("<item>");
  });
});

describe("jsonLd", () => {
  it("cannot close the script tag it is inlined in", () => {
    expect(jsonLd({ x: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});
