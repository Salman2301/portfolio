<script lang="ts">
  import { base } from "$app/paths";
  import { formatDate, type PostMeta } from "$lib/blog/parse";

  export let post: PostMeta & { readingMinutes: number };
</script>

<article class="post">
  <a href="{base}/blog/{post.slug}" class="post-link">
    <p class="meta">
      <time datetime={post.date}>{formatDate(post.date)}</time>
      · {post.readingMinutes} min read
      {#if post.originalSource}· first on {post.originalSource}{/if}
    </p>
    <h3 class="title">{post.title}</h3>
    <p class="desc">{post.description}</p>
    <span class="link-arrow">Read →</span>
  </a>
</article>

<style lang="postcss">
  .post-link {
    @apply flex flex-col gap-2 py-6;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .post-link:hover .title {
    color: var(--color-highlight);
  }
  .meta {
    @apply text-xs font-mono;
    opacity: 0.75;
  }
  .title {
    @apply text-white text-xl md:text-2xl font-bold;
    transition: color 0.15s;
  }
  .desc {
    line-height: 1.6;
    max-width: 70ch;
  }
  .link-arrow {
    @apply text-sm;
  }
</style>
