<script lang="ts">
  // The hero replays its own git history, then takes requests. The server sends the page as it is today; a small
  // script in the head hides it behind the opening card before the first paint, and only when the replay will run.
  import { onMount, tick } from "svelte";
  import { base } from "$app/paths";
  import { SITE } from "$lib/site";
  import { actAt, commitAt, holdAt, LIVE, pageAt, REPLAY_SECONDS, REWRITE, START, TODAY, type Slot } from "$lib/hero/history";
  import { answer, pageAfter, type Change, type Link } from "$lib/hero/requests";
  import Console from "../hero/Console.svelte";
  import Doodle from "../hero/Doodle.svelte";
  import Hired from "../hero/Hired.svelte";
  import Nineties from "../hero/Nineties.svelte";
  import Past from "../hero/Past.svelte";
  import Scribbles from "../hero/Scribbles.svelte";
  import "../hero/looks.css";

  const SEEN = "hero-replayed";
  /** Decides before the first paint: once a visit, never over a link to a section, never with less motion. */
  const BEFORE_PAINT = `<script>(function(){var h="live";try{if(!location.hash&&!sessionStorage.getItem("${SEEN}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)h="replay"}catch(e){}document.documentElement.dataset.hero=h})()</` + `script>`;

  let hero: HTMLElement;
  let head: HTMLElement;
  let ready = false;
  let position = LIVE;
  let playing = false;
  let changes: Change[] = [];
  let said: { title: string; text: string; link?: Link } | null = null;

  let nameMatrix: string = TODAY.who;
  let animationInterval: ReturnType<typeof setInterval>;
  let clock: ReturnType<typeof setTimeout>;
  /** How wide “I’m Salman” and “Salman” are, in em: the headline is the measure over the first. */
  const OWN = { line: 4.58, name: 3.115 };
  let width = OWN;
  /** Presses of the name on the silly page: everybody jumps. */
  let hops = 0;

  $: act = actAt(position);
  $: live = act === "you";
  $: covered = act === "start" || act === "by-hand";
  $: own = position - LIVE;
  $: page = live ? pageAfter(changes, own) : pageAt(Math.max(position, REWRITE));
  $: was = own > 0 ? pageAfter(changes, own - 1) : position > REWRITE && !live ? pageAt(position - 1) : null;
  $: changed = (own > 0 ? changes[own - 1]?.changed : commitAt(position)?.changed) ?? [];
  $: renamed = own > 0 && changed.includes("head") && was?.who !== page.who;
  $: who = page.who;
  $: look = page.look;
  $: if (ready) fitHeadline(who, look);
  $: if (ready) paint(page.tint, page.light);

  const added = (slot: Slot, list: Slot[]) => !list.includes("head") && list.includes(slot);
  const link = (href: string) => (href.startsWith("/") ? base + href : href);

  onMount(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = still || Boolean(location.hash);
    try {
      seen ||= Boolean(sessionStorage.getItem(SEEN));
      sessionStorage.setItem(SEEN, "1");
    } catch {
      // No storage: the replay runs on every visit.
    }
    ready = true;
    document.documentElement.dataset.hero = "live";
    if (seen) {
      // The scramble plays once on load, unless the visitor asked for less motion.
      if (!still) tick().then(animate);
    } else {
      go(START);
      play();
    }

    // Scrolled past, or anything on the page under it used: no more waiting for the replay.
    const watch = new IntersectionObserver(([entry]) => !entry.isIntersecting && finish(), { threshold: 0.05 });
    watch.observe(hero);
    return () => {
      watch.disconnect();
      clearTimeout(clock);
      clearInterval(animationInterval);
      paint(null, false);
    };
  });

  /** The name lands out of a scramble; it did in the second commit, and it still does when you press it. */
  function animate() {
    const targetName = page.who;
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

  function go(to: number) {
    position = to;
    said = null;
    if (to === 2 || to === REWRITE) tick().then(animate);
  }

  function play() {
    clearTimeout(clock);
    playing = true;
    const next = () => {
      clock = setTimeout(() => {
        go(position + 1);
        if (position >= LIVE + changes.length) playing = false;
        else next();
      }, holdAt(position));
    };
    next();
  }

  function pause() {
    clearTimeout(clock);
    playing = false;
  }

  function finish() {
    if (!playing) return;
    pause();
    go(LIVE + changes.length);
  }

  function seek(to: number) {
    pause();
    go(to);
  }

  /** A new request goes on top of the page on show, so asking from an earlier commit drops the later ones. */
  function request(text: string) {
    const a = answer(text);
    if (a.kind === "change") {
      changes = [...changes.slice(0, Math.max(own, 0)), a.change];
      go(LIVE + changes.length);
    } else if (a.kind === "replay") {
      go(START);
      play();
    } else if (a.kind === "reset" || a.kind === "undo") {
      const had = own > 0;
      changes = a.kind === "reset" ? [] : changes.slice(0, Math.max(own - 1, 0));
      go(LIVE + changes.length);
      said = had
        ? { title: "Reverted.", text: changes.length ? "One commit back." : "Back to the page Salman made." }
        : { title: "Nothing to undo.", text: "The commits before this one are Salman’s." };
    } else {
      said = a;
    }
  }

  /** Sets the headline to the width of the name in it, so any name fills the line without breaking it. */
  async function fitHeadline(name: string, look: string) {
    clearInterval(animationInterval);
    nameMatrix = name;
    if (name === TODAY.who && look !== "1999") {
      width = OWN;
      return;
    }
    await tick();
    const em = parseFloat(getComputedStyle(head).fontSize);
    const measure = (text: string) => {
      const probe = document.createElement("span");
      probe.textContent = text;
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
      head.append(probe);
      const wide = probe.offsetWidth / em;
      probe.remove();
      return wide;
    };
    width = { line: measure(`I’m ${name}`) + 0.02, name: measure(name) + 0.03 };
    if (renamed) animate();
  }

  /** A colour, or light, is for the whole page; looks.css does the rest. */
  function paint(tint: string | null, light: boolean) {
    const root = document.documentElement;
    root.toggleAttribute("data-tint", Boolean(tint));
    root.toggleAttribute("data-light", light);
    if (tint) root.style.setProperty("--tint", tint);
    else root.style.removeProperty("--tint");
  }
</script>

<svelte:head>
  {@html BEFORE_PAINT}
</svelte:head>
<svelte:window on:keydown={(e) => e.key === "Escape" && finish()} />

<section
  id="hero"
  class="hero"
  class:is-ready={ready}
  class:is-covered={ready && covered}
  class:is-rewrite={position === REWRITE}
  class:is-live={live}
  class:is-silly={page.look === "silly"}
  class:is-1999={page.look === "1999"}
  class:is-centered={page.centered}
  class:is-flipped={page.flipped}
  class:is-struck={position === REWRITE || renamed}
  bind:this={hero}
  data-commit={commitAt(position)?.hash}
>
  <div class="container">
    <div class="hero__grid">
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <h1
        class="hero__head"
        style="--em: {Math.max(OWN.line, width.line)}; --name: {width.name}em; --size: {1.3 ** page.size}; --stretch: {Math.max(1, OWN.line / width.line)}"
        bind:this={head}
        on:focusin={finish}
      >
        I’m
        <button
          class="name-matrix"
          type="button"
          on:click={() => (page.look === "silly" ? (hops += 1) : animate())}
          aria-label={page.who}>{nameMatrix}</button
        >
        {#if page.look === "silly"}<Doodle text="I’m {page.who}" {hops} />{/if}
      </h1>
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <div class="hero__foot" on:focusin={finish}>
        {#key position}
          <div class="hero__words">
            <p class="lead" class:is-added={added("lead", changed)}>{page.lead}</p>
            <!-- Its line is kept before the commit that wrote it, so the bar below never moves. -->
            <p class="hero__open" class:is-added={added("open", changed)} class:is-unwritten={!page.open}>{page.open ?? TODAY.open}</p>
          </div>
          <div class="actions">
            <a class="btn btn--primary" class:is-added={added("primary", changed)} href={link(page.primary.href)}>{page.primary.label}</a>
            <a class="btn" class:is-added={added("second", changed)} href={link(page.second.href)}>{page.second.label}</a>
          </div>
        {/key}
      </div>

      <!-- The record: who, where, since when, and what is new. -->
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <dl class="record" on:focusin={finish}>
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
        <div class:is-added={added("latest", changed)}>
          <dt>{page.latest.term}</dt>
          <dd><a class="link" href={link(page.latest.href)}>{page.latest.label}</a></dd>
        </div>
        <div class:is-added={added("project", changed)}>
          <dt>New open-source project</dt>
          <dd><a class="link" href="{base}/blog/vibeboard">{page.project}</a></dd>
        </div>
      </dl>

      {#if !ready || act === "start"}
        <div class="intro" aria-hidden="true">
          <p class="intro__who">I’m Salman. I build agentic tools.</p>
          <p class="intro__title">Watch this page <span>build itself.</span></p>
          <p class="intro__then">Seven real commits from its own git history, three years in {REPLAY_SECONDS} seconds. Then you get to edit it.</p>
        </div>
      {/if}

      {#if ready && !live && position > START && position <= REWRITE}
        <Past step={Math.min(position, REWRITE - 1)} name={nameMatrix} crushed={position === REWRITE} />
      {/if}

      <!-- A new headline brings the lines under it, so they are one green field; what was there is pressed flat. -->
      {#if position === REWRITE || renamed}
        <div class="field" class:is-part={renamed} aria-hidden="true"></div>
      {/if}
      {#if position === REWRITE}
        <p class="strip" aria-hidden="true">
          <span class="strip__old strip__old--name">I'm Salman</span>
          <span class="strip__old strip__old--tag">Full-Stack web developer</span>
          <span class="strip__old strip__old--title">Sample Work</span>
          <span class="strip__count">155 lines</span>
        </p>
      {:else if renamed}
        <p class="strip" aria-hidden="true"><span class="strip__old strip__old--poster">I’m {was?.who}</span></p>
      {/if}

      {#if page.look === "silly"}<Scribbles />{/if}
      {#if page.look === "1999"}<Nineties />{/if}
      {#if page.hired && renamed}<Hired />{/if}

      <!-- Nothing to type into until there is a script to read it. -->
      <div class="hero__console" inert={ready ? undefined : true}>
        <Console
          {position}
          {playing}
          {changes}
          {said}
          on:seek={(e) => seek(e.detail)}
          on:toggle={() => (playing ? pause() : play())}
          on:skip={() => {
            pause();
            go(LIVE + changes.length);
          }}
          on:replay={() => {
            go(START);
            play();
          }}
          on:ask={(e) => request(e.detail)}
        />
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    --add: oklch(31% 0.065 152);
    --del: oklch(35% 0.105 25);
    --del-ink: oklch(84% 0.1 25);
    /* From the container's edge to the screen's, for the bands that run the whole width. */
    --bleed: calc(50% - 50vw);
    --hero-top: 8px;
    --strip: 46px;
    /* How far into the margin a diff's sign stands. */
    --sign: 36px;
    padding-top: var(--hero-top);
  }
  /* The measure the name is sized against. */
  .hero > .container {
    container-type: inline-size;
  }
  .hero__grid {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .hero__head,
  .hero__foot,
  .record {
    position: relative;
    z-index: 1;
  }
  .hero__foot {
    z-index: 2;
  }

  /* The name is the page: one line across the whole measure, one weight, one colour.
     The line is 4.58em wide at this tracking, so the size is the measure over 4.58;
     the token is the size for a browser without container units. A longer name brings its own width,
     and the line keeps its height, so nothing under it moves. */
  .hero__head {
    grid-row: 1;
    max-width: none;
    /* The capital I's own side space, taken back so its stem stands on the margin. */
    margin-left: -0.062em;
    font-size: var(--text-marquee);
    font-size: calc(100cqi / var(--em, 4.58) * var(--size, 1));
    line-height: 1;
    line-height: calc(100cqi / 4.58 * var(--size, 1));
    letter-spacing: -0.045em;
    white-space: nowrap;
  }
  .name-matrix {
    /* The settled name's box: the scramble plays inside it and never moves the line. */
    display: inline-block;
    width: var(--name, 3.115em);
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
    grid-row: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-lg) var(--gap-columns);
    margin-top: var(--space-lg);
  }
  .hero__words {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }
  /* Availability: the one live state on the page. */
  .hero__open {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    font-weight: 500;
    color: var(--color-ok);
  }
  .hero__open.is-unwritten {
    visibility: hidden;
  }
  .hero__foot .lead {
    max-width: 34ch;
    text-wrap: balance;
  }

  /* The thick rule is the seam between the name and the work. */
  .record {
    grid-row: 3;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    margin: 28px 0 0;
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
  .hero__console {
    z-index: 5;
    grid-row: 4;
    margin-top: var(--space-lg);
  }

  /* ---- Before the page can run, and without scripts ---- */

  /* No script: no replay and nothing to edit, just the page. */
  :global(html:not([data-hero])) .hero__console,
  :global(html[data-hero="live"]) .hero:not(.is-ready) .intro,
  :global(html:not([data-hero])) .intro {
    display: none;
  }
  /* The replay is about to run: its opening card stands in, and gives up if the page never wakes. */
  :global(html[data-hero="replay"]) .hero:not(.is-ready) :is(.hero__head, .hero__foot, .record, .hero__console) {
    opacity: 0;
    animation: wake 1ms 5s forwards;
  }
  :global(html[data-hero="replay"]) .hero:not(.is-ready) .intro {
    animation: give-up 1ms 5s forwards;
  }
  @keyframes wake {
    to {
      opacity: 1;
    }
  }
  @keyframes give-up {
    to {
      visibility: hidden;
    }
  }

  /* ---- The replay ---- */

  .is-covered :is(.hero__head, .hero__foot, .record) {
    opacity: 0;
    pointer-events: none;
  }
  .intro,
  .hero__grid > :global(.past),
  .field,
  .strip {
    position: absolute;
    grid-row: 1 / 4;
    inset: calc(-1 * var(--hero-top)) var(--bleed) -12px;
  }

  /* The opening card: who this is, and what is about to play. */
  .intro {
    z-index: 3;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
    padding: 0 calc(-1 * var(--bleed));
  }
  .intro__who,
  .intro__then {
    max-width: none;
    font-size: var(--text-lead);
    color: var(--color-ink-2);
  }
  .intro__title {
    isolation: isolate;
    max-width: none;
    margin-left: -0.05em;
    font-size: calc(100cqi / 7.5);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.045em;
  }
  /* Green is what a commit adds. The card says so before the first one does. */
  .intro__title span {
    position: relative;
    display: block;
  }
  .intro__title span::before {
    content: "";
    position: absolute;
    inset: 0.02em -100vw -0.06em;
    z-index: -1;
    background: var(--add);
    transform-origin: top;
    animation: unroll 420ms 420ms var(--ease-out) both;
  }

  .hero__grid > :global(.past) {
    z-index: 2;
  }

  /* The rewrite: all of it new, under what is left of the old page. */
  .field {
    top: calc(var(--strip) - var(--hero-top));
    z-index: 0;
    background: var(--add);
    animation: rise-field 560ms cubic-bezier(0.2, 0.9, 0.25, 1) both;
  }
  .strip {
    bottom: auto;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: var(--space-xl);
    max-width: none;
    height: var(--strip);
    padding: 0 calc(-1 * var(--bleed));
    overflow: hidden;
    background: var(--del);
    color: var(--del-ink);
    white-space: nowrap;
    animation: fade 160ms 420ms both;
  }
  /* What was deleted is still there, pressed flat. */
  .strip__old {
    display: inline-block;
    font-size: 44px;
    line-height: 1;
    transform: scaleY(0.5);
  }
  .strip__old--name {
    font-family: monospace;
    letter-spacing: 2px;
  }
  .strip__old--tag {
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 30px;
    font-weight: 800;
  }
  .strip__old--title {
    font-family: cursive, Roboto;
    font-size: 38px;
  }
  .strip__old--poster {
    margin-left: -0.062em;
    font-size: 120px;
    font-weight: 500;
    letter-spacing: -0.045em;
    transform: scaleY(0.34);
  }
  .strip__count {
    margin-left: auto;
    font-family: var(--font-outlier);
    font-size: var(--text-sm);
  }
  /* The signs stand in the page's own margin, one to a line, as in any diff. */
  .strip::before,
  .field::before {
    font: 500 14px/22px var(--font-outlier);
    letter-spacing: 0;
    white-space: pre;
  }
  .strip::before {
    content: "−";
    width: 0;
    margin-right: calc(-1 * var(--space-xl));
    text-indent: calc(-1 * var(--sign));
    color: var(--del-ink);
  }
  .field {
    overflow: hidden;
    padding: 10px calc(-1 * var(--bleed)) 0;
  }
  /* Down to the rule: the record under it is as it was. */
  .field.is-part {
    grid-row: 1 / 3;
    bottom: -28px;
  }
  .field::before {
    content: "+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+\A+";
    display: block;
    margin-left: calc(-1 * var(--sign));
    color: var(--color-ok);
  }

  /* The strip takes the room over the capitals, so the line steps down under it. */
  .is-struck .hero__head {
    transform: translateY(14px);
  }
  .is-rewrite .hero__head {
    transform-origin: left bottom;
    animation: rise 560ms cubic-bezier(0.2, 0.9, 0.25, 1.12) both;
  }
  .is-rewrite :is(.hero__foot, .record) {
    animation: rise-small 480ms 180ms var(--ease-out) both;
  }
  @keyframes rise {
    from {
      transform: translateY(420px) scaleY(0.4);
    }
  }
  @keyframes rise-small {
    from {
      transform: translateY(180px);
      opacity: 0;
    }
  }
  @keyframes rise-field {
    from {
      clip-path: inset(100% 0 0);
    }
    to {
      clip-path: inset(0);
    }
  }
  @keyframes fade {
    from {
      opacity: 0;
    }
  }
  @keyframes unroll {
    from {
      transform: scaleY(0);
    }
  }

  /* ---- What the commit on show added: a green band, out to the edge of the screen ---- */

  .hero__foot .is-added,
  .record .is-added {
    position: relative;
    isolation: isolate;
  }
  .is-added::before {
    content: "";
    position: absolute;
    inset: -6px -16px -6px -100vw;
    z-index: -1;
    background: var(--add);
    transform-origin: top;
    animation: unroll 320ms var(--ease-out) both;
  }
  .record .is-added::before {
    inset: 0 0 -8px;
  }
  .btn.is-added {
    outline: 3px solid var(--add);
    outline-offset: 4px;
  }
  .btn.is-added::before {
    content: none;
  }

  /* A narrow laptop: three across, then two across the same width, so no value
     breaks its line and no cell is left empty. */
  @media (min-width: 60.0625rem) and (max-width: 79.9375rem) {
    .hero__foot {
      column-gap: var(--space-lg);
    }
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
      --hero-top: 32px;
      --strip: 30px;
      --sign: 14px;
    }
    /* The bar comes before the record, so it is on the first screen of a phone. */
    .hero__console {
      grid-row: 3;
    }
    .intro,
    .hero__grid > :global(.past),
    .field,
    .strip {
      grid-row: 1 / 3;
    }
    .record {
      grid-row: 4;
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
  @media (max-width: 40rem) {
    /* The tallest of the seven pages, so the bar stands still while they go by. */
    .hero:not(.is-live) .hero__foot {
      align-content: start;
      min-height: 246px;
    }
  }
</style>
