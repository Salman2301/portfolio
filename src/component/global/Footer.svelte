<script lang="ts">
  import { base } from "$app/paths";
  import { SITE } from "$lib/site";
  import Follow from "../social/Follow.svelte";
  import menu from "$lib/constant/menu";
</script>

<footer class="mast" id="contact">
  <div class="container">
    <p class="mast__word" aria-hidden="true">Salman</p>
    <div class="mast__cols">
      <div class="mast__hello">
        <p class="label">Say hello</p>
        <p class="mast__text">Open to interesting work, collaborations and questions about my projects or the book.</p>
        <Follow />
      </div>
      <nav aria-label="Footer">
        <p class="label">Pages</p>
        <ul>
          {#each menu as item}
            <li><a class="link" href="{base}{item.href}">{item.label}</a></li>
          {/each}
          <li><a class="link" href="{base}/rss.xml">RSS feed</a></li>
        </ul>
      </nav>
      <div>
        <p class="label">Elsewhere</p>
        <ul>
          <li><a class="link" href={SITE.social.terminal} rel="noopener">Terminal workspace</a></li>
          <li><a class="link" href={SITE.social.devto} rel="me noopener">DEV Community</a></li>
          <li><a class="link" href={SITE.social.gumroad} rel="noopener">Gumroad</a></li>
          <li><a class="link" href="https://github.com/salman2301/portfolio" rel="noopener">Source of this site</a></li>
        </ul>
      </div>
    </div>
    <div class="mast__legal">
      <p>© <span class="measured">{SITE.copyrightYear}</span> Salman</p>
      <p>Built with SvelteKit and Tailwind CSS</p>
    </div>
  </div>
</footer>

<style>
  /* The mast: the name set large over the site's links. */
  .mast {
    margin-top: var(--section-gap);
    padding-top: var(--space-2xl);
    padding-bottom: var(--space-xl);
    border-top: var(--rule-hair) solid var(--color-rule);
    background: var(--color-paper-3);
  }
  .mast__word {
    max-width: none;
    font-size: clamp(5rem, 19vw, 17rem);
    font-weight: 500;
    line-height: 0.9;
    letter-spacing: -0.05em;
    color: var(--color-ink);
  }
  .mast__cols {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    margin-top: var(--space-2xl);
    padding-top: var(--space-xl);
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .mast__hello {
    grid-column: 1 / span 6;
  }
  .mast__cols > nav {
    grid-column: 8 / span 2;
  }
  .mast__cols > div:last-child {
    grid-column: 10 / -1;
  }
  .mast__text {
    max-width: 36ch;
    margin-top: var(--space-xs);
    font-size: var(--text-lead);
    line-height: 1.4;
    color: var(--color-ink-2);
  }
  ul {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    margin: var(--space-sm) 0 0;
    padding: 0;
    list-style: none;
  }
  li .link {
    white-space: nowrap;
  }
  .mast__legal {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-xs) var(--space-lg);
    margin-top: var(--space-2xl);
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  @media (max-width: 60rem) {
    .mast__hello,
    .mast__cols > nav,
    .mast__cols > div:last-child {
      grid-column: span 6;
    }
    .mast__hello {
      grid-column: 1 / -1;
    }
  }
  /* The narrowest phones: the two lists of links stack, so no label is cut. */
  @media (max-width: 22.5rem) {
    .mast__cols > nav,
    .mast__cols > div:last-child {
      grid-column: 1 / -1;
    }
  }
</style>
