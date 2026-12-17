<script lang="ts">
  import { RECOMMENDATIONS, SOURCE_URLS } from "$lib/content/recommendations";
  import { formatDate } from "$lib/blog/parse";
  import { curlApostrophes } from "$lib/format";

  let track: HTMLUListElement;
  let index = 0;
  $: rec = RECOMMENDATIONS[index];

  // The track scrolls sideways: swipe on a phone, scroll sideways on a trackpad, arrow keys
  // once it has focus. The buttons and the counter follow whichever slide is in view.
  /** The distance from one slide's start to the next: its width plus the gap. */
  function slideStep(): number {
    const slide = track.firstElementChild as HTMLElement | null;
    if (!slide) return 0;
    return slide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || "0");
  }

  function onScroll() {
    const step = slideStep();
    if (!step) return;
    index = Math.min(RECOMMENDATIONS.length - 1, Math.max(0, Math.round(track.scrollLeft / step)));
  }

  function go(delta: number) {
    const next = (index + delta + RECOMMENDATIONS.length) % RECOMMENDATIONS.length;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: next * slideStep(), behavior: smooth ? "smooth" : "auto" });
  }
</script>

{#if rec}
  <div class="head">
    <h2 id="recs-title">Recommendations</h2>
    <a class="link head__side" href={SOURCE_URLS[rec.source]} rel="noopener">See them on {rec.source}</a>
  </div>
  <div class="recs" role="region" aria-roledescription="carousel" aria-label="Recommendations">
    <!-- svelte-ignore a11y-no-noninteractive-tabindex -->
    <ul class="recs__track" role="list" bind:this={track} on:scroll={onScroll} tabindex="0" aria-label="Recommendations, scroll sideways for more">
      {#each RECOMMENDATIONS as r, i}
        <li class="panels recs__slide" aria-roledescription="slide" aria-label="{i + 1} of {RECOMMENDATIONS.length}">
          <figure class="rec">
            <blockquote class="rec__text">
              <p>{curlApostrophes(r.text)}</p>
            </blockquote>
            <figcaption class="rec__by">
              <dl class="facts">
                <dt>From</dt>
                <dd class="person">{r.name}</dd>
                <dt>Role</dt>
                <dd>{r.headline}</dd>
                <dt>Worked together</dt>
                <dd>{r.relation}</dd>
                <dt>On</dt>
                <dd>{r.source}</dd>
                <dt>Written</dt>
                <dd><time class="measured cool" datetime={r.date}>{formatDate(r.date)}</time></dd>
              </dl>
            </figcaption>
          </figure>
        </li>
      {/each}
    </ul>
    {#if RECOMMENDATIONS.length > 1}
      <div class="recs__nav">
        <p class="recs__hint">Swipe or scroll sideways for more</p>
        <div class="recs__controls">
          <button class="btn" type="button" on:click={() => go(-1)} aria-label="Previous recommendation">Previous</button>
          <p class="measured cool" aria-live="polite">{index + 1} of {RECOMMENDATIONS.length}</p>
          <button class="btn" type="button" on:click={() => go(1)} aria-label="Next recommendation">Next</button>
        </div>
      </div>
    {/if}
  </div>
{/if}

<style>
  .recs__track {
    display: flex;
    gap: var(--space-md);
    margin: 0;
    padding: 0;
    list-style: none;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    border-radius: var(--radius-card);
  }
  .recs__track::-webkit-scrollbar {
    display: none;
  }
  .recs__track:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 4px;
  }
  .recs__slide {
    flex: 0 0 100%;
    scroll-snap-align: start;
  }
  .rec {
    display: grid;
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: var(--rule-hair);
    height: 100%;
    margin: 0;
    background: var(--color-rule);
  }
  .rec__text {
    margin: 0;
    padding: var(--space-2xl);
    background: var(--color-paper-2);
  }
  .rec__text p {
    max-width: 52ch;
    font-size: var(--text-xl);
    line-height: 1.45;
    color: var(--color-ink);
  }
  .rec__by {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: var(--space-2xl) var(--space-xl);
    background: var(--color-paper-2);
  }
  .recs__nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    margin-top: var(--space-lg);
  }
  .recs__hint {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .recs__controls {
    display: flex;
    align-items: center;
    gap: var(--space-md);
  }
  @media (max-width: 60rem) {
    /* A slice of the next card shows, so it reads as something to swipe. */
    .recs__slide {
      flex-basis: 88%;
    }
    /* Cards share the tallest card's height: the quote takes the room, the details sit below it. */
    .rec {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: 1fr auto;
    }
    .rec__text,
    .rec__by {
      padding: var(--space-lg);
    }
    .rec__text p {
      font-size: var(--text-lg);
    }
    .recs__nav {
      flex-direction: column;
      align-items: stretch;
    }
    .recs__controls {
      justify-content: space-between;
    }
  }
</style>
