<script lang="ts">
  import { base } from "$app/paths";
  import { onMount } from "svelte";
  import { KIND_LABEL, type Project } from "$lib/content/projects";

  export let project: Project;
  export let showImage = false;
  /**
   * case: the picture across the top, the notes in three columns under it.
   * lead: the picture beside the notes. tile: the picture over the notes.
   * row: one line of a list, no picture.
   */
  export let variant: "case" | "lead" | "tile" | "row" = "tile";
  /** True for a picture that is on screen when the page opens. */
  export let eager = false;
  /** False when the same project shows twice on a page, so only one carries its anchor id. */
  export let anchor = true;

  let clip: HTMLVideoElement | undefined;
  // The clip plays only for people who have not asked for less motion; the picture under it is the poster.
  onMount(() => {
    if (!clip || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clip.play().catch(() => {});
  });

  const href = (h: string) => (h.startsWith("/") ? `${base}${h}` : h);
  const external = (h: string) => !h.startsWith("/");

  $: isYear = /^\d{4}$/.test(project.year);
  $: [imageWidth, imageHeight] = project.imageSize ?? [1600, 1000];
  // The repo behind a project without a picture, shown as the command that fetches it.
  $: repo = project.links.map((l) => /^https:\/\/github\.com\/([^/]+\/[^/?#]+)/.exec(l.href)?.[1]).find(Boolean);
</script>

<article class="project project--{variant}" class:project--pictured={variant === "row" && showImage} id={anchor ? project.slug : undefined}>
  {#if variant === "row"}
    {#if showImage}
      {#if project.image}
        <figure class="shot project__thumb" data-slot={project.slug} data-kind="product">
          <img src="{base}{project.image}" alt={project.imageAlt ?? `Screenshot of ${project.name}`} width={imageWidth} height={imageHeight} loading="lazy" />
        </figure>
      {:else}
        <div class="project__thumb project__code" aria-hidden="true">
          <p><span class="cool">$</span> git clone</p>
          <p class="muted">github.com/</p>
          <p class="project__repo">{repo ?? `Salman2301/${project.slug}`}</p>
          <p class="muted"># {project.tags.join(", ")}</p>
        </div>
      {/if}
    {/if}
    <p class="project__when" class:measured={isYear} class:cool={isYear}>{project.year}</p>
    <div class="project__title">
      <h3>{project.name}</h3>
      <p class="project__tagline">{project.tagline}</p>
      {#if project.award}
        <p class="project__award"><a class="link" href={project.award.href} rel="noopener">{project.award.label}</a></p>
      {/if}
    </div>
    <div class="project__notes">
      <p class="project__desc">{project.description}</p>
      <p class="project__stack">{project.tags.join(", ")}</p>
    </div>
    {#if project.links.length}
      <p class="project__links">
        {#each project.links as link}
          <a class="link" href={href(link.href)} rel={external(link.href) ? "noopener" : undefined}>{link.label}</a>
        {/each}
      </p>
    {/if}
  {:else}
    {#if showImage && project.apps}
      <!-- A family of apps: each one on the board, its name linking to its own listing. -->
      <ul class="apps" role="list" aria-label="The apps">
        {#each project.apps as app}
          <li class="app">
            <img src="{base}{app.icon}" alt="" width="40" height="40" loading="lazy" />
            <a class="app__name" href={app.href} rel="noopener">{app.name}</a>
            <p class="app__line">{app.line}</p>
          </li>
        {/each}
      </ul>
    {:else if showImage && project.image}
      <figure
        class="shot project__shot"
        data-slot={project.slug}
        data-kind="product"
        data-alt="A screenshot of {project.name}"
      >
        <img
          src="{base}{project.image}"
          alt={project.imageAlt ?? `Screenshot of ${project.name}`}
          width={imageWidth}
          height={imageHeight}
          loading={eager ? "eager" : "lazy"}
        />
        {#if project.video}
          <video
            bind:this={clip}
            class="project__clip"
            src="{base}{project.video}"
            muted
            loop
            playsinline
            preload="metadata"
            aria-hidden="true"
            data-keep
          ></video>
        {/if}
      </figure>
    {/if}
    <div class="project__body">
      <div class="project__title">
        <h3>{project.name}</h3>
        <p class="project__tagline">{project.tagline}</p>
        {#if project.award}
          <p class="project__award"><a class="link" href={project.award.href} rel="noopener">{project.award.label}</a></p>
        {/if}
      </div>
      <p class="project__desc">{project.description}</p>
      <div class="project__foot">
        <dl class="facts">
          <dt>Kind</dt>
          <dd>{KIND_LABEL[project.kind]}</dd>
          <dt>{isYear ? "Year" : "At"}</dt>
          <dd class:measured={isYear} class:cool={isYear}>{project.year}</dd>
          <dt>Stack</dt>
          <dd>{project.tags.join(", ")}</dd>
        </dl>
        {#if project.links.length}
          <p class="project__links">
            {#each project.links as link}
              <a class="link" href={href(link.href)} rel={external(link.href) ? "noopener" : undefined}>{link.label}</a>
            {/each}
          </p>
        {/if}
      </div>
    </div>
  {/if}
</article>

<style>
  .project {
    min-width: 0;
    scroll-margin-top: calc(var(--nav-height) + var(--space-lg));
  }
  .project__tagline {
    margin-top: var(--space-xs);
    font-size: var(--text-lead);
    line-height: 1.4;
    color: var(--color-ink-2);
  }
  .project__desc {
    max-width: 60ch;
    color: var(--color-muted);
  }
  .project__stack {
    margin-top: var(--space-xs);
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .project__links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-lg);
    max-width: none;
    font-weight: 500;
  }
  .project__shot {
    aspect-ratio: 16 / 10;
  }
  /* The clip sits over the picture and is cropped the same way. */
  .project__clip {
    position: absolute;
    inset: 0;
    z-index: 2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: inherit;
  }
  .project__body {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    padding: var(--space-xl);
  }
  .project__foot {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    margin-top: auto;
  }

  /* The apps board: nine cells cut from one surface, each one a way to its listing. */
  .apps {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 1fr);
    gap: var(--rule-hair);
    margin: 0;
    padding: 0;
    background: var(--color-rule);
    list-style: none;
  }
  .app {
    position: relative;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: var(--space-sm);
    row-gap: var(--space-xs);
    align-content: center;
    align-items: center;
    padding: var(--space-md);
    background: var(--color-paper-3);
    color: var(--color-ink);
    transition: background-color var(--dur-short) var(--ease-out);
  }
  .app:hover {
    background: var(--color-paper);
  }
  .app img {
    width: 40px;
    height: 40px;
    border-radius: 22%;
  }
  .app__name {
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
    text-decoration: underline;
    text-decoration-color: var(--color-rule-2);
    text-underline-offset: 0.2em;
  }
  /* The whole cell opens the listing, not only the name. */
  .app__name::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .app:hover .app__name {
    color: var(--color-accent);
    text-decoration-color: currentColor;
  }
  .app__name:focus-visible {
    outline: none;
  }
  .app__name:focus-visible::after {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
  .app__line {
    grid-column: 1 / -1;
    max-width: none;
    font-size: var(--text-xs);
    line-height: 1.4;
    color: var(--color-muted);
  }

  /* tile: the picture over the notes. Side by side, two tiles share their rows,
     so the seam under the picture sits at one height in both. */
  .project--tile {
    display: grid;
    grid-template-rows: subgrid;
    grid-row: span 2;
    row-gap: 0;
  }
  /* Both sizes are set: a picture with a ratio would otherwise take its width
     from the row's height and run past its column. */
  .project--tile .project__shot,
  .project--tile .apps {
    width: 100%;
    height: 100%;
    border-bottom: var(--rule-hair) solid var(--color-rule);
  }
  /* When the row is taller than the picture, keep its left edge. */
  .project--tile .project__shot > img,
  .project--tile .project__clip {
    object-position: 0 50%;
  }
  .project--tile > .project__body:first-child {
    grid-row: 1 / -1;
  }

  /* lead: the picture beside the notes */
  .project--lead {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
  .project--lead .project__shot {
    height: 100%;
    min-height: 480px;
    aspect-ratio: auto;
    border-right: var(--rule-hair) solid var(--color-rule);
  }
  .project--lead .project__shot > img,
  .project--lead .project__clip {
    object-position: 30% 50%;
  }

  /* case: the picture across the top, the notes in three columns */
  .project--case .project__shot {
    aspect-ratio: 2 / 1;
    border-bottom: var(--rule-hair) solid var(--color-rule);
  }
  .project--case .project__shot > img,
  .project--case .project__clip {
    object-position: 50% 0;
  }
  .project--case .project__body {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-lg);
    align-items: start;
  }
  .project--case .project__title {
    grid-column: 1 / span 4;
  }
  .project--case .project__desc {
    grid-column: 5 / span 4;
  }
  .project--case .project__foot {
    grid-column: 9 / -1;
    margin-top: 0;
  }

  /* row: one line of a list */
  .project--row {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-sm);
    align-items: baseline;
    padding-block: var(--space-xl);
  }
  .project--row .project__when {
    grid-column: 1 / span 2;
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }
  .project--row .project__when.cool {
    font-weight: 400;
    color: var(--color-cool);
  }
  .project--row .project__title {
    grid-column: 3 / span 3;
  }
  .project--row .project__tagline {
    font-size: var(--text-md);
  }
  .project--row .project__notes {
    grid-column: 6 / span 5;
  }
  .project--row .project__links {
    grid-column: 11 / -1;
    flex-direction: column;
    align-items: flex-end;
    text-align: right;
  }

  /* A prize, set apart from the tagline. */
  .project__award {
    margin-top: var(--space-sm);
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-ink);
  }

  /* row with a picture: the picture first, then the same notes */
  .project--pictured {
    grid-template-rows: auto 1fr;
    align-items: start;
  }
  .project--pictured .project__thumb {
    grid-column: 1 / span 3;
    grid-row: 1 / span 2;
    align-self: start;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
  }
  .project--pictured .project__thumb > img {
    object-position: 50% 0;
  }
  .project--pictured .project__when {
    grid-column: 4 / span 3;
  }
  .project--pictured .project__title {
    grid-column: 4 / span 3;
    grid-row: 2;
  }
  .project--pictured .project__notes {
    grid-column: 7 / span 4;
    grid-row: 1 / span 2;
  }
  .project--pictured .project__links {
    grid-row: 1 / span 2;
  }
  /* A project without a screenshot shows the command that fetches its code. */
  .project__code {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-2xs);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-paper-3);
    font-family: var(--font-outlier);
    font-size: var(--text-xs);
    line-height: 1.5;
    color: var(--color-ink-2);
  }
  .project__code p {
    max-width: none;
    overflow-wrap: break-word;
  }
  .project__repo {
    font-size: var(--text-sm);
    color: var(--color-ink);
  }

  /* Two tiles side by side on a narrow screen: the board's cells tighten. */
  @media (min-width: 60.0625rem) and (max-width: 80rem) {
    .app {
      column-gap: var(--space-xs);
      padding: var(--space-sm);
    }
    .app img {
      width: 32px;
      height: 32px;
    }
    .app__name {
      font-size: var(--text-sm);
    }
  }

  @media (max-width: 60rem) {
    .project__body {
      padding: var(--space-lg);
    }
    .project--lead {
      grid-template-columns: minmax(0, 1fr);
    }
    .project--lead .project__shot {
      min-height: 0;
      aspect-ratio: 16 / 10;
      border-right: 0;
      border-bottom: var(--rule-hair) solid var(--color-rule);
    }
    .project--case .project__shot {
      aspect-ratio: 16 / 10;
    }
    .project--case .project__title,
    .project--case .project__desc,
    .project--case .project__foot,
    .project--row .project__when,
    .project--row .project__title,
    .project--row .project__notes,
    .project--row .project__links {
      grid-column: 1 / -1;
    }
    .project--row {
      padding-block: var(--space-lg);
    }
    .project--row .project__links {
      flex-direction: row;
      align-items: baseline;
      text-align: left;
    }
    .project--pictured .project__thumb,
    .project--pictured .project__when,
    .project--pictured .project__title,
    .project--pictured .project__notes,
    .project--pictured .project__links {
      grid-column: 1 / -1;
      grid-row: auto;
    }
  }

  /* On a phone the board is a list: the icon, then the name over its line. */
  @media (max-width: 40rem) {
    .apps {
      grid-template-columns: minmax(0, 1fr);
      grid-auto-rows: auto;
    }
    .app {
      row-gap: var(--space-3xs);
      padding: var(--space-sm) var(--space-lg);
    }
    .app img {
      grid-row: span 2;
    }
    .app__line {
      grid-column: 2;
      font-size: var(--text-sm);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .app {
      transition: none;
    }
    .project__clip {
      display: none;
    }
  }
</style>
