import { posts } from "$lib/blog/posts";
import { buildRss } from "$lib/seo/feeds";

export const prerender = true;

export function GET() {
  return new Response(buildRss(posts), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
