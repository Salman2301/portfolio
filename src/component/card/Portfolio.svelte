<script lang="ts">
  import { base } from "$app/paths";
  import data from "../../lib/constant/portfolio";
  import { splitFigures } from "$lib/format";
</script>

<!-- Where the numbers come from: each profile and what it reads today. -->
<ul class="readings">
  {#each data as item}
    <li>
      <a class="reading" href={item.link} target="_blank" rel="noopener">
        <span class="reading__site">
          <img src="{base}/asset/portfolio/{item.logo}" alt="" width="20" height="20" loading="lazy" />
          {item.title}
        </span>
        <span class="reading__value">
          {#each splitFigures(item.description) as part}{#if part.figure}<span class="reading__figure">{part.text}</span>{:else}{part.text}{/if}{/each}
        </span>
      </a>
    </li>
  {/each}
</ul>

<style>
  .readings {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    border-top: var(--rule-hair) solid var(--color-rule);
    border-bottom: var(--rule-hair) solid var(--color-rule);
    list-style: none;
  }
  .readings li {
    border-left: var(--rule-hair) solid var(--color-rule);
  }
  .readings li:first-child {
    border-left: 0;
  }
  .reading {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    height: 100%;
    padding: var(--space-xl) var(--space-lg);
    transition: background-color var(--dur-short) var(--ease-out);
  }
  .readings li:first-child .reading {
    padding-left: 0;
  }
  .reading:hover {
    background: var(--color-paper-2);
  }
  .reading:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
  .reading__site {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }
  .reading__site img {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    filter: grayscale(1) brightness(1.6);
  }
  .reading__value {
    font-size: var(--text-xl);
    font-weight: 500;
    letter-spacing: var(--tracking-display);
    line-height: 1.15;
    color: var(--color-ink);
  }
  /* The figure is what the profile reports, so it is set as a reading. */
  .reading__figure {
    font-family: var(--font-outlier);
    font-weight: 400;
    font-variant-numeric: tabular-nums slashed-zero;
    letter-spacing: 0;
    color: var(--color-cool);
  }
  @media (max-width: 60rem) {
    .readings {
      grid-template-columns: minmax(0, 1fr);
      border-bottom: 0;
    }
    .readings li {
      border-bottom: var(--rule-hair) solid var(--color-rule);
      border-left: 0;
    }
    .reading {
      flex-direction: row;
      align-items: baseline;
      justify-content: space-between;
      padding: var(--space-md) 0;
    }
    .reading__value {
      font-size: var(--text-lg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .reading {
      transition: none;
    }
  }
</style>
