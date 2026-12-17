<script lang="ts">
  import { base } from "$app/paths";

  // What a hiring team for agentic tooling looks for, each with the work that shows it.
  const STRENGTHS = [
    {
      title: "MCP servers",
      text: "I write MCP servers that let Claude use real systems: my tasks and notes workspace, and an email inbox with OAuth sign-in.",
      href: `${base}/projects#orange-inbox`,
      cta: "Orange Inbox",
    },
    {
      title: "Coding agents, every day",
      text: "I run Claude Code in parallel worktrees, with project instructions, skills, hooks and subagents, and I review every diff.",
      href: `${base}/projects#vibeboard`,
      cta: "Vibeboard, built for agents",
    },
    {
      title: "Evals",
      text: "I measure model output before I trust it. My first eval, built by hand, fixed OCR for timesheets sent over WhatsApp.",
      href: `${base}/blog/first-eval-by-hand`,
      cta: "How I built it",
    },
    {
      title: "Product",
      text: "I ship products people use: nine apps on the Wix App Market, client work at Buildway AI, and my own tools.",
      href: `${base}/projects`,
      cta: "All projects",
    },
  ];
</script>

<div class="head">
  <h2 id="strengths-title">What I bring</h2>
</div>
<ul class="panels strengths" role="list">
  {#each STRENGTHS as s}
    <li class="strength">
      <h3 class="strength__title">{s.title}</h3>
      <p class="strength__text">{s.text}</p>
      <a class="link strength__link" href={s.href}>{s.cta}</a>
    </li>
  {/each}
</ul>

<style>
  .strengths {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .strength {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-xl);
  }
  .strength__title {
    font-size: var(--text-xl);
    line-height: 1.2;
    overflow-wrap: break-word;
    min-width: 0;
  }
  .strength__text {
    flex: 1;
    color: var(--color-ink-2);
    line-height: 1.5;
  }
  .strength__link {
    align-self: flex-start;
  }
  @media (max-width: 60rem) {
    .strengths {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 36rem) {
    .strengths {
      grid-template-columns: minmax(0, 1fr);
    }
    .strength {
      padding: var(--space-lg);
    }
  }
</style>
