<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import { BOOK, SNEAK_PEEK, chapterEntry, splitBlurb } from "$lib/content/book";
  import { bookSchema } from "$lib/seo/schema";

  const { story, promise } = splitBlurb(BOOK.blurb);
  const chapters = BOOK.contents.map(chapterEntry);
</script>

<Seo
  title="{BOOK.title}: {BOOK.subtitle} · an e-book by Salman"
  description="{BOOK.blurb} {BOOK.pages} pages, PDF + EPUB, {BOOK.price}. Read the introduction and the opening of chapter 1 free."
  image={BOOK.ogImage}
  imageAlt="{BOOK.title} by Salman"
  type="book"
  schema={bookSchema()}
/>

<!-- The counter: the book on one side, its price and the way to buy it on the other. -->
<section class="container counter-wrap" aria-labelledby="book-name">
  <div class="panels counter">
    <figure class="counter__cover">
      <img src="{base}{BOOK.cover}" alt="Cover of {BOOK.title} by {BOOK.author}" width="800" height="1280" />
    </figure>
    <div class="counter__copy">
      <div class="counter__words">
        <h1 id="book-name">{BOOK.title}</h1>
        <p class="lead">{BOOK.subtitle}</p>
      </div>
      <div class="buy">
        <div class="buy__offer">
          <p class="buy__price">{BOOK.price}</p>
          <dl class="facts">
            <dt>Length</dt>
            <dd>{BOOK.pages} pages</dd>
            <dt>Formats</dt>
            <dd>{BOOK.formats.join(" + ")}</dd>
            <dt>Included</dt>
            <dd>30-day first crab plan</dd>
            <dt>Author</dt>
            <dd class="person">{BOOK.author}</dd>
          </dl>
        </div>
        <div class="actions">
          <a class="btn btn--primary" href={BOOK.buyUrl} rel="noopener">Buy for {BOOK.price}</a>
          <a class="btn" href="#sneak-peek">Read the sneak peek</a>
        </div>
        <p class="buy__terms">Sold on Gumroad. Instant download, DRM-free PDF and EPUB.</p>
      </div>
    </div>
  </div>
</section>

<section class="container section statement" aria-label="What the book is about">
  <p class="statement__story">{story}</p>
  {#if promise}
    <p class="statement__promise">{promise}</p>
  {/if}
</section>

<section class="container section inside" aria-labelledby="inside">
  <h2 id="inside">What’s inside</h2>
  <ol class="rows chapters" role="list">
    {#each chapters as chapter}
      <li>
        <span class="chapters__number measured cool">{chapter.number}</span>
        <span class="chapters__title">{chapter.title}</span>
      </li>
    {/each}
  </ol>
</section>

<section class="container section" id="sneak-peek" aria-labelledby="peek-title">
  <div class="head">
    <h2 id="peek-title">The first pages</h2>
    <p class="head__lead muted">
      The introduction and the opening of chapter 1, free to read, as they appear in the book.
    </p>
  </div>
  <div class="peek">
    <!-- The excerpt sits on a light sheet, the one place the site turns to paper. -->
    <article class="sheet">
      {#each SNEAK_PEEK as section}
        <h3>{section.heading}</h3>
        {#each section.paragraphs as paragraph}
          <p>{paragraph}</p>
        {/each}
      {/each}
      <p class="sheet__end">…</p>
    </article>
    <aside class="peek__buy">
      <p>
        The book goes on with where the crab story comes from, real stories of lottery winners and athletes who
        got pulled back, and a step-by-step way to find, list and tackle your own crabs.
      </p>
      <a class="btn btn--primary" href={BOOK.buyUrl} rel="noopener">Keep reading: {BOOK.price}</a>
    </aside>
  </div>
</section>

<style>
  .counter-wrap {
    padding-top: var(--space-2xl);
  }
  .counter {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
  .counter__cover {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: var(--space-xl);
    background: var(--color-paper-3);
  }
  .counter__cover img {
    width: min(100%, 320px);
    border-radius: var(--radius-chip);
    outline: 1px solid color-mix(in oklab, var(--color-ink) 12%, transparent);
    outline-offset: -1px;
  }
  .counter__copy {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--space-xl);
    padding: var(--space-2xl);
  }
  .counter__words {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }
  .counter__words h1 {
    max-width: 10ch;
  }

  .buy {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    padding-top: var(--space-lg);
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .buy__offer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-lg) var(--space-2xl);
  }
  /* The price is the offer, so it is set as the largest reading on the page. */
  .buy__price {
    font-size: var(--text-display);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    letter-spacing: var(--tracking-display);
    color: var(--color-ink);
  }
  .buy__terms {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }

  .statement {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-lg);
    align-items: end;
  }
  .statement__story {
    grid-column: 1 / span 8;
    max-width: 24ch;
    font-size: var(--text-section);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: var(--tracking-display);
    text-wrap: balance;
    color: var(--color-ink);
  }
  .statement__promise {
    grid-column: 9 / -1;
    font-size: var(--text-lead);
    line-height: 1.45;
    color: var(--color-ink-2);
  }

  .inside {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: start;
  }
  .inside h2 {
    position: sticky;
    top: calc(var(--nav-height) + var(--space-xl));
    grid-column: 1 / span 4;
  }
  .chapters {
    grid-column: 5 / -1;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .chapters li {
    display: grid;
    grid-template-columns: var(--space-xl) minmax(0, 1fr);
    column-gap: var(--space-md);
    align-items: baseline;
    padding-block: var(--space-md);
  }
  .chapters__number {
    font-size: var(--text-md);
  }
  .chapters__title {
    font-size: var(--text-lead);
    line-height: 1.35;
    color: var(--color-ink);
  }

  .peek {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: start;
  }
  .sheet {
    grid-column: 1 / span 8;
    padding: var(--space-2xl);
    border-radius: var(--radius-card);
    background: var(--color-sheet);
    color: var(--color-sheet-ink);
    font-size: 1.125rem;
    line-height: 1.75;
  }
  .sheet h3 {
    margin-top: var(--space-xl);
    margin-bottom: var(--space-md);
    font-size: var(--text-xl);
    color: var(--color-sheet-ink);
  }
  .sheet h3:first-child {
    margin-top: 0;
  }
  .sheet p {
    max-width: 56ch;
  }
  .sheet p + p {
    margin-top: var(--space-md);
  }
  .sheet .sheet__end {
    color: var(--color-sheet-muted);
  }
  .sheet ::selection {
    background: color-mix(in oklab, var(--color-accent) 45%, transparent);
  }
  .peek__buy {
    position: sticky;
    top: calc(var(--nav-height) + var(--space-xl));
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-lg);
    grid-column: 9 / -1;
    color: var(--color-ink-2);
  }

  @media (max-width: 60rem) {
    .counter-wrap {
      padding-top: var(--space-lg);
    }
    .counter {
      grid-template-columns: minmax(0, 1fr);
    }
    .counter__cover {
      padding: var(--space-lg);
    }
    .counter__cover img {
      width: min(52%, 220px);
    }
    .counter__copy {
      gap: var(--space-lg);
      padding: var(--space-lg);
    }
    .statement__story,
    .statement__promise,
    .inside h2,
    .chapters,
    .sheet,
    .peek__buy {
      grid-column: 1 / -1;
    }
    .inside h2,
    .peek__buy {
      position: static;
    }
    .sheet {
      padding: var(--space-lg);
      font-size: 1.0625rem;
    }
  }
</style>
