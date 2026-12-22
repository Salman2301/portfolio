<script lang="ts">
  // The home page as it was in December 2023, drawn at its own size: the look, the words and the colours come
  // from the commits in $lib/hero/history. A picture, not a page: nothing here takes a click or the focus.
  import GithubIcon from "$lib/svg/Github.svelte";
  import LinkedinIcon from "$lib/svg/Linkedin.svelte";
  import TwitterIcon from "$lib/svg/TwitterX.svelte";
  import { SITE } from "$lib/site";

  /** 1: the skeleton. 2: the name in monospace. 3: the title in cursive. */
  export let step: number;
  /** The name as the scramble has it now. */
  export let name: string;
  /** The rewrite lands on it. */
  export let crushed = false;

  const MENU = ["Tool", "Timeline", "Exploring", "Follow"];
  const FIRST_CARDS = ["Created custom SVG Chart", ...Array(4).fill("Chess notation - npm library")];
  const CARDS = [
    {
      heading: "Chess notation parser",
      tags: ["Javascript", "npm", "Jest", "JsDoc"],
      text: "Publish npm package online for chess notation parser. This package takes chess notation like bxc8 and convert it to a standardized JSON format. Full tested using Jest and deployed to npm.",
    },
    {
      heading: "Create training dataset",
      tags: ["Python", "Jupyter", "Audio Service"],
      text: "Generate 100_000's of audio training dataset using Jupyter Nodebook python script using Google Audio generating service. The code is open source. Written using python 3.x.",
    },
    {
      heading: "Code snippets template",
      tags: ["NodeJs", "Github Action", "Github pages"],
      text: "A simple boiler plate repo to stores all the code snippets and host it via github pages for free. Use github action to build and deploy the Github page.",
    },
    {
      heading: "React native game",
      tags: ["Mobile app", "React", "React Native", "Hooks"],
      text: "A Tic-tac-toe app to test out React and React native. Working tic-tag-toe game with basic animation and proper logic. Written just to for fun and showcase my work",
    },
    {
      heading: "Wix Alert Component",
      tags: ["Svelte", "Rollup", "Custom element", "Javascript"],
      text: "A simple Wix Toast component made using custom element for Wix website. Under the hood using Svelte.js and Rollup to convert a SPA into a custom element. Create toast message that can be displayed on corner of the screen",
    },
  ];
</script>

