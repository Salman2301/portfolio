<script lang="ts">
  import data from "$lib/constant/timeline";
  import Tags from "../tag/Tags.svelte";
</script>

<!-- The career as a trail: every entry on one spine, its time in the cool
     colour, what it was in ink. -->
<div class="section-timeline">
  <h2 class="trail__head" id="timeline-title">My Timeline till now</h2>
  <ol class="trail">
    {#each data as { timeline, exp, title, company, companyLink, tags }}
      <li class="entry">
        <p class="entry__when measured cool">{timeline}</p>
        <div class="entry__what">
          <h3>{title}</h3>
          <p class="entry__where">
            {#if companyLink}
              <a href={companyLink} target="_blank" rel="noopener" class="link">{company}</a>
            {:else}
              <span>{company}</span>
            {/if}
            <span class="measured muted">{exp}</span>
          </p>
        </div>
        <div class="entry__tags">
          <Tags {tags} />
        </div>
      </li>
    {/each}
  </ol>
</div>

<style>
  .section-timeline {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: start;
  }
  .trail__head {
    grid-column: 1 / span 4;
    position: sticky;
    top: calc(var(--nav-height) + var(--space-xl));
  }
  .trail {
    grid-column: 5 / -1;
    margin: 0;
    padding: 0;
    border-left: var(--rule-hair) solid var(--color-rule-2);
    list-style: none;
  }
  .entry {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xs);
    align-items: baseline;
    padding: var(--space-lg) 0 var(--space-lg) var(--space-lg);
    border-bottom: var(--rule-hair) solid var(--color-rule);
  }
  .entry:first-child {
    padding-top: 0;
  }
  .entry__when {
    grid-column: 1 / span 2;
  }
  .entry__what {
    grid-column: 3 / span 3;
  }
  .entry__where {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--space-2xs) var(--space-md);
    margin-top: var(--space-xs);
    color: var(--color-ink-2);
  }
  .entry__tags {
    grid-column: 6 / -1;
  }
  @media (max-width: 60rem) {
    .trail__head,
    .trail {
      grid-column: 1 / -1;
    }
    .trail__head {
      position: static;
    }
    .entry__when,
    .entry__what,
    .entry__tags {
      grid-column: 1 / -1;
    }
  }
</style>
