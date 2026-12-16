<script lang="ts">
  import { dragscroll } from "$lib/action/dragscroll";

  export let tags: string[] = [];
</script>

<ul class="tags" use:dragscroll>
  {#each tags as currTag}
    <li>{currTag}</li>
  {/each}
</ul>

<style>
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2xs) var(--space-md);
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
</style>
