/** @type {import('tailwindcss').Config} */
// Tailwind supplies the reset and utilities. The design tokens live in
// src/routes/tokens.css; these names expose them as utilities (bg-paper, text-ink).
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  // The page container is the token-driven .container in base.css.
  corePlugins: { container: false },
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        'paper-2': 'var(--color-paper-2)',
        'paper-3': 'var(--color-paper-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        'rule-2': 'var(--color-rule-2)',
        accent: 'var(--color-accent)',
        'accent-ink': 'var(--color-accent-ink)',
        cool: 'var(--color-cool)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        outlier: 'var(--font-outlier)',
      },
    },
  },
  plugins: [],
};
