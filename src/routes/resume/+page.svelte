<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import Tool from "../../component/section/Tool.svelte";
  import { ACHIEVEMENTS, EXPERIENCE, RESUME_PDF, RESUME_UPDATED } from "$lib/content/resume";
  import { formatDate } from "$lib/blog/parse";
  import { SITE } from "$lib/site";
</script>

<Seo
  title="Resume · Salman K.A.A, Full-Stack Engineer"
  description="Salman's resume: Full-Stack Engineer at Buildway AI, Infisical contributor, Senior Full-Stack Developer at Oktria, freelance lead developer since 2018."
/>

<header class="container page-head">
  <div class="page-head__words">
    <h1>{SITE.fullName}</h1>
    <p class="lead">Full-stack engineer: TypeScript, Svelte, React, Next.js, Node.js and PostgreSQL, on GCP and AWS.</p>
  </div>
  <div class="page-head__side">
    <div class="actions no-print">
      <a class="btn btn--primary" href="{base}{RESUME_PDF}" download="Salman_Resume.pdf">Download PDF</a>
      <a class="btn" href="mailto:{SITE.email}">{SITE.email}</a>
    </div>
    <!-- On paper the buttons are gone, so the ways to reach him are written out. -->
    <ul class="reach print-only" id="resume-reach">
      <li>{SITE.email}</li>
      <li>{SITE.url.replace("https://", "")}</li>
      <li>{SITE.social.github.replace("https://", "")}</li>
      <li>{SITE.social.linkedin.replace("https://", "")}</li>
    </ul>
    <p class="updated">
      Updated <time class="measured cool" datetime={RESUME_UPDATED}>{formatDate(RESUME_UPDATED)}</time>
    </p>
  </div>
</header>

<section class="container section--s" aria-labelledby="exp">
  <div class="head">
    <h2 id="exp">Work experience</h2>
  </div>
  <ol class="rows jobs" role="list">
    {#each EXPERIENCE as job}
      <li class="job">
        <p class="job__when measured cool">{job.start} to {job.end}</p>
        <div class="job__what">
          <h3>{job.title}</h3>
          <p class="job__where">
            {#if job.link}
              <a class="link" href={job.link} rel="noopener">{job.company}</a>
            {:else}
              <span>{job.company}</span>
            {/if}
          </p>
        </div>
        <div class="job__did">
          <ul>
            {#each job.points as point}<li>{point}</li>{/each}
          </ul>
          <p class="job__tags">{job.tags.join(", ")}</p>
        </div>
      </li>
    {/each}
  </ol>
</section>

<section class="container section" id="skills" aria-labelledby="skills-title">
  <Tool heading="Technical skills" />
</section>

<section class="container section" aria-labelledby="ach">
  <div class="head">
    <h2 id="ach">Achievements</h2>
  </div>
  <ul class="rows achievements" role="list">
    {#each ACHIEVEMENTS as a}
      <li>
        <span class="achievements__where">{a.label}</span>
        <span class="achievements__what">{a.text}</span>
        {#if a.href}
          <a class="link no-print" href={a.href} rel="noopener" aria-label="{a.label}: {a.linkLabel ?? 'profile'}">{a.linkLabel ?? "Profile"}</a>
        {/if}
      </li>
    {/each}
  </ul>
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
  .page-head__side {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
    grid-column: 8 / -1;
  }
  .updated {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .reach {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm);
  }

  .jobs,
  .achievements {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .job {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-sm);
    align-items: baseline;
    padding-block: var(--space-xl);
  }
  .job__when {
    grid-column: 1 / span 2;
  }
  .job__what {
    grid-column: 3 / span 3;
  }
  .job__where {
    margin-top: var(--space-xs);
    font-weight: 500;
    color: var(--color-ink-2);
  }
  .job__did {
    grid-column: 6 / -1;
  }
  .job__did ul {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    margin: 0;
    padding-left: var(--space-lg);
    list-style: disc;
    color: var(--color-ink-2);
  }
  .job__did li {
    max-width: 68ch;
  }
  .job__did li::marker {
    color: var(--color-rule-2);
  }
  .job__tags {
    margin-top: var(--space-md);
    padding-left: var(--space-lg);
    font-size: var(--text-sm);
    color: var(--color-muted);
  }

  .achievements li {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--gap-columns);
    row-gap: var(--space-2xs);
    align-items: baseline;
    padding-block: var(--space-md);
  }
  .achievements__where {
    grid-column: 1 / span 4;
    font-size: var(--text-title);
    font-weight: 500;
    letter-spacing: var(--tracking-display);
    line-height: 1.2;
  }
  .achievements__what {
    grid-column: 5 / span 6;
    font-size: var(--text-lead);
    line-height: 1.4;
    color: var(--color-ink-2);
  }
  .achievements .link {
    grid-column: 11 / -1;
    justify-self: end;
    font-weight: 500;
  }

  @media (max-width: 60rem) {
    .page-head {
      padding-top: var(--space-2xl);
    }
    .page-head__words,
    .page-head__side,
    .job__when,
    .job__what,
    .job__did,
    .achievements__where,
    .achievements__what,
    .achievements .link {
      grid-column: 1 / -1;
      justify-self: start;
    }
    .job {
      padding-block: var(--space-lg);
    }
  }

  /* On paper: one compact sheet, two columns again, nothing cut across a page. */
  @media print {
    .page-head {
      padding-top: 0;
      row-gap: var(--space-sm);
    }
    .page-head__words {
      grid-column: 1 / span 8;
      gap: var(--space-xs);
    }
    .page-head__side {
      grid-column: 9 / -1;
      gap: var(--space-2xs);
    }
    .job {
      padding-block: var(--space-sm);
      break-inside: avoid;
    }
    .job__when {
      grid-column: 1 / span 3;
    }
    .job__what {
      grid-column: 4 / -1;
    }
    .job__did {
      grid-column: 4 / -1;
    }
    .job__did ul {
      gap: var(--space-3xs);
    }
    .job__tags {
      margin-top: var(--space-2xs);
    }
    .achievements li {
      padding-block: var(--space-2xs);
      break-inside: avoid;
    }
    .achievements__where {
      grid-column: 1 / span 3;
    }
    .achievements__what {
      grid-column: 4 / -1;
    }
  }
</style>
