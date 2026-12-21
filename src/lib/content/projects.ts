// Projects shown on the home page (featured) and on /projects.
// Links only point at things that are public: a live site or a public repo.

export interface ProjectLink {
  label: string;
  href: string;
}

/** One app of a family, shown as a tile that links to its public listing. */
export interface ProjectApp {
  name: string;
  /** What it does, in the words of its own listing. */
  line: string;
  href: string;
  icon: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  tags: string[];
  links: ProjectLink[];
  image?: string;
  /** The picture's pixel size, [width, height]. */
  imageSize?: [number, number];
  /** What the picture shows, for people who cannot see it. */
  imageAlt?: string;
  /** A short muted clip that plays over the picture on loop; the picture stays as its poster. */
  video?: string;
  /** A prize or mention the project won, as the organiser names it. */
  award?: { label: string; href: string };
  /** A family of apps, shown in place of a picture. */
  apps?: ProjectApp[];
  featured?: boolean;
  kind: "product" | "open-source" | "client" | "experiment";
}

export const PROJECTS: Project[] = [
  {
    slug: "vibeboard",
    name: "Vibeboard",
    tagline: "Every screen of your app on one board, tied to git.",
    description:
      "Runs your Playwright and Maestro e2e flows, lays every screenshot out as a board of user flows and ties each one to the exact git state it came from. A comment pinned on a screenshot becomes a coding-agent task in T3 Code. When the agent's turn ends, the flows run again and the result shows up as a try next to the screen, ready to compare and apply.",
    year: "2026",
    tags: ["TypeScript", "React", "Playwright", "Maestro", "MCP", "Git"],
    links: [
      { label: "GitHub", href: "https://github.com/Salman2301/vibeboard" },
      { label: "Read the post", href: "/blog/vibeboard" },
    ],
    image: "/asset/projects/vibeboard-board.jpg",
    imageSize: [1600, 1000],
    imageAlt: "The Vibeboard board of ProShop, an e-commerce app: its home and product pages as screenshots in user-flow lanes, each with a try from a coding agent",
    video: "/asset/projects/vibeboard-loop.mp4",
    featured: true,
    kind: "open-source",
  },
  {
    slug: "wix-apps",
    name: "Wix apps",
    tagline: "Nine small apps on the Wix App Market.",
    description:
      "A family of apps for Wix sites, each built to do one job well: printing, site search, tables from Google Sheets, a catalog flipbook, a before and after slider, comments, property listings, testimonials and AI try-on.",
    year: "2026",
    tags: ["Wix CLI", "React", "TypeScript"],
    links: [],
    apps: [
      {
        name: "Printwell",
        line: "Clean printouts and PDFs of any page, one click",
        href: "https://www.wix.com/app-market/salman2301-print-me-v2",
        icon: "/asset/wix/printwell.png",
      },
      {
        name: "Searchwell",
        line: "Site search bar: instant results, forgives typos",
        href: "https://www.wix.com/app-market/salman2301-searchwell-site-search",
        icon: "/asset/wix/searchwell.png",
      },
      {
        name: "Tablewell",
        line: "Google Sheets table: live, searchable, sortable",
        href: "https://www.wix.com/app-market/salman2301-tablewell-sheet-tables",
        icon: "/asset/wix/tablewell.png",
      },
      {
        name: "Flipwell",
        line: "Product catalog flipbook with Save as PDF",
        href: "https://www.wix.com/app-market/salman2301-flipwell-catalog-flipbook",
        icon: "/asset/wix/flipwell.png",
      },
      {
        name: "Revealwell",
        line: "Before and after slider for image comparison",
        href: "https://www.wix.com/app-market/salman2301-revealwell-before-after",
        icon: "/asset/wix/revealwell.png",
      },
      {
        name: "Talkwell",
        line: "Spam-free threaded comments for any page",
        href: "https://www.wix.com/app-market/salman2301-talkwell-comments",
        icon: "/asset/wix/talkwell.png",
      },
      {
        name: "Homewell",
        line: "Property listings with search and enquiry forms",
        href: "https://www.wix.com/app-market/salman2301-homewell-property-listings",
        icon: "/asset/wix/homewell.png",
      },
      {
        name: "Praisewell",
        line: "Collect, approve and show customer testimonials",
        href: "https://www.wix.com/app-market/salman2301-praisewell-testimonials",
        icon: "/asset/wix/praisewell.png",
      },
      {
        name: "Try On AI",
        line: "Shoppers try on your products from a selfie",
        href: "https://www.wix.com/app-market/salman2301-try-on-ai",
        icon: "/asset/wix/try-on-ai.png",
      },
    ],
    featured: true,
    kind: "product",
  },
  {
    slug: "terminal",
    name: "Terminal workspace",
    tagline: "A terminal portfolio that doubles as a tiling workspace.",
    description:
      "salman2301.github.io: type commands in a terminal, split it into panes and turn them into tasks, notes, a calendar, radio, clocks and an arcade of games. Tasks and notes sync through a Cloudflare Worker and an MCP server, so Claude can read and add to them.",
    year: "2025",
    tags: ["Svelte 5", "TypeScript", "Cloudflare Workers", "MCP"],
    links: [
      { label: "Open it", href: "https://salman2301.github.io" },
      { label: "GitHub", href: "https://github.com/Salman2301/salman2301.github.io" },
    ],
    image: "/asset/projects/terminal-workspace.jpg",
    imageSize: [2000, 1250],
    imageAlt: "The terminal workspace split into three panes: a terminal, markdown notes and a stopwatch",
    featured: true,
    kind: "open-source",
  },
  {
    slug: "orange-inbox",
    name: "Orange Inbox",
    tagline: "A Gmail-style inbox on Cloudflare, that Claude can use.",
    description:
      "My fork of Orange Inbox, an open-source webmail client on Cloudflare Workers, D1 and R2 by Inventive HQ. I added a remote MCP server with OAuth sign-in, so it works as a Claude connector: Claude can list mailboxes, search and read threads, draft, send with attachments, and label or archive mail. I also added a Sent folder and an Unread filter, and sent the original project a fix for large mailboxes.",
    year: "2026",
    tags: ["MCP", "OAuth", "Next.js", "Cloudflare Workers", "D1"],
    links: [
      { label: "GitHub", href: "https://github.com/Salman2301/orange-inbox" },
      { label: "The MCP server", href: "https://github.com/Salman2301/orange-inbox/tree/main/web/src/lib/mcp" },
      { label: "My pull request", href: "https://github.com/InventiveHQ/orange-inbox/pull/135" },
    ],
    kind: "open-source",
  },
  {
    slug: "helix-ai",
    name: "Helix AI",
    tagline: "An AI sidebar for any website, on Chrome's built-in AI.",
    description:
      "A Chrome extension built with a team in two weeks for Google's Built-in AI Challenge 2025: a sidebar chatbot that lets you prompt, talk to the page you are on and attach images, using Chrome's on-device Gemini Nano. It won an Honorable Mention among more than 1,300 submissions.",
    year: "2025",
    tags: ["Svelte", "TypeScript", "Chrome extension", "Gemini Nano"],
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/helix-ai/bjgjagobelgbchmjkgeimeadpnbgldid" },
      { label: "Website", href: "https://helix-ai.ascodelabs.com" },
      { label: "Devpost", href: "https://googlechromeai2025.devpost.com/submissions/790380-helix-ai" },
      { label: "Read the post", href: "/blog/helix-ai" },
    ],
    award: {
      label: "Honorable Mention, Google Chrome Built-in AI Challenge 2025",
      href: "https://developer.chrome.com/blog/ai-challenge-winners-2025",
    },
    image: "/asset/projects/helix-ai.jpg",
    imageSize: [1440, 900],
    imageAlt: "The Helix AI site: 'Chat with Any Website. Keep Your Privacy Intact.' inside a glowing ring, with an Install Extension button",
    kind: "experiment",
  },
  {
    slug: "timesheet-ocr",
    name: "Timesheet OCR with human review",
    tagline: "Paper timesheets in over WhatsApp, read by AI, checked by a person.",
    description:
      "Built at Buildway AI. Employees send a photo of a paper timesheet over WhatsApp. A smaller model checks whether the photo is tilted or upside down and straightens it, then a bigger model reads the table into data. That check alone improved the success rate by about 50%. Any row under 75% confidence goes to a person to review, and the hours show up as charts and a calendar, synced with Google Calendar. It was my first eval, built by hand.",
    year: "Buildway AI",
    tags: ["Next.js", "WhatsApp API", "OpenAI", "OCR", "Evals", "Human in the loop"],
    links: [{ label: "How I built the eval", href: "/blog/first-eval-by-hand" }],
    kind: "client",
  },
  {
    slug: "legal-ai",
    name: "Legal AI app for Alawyer",
    tagline: "A legal AI app.",
    description: "Built at Buildway AI for Alawyer.",
    year: "Buildway AI",
    tags: ["AI", "Legal"],
    links: [],
    kind: "client",
  },
  {
    slug: "mental-health",
    name: "Mental health app",
    tagline: "A React Native app on the App Store.",
    description: "Built at Buildway AI: a React Native app launched on the App Store, with subscriptions through RevenueCat.",
    year: "Buildway AI",
    tags: ["React Native", "RevenueCat", "iOS"],
    links: [],
    kind: "client",
  },
  {
    slug: "infisical",
    name: "Infisical",
    tagline: "Open-source contributions to secret management.",
    description:
      "GitHub integration that syncs secrets to multiple GitHub environments, integration filter and sort (Knex, FastAPI, React Hook Form, React Query), secret references across folders, and dashboard fixes.",
    year: "2024",
    tags: ["React", "Knex", "FastAPI", "Open source"],
    links: [
      {
        label: "Pull requests",
        href: "https://github.com/Infisical/infisical/pulls?q=is%3Apr+author%3ASalman2301",
      },
    ],
    kind: "open-source",
  },
  {
    slug: "sharekart",
    name: "Sharekart",
    tagline: "E-commerce meets social media.",
    description:
      "DEV Wix Studio Challenge entry: buyers post what they bought, and others add the whole cart in one click. Newsfeed ranking, follows, reviews and wishlists in about 1,000 lines of Wix Velo.",
    year: "2024",
    tags: ["Wix Studio", "Velo", "JavaScript"],
    links: [
      { label: "GitHub", href: "https://github.com/Salman2301/sharekart" },
      { label: "Write-up", href: "https://dev.to/salman2301/sharekart-4i48" },
    ],
    image: "/asset/blog/sharekart.jpg",
    imageSize: [2000, 1250],
    imageAlt: "The Sharekart home feed: buyers' posts listing what they bought, with comments beside them",
    kind: "experiment",
  },
  {
    slug: "local-ffmpeg",
    name: "local-ffmpeg",
    tagline: "Convert video in the browser.",
    description: "Runs ffmpeg compiled to WebAssembly, so videos are converted on your machine and never uploaded.",
    year: "2025",
    tags: ["WebAssembly", "ffmpeg"],
    links: [
      { label: "Try it", href: "https://local-ffmpeg.vercel.app" },
      { label: "GitHub", href: "https://github.com/Salman2301/local-ffmpeg" },
    ],
    image: "/asset/projects/local-ffmpeg.jpg",
    imageSize: [1440, 900],
    imageAlt: "local-ffmpeg: a video file picker, bitrate, resolution and FFmpeg arguments beside a player and a log reading 'FFmpeg loaded successfully'",
    kind: "experiment",
  },
  {
    slug: "reacton",
    name: "reacton",
    tagline: "Record, replay and share keystrokes and mouse movement.",
    description: "Captures what you type and where your mouse goes, replays it and makes it shareable.",
    year: "2024",
    tags: ["JavaScript"],
    links: [{ label: "GitHub", href: "https://github.com/Salman2301/reacton" }],
    kind: "experiment",
  },
  {
    slug: "chess-notation-parser",
    name: "chess-notation-parser",
    tagline: "Chess algebraic notation to JSON.",
    description:
      "An npm package that turns notation like bxc8 into a standard JSON format, fully tested with Jest and documented with JSDoc.",
    year: "2023",
    tags: ["JavaScript", "npm", "Jest"],
    links: [{ label: "GitHub", href: "https://github.com/Salman2301/chess-notation-parser" }],
    kind: "open-source",
  },
  {
    slug: "pgn-nlt",
    name: "pgn-nlt",
    tagline: "Audio training data for chess moves.",
    description: "A Jupyter notebook that generates hundreds of thousands of audio clips of chess moves as a training dataset.",
    year: "2023",
    tags: ["Python", "Jupyter"],
    links: [{ label: "GitHub", href: "https://github.com/Salman2301/pgn-nlt" }],
    kind: "experiment",
  },
  {
    slug: "lix",
    name: "Lix",
    tagline: "A local Wix editor for Mac, Linux and Windows.",
    description: "An Electron app to manage several Wix sites (add, delete, pull, push) from your own machine. MIT licensed.",
    year: "2020",
    tags: ["Electron", "Wix", "Node.js"],
    links: [{ label: "GitHub", href: "https://github.com/Salman2301/Lix" }],
    kind: "open-source",
  },
];

export const featuredProjects = (): Project[] => PROJECTS.filter((p) => p.featured);

export const KIND_LABEL: Record<Project["kind"], string> = {
  product: "Product",
  "open-source": "Open source",
  client: "Client work",
  experiment: "Experiment",
};
