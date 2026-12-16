<script lang="ts">
  import Seo from "../../component/global/Seo.svelte";
  import ProjectCard from "../../component/card/ProjectCard.svelte";
  import { PROJECTS } from "$lib/content/projects";

  const featured = PROJECTS.filter((p) => p.featured);
  const client = PROJECTS.filter((p) => !p.featured && p.kind === "client");
  const more = PROJECTS.filter((p) => !p.featured && p.kind !== "client");
</script>

<Seo
  title="Projects · Salman"
  description="What Salman builds: vibeboard, CrossFitOS, hookflock, a terminal workspace, client work at MontoCode and open-source experiments."
/>

<div class="container">
  <header class="page-head">
    <p class="eyebrow">Projects</p>
    <h1 class="page-title">Things I've <span class="accent">built</span></h1>
    <p class="lede">
      Products I'm building now, client work, open source and small experiments. Most started because I wanted the
      tool myself.
    </p>
  </header>

  <section aria-labelledby="now">
    <h2 id="now" class="section-title">Building now</h2>
    <div class="grid-featured">
      {#each featured as project}
        <ProjectCard {project} showImage />
      {/each}
    </div>
  </section>

  <section aria-labelledby="client">
    <h2 id="client" class="section-title">Client work at MontoCode</h2>
    <div class="grid-small">
      {#each client as project}
        <ProjectCard {project} />
      {/each}
    </div>
  </section>

  <section aria-labelledby="more" class="last">
    <h2 id="more" class="section-title">Open source and experiments</h2>
    <div class="grid-small">
      {#each more as project}
        <ProjectCard {project} />
      {/each}
    </div>
  </section>
</div>

<style lang="postcss">
  section {
    padding-top: 24px;
    padding-bottom: 24px;
  }
  section.last {
    padding-bottom: 80px;
  }
  .grid-featured {
    @apply grid gap-5 mt-5 md:grid-cols-2;
  }
  .grid-small {
    @apply grid gap-5 mt-5 sm:grid-cols-2 lg:grid-cols-3;
  }
</style>
