<script lang="ts">
  export let content: string = "";
</script>

<h1>{content}</h1>

<style>
  h1 {
    margin: var(--space-md) 0 var(--space-xl);
    font-size: var(--text-3xl);
  }
</style>
