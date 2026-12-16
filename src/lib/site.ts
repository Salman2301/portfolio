// One place for the facts every page repeats: name, URL, contact links.

export const SITE = {
  url: "https://salman2301.com",
  name: "Salman",
  fullName: "Salman K.A.A",
  title: "Salman · Software engineer building agentic tools",
  description:
    "Salman is a full-stack software engineer who builds agentic tools and products: MCP servers, vibeboard for coding agents, evals, and nine apps on the Wix App Market.",
  email: "admin@salman2301.com",
  role: "Full-Stack Engineer",
  company: "Buildway AI",
  companyLink: "https://buildway.ai",
  twitterHandle: "@salman2301",
  /** The year shown in the footer. */
  copyrightYear: 2028,
  defaultImage: "/asset/og/site.jpg",
  social: {
    github: "https://github.com/salman2301",
    linkedin: "https://linkedin.com/in/asalman2301",
    twitter: "https://twitter.com/salman2301",
    devto: "https://dev.to/salman2301",
    gumroad: "https://salman2301.gumroad.com",
    terminal: "https://salman2301.github.io",
  },
} as const;

/** Absolute URL for a site path ("/book" → "https://salman2301.com/book"). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${clean === "/" ? "/" : clean.replace(/\/$/, "")}`;
}
