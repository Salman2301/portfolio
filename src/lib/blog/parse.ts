// Pure helpers for blog posts: front matter, reading time, ordering.
// Kept free of Vite and SvelteKit imports so they can be unit tested.

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  image?: string;
  imageSize?: [number, number]; // the picture's pixel size, [width, height]
  imageAlt?: string; // what the picture shows
  canonical?: string; // set when the post first appeared elsewhere
  originalSource?: string; // e.g. "DEV Community"
  draft: boolean;
}

export interface Post extends PostMeta {
  body: string; // markdown
  readingMinutes: number;
}

/** Splits `---` front matter from a markdown file. Values are strings, `[a, b]` lists or booleans. */
export function parseFrontmatter(source: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, body: source };
  const data: Record<string, unknown> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!m) continue;
    const [, key, raw] = m;
    data[key] = parseValue(raw.trim());
  }
  return { data, body: source.slice(match[0].length) };
}

function parseValue(raw: string): unknown {
  if (raw === "true") return true;
  if (raw === "false") return false;
  if (raw.startsWith("[") && raw.endsWith("]")) {
    return raw
      .slice(1, -1)
      .split(",")
      .map((v) => unquote(v.trim()))
      .filter(Boolean);
  }
  return unquote(raw);
}

function unquote(v: string): string {
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
  return v;
}

/** Minutes to read at 220 words a minute, never less than 1. Code blocks count too. */
export function readingTime(markdown: string): number {
  const words = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugFromPath(path: string): string {
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.md$/, "");
}

/** Builds a Post from a file path and its raw markdown. Throws on missing required fields. */
export function toPost(path: string, source: string): Post {
  const { data, body } = parseFrontmatter(source);
  const slug = slugFromPath(path);
  for (const key of ["title", "description", "date"]) {
    if (typeof data[key] !== "string" || !(data[key] as string).length) {
      throw new Error(`Post ${slug} is missing "${key}" in its front matter`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date as string)) {
    throw new Error(`Post ${slug} has date "${data.date}", expected YYYY-MM-DD`);
  }
  return {
    slug,
    title: data.title as string,
    description: data.description as string,
    date: data.date as string,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    image: typeof data.image === "string" ? data.image : undefined,
    imageSize: toSize(data.imageSize),
    imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
    canonical: typeof data.canonical === "string" ? data.canonical : undefined,
    originalSource: typeof data.originalSource === "string" ? data.originalSource : undefined,
    draft: data.draft === true,
    body,
    readingMinutes: readingTime(body),
  };
}

/** `[1600, 1000]` in front matter becomes [1600, 1000]; anything else is dropped. */
function toSize(value: unknown): [number, number] | undefined {
  if (!Array.isArray(value) || value.length !== 2) return undefined;
  const [width, height] = value.map(Number);
  return width > 0 && height > 0 ? [width, height] : undefined;
}

/** Published posts, newest first. Drafts are left out. */
export function publishedPosts(posts: Post[]): Post[] {
  return posts.filter((p) => !p.draft).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
