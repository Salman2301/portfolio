// The resume as data, from Salman_Resume (9).pdf (December 2026).

export const RESUME_UPDATED = "2026-12-17";
export const RESUME_PDF = "/asset/pdf/Resume.pdf";

// Technical skills are the same list the home page shows: SKILL_GROUPS in lib/constant/tool.ts.

export interface Job {
  title: string;
  company: string;
  link?: string;
  start: string;
  end: string;
  points: string[];
  tags: string[];
}

export const EXPERIENCE: Job[] = [
  {
    title: "Full-Stack Engineer",
    company: "Buildway AI",
    link: "https://buildway.ai",
    start: "Aug 2024",
    end: "Present",
    points: [
      "Legal AI app for Alawyer.",
      "Mental health app: React Native app launched on the App Store, with RevenueCat.",
      "Timesheet OCR: paper timesheets sent over WhatsApp, read by AI with human review for low-confidence rows, shown as charts and a calendar with Google sync.",
      "Led and worked with dev teams on quality, delivery and team balance.",
    ],
    tags: ["Next.js", "Postgres", "React Native", "RevenueCat"],
  },
  {
    title: "Open Source Contributor",
    company: "Infisical",
    link: "https://github.com/infisical/infisical",
    start: "Jan 2024",
    end: "Mar 2024",
    points: [
      "Helped build the GitHub integration that syncs secrets to multiple GitHub environments.",
      "Fixed text truncation bugs across the admin dashboard.",
      "Built integration filter and sort with Knex, FastAPI, React Hook Form and React Query.",
      "Built secret references that loop through secrets and folders.",
    ],
    tags: ["React", "Knex", "FastAPI"],
  },
  {
    title: "Senior Full-Stack Developer",
    company: "Oktria",
    link: "https://oktria.com",
    start: "Sep 2020",
    end: "Aug 2023",
    points: [
      "Set up an enterprise monorepo with CI/CD and canary deployments on GCP.",
      "Migrated Oktria across GCP projects and to Svelte 4 with zero downtime.",
      "Added type safety and RFCs to the team's workflow, and an end-to-end test suite with Cypress.",
      "Made queries 23x faster with the SQL analyzer and targeted column indexes.",
      "Set up shared documentation for team collaboration and improvement work.",
    ],
    tags: ["Svelte", "GCP", "PostgreSQL", "Cypress"],
  },
  {
    title: "Lead Developer",
    company: "Salman2301",
    link: "https://www.fiverr.com/salman2301",
    start: "2018",
    end: "Present",
    points: [
      "Built and ran a freelance business customising Wix websites for clients.",
      "Ran an online forum with 400+ members and over 5,000 views.",
      "Fiverr Level One seller, rated 4.9/5 from 31 reviews.",
      "Learned client management, time management and working under pressure across marketing, client work, code, tax and audit.",
    ],
    tags: ["Wix Velo", "Node.js", "Stripe"],
  },
];

export const ACHIEVEMENTS: { label: string; text: string; href?: string; linkLabel?: string }[] = [
  {
    label: "Google",
    text: "Honorable Mention, Google Chrome Built-in AI Challenge 2025, for Helix AI, built with a team in two weeks (more than 1,300 submissions)",
    href: "https://developer.chrome.com/blog/ai-challenge-winners-2025",
    linkLabel: "Results",
  },
  {
    label: "CodinGame",
    text: "CodinGame Certification: Coding speed, Legend level (May 2023)",
    href: "https://www.codingame.com/certification/phMQj_ekJIbTHUO6hCEdDQ",
    linkLabel: "Certificate",
  },
  { label: "Fiverr", text: "4.9/5 rating from clients", href: "https://www.fiverr.com/salman2301" },
  { label: "GitHub", text: "Open-source code and contributions", href: "https://github.com/salman2301" },
  { label: "Codewars", text: "523 honor for problem solving", href: "https://www.codewars.com/users/salman2301" },
];
