<script lang="ts">
  import { CLIENT_WORK, CLIENT_WORK_FROM, CLIENT_WORK_TO, PRODUCT_AREAS } from "$lib/content/client-work";

  // Every month from the first to the last, so the rows share one time axis.
  function monthRange(from: string, to: string): string[] {
    const out: string[] = [];
    let [y, m] = from.split("-").map(Number);
    const [ty, tm] = to.split("-").map(Number);
    while (y < ty || (y === ty && m <= tm)) {
      out.push(`${y}-${String(m).padStart(2, "0")}`);
      m === 12 ? ((y += 1), (m = 1)) : (m += 1);
    }
    return out;
  }

  const MONTHS = monthRange(CLIENT_WORK_FROM, CLIENT_WORK_TO);
  const BAR = 10;
  const GAP = 3;
  const STEP = BAR + GAP;
  const H = 44;
  const WIDTH = MONTHS.length * STEP - GAP;
  const max = Math.max(...CLIENT_WORK.flatMap((s) => Object.values(s.months)));
  const rows = CLIENT_WORK.map((s) => ({
    ...s,
    total: Object.values(s.months).reduce((a, b) => a + b, 0),
  }));
  const total = rows.reduce((a, r) => a + r.total, 0);
  // How many products I committed to in each month (three or more commits counts as active).
  const ACTIVE = 3;
  const atOnce = MONTHS.map((m) => rows.filter((r) => (r.months[m] ?? 0) >= ACTIVE).length);
  const peak = Math.max(...atOnce);
  const monthsAtPeak = atOnce.filter((n) => n === peak).length;
  const monthsOnTwoPlus = atOnce.filter((n) => n >= 2).length;
  const words = ["no", "one", "two", "three", "four", "five"];
  // Full-time at Buildway AI since August 2024, counted to the day the site was built.
  const JOINED = { year: 2024, month: 8 };
  const now = new Date();
  const monthsIn = (now.getUTCFullYear() - JOINED.year) * 12 + (now.getUTCMonth() + 1 - JOINED.month);
  const years = Math.floor(monthsIn / 12);
  const extra = monthsIn % 12;
  const tenure = [years && `${years} yr${years === 1 ? "" : "s"}`, extra && `${extra} mo`].filter(Boolean).join(" ");
  // A tick at each January and July.
  const ticks = MONTHS.map((m, i) => ({ m, i })).filter(({ m }) => m.endsWith("-01") || m.endsWith("-07"));
  const tickLabel = (m: string) =>
    new Date(`${m}-01T00:00:00Z`).toLocaleString("en", { month: "short", year: "2-digit", timeZone: "UTC" });
  const monthLabel = (m: string) =>
    new Date(`${m}-01T00:00:00Z`).toLocaleString("en", { month: "long", year: "numeric", timeZone: "UTC" });
  const areaMax = Math.max(...PRODUCT_AREAS.map((a) => a.commits));
  const fmt = (n: number) => n.toLocaleString("en");
</script>

