<script lang="ts">
  import { SKILL_GROUPS } from "$lib/constant/tool";

  /** The section's heading; the resume page passes its own. */
  export let heading = "Tools I have used and enjoy working with.";
  export let headingId = "skills-title";
  export let level: 2 | 3 = 2;
</script>

<!-- Skills as a table: the kind of work on the left, the tools on the right.
     The ones reached for first are set in full ink. -->
<div class="skills">
  <div class="head">
    {#if level === 2}
      <h2 id={headingId}>{heading}</h2>
    {:else}
      <h3 id={headingId}>{heading}</h3>
    {/if}
  </div>
  <dl class="rows">
    {#each SKILL_GROUPS as group (group.id)}
      <div class="skills__row">
        <dt>{group.label}</dt>
        <dd>
          <ul>
            {#each group.items as item (item.name)}
              <li class:is-core={item.core}>{item.name}</li>
            {/each}
          </ul>
        </dd>
      </div>
    {/each}
  </dl>
</div>

<style>
  .skills dl {
    margin: 0;
  }
  .skills__row {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xs);
    align-items: baseline;
    padding-block: var(--space-lg);
  }
  dt {
    grid-column: 1 / span 4;
    font-size: var(--text-title);
    font-weight: 500;
    letter-spacing: var(--tracking-display);
    line-height: 1.2;
    color: var(--color-ink);
  }
  dd {
    grid-column: 5 / -1;
    margin: 0;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-lg);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    font-size: var(--text-lead);
    line-height: 1.4;
    color: var(--color-muted);
  }
  li.is-core {
    font-weight: 500;
    color: var(--color-ink);
  }
  @media (max-width: 60rem) {
    dt,
    dd {
      grid-column: 1 / -1;
    }
    ul {
      column-gap: var(--space-md);
    }
  }
</style>
