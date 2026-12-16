<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import PostCard from "../../component/card/PostCard.svelte";
  import { posts } from "$lib/blog/posts";

  const [newest, ...earlier] = posts;
</script>

<Seo title="Blog · Salman" description="Posts by Salman on building software, developer tools and the things in between." />

<header class="container page-head">
  <h1>Notes from building</h1>
  <div class="page-head__side">
    <p class="lead">What I’m making, why, and what I learned along the way.</p>
    <a class="link" href="{base}/rss.xml">Subscribe by RSS</a>
  </div>
</header>

{#if newest}
  <section class="container" aria-label="Newest post">
    <div class="panels newest">
      <PostCard post={newest} variant="lead" level={2} eager />
    </div>
  </section>
{/if}

{#if earlier.length}
  <section class="container section--s" aria-labelledby="earlier">
    <div class="head">
      <h2 id="earlier">Earlier posts</h2>
    </div>
    <div class="rows">
      {#each earlier as post}
        <PostCard {post} variant="row" />
      {/each}
    </div>
  </section>
{/if}

<style>
  .page-head {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-lg);
    align-items: end;
    padding-top: var(--space-3xl);
    padding-bottom: var(--space-3xl);
  }
  .page-head h1 {
    grid-column: 1 / span 7;
  }
  .page-head__side {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
    grid-column: 8 / -1;
  }
  .page-head__side .link {
    font-weight: 500;
  }

  @media (max-width: 60rem) {
    .page-head {
      padding-top: var(--space-2xl);
      padding-bottom: var(--space-xl);
    }
    .page-head h1,
    .page-head__side {
      grid-column: 1 / -1;
    }
  }
</style>
