<script lang="ts">
  import { base } from "$app/paths";
  import Seo from "../../component/global/Seo.svelte";
  import { ACHIEVEMENTS, EXPERIENCE, RESUME_PDF, RESUME_UPDATED, SKILLS } from "$lib/content/resume";
  import { formatDate } from "$lib/blog/parse";
  import { SITE } from "$lib/site";
</script>

<Seo
  title="Resume · Salman K.A.A, Full-Stack Engineer"
  description="Salman's resume: Full-Stack Engineer at Buildway AI, Infisical contributor, Senior Full-Stack Developer at Oktria, freelance lead developer since 2018."
/>

<div class="container narrow">
  <header class="page-head">
    <p class="eyebrow">Resume · updated {formatDate(RESUME_UPDATED)}</p>
    <h1 class="page-title">{SITE.fullName}</h1>
    <p class="lede">Full-stack engineer: TypeScript, Svelte, React, Next.js, Node.js and PostgreSQL, on GCP and AWS.</p>
    <div class="ctas">
      <a class="btn btn-primary" href="{base}{RESUME_PDF}" download="Salman_Resume.pdf">Download PDF</a>
      <a class="btn btn-ghost" href="mailto:{SITE.email}">{SITE.email}</a>
    </div>
  </header>

  <section aria-labelledby="exp">
    <h2 id="exp" class="section-title">Work experience</h2>
    {#each EXPERIENCE as job}
      <article class="job">
        <div class="job-head">
          <div>
            <h3 class="job-title">{job.title}</h3>
            {#if job.link}
              <a class="company" href={job.link} rel="noopener">{job.company}</a>
            {:else}
              <span class="company">{job.company}</span>
            {/if}
          </div>
          <p class="dates">{job.start} – {job.end}</p>
        </div>
        <ul class="points">
          {#each job.points as point}<li>{point}</li>{/each}
        </ul>
        <div class="tags">
          {#each job.tags as tag}<span class="tag">{tag}</span>{/each}
        </div>
      </article>
    {/each}
  </section>

  <section aria-labelledby="skills">
    <h2 id="skills" class="section-title">Technical skills</h2>
    <dl class="skills">
      {#each SKILLS as group}
        <div class="skill-row">
          <dt>{group.label}</dt>
          <dd>{group.items.join(", ")}</dd>
        </div>
      {/each}
    </dl>
  </section>

  <section aria-labelledby="ach" class="last">
    <h2 id="ach" class="section-title">Online achievements</h2>
    <ul class="ach">
      {#each ACHIEVEMENTS as a}
        <li>
          <strong>{a.label}:</strong>
          {a.text}
          {#if a.href}<a href={a.href} rel="noopener">profile ↗</a>{/if}
        </li>
      {/each}
    </ul>
  </section>
</div>

<style lang="postcss">
  .narrow {
    max-width: 900px;
  }
  .ctas {
    @apply flex flex-wrap gap-3 mt-6;
  }
  section {
    padding-top: 24px;
    padding-bottom: 24px;
  }
  section.last {
    padding-bottom: 80px;
  }
  .job {
    @apply py-6;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .job-head {
    @apply flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1;
  }
  .job-title {
    @apply text-white text-lg font-bold;
  }
  .company {
    color: var(--color-highlight-1);
    font-weight: 500;
  }
  a.company:hover {
    text-decoration: underline;
  }
  .dates {
    @apply text-sm font-mono;
    opacity: 0.8;
  }
  .points {
    @apply mt-3 flex flex-col gap-1;
    list-style: disc;
    padding-left: 1.2em;
    line-height: 1.6;
  }
  .tags {
    @apply flex flex-wrap gap-2 mt-3;
  }
  .skills {
    @apply mt-4 flex flex-col gap-3;
  }
  .skill-row {
    @apply grid gap-1 sm:gap-4;
  }
  @media (min-width: 640px) {
    .skill-row {
      grid-template-columns: 200px 1fr;
    }
  }
  dt {
    @apply text-white font-bold;
  }
  dd {
    line-height: 1.6;
  }
  .ach {
    @apply mt-4 flex flex-col gap-2;
    line-height: 1.6;
  }
  .ach strong {
    color: #fff;
  }
  .ach a {
    color: var(--color-highlight);
    margin-left: 4px;
  }
</style>
