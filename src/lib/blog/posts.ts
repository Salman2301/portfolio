// Loads every markdown file in src/posts at build time.
import { marked } from "marked";
import { publishedPosts, toPost, type Post } from "./parse";

const files = import.meta.glob("/src/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

const all: Post[] = Object.entries(files).map(([path, source]) => toPost(path, source));

export const posts: Post[] = publishedPosts(all);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Posts are our own trusted markdown, so the HTML is used as is. */
export function renderPost(post: Post): string {
  return marked.parse(post.body, { async: false, gfm: true }) as string;
}
