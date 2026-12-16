// The resume as data, from Salman_Resume (9).pdf (December 2026).

export const RESUME_UPDATED = "2026-12-17";
export const RESUME_PDF = "/asset/pdf/Resume.pdf";

export const SKILLS: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "CSS", "SQL", "Node.js", "Python", "Go", "Rust"] },
  {
    label: "Frameworks and libraries",
    items: [
      "React",
      "Svelte",
      "SvelteKit",
      "Next.js",
      "Radix",
      "Tailwind CSS",
      "React Query",
      "Express",
      "Chart.js",
      "Stripe",
      "Yup",
      "Zod",
      "React Hook Form",
      "Mongoose",
      "Knex",
    ],
  },
  { label: "Tools", items: ["Git", "VS Code", "Docker", "PostgreSQL", "Neovim", "Bash"] },
  { label: "Cloud", items: ["GCP", "AWS"] },
];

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
    company: "MontoCode",
    link: "https://montotech.com",
    start: "Aug 2024",
    end: "Present",
    points: [
      "Taxado: SaaS talent platform with RBAC and firm impersonation, on Next.js and Postgres.",
      "Bonsai (Bonsai Burnout): React Native app launched on the App Store, with RevenueCat.",
      "TempoApp: WhatsApp-based timesheet tool with charts, calendar and Google sync.",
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

export const ACHIEVEMENTS: { label: string; text: string; href?: string }[] = [
  { label: "Fiverr", text: "4.9/5 rating from clients", href: "https://www.fiverr.com/salman2301" },
  { label: "GitHub", text: "Open-source code and contributions", href: "https://github.com/salman2301" },
  { label: "Codewars", text: "523 honor for problem solving", href: "https://www.codewars.com/users/salman2301" },
  {
    label: "CodinGame",
    text: "Coding Speed Legends in timed competitive coding",
    href: "https://www.codingame.com/profile/54e05ce96ccf32303fa020721b20f2419899473",
  },
  { label: "Hackathon", text: "Google Chrome built-in AI hackathon: built Helix AI in two weeks with a team" },
];
