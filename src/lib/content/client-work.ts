// My commits per month in client products built with the Buildway AI team, counted from git
// (merge commits left out). The repos are private: only these counts are published, no code or messages.
// Two products are named only by what they are.

export interface ClientSeries {
  id: string;
  label: string;
  /** The main tools in the product, read from its package.json files. */
  tools: string[];
  /** Commits by month, keyed YYYY-MM. */
  months: Record<string, number>;
}

export const CLIENT_WORK_FROM = "2024-05";
export const CLIENT_WORK_TO = "2026-12";

export const CLIENT_WORK: ClientSeries[] = [
  {
    "id": "alawyer",
    "label": "Legal AI app for Alawyer",
    "tools": ["Next.js", "Expo (React Native)", "tRPC", "Prisma", "Postgres", "Better Auth", "Stripe", "Vercel AI SDK", "AWS Bedrock", "Tailwind CSS"],
    "months": {
      "2025-12": 53,
      "2026-01": 77,
      "2026-02": 64,
      "2026-03": 77,
      "2026-04": 52,
      "2026-05": 47,
      "2026-06": 93,
      "2026-07": 115,
      "2026-08": 67,
      "2026-09": 93,
      "2026-10": 88,
      "2026-11": 127,
      "2026-12": 58
    }
  },
  {
    "id": "tax",
    "label": "Hiring platform",
    "tools": ["Next.js", "tRPC", "Prisma", "Supabase", "Stripe", "Mistral AI", "Tailwind CSS"],
    "months": {
      "2024-05": 2,
      "2024-11": 27,
      "2024-12": 98,
      "2025-01": 29,
      "2025-02": 12,
      "2025-03": 29,
      "2025-04": 8,
      "2025-05": 42,
      "2025-06": 18,
      "2025-07": 45,
      "2025-08": 30,
      "2025-09": 47,
      "2025-10": 34,
      "2025-11": 23,
      "2025-12": 24
    }
  },
  {
    "id": "wellness",
    "label": "Wellness app",
    "tools": ["Expo (React Native)", "Next.js", "tRPC", "Vercel AI SDK", "RevenueCat", "Tailwind CSS"],
    "months": {
      "2024-10": 24,
      "2024-11": 17,
      "2024-12": 20,
      "2025-01": 61,
      "2025-02": 87,
      "2025-03": 51,
      "2025-04": 21,
      "2025-05": 72,
      "2025-06": 36,
      "2025-07": 52,
      "2025-08": 40,
      "2025-09": 44,
      "2025-10": 54,
      "2025-11": 4
    }
  },
  {
    "id": "timesheet",
    "label": "Timesheet OCR app",
    "tools": ["Next.js", "tRPC", "Prisma", "Supabase", "Vercel AI SDK with OpenAI", "Twilio for WhatsApp", "Tailwind CSS"],
    "months": {
      "2024-08": 6,
      "2024-09": 5,
      "2024-10": 1,
      "2024-11": 14,
      "2024-12": 11,
      "2025-01": 14,
      "2025-02": 5,
      "2025-03": 22,
      "2025-11": 14,
      "2025-12": 11
    }
  }
];

/** The most common commit scopes in the legal AI app: the parts of the product I worked on most. */
export const PRODUCT_AREAS: { area: string; commits: number }[] = [
  { area: "chat", commits: 62 },
  { area: "mobile", commits: 46 },
  { area: "security", commits: 36 },
  { area: "workspace", commits: 31 },
  { area: "super-admin", commits: 30 },
  { area: "auth", commits: 23 },
  { area: "credits", commits: 17 },
  { area: "billing", commits: 16 },
];
