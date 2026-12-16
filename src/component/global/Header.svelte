<script lang="ts">
  import { DownloadIcon } from "lucide-svelte";
  import { page } from "$app/stores";
  import { base } from "$app/paths";
  import menu from "$lib/constant/menu";
  import { RESUME_PDF } from "$lib/content/resume";

  $: path = $page.url.pathname.replace(base, "") || "/";

  function isActive(href: string, current: string): boolean {
    if (href === "/") return current === "/";
    return current === href || current.startsWith(`${href}/`);
  }
</script>

<header class="slab">
  <nav class="slab__in container" aria-label="Main">
    <a href="{base}/" class="wordmark" aria-label="Salman, home">Salman</a>
    <ul class="tabs">
      {#each menu as { label, href, Icon }}
        <li>
          <a
            href="{base}{href}"
            class="tab"
            class:is-current={isActive(href, path)}
            aria-current={isActive(href, path) ? "page" : undefined}
          >
            {#if Icon}
              <span class="tab__icon" aria-hidden="true"><svelte:component this={Icon} size={20} strokeWidth={1.75} /></span>
            {/if}
            {label}
          </a>
        </li>
      {/each}
    </ul>
    <a href="{base}{RESUME_PDF}" download="Salman_Resume.pdf" class="btn slab__action" title="Download resume (PDF)">
      <span class="slab__icon" aria-hidden="true"><DownloadIcon size={18} strokeWidth={1.75} /></span>
      Resume PDF
    </a>
  </nav>
</header>

<style>
  /* The slab: one heavy bar, cut into cells by hairlines. */
  .slab {
    position: sticky;
    top: 0;
    z-index: var(--z-sticky-nav);
    border-bottom: var(--rule-hair) solid var(--color-rule);
    background: var(--color-paper-3);
  }
  .slab__in {
    display: flex;
    align-items: stretch;
    height: var(--nav-height);
  }
  .wordmark {
    display: flex;
    align-items: center;
    padding-right: var(--space-xl);
    font-size: var(--text-lg);
    font-weight: 500;
    letter-spacing: var(--tracking-display);
    white-space: nowrap;
    color: var(--color-ink);
  }
  .tabs {
    display: flex;
    align-items: stretch;
    margin: 0;
    padding: 0;
    border-left: var(--rule-hair) solid var(--color-rule);
    list-style: none;
  }
  .tabs li {
    display: flex;
    border-right: var(--rule-hair) solid var(--color-rule);
  }
  .tab {
    display: flex;
    align-items: center;
    padding: 0 var(--space-lg);
    font-size: var(--text-sm);
    font-weight: 500;
    white-space: nowrap;
    color: var(--color-muted);
    transition: color var(--dur-short) var(--ease-out);
  }
  .tab:hover {
    color: var(--color-ink);
  }
  /* Amber marks where you are. */
  .tab.is-current {
    color: var(--color-ink);
    box-shadow: inset 0 -2px 0 var(--color-accent);
  }
  .tab:focus-visible,
  .wordmark:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
  .tab__icon {
    display: none;
  }
  .slab__action {
    align-self: center;
    min-height: 44px;
    margin-left: auto;
    padding: 0 var(--space-md);
    font-size: var(--text-sm);
  }
  .slab__icon {
    display: inline-flex;
  }

  @media (max-width: 60rem) {
    .slab {
      position: static;
    }
    .tabs {
      position: fixed;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: var(--z-sticky-nav);
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding-bottom: env(safe-area-inset-bottom, 0px);
      border-top: var(--rule-hair) solid var(--color-rule);
      border-left: 0;
      background: var(--color-paper-3);
    }
    .tabs li {
      border-right: 0;
    }
    .tab {
      flex: 1;
      flex-direction: column;
      justify-content: center;
      gap: var(--space-2xs);
      height: var(--tabbar-height);
      padding: 0;
      font-size: var(--text-xs);
    }
    .tab.is-current {
      box-shadow: inset 0 2px 0 var(--color-accent);
    }
    .tab__icon {
      display: inline-flex;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .tab {
      transition: none;
    }
  }
</style>
