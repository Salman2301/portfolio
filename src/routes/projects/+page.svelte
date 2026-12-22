<script lang="ts">
  import Seo from "../../component/global/Seo.svelte";
  import ProjectCard from "../../component/card/ProjectCard.svelte";
  import { PROJECTS } from "$lib/content/projects";

  const featured = PROJECTS.filter((p) => p.featured);
  const client = PROJECTS.filter((p) => !p.featured && p.kind === "client");
  // Everything open source or experimental, Vibeboard, Orange Inbox and Helix AI first.
  const order = ["vibeboard", "orange-inbox", "helix-ai"];
  const more = PROJECTS.filter((p) => p.kind === "open-source" || p.kind === "experiment").sort(
    (a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99),
  );

  const [lead, ...others] = featured;

  const groups = [
    { id: "now", label: "Building now", count: featured.length },
    { id: "client", label: "Client work at Buildway AI", count: client.length },
    { id: "more", label: "Open source and experiments", count: more.length },
  ];
</script>

<Seo
  title="Projects · Salman"
  description="What Salman builds: Vibeboard, nine Wix apps, a terminal workspace, client work at Buildway AI and open-source experiments."
/>

<!-- The page opens with its own index: the three groups and how many each holds. -->
<header class="container page-head">
  <div class="page-head__words">
    <h1>Things I’ve built</h1>
    <p class="lead">Most started because I wanted the tool myself.</p>
  </div>
  <nav class="groups" aria-label="On this page">
    <ul class="rows">
      {#each groups as group}
        <li>
          <a class="groups__link" href="#{group.id}">
            <span>{group.label}</span>
            <span class="measured cool">{group.count}</span>
          </a>
        </li>
      {/each}
    </ul>
  </nav>
</header>

<section class="container section--s" aria-labelledby="now">
  <div class="head">
    <h2 id="now">Building now</h2>
    <p class="lead head__lead">Vibeboard, every screen of your app on one board, plus nine Wix apps and a terminal workspace.</p>
  </div>
  <div class="panels work">
    {#if lead}
      <ProjectCard project={lead} variant="lead" showImage eager />
    {/if}
    {#each others as project}
      <ProjectCard {project} variant="tile" showImage />
    {/each}
  </div>
</section>

<section class="container section" aria-labelledby="client">
  <div class="head">
    <h2 id="client">Client work at Buildway AI</h2>
  </div>
  <div class="rows">
    {#each client as project}
      <ProjectCard {project} variant="row" />
    {/each}
  </div>
</section>

<section class="container section" aria-labelledby="more">
  <div class="head">
    <h2 id="more">Open source and experiments</h2>
  </div>
  <div class="rows">
    {#each more as project}
      <ProjectCard {project} variant="row" showImage anchor={!project.featured} />
    {/each}
  </div>
</section>

<style>
  .page-head {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-xl);
    align-items: end;
    padding-top: var(--space-3xl);
  }
  .page-head__words {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    grid-column: 1 / span 7;
  }
  .groups {
    grid-column: 8 / -1;
  }
  .groups ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .groups__link {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-md);
    padding-block: var(--space-sm);
    font-weight: 500;
    text-decoration: none;
    color: var(--color-ink-2);
    transition: color var(--dur-short) var(--ease-out);
  }
  .groups__link:hover {
    color: var(--color-ink);
  }
  .groups__link .measured {
    font-size: var(--text-md);
    font-weight: 400;
  }

  .work {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .work :global(.project--lead) {
    grid-column: 1 / -1;
  }

  @media (max-width: 60rem) {
    .page-head {
      padding-top: var(--space-2xl);
    }
    .page-head__words,
    .groups {
      grid-column: 1 / -1;
    }
    .work {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .groups__link {
      transition: none;
    }
  }
</style>
