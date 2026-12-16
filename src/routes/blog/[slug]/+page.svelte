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

<article class="container narrow">
  <header class="page-head">
    <a class="back" href="{base}/blog">← All posts</a>
    <h1 class="page-title post-title">{post.title}</h1>
    <p class="meta">
      By Salman · <time datetime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
    </p>
    {#if post.canonical}
      <p class="origin">
        First published on <a href={post.canonical} rel="noopener">{post.originalSource ?? "another site"}</a>.
      </p>
    {/if}
    {#if post.tags.length}
      <div class="tags">
        {#each post.tags as tag}<span class="tag">{tag}</span>{/each}
      </div>
    {/if}
  </header>

  <div class="prose">
    {@html data.html}
  </div>

  <footer class="post-foot">
    <p>Thanks for reading. Questions or ideas? <a href="mailto:admin@salman2301.com">Email me</a>.</p>
    <a class="link-arrow" href="{base}/blog">← More posts</a>
  </footer>
</article>

<style lang="postcss">
  .narrow {
    max-width: 820px;
  }
  .back {
    @apply text-sm;
    color: var(--color-highlight);
  }
  .post-title {
    margin-top: 16px;
  }
  .meta {
    @apply text-sm font-mono mt-4;
    opacity: 0.8;
  }
  .origin {
    @apply text-sm mt-2;
  }
  .origin a {
    color: var(--color-highlight);
    text-decoration: underline;
  }
  .tags {
    @apply flex flex-wrap gap-2 mt-4;
  }
  .post-foot {
    @apply flex flex-col gap-4 mt-16 pt-8;
    padding-bottom: 80px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
  .post-foot a {
    color: var(--color-highlight);
  }
</style>
