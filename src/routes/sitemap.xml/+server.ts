import { posts } from "$lib/blog/posts";
import { buildSitemap, type SitemapEntry } from "$lib/seo/feeds";
import { RESUME_UPDATED } from "$lib/content/resume";

export const prerender = true;

export function GET() {
  const latestPost = posts[0]?.date;
  const entries: SitemapEntry[] = [
    { path: "/", lastmod: latestPost },
    { path: "/projects" },
    { path: "/blog", lastmod: latestPost },
    ...posts.filter((p) => !p.canonical).map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
    { path: "/book" },
    { path: "/resume", lastmod: RESUME_UPDATED },
  ];
  return new Response(buildSitemap(entries), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
