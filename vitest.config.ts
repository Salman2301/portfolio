import { defineConfig } from "vitest/config";

// Unit tests for the pure modules in src/lib (no SvelteKit runtime needed).
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
