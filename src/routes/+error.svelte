<script lang="ts">
  import { base } from "$app/paths";
  import { page } from "$app/stores";

  $: status = $page.status;
  $: notFound = status === 404;
  $: onBlog = $page.url.pathname.startsWith(`${base}/blog`);
  $: title = notFound ? (onBlog ? "Post not found" : "Page not found") : "Something went wrong";
  $: line = notFound
    ? onBlog
      ? "There is no post at this address. It may have moved, or it was never published."
      : "There is nothing at this address. Check the link, or start again from the home page."
    : ($page.error?.message ?? "An error happened while loading this page.");
</script>

<svelte:head>
  <title>{status} · Salman</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="lost container" aria-labelledby="lost-title">
  <div class="art" aria-hidden="true">
    <svg viewBox="0 0 240 200" width="240" height="200" role="presentation">
      <!-- the sheet: a page with a folded corner and a few lines of text -->
      <path class="sheet" d="M64 24 h76 l28 28 v120 q0 6 -6 6 h-98 q-6 0 -6 -6 v-142 q0 -6 6 -6 z" />
      <path class="fold" d="M140 24 v22 q0 6 6 6 h22" />
      <path class="text" d="M78 70 h56 M78 86 h72 M78 102 h40" />
      <!-- where the rest of the text should be -->
      <path class="gap" d="M78 124 h72 M78 140 h52 M78 156 h64" />

      <!-- magnifier, looking for it -->
      <g class="magnifier">
        <circle class="lens" cx="166" cy="128" r="24" />
        <path class="handle" d="M183 145 l22 22" />
      </g>
    </svg>
  </div>

  <p class="code">{status}</p>
  <h1 id="lost-title">{title}</h1>
  <p class="line">{line}</p>

  <div class="actions">
    {#if onBlog}
      <a class="btn primary" href="{base}/blog">See all posts</a>
      <a class="btn" href="{base}/">Go home</a>
    {:else}
      <a class="btn primary" href="{base}/">Go home</a>
      <a class="btn" href="{base}/blog">Read the blog</a>
    {/if}
  </div>
</section>

<style>
  .lost {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: calc(100vh - var(--nav-height) - 120px);
    padding-block: var(--space-2xl);
    gap: var(--space-sm);
  }

  .art svg {
    display: block;
    width: min(240px, 60vw);
    height: auto;
    overflow: visible;
  }
  .sheet {
    fill: var(--color-paper-2);
    stroke: var(--color-rule-2);
    stroke-width: 2.5;
    stroke-linejoin: round;
  }
  .fold {
    fill: none;
    stroke: var(--color-rule-2);
    stroke-width: 2.5;
    stroke-linejoin: round;
  }
  .text {
    fill: none;
    stroke: var(--color-muted);
    stroke-width: 6;
    stroke-linecap: round;
  }
  .gap {
    fill: none;
    stroke: var(--color-rule-2);
    stroke-width: 6;
    stroke-linecap: round;
    stroke-dasharray: 0 12;
  }
  .lens {
    fill: oklch(17% 0.008 250 / 0.6);
    stroke: var(--color-accent);
    stroke-width: 4;
  }
  .handle {
    fill: none;
    stroke: var(--color-accent);
    stroke-width: 8;
    stroke-linecap: round;
  }
  .magnifier {
    animation: search 6s var(--ease-in-out) infinite;
  }

  .code {
    margin: var(--space-lg) 0 0;
    font-family: var(--font-outlier);
    font-size: var(--text-sm);
    letter-spacing: 0.12em;
    color: var(--color-accent);
  }
  h1 {
    margin: 0;
    font-size: var(--text-display-s);
  }
  .line {
    margin: 0;
    max-width: 44ch;
    color: var(--color-ink-2);
    font-size: var(--text-lead);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-sm);
    margin-top: var(--space-lg);
  }
  .btn {
    display: inline-flex;
    align-items: center;
    padding: var(--space-sm) var(--space-lg);
    border: var(--rule-hair) solid var(--color-rule-2);
    border-radius: var(--radius-pill);
    color: var(--color-ink);
    font-weight: 500;
    text-decoration: none;
    transition: background var(--dur-short) var(--ease-out);
  }
  .btn:hover {
    background: var(--color-paper-2);
  }
  .btn.primary {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--color-accent-ink);
  }
  .btn.primary:hover {
    background: var(--color-accent-hi);
  }

  @keyframes search {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(-10px, -6px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .magnifier {
      animation: none;
    }
  }

  @media (max-width: 60rem) {
    .lost {
      min-height: calc(100vh - var(--nav-height) - var(--tabbar-height) - 80px);
      padding-block: var(--space-xl);
    }
  }
</style>
