<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../component/global/Seo.svelte";
  import Hero from "../component/section/Hero.svelte";
  import Tool from "../component/section/Tool.svelte";
  import Strengths from "../component/section/Strengths.svelte";
  import Timeline from "../component/section/Timeline.svelte";
  import Portfolio from "../component/card/Portfolio.svelte";
  import ProjectCard from "../component/card/ProjectCard.svelte";
  import PostCard from "../component/card/PostCard.svelte";
  import Contributions from "../component/section/Contributions.svelte";
  import ClientWork from "../component/section/ClientWork.svelte";
  import Recommendations from "../component/section/Recommendations.svelte";
  import type { PageData } from "./$types";
  import { featuredProjects } from "$lib/content/projects";
  import { posts } from "$lib/blog/posts";
  import { BOOK } from "$lib/content/book";
  import { RECOMMENDATIONS } from "$lib/content/recommendations";
  import { personSchema } from "$lib/seo/schema";

  export let data: PageData;

  const [lead, ...others] = featuredProjects();
  const latest = posts.slice(0, 3);
  // Two sizes of the cover; the browser takes the one that fits the screen.
  const coverSet = `${base}${BOOK.coverSmall} 400w, ${base}${BOOK.cover} 800w`;
</script>

<Seo schema={personSchema()} type="profile" />

<Hero />

<section class="section container" id="strengths" aria-labelledby="strengths-title">
  <Strengths />
</section>

<!-- The work: the newest project across the full measure, the rest beside each other. -->
<section class="section container" aria-labelledby="projects-title">
  <div class="head">
    <h2 id="projects-title">Things I’m building</h2>
    <a class="link head__side" href="{base}/projects">All projects</a>
  </div>
  <div class="panels work">
    {#if lead}
      <ProjectCard project={lead} variant="case" showImage />
    {/if}
    {#each others as project}
      <ProjectCard {project} variant="tile" showImage />
    {/each}
  </div>
</section>

<section class="section container" id="tool" aria-labelledby="skills-title">
  <Tool />
</section>

<section class="section container" id="timeline" aria-labelledby="timeline-title">
  <Timeline />
  <div class="readings">
    <Portfolio />
  </div>
  <div class="readings">
    <Contributions contributions={data.contributions} />
  </div>
  <div class="readings">
    <ClientWork />
  </div>
</section>

<!-- What a colleague wrote on LinkedIn, word for word. -->
{#if RECOMMENDATIONS.length}
  <section class="section container" id="recommendations" aria-labelledby="recs-title">
    <Recommendations />
  </section>
{/if}

{#if latest.length}
  <section class="section container" aria-labelledby="blog-title">
    <div class="head">
      <h2 id="blog-title">From the blog</h2>
      <a class="link head__side" href="{base}/blog">All posts</a>
    </div>
    <div class="panels posts" style="--posts: {latest.length}">
      {#each latest as post}
        <PostCard {post} variant="tile" />
      {/each}
    </div>
  </section>
{/if}

<!-- The book, low on the page: a side project, not the pitch. -->
<section class="section container" aria-labelledby="book-title">
  <div class="panels offer">
    <figure class="offer__cover">
      <img
        src="{base}{BOOK.coverSmall}"
        srcset={coverSet}
        sizes="(max-width: 60rem) 40vw, 160px"
        alt="Cover of {BOOK.title}"
        width="400"
        height="640"
        loading="lazy"
      />
    </figure>
    <div class="offer__body">
      <h2 id="book-title">I also wrote a short e-book</h2>
      <p class="offer__blurb">{BOOK.blurb}</p>
      <dl class="offer__facts">
        <div>
          <dt>E-book</dt>
          <dd>{BOOK.title}</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd class="measured cool">{BOOK.price}</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd><span class="measured cool">{BOOK.pages}</span> pages</dd>
        </div>
      </dl>
      <div class="actions">
        <a class="btn" href="{base}/book#sneak-peek">Read the sneak peek</a>
        <a class="btn" href={BOOK.buyUrl} rel="noopener">Buy {BOOK.price} on Gumroad</a>
      </div>
    </div>
  </div>
</section>

<!-- The close: the one thing a hiring visitor came for. -->
<section class="section container" aria-labelledby="resume-title">
  <div class="close">
    <h2 id="resume-title">Hiring, or just curious?</h2>
    <div class="close__side">
      <p class="lead">I’m looking for an AI forward deployed engineer role, putting agentic tools to work with a team and its customers, full-time or contract. My resume has the details.</p>
      <div class="actions">
        <a class="btn btn--primary" href="{base}/resume">View resume</a>
        <a class="btn" href="mailto:admin@salman2301.com">Email me</a>
      </div>
    </div>
  </div>
</section>

<style>
  .work {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .work :global(.project--case) {
    grid-column: 1 / -1;
  }

  /* The book sits low and small: a side project, not the pitch. */
  .offer {
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  }
  .offer__cover {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: var(--space-xl) var(--space-lg);
    background: var(--color-paper-3);
  }
  .offer__cover img {
    width: min(100%, 160px);
    border-radius: var(--radius-chip);
    outline: 1px solid color-mix(in oklab, var(--color-ink) 12%, transparent);
    outline-offset: -1px;
  }
  .offer__body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-md);
    padding: var(--space-xl);
  }
  .offer__body h2 {
    max-width: none;
    font-size: var(--text-xl);
  }
  .offer__blurb {
    max-width: 64ch;
    font-size: var(--text-md);
    line-height: 1.5;
    color: var(--color-ink-2);
  }
  .offer__facts {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-md) var(--space-2xl);
    margin: 0;
    padding-top: var(--space-lg);
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .offer__facts dt {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }
  .offer__facts dd {
    margin: var(--space-2xs) 0 0;
    font-size: var(--text-lg);
    line-height: 1.3;
  }
  .offer__facts .measured {
    font-size: var(--text-lg);
  }

  .readings {
    margin-top: var(--space-3xl);
  }

  .posts {
    grid-template-columns: repeat(var(--posts, 2), minmax(0, 1fr));
  }

  .close {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: end;
    padding-top: var(--space-xl);
    border-top: var(--rule-thick) solid var(--color-ink);
  }
  .close h2 {
    grid-column: 1 / span 7;
    max-width: 12ch;
    font-size: var(--text-display);
    line-height: 1;
  }
  .close__side {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    grid-column: 8 / -1;
  }

  @media (max-width: 60rem) {
    .work,
    .offer,
    .posts {
      grid-template-columns: minmax(0, 1fr);
    }
    .offer__cover {
      padding: var(--space-xl) var(--space-lg);
    }
    .offer__cover img {
      width: min(40%, 140px);
    }
    .offer__body {
      padding: var(--space-lg);
    }
    .readings {
      margin-top: var(--space-2xl);
    }
    .close h2,
    .close__side {
      grid-column: 1 / -1;
    }
  }
</style>