<div class="client">
  <figure class="card client__time">
    <figcaption class="card__head">
      <h3 class="card__title">Several products at once</h3>
      <p class="card__lead">Full-time at <a class="link" href="https://buildway.ai" rel="noopener">Buildway AI</a> since August 2024, shipping client products side by side, often three at a time.</p>
      <dl class="stats">
        <div><dt>Full-time at Buildway AI</dt><dd class="measured cool">{tenure}</dd></div>
        <div><dt>Commits in client products</dt><dd class="measured cool">{fmt(total)}</dd></div>
        <div><dt>Months on {words[peak]} at once</dt><dd class="measured cool">{monthsAtPeak}</dd></div>
        <div><dt>Months on two or more</dt><dd class="measured cool">{monthsOnTwoPlus}</dd></div>
      </dl>
      <p class="card__note">One bar a month, May 2024 to today, counted from git. The code is private, so only the counts are here.</p>
    </figcaption>
    <div class="client__rows">
      {#each rows as r}
        <div class="row">
          <p class="row__label">
            <button class="row__name row__name--tools" type="button" aria-describedby="tools-{r.id}">{r.label}</button>
            <span class="tools" id="tools-{r.id}" role="tooltip">
              <span class="tools__head">Built with</span>
              {r.tools.join(", ")}
            </span>
            <span class="row__count"><span class="measured">{fmt(r.total)}</span> commits</span>
          </p>
          <svg viewBox="0 0 {WIDTH} {H}" preserveAspectRatio="none" role="img" aria-label="{r.label}: {fmt(r.total)} commits">
            <line x1="0" x2={WIDTH} y1={H - 0.5} y2={H - 0.5} class="row__base" />
            {#each MONTHS as m, i}
              {#if r.months[m]}
                <rect x={i * STEP} y={H - Math.max(2, (r.months[m] / max) * H)} width={BAR} height={Math.max(2, (r.months[m] / max) * H)} rx="1.5">
                  <title>{fmt(r.months[m])} commits in {monthLabel(m)}</title>
                </rect>
              {/if}
            {/each}
          </svg>
        </div>
      {/each}
      <div class="row row--once">
        <p class="row__label">
          <span class="row__name">At the same time</span>
          <span class="row__count">products active that month</span>
        </p>
        <svg viewBox="0 0 {WIDTH} 24" preserveAspectRatio="none" role="img" aria-label="Up to {words[peak]} products in the same month">
          {#each atOnce as n, i}
            {#if n}
              <rect x={i * STEP} y={24 - (n / peak) * 24} width={BAR} height={(n / peak) * 24} rx="1.5" class="once once--{n}">
                <title>{words[n]} product{n === 1 ? "" : "s"} in {monthLabel(MONTHS[i])}</title>
              </rect>
            {/if}
          {/each}
        </svg>
      </div>
      <div class="row row--axis" aria-hidden="true">
        <span></span>
        <svg viewBox="0 0 {WIDTH} 14" preserveAspectRatio="none">
          {#each ticks as t}
            <text x={t.i * STEP} y="11" class="row__tick">{tickLabel(t.m)}</text>
          {/each}
        </svg>
      </div>
    </div>
  </figure>

  <figure class="card client__areas">
    <figcaption class="card__head">
      <p>Product areas</p>
      <p class="card__note">Most common commit scopes in the legal AI app.</p>
    </figcaption>
    <ul class="areas" role="list">
      {#each PRODUCT_AREAS as a}
        <li class="area">
          <span class="area__name">{a.area}</span>
          <span class="area__bar"><span style="width: {(a.commits / areaMax) * 100}%"></span></span>
          <span class="measured area__count">{a.commits}</span>
        </li>
      {/each}
    </ul>
  </figure>
</div>

<style>
  .client {
    display: grid;
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: var(--space-md);
  }
  .card {
    margin: 0;
    padding: var(--space-xl);
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
    background: var(--color-paper-2);
  }
  .card__head {
    margin-bottom: var(--space-lg);
    font-size: var(--text-lead);
    color: var(--color-ink-2);
  }
  .card__title {
    font-size: var(--text-xl);
    color: var(--color-ink);
  }
  .card__lead {
    margin-top: var(--space-2xs);
    max-width: 60ch;
    font-size: var(--text-md);
    color: var(--color-ink-2);
  }
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-md) var(--space-xl);
    margin: var(--space-md) 0 0;
  }
  .stats dt {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .stats dd {
    margin: var(--space-2xs) 0 0;
    font-size: var(--text-xl);
  }
  .card__note {
    margin-top: var(--space-2xs);
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .client__rows {
    display: grid;
    gap: var(--space-md);
  }
  .row {
    display: grid;
    grid-template-columns: minmax(0, 11rem) minmax(0, 1fr);
    align-items: end;
    gap: var(--space-md);
  }
  .row svg {
    display: block;
    width: 100%;
    height: 44px;
  }
  .row--axis svg {
    height: 14px;
    overflow: visible;
  }
  .row__label {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    line-height: 1.25;
  }
  .row__name {
    font-size: var(--text-sm);
    color: var(--color-ink);
    overflow-wrap: break-word;
  }
  .row__name--tools {
    align-self: flex-start;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: var(--text-sm);
    color: var(--color-ink);
    text-align: left;
    text-decoration: underline dotted var(--color-muted);
    text-underline-offset: 3px;
    cursor: help;
  }
  /* The stack, shown while the name is hovered or focused. */
  .tools {
    position: absolute;
    left: 0;
    bottom: calc(100% + var(--space-2xs));
    z-index: 2;
    width: max-content;
    max-width: 18rem;
    padding: var(--space-sm) var(--space-md);
    border: var(--rule-hair) solid var(--color-rule-2);
    border-radius: var(--radius-chip);
    background: var(--color-paper-3);
    color: var(--color-ink);
    font-size: var(--text-sm);
    line-height: 1.45;
    opacity: 0;
    visibility: hidden;
    transform: translateY(4px);
    transition: opacity var(--dur-short) ease, transform var(--dur-short) ease, visibility 0s linear var(--dur-short);
    pointer-events: none;
  }
  .tools__head {
    display: block;
    margin-bottom: 2px;
    font-size: var(--text-xs);
    color: var(--color-muted);
  }
  .row__name:hover + .tools,
  .row__name:focus-visible + .tools,
  .row__name:focus + .tools {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition-delay: 0s;
  }
  @media (prefers-reduced-motion: reduce) {
    .tools {
      transform: none;
      transition: none;
    }
  }
  .row__count {
    font-size: var(--text-xs);
    color: var(--color-muted);
  }
  .row rect {
    fill: var(--color-cool);
  }
  .row--once {
    padding-top: var(--space-sm);
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .row--once svg {
    height: 24px;
  }
  /* The person's own load is the one amber thing here: months on more than one product. */
  .row rect.once {
    fill: color-mix(in oklab, var(--color-accent) 35%, var(--color-paper-3));
  }
  .row rect.once--2 {
    fill: color-mix(in oklab, var(--color-accent) 65%, var(--color-paper-3));
  }
  .row rect.once--3,
  .row rect.once--4 {
    fill: var(--color-accent);
  }
  .row__base {
    stroke: var(--color-rule);
    stroke-width: 1;
  }
  .row__tick {
    font-family: var(--font-body);
    font-size: 10px;
    fill: var(--color-muted);
  }
  .areas {
    display: grid;
    gap: var(--space-sm);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .area {
    display: grid;
    grid-template-columns: minmax(0, 6rem) minmax(0, 1fr) 2.5rem;
    align-items: center;
    gap: var(--space-sm);
    font-size: var(--text-sm);
  }
  .area__name {
    color: var(--color-ink);
  }
  .area__bar {
    height: 10px;
  }
  .area__bar span {
    display: block;
    height: 100%;
    border-radius: 2px;
    background: var(--color-cool);
  }
  .area__count {
    text-align: right;
    color: var(--color-ink-2);
  }
  @media (max-width: 60rem) {
    .client {
      grid-template-columns: minmax(0, 1fr);
    }
    .card {
      padding: var(--space-lg);
    }
    .row {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--space-2xs);
    }
    .row--axis span {
      display: none;
    }
  }
</style>
