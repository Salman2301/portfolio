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

<header class="header-wrap">
  <nav class="header" aria-label="Main">
    <a href="{base}/" class="brand" aria-label="Salman, home">s<span>/</span></a>
    {#each menu as { label, href, Icon }}
      <a
        href="{base}{href}"
        class="menu-item"
        class:highlight={isActive(href, path)}
        aria-current={isActive(href, path) ? "page" : undefined}
      >
        {#if Icon}
          <span class="icon"><svelte:component this={Icon} size={18} /></span>
        {/if}
        {label}
      </a>
    {/each}
    <a
      href="{base}{RESUME_PDF}"
      download="Salman_Resume.pdf"
      class="btn-download"
      title="Download resume (PDF)"
      aria-label="Download resume (PDF)"
    >
      <DownloadIcon size={18} />
    </a>
  </nav>
</header>
<div class="top-blank-space"></div>

<style lang="postcss">
  .header-wrap {
    @apply flex items-center justify-center;
  }
  .header {
    @apply fixed flex items-center rounded-md;
    z-index: 999;
    gap: 1.25rem;
    height: 56px;
    bottom: 8px;
    padding: 0 0.75rem;
    max-width: calc(100vw - 16px);
    overflow-x: auto;
    background: #0d0d0d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
    scrollbar-width: none;
  }
  .header::-webkit-scrollbar {
    display: none;
  }
  @media screen(md) {
    .header {
      bottom: unset;
      top: 24px;
      gap: 2rem;
      padding: 0 1rem;
    }
  }
  .brand {
    @apply font-mono font-bold text-white hidden sm:block;
    font-size: 1.1rem;
  }
  .brand span {
    color: var(--color-highlight-1);
  }
  .menu-item {
    @apply flex items-center gap-2 whitespace-nowrap text-sm md:text-base;
    color: var(--color-secondary);
  }
  .menu-item:hover,
  .highlight {
    color: var(--color-highlight);
  }
  .icon {
    @apply hidden md:inline-flex;
  }
  .btn-download {
    @apply flex items-center justify-center rounded-md text-white;
    flex: 0 0 auto;
    width: 36px;
    height: 32px;
    background: var(--color-highlight-1);
  }
  .btn-download:hover {
    background: var(--color-highlight-1-dark);
  }
  .top-blank-space {
    @apply h-0 md:h-10;
  }
</style>
