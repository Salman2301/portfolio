<script lang="ts">
  import { onMount } from "svelte";
  import { base } from "$app/paths";
  import { SITE } from "$lib/site";

  let nameMatrix = "Salman";
  let animationInterval: ReturnType<typeof setInterval>;

  onMount(() => {
    // The scramble plays once on load, unless the visitor asked for less motion.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) animate();
    return () => clearInterval(animationInterval);
  });

  function animate() {
    const targetName = "Salman";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let currentIndex = 0;
    clearInterval(animationInterval);
    animationInterval = setInterval(() => {
      if (currentIndex < targetName.length) {
        let randomChars = "";
        for (let i = currentIndex; i < targetName.length; i++) {
          randomChars += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        nameMatrix = targetName.slice(0, currentIndex) + randomChars;
        currentIndex++;
      } else {
        nameMatrix = targetName;
        clearInterval(animationInterval);
      }
    }, 50);
  }
</script>

<section class="hero">
  <div class="container">
    <h1 class="hero__head">
      I’m
      <button class="name-matrix" type="button" on:click={animate} aria-label="Salman">{nameMatrix}</button>
    </h1>
    <div class="hero__foot">
      <div class="hero__words">
        <p class="lead">I build agentic tools: MCP servers, coding-agent workflows and evals.</p>
        <p class="hero__open">Open to an <u>AI forward deployed engineer</u> role, full-time or contract</p>
      </div>
      <div class="actions">
        <a class="btn btn--primary" href="{base}/projects">See my projects</a>
        <a class="btn" href="{base}/resume">View resume</a>
      </div>
    </div>

    <!-- The record: who, where, since when, and what is new. -->
    <dl class="record">
      <div>
        <dt>Role</dt>
        <dd>{SITE.role}</dd>
      </div>
      <div>
        <dt>At</dt>
        <dd><a class="link" href={SITE.companyLink} rel="noopener">{SITE.company}</a></dd>
      </div>
      <div>
        <dt>Freelancing since</dt>
        <dd class="measured cool">2018</dd>
      </div>
      <div>
        <dt>Latest MCP server</dt>
        <dd><a class="link" href="{base}/projects#orange-inbox">Orange Inbox</a></dd>
      </div>
      <div>
        <dt>New open-source project</dt>
        <dd><a class="link" href="{base}/blog/vibeboard">Vibeboard</a></dd>
      </div>
    </dl>
  </div>
</section>

<style>
  .hero {
    padding-top: var(--space-3xl);
  }
  /* The measure the name is sized against. */
  .hero > .container {
    container-type: inline-size;
  }
  /* The name is the page: one line across the whole measure, one weight, one colour.
     The line is 4.58em wide at this tracking, so the size is the measure over 4.58;
     the token is the size for a browser without container units. */
  .hero__head {
    max-width: none;
    /* The capital I's own side space, taken back so its stem stands on the margin. */
    margin-left: -0.062em;
    font-size: var(--text-marquee);
    font-size: calc(100cqi / 4.58);
    line-height: 1;
    letter-spacing: -0.045em;
    white-space: nowrap;
  }
  .name-matrix {
    /* The settled name's box: the scramble plays inside it and never moves the line. */
    display: inline-block;
    width: 3.115em;
    overflow-x: clip;
    overflow-y: visible;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: left;
    cursor: pointer;
  }
  .name-matrix:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: var(--space-2xs);
  }
  .hero__foot {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-lg) var(--gap-columns);
    margin-top: var(--space-xl);
  }
  .hero__words {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }
  /* Availability: the one live state on the page. */
  .hero__open {
    font-weight: 500;
    color: var(--color-ok);
  }
  .hero__open u {
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }
  .hero__foot .lead {
    max-width: 34ch;
    text-wrap: balance;
  }

  /* The thick rule is the seam between the name and the work. */
  .record {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    margin: var(--space-2xl) 0 0;
    border-top: var(--rule-thick) solid var(--color-ink);
  }
  .record > div {
    padding: var(--space-md) var(--space-md) 0 var(--space-lg);
    border-left: var(--rule-hair) solid var(--color-rule);
  }
  .record > div:first-child {
    padding-left: 0;
    border-left: 0;
  }
  .record dt {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-muted);
  }
  .record dd {
    margin: var(--space-2xs) 0 0;
    font-size: var(--text-lg);
    line-height: 1.3;
    color: var(--color-ink);
  }
  .record dd.measured {
    font-size: var(--text-lg);
  }

  /* A narrow laptop: three across, then two across the same width, so no value
     breaks its line and no cell is left empty. */
  @media (min-width: 60.0625rem) and (max-width: 79.9375rem) {
    .record {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    .record > div {
      grid-column: span 2;
      padding-bottom: var(--space-md);
    }
    .record > div:nth-child(n + 4) {
      grid-column: span 3;
      padding-bottom: 0;
      border-top: var(--rule-hair) solid var(--color-rule);
    }
    .record > div:nth-child(4) {
      padding-left: 0;
      border-left: 0;
    }
  }

  @media (max-width: 60rem) {
    .hero {
      padding-top: var(--space-2xl);
    }
    .record {
      grid-template-columns: minmax(0, 1fr);
    }
    .record > div {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--space-md);
      padding: var(--space-sm) 0;
      border-bottom: var(--rule-hair) solid var(--color-rule);
      border-left: 0;
    }
    .record dd {
      margin: 0;
      font-size: var(--text-md);
      text-align: right;
    }
    .record dd.measured {
      font-size: var(--text-md);
    }
  }
</style>
