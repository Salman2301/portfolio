// Projects shown on the home page (featured) and on /projects.
// Links only point at things that are public: a live site or a public repo.

export interface ProjectLink {
  label: string;
  href: string;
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
  featured?: boolean;
  kind: "product" | "open-source" | "client" | "experiment";
}

export const PROJECTS: Project[] = [
  {
    slug: "vibeboard",
    name: "vibeboard",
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
    featured: true,
    kind: "open-source",
  },
  {
    slug: "crossfitos",
    name: "CrossFitOS",
    tagline: "Gym management software, website and member app.",
    description:
      "One dashboard for gyms in India: members, GST billing, eSSL and ZKTeco attendance, a gym website and a member app. Its exercise library has 3D animations of 624 exercises with coach-written how-tos, and it is also available to AI assistants as an MCP connector.",
    year: "2026",
    tags: ["SaaS", "React Native", "Expo", "Drizzle", "Cloudflare", "MCP"],
    links: [{ label: "crossfitos.com", href: "https://crossfitos.com" }],
    featured: true,
    kind: "product",
  },
  {
    slug: "hookflock",
    name: "hookflock",
    tagline: "The Instagram carousel studio for app founders.",
    description:
      "A Mac app that looks at what works in your niche through Meta's official API, helps you write your own carousel for your app, and posts or schedules it to Instagram. A local MCP server lets Claude Code, Codex, Cursor or Gemini CLI drive it. One-time lifetime license, no subscription.",
    year: "2026",
    tags: ["Electron", "React", "Next.js", "Cloudflare", "MCP"],
    links: [{ label: "hookflock.ascodelabs.com", href: "https://hookflock.ascodelabs.com" }],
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
    featured: true,
    kind: "open-source",
  },
  {
    slug: "tempo",
    name: "TempoApp",
    tagline: "A WhatsApp-based timesheet tool.",
    description:
      "Built at MontoCode: teams log time over WhatsApp and see it in charts and a calendar, with Google Calendar sync.",
    year: "MontoCode",
    tags: ["Next.js", "WhatsApp API", "Google Calendar"],
    links: [{ label: "tempoapp.ai", href: "https://tempoapp.ai" }],
    kind: "client",
  },
  {
    slug: "taxado",
    name: "Taxado",
    tagline: "A SaaS talent platform.",
    description:
      "Built at MontoCode: role-based access control and firm impersonation, on Next.js and Postgres.",
    year: "MontoCode",
    tags: ["Next.js", "Postgres", "RBAC"],
    links: [],
    kind: "client",
  },
  {
    slug: "bonsai",
    name: "Bonsai Burnout",
    tagline: "A React Native app on the App Store.",
    description: "Built at MontoCode: a React Native app launched on the App Store, with subscriptions through RevenueCat.",
    year: "MontoCode",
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
      { label: "Write-up", href: "/blog/sharekart" },
    ],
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
