<script lang="ts">
  import { RECOMMENDATIONS, SOURCE_URLS } from "$lib/content/recommendations";
  import { formatDate } from "$lib/blog/parse";
  import { curlApostrophes } from "$lib/format";

  let index = 0;
  $: rec = RECOMMENDATIONS[index];
  const go = (step: number) => (index = (index + step + RECOMMENDATIONS.length) % RECOMMENDATIONS.length);
</script>

{#if rec}
  <div class="head">
    <h2 id="recs-title">Recommendations</h2>
    <a class="link head__side" href={SOURCE_URLS[rec.source]} rel="noopener">See them on {rec.source}</a>
  </div>
  <!-- One recommendation at a time; the controls appear once there is more than one. -->
  <div class="panels recs" role="group" aria-roledescription="slideshow" aria-label="Recommendations">
    {#key index}
      <figure class="rec" aria-live="polite">
        <blockquote class="rec__text">
          <p>{curlApostrophes(rec.text)}</p>
        </blockquote>
        <figcaption class="rec__by">
          <dl class="facts">
            <dt>From</dt>
            <dd class="person">{rec.name}</dd>
            <dt>Role</dt>
            <dd>{rec.headline}</dd>
            <dt>Worked together</dt>
            <dd>{rec.relation}</dd>
            <dt>On</dt>
            <dd>{rec.source}</dd>
            <dt>Written</dt>
            <dd><time class="measured cool" datetime={rec.date}>{formatDate(rec.date)}</time></dd>
          </dl>
          {#if RECOMMENDATIONS.length > 1}
            <div class="rec__nav">
              <button class="btn" type="button" on:click={() => go(-1)} aria-label="Previous recommendation">Previous</button>
              <p class="measured cool">{index + 1} of {RECOMMENDATIONS.length}</p>
              <button class="btn" type="button" on:click={() => go(1)} aria-label="Next recommendation">Next</button>
            </div>
          {/if}
        </figcaption>
      </figure>
    {/key}
  </div>
{/if}

<style>
  .rec {
    display: grid;
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: var(--rule-hair);
    margin: 0;
    background: var(--color-rule);
    animation: rec-in var(--dur-long) var(--ease-out);
  }
  @keyframes rec-in {
    from { opacity: 0; transform: translateY(6px); }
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
    gap: var(--space-xl);
    padding: var(--space-2xl) var(--space-xl);
    background: var(--color-paper-2);
  }
  .rec__nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
  }
  @media (max-width: 60rem) {
    .rec {
      grid-template-columns: minmax(0, 1fr);
    }
    .rec__text,
    .rec__by {
      padding: var(--space-lg);
    }
    .rec__text p {
      font-size: var(--text-lg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .rec {
      animation: none;
    }
  }
</style>
