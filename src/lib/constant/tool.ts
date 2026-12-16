// Skills, grouped by the kind of work they do. The home page and the resume
// both read this list. Every name is on the resume, on a project page or in
// the experience notes; `core` marks the ones I reach for first.

export interface Skill {
  name: string;
  core?: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai",
    label: "AI and agents",
    items: [
      { name: "Claude Code", core: true },
      { name: "MCP servers", core: true },
      { name: "Claude API" },
      { name: "Gemini Nano" },
      { name: "Evals" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "TypeScript", core: true },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "Python" },
      { name: "Go" },
      { name: "Rust" },
      { name: "CSS" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "Svelte", core: true },
      { name: "SvelteKit" },
      { name: "React" },
      { name: "Next.js", core: true },
      { name: "Tailwind CSS", core: true },
      { name: "Radix" },
      { name: "React Query" },
      { name: "React Hook Form" },
      { name: "Chart.js" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [{ name: "React Native" }, { name: "RevenueCat" }],
  },
  {
    id: "backend",
    label: "Backend and data",
    items: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "tRPC", core: true },
      { name: "PostgreSQL" },
      { name: "Prisma" },
      { name: "Knex" },
      { name: "Mongoose" },
      { name: "Stripe" },
      { name: "Zod" },
      { name: "Yup" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    items: [{ name: "Cypress" }, { name: "Playwright" }, { name: "Maestro" }, { name: "Jest" }],
  },
  {
    id: "cloud",
    label: "Cloud and tools",
    items: [
      { name: "GCP", core: true },
      { name: "AWS" },
      { name: "Cloudflare Workers" },
      { name: "Docker" },
      { name: "Git", core: true },
      { name: "GitHub Actions" },
      { name: "Bash" },
      { name: "Neovim" },
      { name: "VS Code", core: true },
      { name: "Debian" },
    ],
  },
  {
    id: "design",
    label: "Design",
    items: [{ name: "Figma" }, { name: "Adobe XD" }],
  },
];

export default SKILL_GROUPS;
