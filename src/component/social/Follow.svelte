<script lang="ts">
  import { data as social } from "$lib/constant/Social.svelte";
  import { SITE } from "$lib/site";
</script>

<ul class="social">
  {#each Object.entries(social) as [key, { icon, name, link }] (key)}
    <li>
      <a class="social__link" href={link} title={name}>
        <span class="social__icon" aria-hidden="true"><svelte:component this={icon} /></span>
        {name}
      </a>
    </li>
  {/each}
</ul>

<p class="mail">
  <a class="link measured" href="mailto:admin@salman2301.com">{SITE.email}</a>
</p>

<style>
  .social {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-lg);
    margin: var(--space-lg) 0 0;
    padding: 0;
    list-style: none;
  }
  .social__link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    min-height: 44px;
    font-weight: 500;
    color: var(--color-ink-2);
    transition: color var(--dur-short) var(--ease-out);
  }
  .social__link:hover {
    color: var(--color-accent);
  }
  .social__icon {
    display: inline-flex;
    flex-shrink: 0;
  }
  .mail {
    margin-top: var(--space-xs);
  }
  .mail .measured {
    font-size: var(--text-md);
  }
  @media (prefers-reduced-motion: reduce) {
    .social__link {
      transition: none;
    }
  }
</style>
