<script lang="ts">
  import { SITE } from "$lib/site";
  import { toWeeks, type Contributions } from "$lib/github/contributions";

  export let contributions: Contributions;

  const CELL = 12;
  const GAP = 3;
  const STEP = CELL + GAP;
  const TOP = 18;

  $: weeks = toWeeks(contributions.days);
  $: width = weeks.length * STEP - GAP;
  // A month's name above the first week that starts in it.
  $: months = weeks
    .map((w, i) => {
      const first = w.find(Boolean);
      return first && Number(first.date.slice(8)) <= 7
        ? { x: i * STEP, label: new Date(`${first.date}T00:00:00Z`).toLocaleString("en", { month: "short", timeZone: "UTC" }) }
        : null;
    })
    .filter((m): m is { x: number; label: string } => m !== null);
  const plural = (n: number) => `${n.toLocaleString("en")} contribution${n === 1 ? "" : "s"}`;
</script>

{#if contributions.days.length}
  <figure class="heat">
    <figcaption class="heat__head">
      <p><span class="measured cool heat__total">{contributions.total.toLocaleString("en")}</span> contributions on GitHub in the last year</p>
      <a class="link" href={SITE.social.github} rel="noopener">See them on GitHub</a>
    </figcaption>
    <div class="heat__scroll">
      <svg viewBox="0 0 {width} {TOP + 7 * STEP - GAP}" role="img" aria-label="{plural(contributions.total)} in the last year, one square a day">
        {#each months as m}
          <text x={m.x} y="11" class="heat__month">{m.label}</text>
        {/each}
        {#each weeks as week, w}
          {#each week as day, d}
            {#if day}
              <rect x={w * STEP} y={TOP + d * STEP} width={CELL} height={CELL} rx="2" class="l{day.level}">
                <title>{day.count ? plural(day.count) : "No contributions"} on {day.date}</title>
              </rect>
            {/if}
          {/each}
        {/each}
      </svg>
    </div>
    <p class="heat__key" aria-hidden="true">
      Less
      {#each [0, 1, 2, 3, 4] as l}<svg viewBox="0 0 12 12" width="12" height="12"><rect width="12" height="12" rx="2" class="l{l}" /></svg>{/each}
      More
    </p>
  </figure>
{/if}

<style>
  .heat {
    margin: 0;
    padding: var(--space-xl);
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
    background: var(--color-paper-2);
  }
  .heat__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-sm) var(--space-lg);
    margin-bottom: var(--space-lg);
    font-size: var(--text-lead);
    color: var(--color-ink-2);
  }
  .heat__head .link {
    font-size: var(--text-md);
    font-weight: 500;
    white-space: nowrap;
  }
  .heat__total {
    font-size: var(--text-xl);
  }
  .heat__scroll {
    overflow-x: auto;
  }
  .heat__scroll svg {
    display: block;
    width: 100%;
    min-width: 640px;
    height: auto;
  }
  .heat__month {
    font-family: var(--font-body);
    font-size: 10px;
    fill: var(--color-muted);
  }
  rect.l0 { fill: var(--color-paper-3); }
  rect.l1 { fill: color-mix(in oklab, var(--color-cool) 30%, var(--color-paper-3)); }
  rect.l2 { fill: color-mix(in oklab, var(--color-cool) 55%, var(--color-paper-3)); }
  rect.l3 { fill: color-mix(in oklab, var(--color-cool) 78%, var(--color-paper-3)); }
  rect.l4 { fill: var(--color-cool); }
  .heat__key {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2xs);
    max-width: none;
    margin-top: var(--space-md);
    font-size: var(--text-xs);
    color: var(--color-muted);
  }
  .heat__key svg {
    display: inline-block;
  }
  @media (max-width: 60rem) {
    .heat {
      padding: var(--space-lg);
    }
  }
</style>
