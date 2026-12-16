<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import { BOOK, SNEAK_PEEK } from "$lib/content/book";
  import { bookSchema } from "$lib/seo/schema";
</script>

<Seo
  title="{BOOK.title}: {BOOK.subtitle} · an e-book by Salman"
  description="{BOOK.blurb} {BOOK.pages} pages, PDF + EPUB, {BOOK.price}. Read the introduction and the opening of chapter 1 free."
  image={BOOK.ogImage}
  imageAlt="{BOOK.title} by Salman"
  type="book"
  schema={bookSchema()}
/>

<div class="book-page">
  <section class="hero">
    <div class="container hero-inner">
      <img class="cover" src="{base}{BOOK.cover}" alt="Cover of {BOOK.title} by {BOOK.author}" width="800" height="1280" />
      <div class="copy">
        <p class="eyebrow">E-book by {BOOK.author}</p>
        <h1 class="title">{BOOK.title}</h1>
        <p class="subtitle">{BOOK.subtitle}</p>
        <p class="blurb">{BOOK.blurb}</p>
        <ul class="facts" aria-label="Book details">
          <li>{BOOK.pages} pages</li>
          <li>{BOOK.formats.join(" + ")}</li>
          <li>30-day first crab plan</li>
        </ul>
        <div class="ctas">
          <a class="btn btn-primary buy" href={BOOK.buyUrl} rel="noopener">Buy for {BOOK.price}</a>
          <a class="btn btn-ghost light" href="#sneak-peek">Read the sneak peek</a>
        </div>
        <p class="small">Sold on Gumroad. Instant download, DRM-free PDF and EPUB.</p>
      </div>
    </div>
  </section>

  <section class="container inside" aria-labelledby="inside">
    <h2 id="inside" class="section-title">What's inside</h2>
    <ol class="toc">
      {#each BOOK.contents as chapter}<li>{chapter}</li>{/each}
    </ol>
  </section>

  <section class="peek" id="sneak-peek" aria-labelledby="peek-title">
    <div class="container peek-inner">
      <p class="eyebrow">Free sneak peek</p>
      <h2 id="peek-title" class="section-title">The first pages</h2>
      <p class="note">The introduction and the opening of chapter 1, as they appear in the book.</p>
      <article class="paper">
        {#each SNEAK_PEEK as section}
          <h3>{section.heading}</h3>
          {#each section.paragraphs as paragraph}
            <p>{paragraph}</p>
          {/each}
        {/each}
        <p class="fade-out">…</p>
      </article>
      <div class="peek-end">
        <p>
          The book goes on with where the crab story comes from, real stories of lottery winners and athletes who
          got pulled back, and a step-by-step way to find, list and tackle your own crabs.
        </p>
        <a class="btn btn-primary" href={BOOK.buyUrl} rel="noopener">Keep reading: {BOOK.price}</a>
      </div>
    </div>
  </section>
</div>

<style lang="postcss">
  .book-page div {
    background: transparent;
  }
  .hero {
    background: radial-gradient(ellipse at 25% 40%, #0f3a4a 0%, #0a1c25 55%, #07131a 100%);
  }
  .hero-inner {
    @apply flex flex-col md:flex-row items-center gap-10 md:gap-16;
    padding-top: 48px;
    padding-bottom: 64px;
  }
  @media (min-width: 768px) {
    .hero-inner {
      padding-top: 120px;
      padding-bottom: 88px;
    }
  }
  .cover {
    width: min(260px, 70vw);
    height: auto;
    border-radius: 4px;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
    flex: 0 0 auto;
  }
  @media (min-width: 768px) {
    .cover {
      width: 320px;
    }
  }
  .title {
    color: #f4ead9;
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    font-weight: 700;
    line-height: 1.05;
    margin-top: 8px;
  }
  .subtitle {
    color: #e8412e;
    font-size: 1.25rem;
    font-weight: 500;
    margin-top: 8px;
  }
  .blurb {
    color: #d9d2c4;
    line-height: 1.7;
    margin-top: 20px;
    max-width: 58ch;
  }
  .facts {
    @apply flex flex-wrap gap-2 mt-6;
  }
  .facts li {
    color: #f4ead9;
    border: 1px solid rgba(244, 234, 217, 0.35);
    border-radius: 999px;
    padding: 4px 14px;
    font-size: 0.9rem;
  }
  .ctas {
    @apply flex flex-wrap gap-3 mt-8;
  }
  .buy {
    background: #e8412e;
  }
  .buy:hover {
    background: #c7321f;
  }
  .light {
    color: #f4ead9;
    border-color: rgba(244, 234, 217, 0.4);
  }
  .small {
    @apply text-xs mt-3;
    color: #b9b2a5;
  }
  .inside {
    padding-top: 56px;
    padding-bottom: 40px;
  }
  .toc {
    @apply mt-5 grid gap-2 md:grid-cols-2;
    counter-reset: none;
  }
  .toc li {
    @apply rounded-md px-4 py-3;
    background: var(--color-secondary-1);
  }
  .peek {
    padding-top: 40px;
    padding-bottom: 88px;
  }
  .peek-inner {
    max-width: 820px;
  }
  .note {
    @apply text-sm mt-2;
  }
  .book-page .paper {
    margin-top: 24px;
    background: #f4ead9;
    color: #2a2622;
    border-radius: 8px;
    padding: 28px 22px;
    font-family: Lora, Georgia, serif;
    font-size: 1.0625rem;
    line-height: 1.8;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  }
  @media (min-width: 768px) {
    .book-page .paper {
      padding: 48px 56px;
    }
  }
  .paper h3 {
    font-family: Roboto, sans-serif;
    font-weight: 700;
    font-size: 1.4rem;
    color: #111;
    margin-top: 1.6em;
    margin-bottom: 0.6em;
  }
  .paper h3:first-child {
    margin-top: 0;
  }
  .paper p + p {
    margin-top: 0.9em;
  }
  .fade-out {
    text-align: center;
    color: #8a8176;
  }
  .peek-end {
    @apply flex flex-col items-start gap-4 mt-8;
  }
  .peek-end p {
    line-height: 1.7;
    max-width: 62ch;
  }
</style>
