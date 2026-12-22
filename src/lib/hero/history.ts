// The home page's own git history, as the hero replays it: seven real commits, then the visitor's turn.
// Hashes, dates, subjects, counts and quoted lines are what git holds; history.test.ts checks them against
// the repo when its history is there.
import { SITE } from "../site";
import { BOOK } from "../content/book";

export type Act = "start" | "by-hand" | "with-agents" | "you";

/** The parts of the page a commit can change. */
export type Slot = "page" | "head" | "title" | "lead" | "open" | "primary" | "second" | "latest" | "project";

export interface DiffLine {
  sign: "+" | "−";
  code: string;
}

export interface Commit {
  hash: string;
  /** The author's own clock, offset included. */
  date: string;
  subject: string;
  /** The file the counts and the quoted lines are from. */
  file: string;
  added: number;
  removed: number;
  /** One or two lines of that file's diff, word for word. */
  diff: DiffLine[];
  /** What happened, in one line. */
  note: string;
  changed: Slot[];
  /** How long the replay stays here. */
  ms: number;
}

const HERO = "src/component/section/Hero.svelte";

export const COMMITS: Commit[] = [
  {
    hash: "67778eb",
    date: "2023-12-20T06:13:16+05:30",
    subject: "init: add skeleton for my portfolio",
    file: HERO,
    added: 199,
    removed: 0,
    diff: [
      { sign: "+", code: `<div class="heading">I'm Salman</div>` },
      { sign: "+", code: `<div class="tag"><span>Full-Stack</span> web developer</div>` },
    ],
    note: "6:13 a.m. The first 199 lines.",
    changed: ["page"],
    ms: 1100,
  },
  {
    hash: "1802fcc",
    date: "2023-12-23T12:27:00+05:30",
    subject: "feat: update matrix",
    file: HERO,
    added: 14,
    removed: 1,
    diff: [
      { sign: "−", code: `<div class="heading">I'm <span class="border-b border-highlight-1">Salman</span></div>` },
      { sign: "+", code: `<div class="heading">I'm <span class="border-b border-highlight-1 name-matrix">{nameMatrix}</span></div>` },
    ],
    note: "Three days later, the name learns to scramble.",
    changed: ["head"],
    ms: 1200,
  },
  {
    hash: "a3f1b96",
    date: "2023-12-24T03:27:13+05:30",
    subject: "fix: style heading",
    file: "src/routes/app.css",
    added: 4,
    removed: 0,
    diff: [
      { sign: "+", code: `h1 {` },
      { sign: "+", code: `  font-family: cursive, Roboto !important;` },
    ],
    note: "3:27 a.m. A “fix” in cursive. Gone by 7:30.",
    changed: ["title"],
    ms: 1500,
  },
  {
    hash: "e189752",
    date: "2026-12-17T04:31:43+05:30",
    subject: "Site refresh: projects, blog, e-book and resume pages; SEO basics (#1)",
    file: HERO,
    added: 206,
    removed: 155,
    diff: [
      { sign: "+", code: `<h1 class="hero__head">` },
      { sign: "+", code: `font-size: calc(100cqi / 4.58);` },
    ],
    note: "Three years later, one commit flattens it.",
    changed: ["page"],
    ms: 1600,
  },
  {
    hash: "1b57c6d",
    date: "2026-12-17T04:50:18+05:30",
    subject:
      "Helix AI, project pictures, skill icons, GitHub heatmap, recommendations slideshow, open to work; drop footer name (#3)",
    file: HERO,
    added: 17,
    removed: 1,
    diff: [{ sign: "+", code: `<p class="hero__open">Open to contract work or a full-time role</p>` }],
    note: "19 minutes later: one green line.",
    changed: ["open"],
    ms: 900,
  },
  {
    hash: "7f9cf0e",
    date: "2026-12-17T05:23:43+05:30",
    subject: "Home: lead with agentic tooling and engineering, move the e-book low and small (#7)",
    file: HERO,
    added: 5,
    removed: 6,
    diff: [
      { sign: "−", code: `<p class="lead">I build SaaS products and developer tools, and I wrote a book.</p>` },
      { sign: "+", code: `<p class="lead">I build agentic tools: MCP servers, coding-agent workflows and evals.</p>` },
    ],
    note: "33 minutes later: a new pitch.",
    changed: ["lead", "open", "second", "latest"],
    ms: 1200,
  },
  {
    hash: "9a86d4d",
    date: "2026-12-17T05:27:49+05:30",
    subject: "Write Vibeboard with a capital V in prose; commands stay lowercase (#8)",
    file: HERO,
    added: 1,
    removed: 1,
    diff: [
      { sign: "−", code: `<dd><a class="link" href="{base}/blog/vibeboard">vibeboard</a></dd>` },
      { sign: "+", code: `<dd><a class="link" href="{base}/blog/vibeboard">Vibeboard</a></dd>` },
    ],
    note: "4 minutes later: one capital V.",
    changed: ["project"],
    ms: 900,
  },
];

