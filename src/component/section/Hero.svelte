<script lang="ts">
  import { onMount } from "svelte";
  import { base } from "$app/paths";
  import Follow from "../social/Follow.svelte";
  import { SITE } from "$lib/site";
  import { BOOK } from "$lib/content/book";

  let nameMatrix = "Salman";
  let animationInterval: ReturnType<typeof setInterval>;

  onMount(() => {
    animate();
    return () => clearInterval(animationInterval);
  });

  function animate() {
    const targetName = "Salman";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let currentIndex = 0;
    clearInterval(animationInterval);
    animationInterval = setInterval(() => {
      if (currentIndex < targetName.length) {
        let randomChars = "";
        for (let i = currentIndex; i < targetName.length; i++) {
          randomChars += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        nameMatrix = targetName.slice(0, currentIndex) + randomChars;
        currentIndex++;
      } else {
        nameMatrix = targetName;
        clearInterval(animationInterval);
      }
    }, 50);
  }
</script>

<section class="section-hero container">
  <div class="intro">
    <p class="eyebrow">Full-stack engineer · Author</p>
    <h1 class="heading">
      I'm
      <button class="name-matrix" on:click={animate} aria-label="Salman">{nameMatrix}</button>
    </h1>
    <p class="tagline">
      I build SaaS products and developer tools, and lately I wrote a book.
      {SITE.role} at <a href={SITE.companyLink} rel="noopener">{SITE.company}</a>, freelancing since 2018.
    </p>
    <div class="ctas">
      <a class="btn btn-primary" href="{base}/projects">See my projects</a>
      <a class="btn btn-ghost" href="{base}/book">Read the book's first pages</a>
    </div>
    <div class="follow">
      <Follow />
    </div>
  </div>

  <div class="spotlight">
    <a class="spot spot-book" href="{base}/book">
      <img src="{base}{BOOK.coverSmall}" alt="Cover of {BOOK.title}" width="400" height="640" />
      <span class="spot-body">
        <span class="spot-kicker">New e-book</span>
        <span class="spot-title">{BOOK.title}</span>
        <span class="spot-text">{BOOK.subtitle}</span>
        <span class="link-arrow">Read a free sneak peek →</span>
      </span>
    </a>
    <a class="spot spot-vb" href="{base}/blog/vibeboard">
      <span class="spot-kicker">New open-source project</span>
      <span class="spot-title mono">vibeboard</span>
      <span class="spot-text">Every screen of your app on one board, tied to git. Comments become agent tasks.</span>
      <span class="link-arrow">How it works →</span>
    </a>
  </div>
</section>

<style lang="postcss">
  .section-hero {
    @apply grid gap-12 items-center;
    padding-top: 56px;
    padding-bottom: 64px;
  }
  @media (min-width: 900px) {
    .section-hero {
      grid-template-columns: 1.15fr 1fr;
      padding-top: 120px;
      padding-bottom: 96px;
    }
  }
  .heading {
    @apply text-white font-bold;
    font-size: clamp(2.5rem, 8vw, 4rem);
    line-height: 1.05;
    margin-top: 12px;
  }
  .name-matrix {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    letter-spacing: 2px;
    border-bottom: 3px solid var(--color-highlight-1);
    display: inline-block;
    /* fixed width so the scramble never shifts the line; 6 chars of mono */
    width: 6.6ch;
    text-align: left;
    color: inherit;
    cursor: pointer;
  }
  .tagline {
    @apply text-lg md:text-xl;
    line-height: 1.6;
    margin-top: 20px;
    max-width: 46ch;
  }
  .tagline a {
    color: var(--color-highlight);
    font-weight: 700;
  }
  .ctas {
    @apply flex flex-wrap gap-3;
    margin-top: 28px;
  }
  .follow {
    margin-top: 28px;
  }
  .follow :global(.social) {
    @apply justify-start;
  }
  .follow :global(p) {
    @apply text-left;
  }

  .spotlight {
    @apply flex flex-col gap-4;
  }
  .spot {
    @apply flex flex-col gap-2 rounded-xl p-5;
    background: var(--color-secondary-1);
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: border-color 0.15s, transform 0.15s;
  }
  .spot:hover {
    border-color: var(--color-highlight-1);
    transform: translateY(-2px);
  }
  .spot-book {
    @apply flex-row gap-5 items-center;
    background: linear-gradient(135deg, #0d2a36, #0a1a22);
  }
  .spot-book img {
    width: 110px;
    height: auto;
    border-radius: 4px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    flex: 0 0 auto;
  }
  .spot-body {
    @apply flex flex-col gap-2;
  }
  .spot-kicker {
    @apply text-xs uppercase font-mono;
    letter-spacing: 0.08em;
    color: var(--color-highlight-1);
  }
  .spot-title {
    @apply text-white text-xl font-bold;
  }
  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .spot-text {
    @apply text-sm;
    line-height: 1.5;
  }
</style>
