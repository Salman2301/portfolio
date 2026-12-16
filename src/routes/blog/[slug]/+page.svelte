<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../../component/global/Seo.svelte";
  import { formatDate } from "$lib/blog/parse";
  import { postSchema } from "$lib/seo/schema";
  import type { PageData } from "./$types";

  export let data: PageData;
  $: post = data.post;
</script>

<Seo
  title="{post.title} · Salman"
  description={post.description}
  image={post.image}
  imageAlt={post.title}
  type="article"
  canonical={post.canonical}
  publishedTime={post.date}
  schema={postSchema(post)}
/>

<article>
  <header class="container">
    <div class="post-head">
      <a class="link back" href="{base}/blog">All posts</a>
      <h1>{post.title}</h1>
    </div>
  </header>

  <section class="container post-grid" aria-label="The post">
    <!-- The record of the post: who wrote it, when, how long it takes. -->
    <aside class="post-rail" aria-label="About this post">
      <dl>
        <div>
          <dt>Written by</dt>
          <dd class="person">Salman</dd>
        </div>
        <div>
          <dt>Published</dt>
          <dd><time class="measured cool" datetime={post.date}>{formatDate(post.date)}</time></dd>
        </div>
        <div>
          <dt>Reading time</dt>
          <dd><span class="measured cool">{post.readingMinutes}</span> min read</dd>
        </div>
        {#if post.canonical}
          <div>
            <dt>First published on</dt>
            <dd><a class="link" href={post.canonical} rel="noopener">{post.originalSource ?? "another site"}</a></dd>
          </div>
        {/if}
        {#if post.tags.length}
          <div>
            <dt>Tags</dt>
            <dd>{post.tags.join(", ")}</dd>
          </div>
        {/if}
      </dl>
    </aside>

    <div class="post-text">
      <div class="prose">
        {@html data.html}
      </div>

      <footer class="post-foot">
        <p>Thanks for reading. Questions or ideas? <a class="link" href="mailto:admin@salman2301.com">Email me</a>.</p>
        <a class="link" href="{base}/blog">More posts</a>
      </footer>
    </div>
  </section>
</article>

<style>
  .post-head {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-lg);
    padding-top: var(--space-3xl);
    padding-bottom: var(--space-2xl);
    border-bottom: var(--rule-thick) solid var(--color-ink);
  }
  .post-head h1 {
    max-width: 22ch;
    font-size: var(--text-display-s);
  }
  .back {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }

  .post-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: start;
    padding-top: var(--space-xl);
  }
  .post-rail {
    position: sticky;
    top: calc(var(--nav-height) + var(--space-xl));
    grid-column: 1 / span 3;
  }
  .post-rail dl {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    margin: 0;
  }
  .post-rail dt {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }
  .post-rail dd {
    margin: var(--space-2xs) 0 0;
    color: var(--color-ink-2);
  }
  .post-rail dd.person {
    font-weight: 500;
    color: var(--color-accent);
  }
  .post-text {
    grid-column: 4 / span 8;
    min-width: 0;
  }

  .post-foot {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
    max-width: 54ch;
    margin-top: var(--space-2xl);
    padding-top: var(--space-xl);
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .post-foot > .link {
    font-weight: 500;
  }

  @media (max-width: 60rem) {
    .post-head {
      padding-top: var(--space-2xl);
      padding-bottom: var(--space-xl);
    }
    .post-rail,
    .post-text {
      grid-column: 1 / -1;
    }
    .post-rail {
      position: static;
    }
    .post-rail dl {
      flex-direction: row;
      flex-wrap: wrap;
      gap: var(--space-md) var(--space-xl);
    }
  }
</style>