/** Before the first commit: the card that says what is about to play. */
export const START = 0;
export const START_MS = 1600;
/** The first position of the act by agents. */
export const REWRITE = COMMITS.findIndex((c) => c.date.startsWith("2026")) + 1;
/** After the last commit: the page as it is, and the visitor's turn. */
export const LIVE = COMMITS.length + 1;

export function actAt(position: number): Act {
  if (position <= START) return "start";
  if (position < REWRITE) return "by-hand";
  if (position < LIVE) return "with-agents";
  return "you";
}

export function commitAt(position: number): Commit | null {
  return COMMITS[position - 1] ?? null;
}

/** How long the replay stays at a position; the visitor's own commits get a second each. */
export function holdAt(position: number): number {
  if (position === START) return START_MS;
  return commitAt(position)?.ms ?? 1000;
}

/** Seconds from the opening card to the visitor's turn. */
export const REPLAY_SECONDS = Math.round((START_MS + COMMITS.reduce((sum, c) => sum + c.ms, 0)) / 1000);

/** "20 Dec 2023, 06:13", as the author's clock had it. */
export function stamp(date: string): string {
  const [, y, m, d, time] = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(date) ?? [];
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(m) - 1];
  return `${Number(d)} ${month} ${y}, ${time}`;
}

export interface Action {
  label: string;
  /** A path on this site, or a mailto link. */
  href: string;
}

/** Everything the hero shows: the replay and the visitor's requests both end up as one of these. */
export interface HeroPage {
  /** What follows “I’m”. */
  who: string;
  lead: string;
  open: string | null;
  primary: Action;
  second: Action;
  latest: Action & { term: string };
  project: string;
  look: "plain" | "silly" | "1999";
  /** A CSS colour the whole page takes its hue from. */
  tint: string | null;
  light: boolean;
  flipped: boolean;
  centered: boolean;
  /** Steps up or down from the size Salman set. */
  size: number;
  hired: boolean;
}

/** The page as it is today. */
export const TODAY: HeroPage = {
  who: SITE.name,
  lead: "I build agentic tools: MCP servers, coding-agent workflows and evals.",
  open: "Open to a senior engineer role, full-time or contract",
  primary: { label: "See my projects", href: "/projects" },
  second: { label: "View resume", href: "/resume" },
  latest: { term: "Latest MCP server", label: "Orange Inbox", href: "/projects#orange-inbox" },
  project: "Vibeboard",
  look: "plain",
  tint: null,
  light: false,
  flipped: false,
  centered: false,
  size: 0,
  hired: false,
};

/** The page as each commit left it, back to the rewrite. The 2023 page is drawn by Past.svelte. */
export function pageAt(position: number): HeroPage {
  const page = { ...TODAY };
  if (position < REWRITE + 3) page.project = "vibeboard";
  if (position < REWRITE + 2) {
    page.lead = "I build SaaS products and developer tools, and I wrote a book.";
    page.open = "Open to contract work or a full-time role";
    page.second = { label: "Read the book’s first pages", href: "/book" };
    page.latest = { term: "New e-book", label: BOOK.title, href: "/book" };
  }
  if (position < REWRITE + 1) page.open = null;
  return page;
}
