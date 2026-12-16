<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../component/global/Seo.svelte";
  import Hero from "../component/section/Hero.svelte";
  import Tool from "../component/section/Tool.svelte";
  import Timeline from "../component/section/Timeline.svelte";
  import Portfolio from "../component/card/Portfolio.svelte";
  import ProjectCard from "../component/card/ProjectCard.svelte";
  import PostCard from "../component/card/PostCard.svelte";
  import { featuredProjects } from "$lib/content/projects";
  import { posts } from "$lib/blog/posts";
  import { BOOK } from "$lib/content/book";
  import { personSchema } from "$lib/seo/schema";

  const featured = featuredProjects();
  const latest = posts.slice(0, 3);
</script>

<Seo schema={personSchema()} type="profile" />

<Hero />

<section class="container block-section" aria-labelledby="projects-title">
  <div class="section-head">
    <h2 id="projects-title" class="section-title">Things I'm building</h2>
    <a class="link-arrow" href="{base}/projects">All projects →</a>
  </div>
  <div class="grid-projects">
    {#each featured as project}
      <ProjectCard {project} />
    {/each}
  </div>
</section>

<section class="book-band" aria-labelledby="book-title">
  <div class="container book-inner">
    <img src="{base}{BOOK.coverSmall}" alt="Cover of {BOOK.title}" width="400" height="640" loading="lazy" />
    <div class="book-copy">
      <p class="eyebrow">E-book · {BOOK.price}</p>
      <h2 id="book-title" class="book-heading">Do you end up where you started… <span>again?</span></h2>
      <p class="book-text">{BOOK.blurb}</p>
      <div class="ctas">
        <a class="btn btn-primary" href={BOOK.buyUrl} rel="noopener">Buy {BOOK.price} on Gumroad</a>
        <a class="btn btn-ghost light" href="{base}/book#sneak-peek">Read the sneak peek</a>
      </div>
    </div>
  </div>
</section>

{#if latest.length}
  <section class="container block-section" aria-labelledby="blog-title">
    <div class="section-head">
      <h2 id="blog-title" class="section-title">From the blog</h2>
      <a class="link-arrow" href="{base}/blog">All posts →</a>
    </div>
    {#each latest as post}
      <PostCard {post} />
    {/each}
  </section>
{/if}

<div id="timeline">
  <Timeline />
</div>
<Portfolio />
<div id="tool">
  <Tool />
</div>

<section class="container resume-cta" aria-labelledby="resume-title">
  <h2 id="resume-title" class="section-title">Hiring, or just curious?</h2>
  <p class="lede">My resume has the details: what I worked on, where, and with what.</p>
  <div class="ctas center">
    <a class="btn btn-primary" href="{base}/resume">View resume</a>
    <a class="btn btn-ghost" href="mailto:admin@salman2301.com">Email me</a>
  </div>
</section>

<style lang="postcss">
  .block-section {
    padding-top: 48px;
    padding-bottom: 48px;
  }
  .section-head {
    @apply flex items-baseline justify-between gap-4 mb-6;
  }
  .grid-projects {
    @apply grid gap-5 sm:grid-cols-2;
  }
  .book-band {
    background: radial-gradient(ellipse at 20% 50%, #0f3a4a 0%, #0a1c25 55%, #07131a 100%);
    margin: 48px 0;
  }
  .book-band div {
    background: transparent;
  }
  .book-inner {
    @apply flex flex-col md:flex-row items-center gap-10;
    padding-top: 56px;
    padding-bottom: 56px;
  }
  .book-inner img {
    width: 200px;
    height: auto;
    border-radius: 4px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
    flex: 0 0 auto;
  }
  .book-heading {
    color: #f4ead9;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 700;
    line-height: 1.15;
    margin-top: 8px;
  }
  .book-heading span {
    color: #e8412e;
  }
  .book-text {
    color: #d9d2c4;
    line-height: 1.65;
    margin-top: 16px;
    max-width: 60ch;
  }
  .ctas {
    @apply flex flex-wrap gap-3 mt-6;
  }
  .ctas.center {
    @apply justify-center;
  }
  .light {
    color: #f4ead9;
    border-color: rgba(244, 234, 217, 0.4);
  }
  .resume-cta {
    @apply text-center flex flex-col items-center;
    padding-top: 64px;
    padding-bottom: 80px;
  }
</style>
