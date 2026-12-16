<script lang="ts">
  import { base } from "$app/paths";
  import { KIND_LABEL, type Project } from "$lib/content/projects";

  export let project: Project;
  export let showImage = false;

  const href = (h: string) => (h.startsWith("/") ? `${base}${h}` : h);
  const external = (h: string) => !h.startsWith("/");
</script>

<article class="card project" id={project.slug}>
  {#if showImage && project.image}
    <img class="shot" src="{base}{project.image}" alt="Screenshot of {project.name}" loading="lazy" width="1600" height="1000" />
  {/if}
  <div class="body">
    <div class="meta">
      <span class="kind">{KIND_LABEL[project.kind]}</span>
      <span class="year">{project.year}</span>
    </div>
    <h3 class="name">{project.name}</h3>
    <p class="tagline">{project.tagline}</p>
    <p class="desc">{project.description}</p>
    <div class="tags">
      {#each project.tags as tag}<span class="tag">{tag}</span>{/each}
    </div>
    {#if project.links.length}
      <div class="links">
        {#each project.links as link}
          <a class="link-arrow" href={href(link.href)} rel={external(link.href) ? "noopener" : undefined}>
            {link.label}{external(link.href) ? " ↗" : " →"}
          </a>
        {/each}
      </div>
    {/if}
  </div>
</article>

<style lang="postcss">
  .project {
    @apply flex flex-col overflow-hidden;
    transition: border-color 0.15s;
  }
  .project:hover {
    border-color: rgba(245, 119, 70, 0.6);
  }
  .shot {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }
  .body {
    @apply flex flex-col gap-2 p-5 h-full;
  }
  .meta {
    @apply flex justify-between text-xs font-mono uppercase;
    letter-spacing: 0.06em;
  }
  .kind {
    color: var(--color-highlight-1);
  }
  .name {
    @apply text-white text-xl font-bold;
  }
  .tagline {
    @apply text-white;
    opacity: 0.85;
  }
  .desc {
    @apply text-sm;
    line-height: 1.6;
  }
  .tags {
    @apply flex flex-wrap gap-2 mt-1;
  }
  .links {
    @apply flex flex-wrap gap-4 mt-auto pt-3 text-sm;
  }
</style>
