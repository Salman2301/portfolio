<script lang="ts">
  import { base } from "$app/paths";
  import { SITE } from "$lib/site";
  import Follow from "../social/Follow.svelte";
  import menu from "$lib/constant/menu";
</script>

<footer class="section-footer" id="contact">
  <div class="section-divider"></div>
  <div class="footer-grid">
    <div class="col">
      <p class="footer-title">Say hello</p>
      <p class="footer-text">Open to interesting work, collaborations and questions about my projects or the book.</p>
      <Follow />
    </div>
    <nav class="col" aria-label="Footer">
      <p class="footer-title">Pages</p>
      <ul>
        {#each menu as item}
          <li><a href="{base}{item.href}">{item.label}</a></li>
        {/each}
        <li><a href="{base}/rss.xml">RSS feed</a></li>
      </ul>
    </nav>
    <div class="col">
      <p class="footer-title">Elsewhere</p>
      <ul>
        <li><a href={SITE.social.terminal} rel="noopener">Terminal workspace</a></li>
        <li><a href={SITE.social.devto} rel="me noopener">DEV Community</a></li>
        <li><a href={SITE.social.gumroad} rel="noopener">Gumroad</a></li>
        <li><a href="https://github.com/salman2301/portfolio" rel="noopener">Source of this site</a></li>
      </ul>
    </div>
  </div>
  <p class="copy">© {new Date().getFullYear()} Salman · Built with SvelteKit and Tailwind CSS</p>
</footer>

<style lang="postcss">
  .section-footer {
    @apply w-full bg-primary px-6 md:px-10 pb-24 md:pb-8;
  }
  .section-divider {
    width: 100%;
    height: 1px;
    background-color: rgba(55, 55, 55);
  }
  .footer-grid {
    @apply grid gap-10 md:grid-cols-3 py-10 mx-auto;
    max-width: 1100px;
  }
  .col :global(.social) {
    @apply justify-start;
  }
  .col :global(p.hover\:underline) {
    @apply text-left;
  }
  .footer-title {
    @apply text-white font-bold mb-3;
  }
  .footer-text {
    @apply text-sm mb-2;
    max-width: 32ch;
  }
  ul {
    @apply flex flex-col gap-2 text-sm;
  }
  a:hover {
    color: var(--color-highlight);
  }
  .copy {
    @apply text-xs text-center opacity-60;
  }
</style>
