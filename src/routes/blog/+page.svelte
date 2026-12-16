<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import PostCard from "../../component/card/PostCard.svelte";
  import { posts } from "$lib/blog/posts";
</script>

<Seo title="Blog · Salman" description="Posts by Salman on building software, developer tools and the things in between." />

<div class="container narrow">
  <header class="page-head">
    <p class="eyebrow">Blog</p>
    <h1 class="page-title">Notes from <span class="accent">building</span></h1>
    <p class="lede">
      What I'm making, why, and what I learned along the way.
      <a class="link-arrow" href="{base}/rss.xml">Subscribe by RSS</a>.
    </p>
  </header>

  <div class="list">
    {#each posts as post}
      <PostCard {post} />
    {/each}
  </div>
</div>

<style lang="postcss">
  .narrow {
    max-width: 860px;
  }
  .list {
    padding-bottom: 80px;
  }
</style>