<div class="past past--{step}" class:is-crushed={crushed} aria-hidden="true">
  {#if step === 1}
    <div class="menu">
      {#each MENU as item}<span>{item}</span>{/each}
      <span class="menu__resume">Resume</span>
    </div>
  {/if}
  <div class="body">
    <div class="me">
      <div class="me__words">
        <div class="me__name" class:is-added={step === 2}>
          I'm <span class="me__matrix">{name}</span>
        </div>
        <div class="me__tag"><span>Full-Stack</span> web developer</div>
      </div>
      <div class="me__contact">
        <div class="me__icons"><TwitterIcon /><LinkedinIcon /><GithubIcon /></div>
        <div class="me__mail">{SITE.email}</div>
      </div>
    </div>
    <div class="divider"></div>
    <div class="sample">
      <div class="sample__title" class:is-added={step === 3}>
        {#if step === 1}Sample Work's{:else}<span>Sample</span> Work{/if}
      </div>
      <div class="cards">
        {#if step < 3}
          {#each FIRST_CARDS as heading}
            <div class="card card--gif">
              <div class="card__alt">project {heading}</div>
              <div class="card__heading">{heading}</div>
            </div>
          {/each}
        {:else}
          {#each CARDS as card}
            <div class="card">
              <div class="card__heading">{card.heading}</div>
              <div class="card__text">{card.text}</div>
              <div class="card__tags">{#each card.tags as tag}<span>{tag}</span>{/each}</div>
              <div class="card__more">View more</div>
            </div>
          {/each}
        {/if}
      </div>
    </div>
  </div>
  <div class="signs"></div>
</div>

<style>
  .past {
    --grey: rgb(30 30 30);
    --text: rgb(187 187 187);
    --blue: rgb(106 153 246);
    --orange: rgb(245 119 70);
    --bar: rgb(45 45 45);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--grey);
    color: var(--text);
    /* What Tailwind's reset gave the page before it had a font of its own. */
    font: 16px/1.5 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    transform-origin: top;
  }

  /* The first commit is all new, so all of it is green, printed from the top the way a terminal prints a diff. */
  .past--1 {
    background: color-mix(in oklab, var(--grey) 74%, var(--color-ok));
    animation: print 560ms steps(14, end) both;
  }
  @keyframes print {
    from {
      clip-path: inset(0 0 100% 0);
    }
    to {
      clip-path: inset(0);
    }
  }

  .menu {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    flex: 0 0 50px;
    background: color-mix(in oklab, var(--bar) 78%, var(--color-ok));
  }
  .menu__resume {
    padding: 4px 16px;
    border-radius: 2px;
    background: var(--orange);
    color: white;
  }

  .body {
    display: flex;
    flex: 1;
    min-height: 0;
  }
  .me {
    position: relative;
    display: flex;
    flex: 0 0 40%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-bottom: 56px;
  }
  .me__words {
    width: 100%;
    text-align: center;
  }
  .me__name {
    position: relative;
    font-size: 48px;
    line-height: 1.5;
    white-space: nowrap;
  }
  .past:not(.past--1) .me__name {
    margin-bottom: 16px;
    line-height: 1;
  }
  .past:not(.past--1) .me__matrix {
    display: inline-block;
    border-bottom: 1px solid var(--orange);
    font-family: monospace;
    letter-spacing: 2px;
  }
  .me__tag {
    font-size: 18px;
    font-weight: 800;
  }
  .past:not(.past--1) .me__tag {
    font-size: 24px;
    line-height: 32px;
  }
  .me__tag span {
    color: var(--blue);
  }
  .me__contact {
    position: absolute;
    bottom: 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    font-weight: 700;
  }
  .me__icons {
    display: flex;
    gap: 20px;
  }

  .divider {
    flex: 0 0 2px;
    background: rgb(55 55 55);
  }
  .sample {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }
  .sample__title {
    position: relative;
    margin: 36px 0 28px;
    font-size: 30px;
    font-weight: 500;
    line-height: 36px;
    text-align: center;
  }
  .past--1 .sample__title {
    margin: 24px 0 20px;
    font-weight: 400;
  }
  .past:not(.past--1) .sample__title span {
    color: var(--orange);
  }
  .past--3 .sample__title {
    font-family: cursive, Roboto;
  }
  .cards {
    display: flex;
    gap: 16px;
    padding-left: 16px;
  }
  .card {
    display: flex;
    flex: 0 0 240px;
    flex-direction: column;
    height: 350px;
    padding: 8px;
    border: 1px solid var(--blue);
    border-radius: 6px;
    background: var(--grey);
  }
  .card--gif {
    flex-basis: 250px;
    padding: 0;
    border-radius: 8px;
    text-align: center;
  }
  .past--1 .card--gif {
    border-width: 2px;
    border-radius: 6px;
    background: none;
  }
  .card__alt {
    height: 300px;
    text-align: left;
  }
  .card:not(.card--gif) .card__heading {
    margin-bottom: 8px;
    font-weight: 700;
    text-align: center;
    text-transform: uppercase;
    color: white;
  }
  .card__text {
    height: 200px;
    overflow: hidden;
    text-align: justify;
  }
  .card__tags {
    display: flex;
    gap: 8px;
    margin: 12px 0;
    overflow: hidden;
  }
  .card__tags span {
    padding: 0 8px;
    border-radius: 6px;
    background: var(--text);
    color: var(--grey);
    font-size: 12px;
    line-height: 16px;
    white-space: pre;
  }
  .card__more {
    width: 100px;
    margin: 8px auto;
    padding: 4px 0;
    border-radius: 6px;
    background: var(--bar);
    color: var(--blue);
    font-size: 14px;
    line-height: 20px;
    text-align: center;
  }

  /* What the commit on show added: a green band out to the edge, and its sign. */
  .is-added {
    isolation: isolate;
  }
  .is-added::before {
    content: "";
    position: absolute;
    inset: -14px 0;
    z-index: -1;
    background: color-mix(in oklab, var(--grey) 68%, var(--color-ok));
    transform-origin: top;
    animation: unroll 260ms var(--ease-out) both;
  }
  .is-added::after {
    content: "+";
    position: absolute;
    top: 50%;
    left: var(--sign-x, 24px);
    font: 500 28px/1 var(--font-outlier);
    color: var(--color-ok);
    transform: translateY(-50%);
  }
  @keyframes unroll {
    from {
      transform: scaleY(0);
    }
  }

  /* A diff's own margin: a plus for every line of the new file. */
  .signs {
    display: none;
  }
  .past--1 .signs {
    position: absolute;
    top: 0;
    left: 24px;
    display: block;
  }
  .past--1 .signs::before {
    content: "+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+";
    font: 500 14px/22px var(--font-outlier);
    white-space: pre;
    color: var(--color-ok);
  }

  /* The rewrite: the old page is pressed flat against the nav. */
  .past.is-crushed {
    animation: crush 620ms cubic-bezier(0.55, 0, 0.2, 1) both;
  }
  @keyframes crush {
    0% {
      transform: none;
      opacity: 1;
    }
    70% {
      transform: scaleY(0.1);
      background: var(--del);
      opacity: 1;
    }
    100% {
      transform: scaleY(0.1);
      background: var(--del);
      opacity: 0;
    }
  }

  @media (max-width: 60rem) {
    .me {
      flex-basis: 100%;
    }
    .divider,
    .sample {
      display: none;
    }
    /* On one column the title is under the name, as it was, so the cursive has a place to show. */
    .past--3 .divider {
      display: none;
    }
    .past--3 .sample {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      display: block;
    }
    .past--3 .sample__title {
      margin: 0;
      padding: 12px 0;
    }
    .past--3 .cards {
      display: none;
    }
    .past--3 .me__contact {
      display: none;
    }
    .menu {
      gap: 14px;
      font-size: 14px;
    }
    .menu__resume {
      padding-inline: 10px;
    }
    .past--1 .signs {
      left: 6px;
    }
    .is-added {
      --sign-x: 6px;
    }
    .is-added::after {
      font-size: 18px;
    }
  }
</style>
