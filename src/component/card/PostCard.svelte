<script lang="ts">
  import { base } from "$app/paths";
  import { formatDate, type PostMeta } from "$lib/blog/parse";

  export let post: PostMeta & { readingMinutes: number };
  /**
   * lead: the picture beside the words. tile: the picture over them.
   * row: one line of a list, the picture small at its end.
   */
  export let variant: "lead" | "tile" | "row" = "tile";
  /** The heading level the title takes on its page. */
  export let level: 2 | 3 = 3;
  /** True for a picture that is on screen when the page opens. */
  export let eager = false;

  $: src = post.image ? (post.image.startsWith("/") ? `${base}${post.image}` : post.image) : undefined;
  $: [imageWidth, imageHeight] = post.imageSize ?? [1600, 1000];
</script>

<article class="post post--{variant}">
  {#if src}
    <figure class="shot post__shot" data-slot="post-{post.slug}" data-kind="product" data-alt="The picture of {post.title}">
      <img
        {src}
        alt={post.imageAlt ?? ""}
        width={imageWidth}
        height={imageHeight}
        loading={eager ? "eager" : "lazy"}
      />
    </figure>
  {/if}
  <div class="post__body">
    <p class="post__meta">
      <time class="measured cool" datetime={post.date}>{formatDate(post.date)}</time>
      <span>{post.readingMinutes} min read</span>
      {#if post.originalSource}<span>First on {post.originalSource}</span>{/if}
    </p>
    {#if level === 2}
      <h2 class="post__title"><a class="post__link" href="{base}/blog/{post.slug}">{post.title}</a></h2>
    {:else}
      <h3 class="post__title"><a class="post__link" href="{base}/blog/{post.slug}">{post.title}</a></h3>
    {/if}
    <p class="post__desc">{post.description}</p>
  </div>
</article>

<style>
  .post {
    position: relative;
    min-width: 0;
  }
  .post__shot {
    aspect-ratio: 16 / 10;
  }
  .post__shot > img {
    object-position: 0 0;
  }
  .post__body {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-xl);
  }
  .post__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--space-2xs) var(--space-lg);
    max-width: none;
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .post__title {
    max-width: 26ch;
    font-size: var(--text-2xl);
    line-height: 1.12;
  }
  .post__desc {
    max-width: 58ch;
    color: var(--color-muted);
  }
  /* The title is the link; it reaches over the whole card. */
  .post__link {
    text-decoration: none;
  }
  .post__link::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: var(--z-base);
  }
  .post__link:hover {
    text-decoration: underline;
    text-decoration-color: var(--color-rule-2);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.14em;
  }
  .post__link:focus-visible {
    outline: none;
  }
  .post__link:focus-visible::after {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }

  /* tile: the picture over the words */
  .post--tile {
    display: flex;
    flex-direction: column;
  }
  .post--tile .post__shot {
    border-bottom: var(--rule-hair) solid var(--color-rule);
  }

  /* lead: the picture beside the words */
  .post--lead {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
  .post--lead .post__shot {
    height: 100%;
    min-height: 440px;
    aspect-ratio: auto;
    border-right: var(--rule-hair) solid var(--color-rule);
  }
  .post--lead .post__body {
    justify-content: flex-end;
  }
  .post--lead .post__title {
    font-size: var(--text-3xl);
    line-height: 1.08;
  }

  /* row: one line of a list */
  .post--row {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    align-items: center;
    padding-block: var(--space-xl);
  }
  .post--row .post__shot {
    grid-column: 10 / -1;
    grid-row: 1;
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
  }
  .post--row .post__body {
    grid-column: 1 / span 8;
    grid-row: 1;
    padding: 0;
  }

  @media (max-width: 60rem) {
    .post__body {
      padding: var(--space-lg);
    }
    .post__title,
    .post--lead .post__title {
      font-size: var(--text-xl);
    }
    .post--lead {
      grid-template-columns: minmax(0, 1fr);
    }
    .post--lead .post__shot {
      min-height: 0;
      aspect-ratio: 16 / 10;
      border-right: 0;
      border-bottom: var(--rule-hair) solid var(--color-rule);
    }
    .post--row {
      row-gap: var(--space-lg);
      padding-block: var(--space-lg);
    }
    .post--row .post__shot,
    .post--row .post__body {
      grid-column: 1 / -1;
      grid-row: auto;
    }
  }
</style>
