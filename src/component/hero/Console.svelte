<script lang="ts">
  // The bar under the hero. While the history replays it is the caption and the transport; after that it takes
  // the visitor's requests. The rail holds every commit on the page: Salman's, then the visitor's.
  import { createEventDispatcher, onMount } from "svelte";
  import { base } from "$app/paths";
  import { actAt, commitAt, COMMITS, LIVE, REWRITE, stamp, START } from "$lib/hero/history";
  import { ASK_MAX, CHIPS, type Change, type Link } from "$lib/hero/requests";

  export let position: number;
  export let playing: boolean;
  export let changes: Change[];
  /** The page's last answer, when it was not a change. */
  export let said: { title: string; text: string; link?: Link } | null;

  const dispatch = createEventDispatcher<{
    seek: number;
    toggle: undefined;
    skip: undefined;
    replay: undefined;
    ask: string;
  }>();

  let ask = "";
  let input: HTMLInputElement;
  let rail: HTMLElement;
  let typing: ReturnType<typeof setInterval>;
  let onRail = false;
  let placeholder = "Tell this page what to change";

  // The long one does not fit beside the button on a phone.
  onMount(() => {
    if (window.matchMedia("(max-width: 40rem)").matches) placeholder = "What should change?";
  });

  $: act = actAt(position);
  $: commit = commitAt(position);
  $: when = commit ? stamp(commit.date).split(", ") : [];
  $: live = position >= LIVE;
  $: mine = position > LIVE ? changes[position - LIVE - 1] : undefined;
  $: last = LIVE + changes.length;
  $: title =
    act === "start"
      ? "Starting in 2023."
      : act === "by-hand"
        ? "2023. By hand."
        : act === "with-agents"
          ? "2026. With agents."
          : (said?.title ?? (mine ? "Committed." : "Your turn."));
  $: note =
    act === "start"
      ? "In a hurry? Scroll on, or skip to today."
      : live
        ? (said?.text ?? mine?.reply ?? "You have commit access to this page.")
        : (commit?.note ?? "");

  /** What the slider says at each stop. */
  function describe(at: number): string {
    const c = commitAt(at);
    if (c) return `${stamp(c.date)}: ${c.subject}`;
    if (at === START) return "Before the first commit";
    const own = changes[at - LIVE - 1];
    return own ? `You: ${own.ask}` : "Today";
  }

  function submit() {
    clearInterval(typing);
    dispatch("ask", ask);
    ask = "";
  }

  /** A button under the prompt types its request where the visitor can see it, then sends it. */
  function press(chip: string) {
    clearInterval(typing);
    const unfinished = chip.endsWith(" ");
    if (unfinished || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ask = chip;
      if (unfinished) input.focus();
      else submit();
      return;
    }
    let shown = 0;
    ask = "";
    typing = setInterval(() => {
      ask = chip.slice(0, ++shown);
      if (shown === chip.length) {
        clearInterval(typing);
        typing = setTimeout(submit, 160);
      }
    }, 24);
  }

  /** The stop nearest to the pointer. */
  function drag(event: PointerEvent) {
    const stops = [...rail.querySelectorAll<HTMLElement>("[data-stop]")];
    let best = stops[0];
    let gap = Infinity;
    for (const stop of stops) {
      const box = stop.getBoundingClientRect();
      const away = Math.abs(event.clientX - (box.left + box.width / 2));
      if (away < gap) [best, gap] = [stop, away];
    }
    const at = Number(best.dataset.stop);
    if (at !== position) dispatch("seek", at);
  }
  function grab(event: PointerEvent) {
    if (event.button !== 0) return;
    rail.setPointerCapture(event.pointerId);
    drag(event);
  }
  function move(event: PointerEvent) {
    if (rail.hasPointerCapture(event.pointerId)) drag(event);
  }
</script>

<section class="console no-print" class:is-live={live} aria-label="Edit this page">
  <div class="top">
    <div class="say" role={live ? "status" : undefined}>
      <p class="say__title">{title}</p>
      <p class="say__note">
        {note}
        {#if live && said?.link}
          <a class="link" href={said.link.href.startsWith("/") ? base + said.link.href : said.link.href}>{said.link.label}</a>
        {/if}
      </p>
    </div>

    {#if live}
      <form class="prompt" on:submit|preventDefault={submit}>
        <label class="visually-hidden" for="hero-ask">Tell this page what to change</label>
        <div class="prompt__line">
          <span class="prompt__sign" aria-hidden="true">›</span>
          <input
            id="hero-ask"
            type="text"
            bind:this={input}
            bind:value={ask}
            {placeholder}
            maxlength={ASK_MAX}
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="go"
            on:input={() => clearInterval(typing)}
          />
          <button class="btn prompt__send" type="submit">Commit</button>
        </div>
        <p class="prompt__fine">Rules in your browser, not a model. Nothing you type is sent anywhere.</p>
      </form>
    {:else}
      <div class="commit measured">
        {#if commit}
          <p class="commit__head">
            <span class="commit__hash">commit {commit.hash}</span>
            <span>{when[0]}</span>
            <span class="commit__time">{when[1]}</span>
            <span class="commit__count"><span class="added">+{commit.added}</span> <span class="removed">−{commit.removed}</span></span>
          </p>
          <p class="commit__subject">{commit.subject}</p>
          {#each commit.diff as line}
            <p class={line.sign === "+" ? "added" : "removed"}>{line.sign} {line.code}</p>
          {/each}
        {:else}
          <p class="commit__type">$ git log --reverse -p</p>
        {/if}
      </div>
    {/if}
  </div>

  <div class="bar">
    {#if live}
      <button class="tool" type="button" on:click={() => dispatch("replay")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.7 9.7 0 0 0-6.7 2.7L3 8M3 3v5h5" /></svg>Replay
      </button>
    {:else}
      <button class="tool" type="button" on:click={() => dispatch("toggle")}>
        {#if playing}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>Pause
        {:else}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l12 8-12 8z" /></svg>Play
        {/if}
      </button>
    {/if}

    <div class="rail" class:has-focus={onRail}>
      <input
        class="visually-hidden"
        type="range"
        min={START}
        max={last}
        step="1"
        value={position}
        aria-label="This page’s history"
        aria-valuetext={describe(position)}
        on:input={(e) => dispatch("seek", Number(e.currentTarget.value))}
        on:focus={(e) => (onRail = e.currentTarget.matches(":focus-visible"))}
        on:blur={() => (onRail = false)}
      />
      <!-- For the pointer; the slider above is the same control for keys and screen readers. -->
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <div class="rail__track" bind:this={rail} on:pointerdown={grab} on:pointermove={move} aria-hidden="true">
        <span class="rail__label">2023</span>
        {#each COMMITS as c, i (c.hash)}
          {#if i === REWRITE - 1}
            <span class="rail__gap"><span>3 years</span></span>
            <span class="rail__label">2026</span>
          {/if}
          <span class="rail__stop" class:is-past={position > i + 1} class:is-here={position === i + 1} data-stop={i + 1} title={describe(i + 1)}></span>
        {/each}
        <span class="rail__label rail__label--you">you</span>
        {#each [null, ...changes] as change, i}
          <span
            class="rail__stop rail__stop--you"
            class:is-past={position > LIVE + i}
            class:is-here={position === LIVE + i}
            data-stop={LIVE + i}
            title={describe(LIVE + i)}
          ></span>
        {/each}
      </div>
    </div>

    {#if live}
      <div class="chips">
        {#each CHIPS as chip}
          <button class="chip" type="button" on:click={() => press(chip)}>{chip.trim()}{chip.endsWith(" ") ? "…" : ""}</button>
        {/each}
      </div>
    {:else}
      <button class="tool tool--skip" type="button" on:click={() => dispatch("skip")}>Skip to today</button>
    {/if}
  </div>
</section>

<style>
  /* A slab like the nav: one bar cut into cells by hairlines. */
  .console {
    overflow: hidden;
    border: var(--rule-hair) solid var(--color-rule-2);
    border-radius: var(--radius-card);
    background: var(--color-paper-3);
    color: var(--color-ink);
    text-align: left;
  }
  .top {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    height: 98px;
  }
  .say {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-2xs);
    padding: 0 var(--space-lg);
    border-right: var(--rule-hair) solid var(--color-rule);
  }
  .say__title {
    font-size: var(--text-xl);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
  .say__note {
    font-size: var(--text-sm);
    line-height: 1.4;
    color: var(--color-ink-2);
  }

  /* The commit on show, as git prints it. */
  .commit {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    padding: 0 var(--space-lg);
    font-size: var(--text-xs);
    line-height: 1.5;
    color: var(--color-ink-2);
  }
  .commit > p {
    max-width: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: pre;
  }
  .commit__head {
    display: flex;
    gap: var(--space-md);
  }
  .commit__hash {
    color: var(--color-cool);
  }
  .commit__count {
    margin-left: auto;
  }
  .commit__subject {
    color: var(--color-ink);
  }
  .commit__type {
    font-size: var(--text-lg);
    color: var(--color-ink);
  }
  .added {
    color: var(--color-ok);
  }
  .removed {
    color: var(--color-bad);
  }

  .prompt {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-3xs);
    min-width: 0;
    padding: 0 var(--space-md) 0 var(--space-lg);
  }
  .prompt:focus-within {
    box-shadow: inset 0 0 0 2px var(--color-focus);
  }
  .prompt__line {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }
  .prompt__sign {
    font-size: var(--text-2xl);
    font-weight: 500;
    line-height: 1;
    color: var(--color-accent);
  }
  .prompt input {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-ink);
    font-size: var(--text-xl);
    letter-spacing: -0.01em;
  }
  .prompt input::placeholder {
    color: var(--color-muted);
    opacity: 1;
  }
  /* The ring is on the whole cell. */
  .prompt input:focus {
    outline: none;
  }
  .prompt__send {
    min-height: 44px;
  }
  .prompt__fine {
    font-size: var(--text-xs);
    line-height: 1.4;
    color: var(--color-muted);
  }

  .bar {
    display: flex;
    align-items: stretch;
    height: 48px;
    border-top: var(--rule-hair) solid var(--color-rule);
  }
  .tool {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    padding: 0 var(--space-md) 0 var(--space-lg);
    border: 0;
    border-right: var(--rule-hair) solid var(--color-rule);
    background: none;
    color: var(--color-ink-2);
    font-size: var(--text-sm);
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--dur-short) var(--ease-out);
  }
  .tool svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .tool:hover {
    color: var(--color-accent);
  }
  .tool--skip {
    padding: 0 var(--space-lg);
    border-right: 0;
    border-left: var(--rule-hair) solid var(--color-rule);
  }
  .tool:focus-visible,
  .chip:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }

  /* It gives way before the buttons beside it do, as the visitor's commits pile up. */
  .rail {
    position: relative;
    display: flex;
    flex: 0 100 auto;
    align-items: center;
    min-width: 300px;
    padding: 0 var(--space-md);
  }
  .console:not(.is-live) .rail {
    flex: 1;
  }
  .rail.has-focus {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
  .rail__track {
    display: flex;
    flex: 1;
    min-width: 0;
    align-items: center;
    height: 100%;
    font-family: var(--font-outlier);
    font-size: var(--text-xs);
    color: var(--color-muted);
    cursor: pointer;
    user-select: none;
    touch-action: none;
  }
  .rail__label {
    padding: 0 var(--space-2xs) 0 0;
  }
  .rail__stop + .rail__label {
    padding-left: var(--space-xs);
  }
  .rail__label--you {
    color: var(--color-focus);
  }
  .rail__stop {
    position: relative;
    display: grid;
    flex: 0 1 auto;
    place-items: center;
    width: 22px;
    min-width: 8px;
    height: 100%;
  }
  .console:not(.is-live) .rail__stop {
    flex: 1 0 22px;
  }
  /* The line between stops. */
  .rail__stop::before {
    content: "";
    position: absolute;
    top: 50%;
    right: 0;
    left: 0;
    height: 1px;
    background: var(--color-rule-2);
  }
  .rail__stop::after {
    content: "";
    position: relative;
    width: 10px;
    height: 10px;
    border: 1.5px solid var(--color-muted);
    border-radius: 50%;
    background: var(--color-paper-3);
    transition:
      transform var(--dur-short) var(--ease-out),
      background-color var(--dur-short) var(--ease-out);
  }
  .rail__stop.is-past::after {
    border-color: var(--color-ink-2);
    background: var(--color-ink-2);
  }
  .rail__stop--you::after,
  .rail__stop--you.is-past::after {
    border-color: var(--color-accent);
  }
  .rail__stop--you.is-past::after {
    background: var(--color-accent);
  }
  .rail__stop.is-here::after {
    border-color: var(--color-accent);
    background: var(--color-accent);
    transform: scale(1.4);
  }
  .rail__gap {
    position: relative;
    display: grid;
    flex: 0 1 auto;
    place-items: center;
    width: 104px;
    min-width: 72px;
  }
  .console:not(.is-live) .rail__gap {
    flex: 2 0 84px;
  }
  .rail__gap::before {
    content: "";
    position: absolute;
    top: 50%;
    right: var(--space-2xs);
    left: 0;
    border-top: 1px dashed var(--color-rule-2);
  }
  .rail__gap span {
    position: relative;
    white-space: nowrap;
    padding: 0 var(--space-2xs);
    background: var(--color-paper-3);
  }

  .chips {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--space-xs);
    min-width: 0;
    padding: 0 var(--space-sm);
    overflow-x: auto;
    border-left: var(--rule-hair) solid var(--color-rule);
    scrollbar-width: none;
    /* Only what runs past the row's own padding fades. */
    mask-image: linear-gradient(90deg, #000 calc(100% - var(--space-sm)), transparent);
  }
  .chip {
    flex: 0 0 auto;
    height: 32px;
    padding: 0 var(--space-sm);
    border: var(--rule-hair) solid var(--color-rule-2);
    border-radius: var(--radius-pill);
    background: var(--color-paper-2);
    color: var(--color-ink);
    font-size: var(--text-sm);
    white-space: nowrap;
    cursor: pointer;
    transition: border-color var(--dur-short) var(--ease-out);
  }
  .chip:hover {
    border-color: var(--color-accent);
  }
  /* To the right when they fit; when they do not, the row scrolls from the first one. */
  .chip:first-child {
    margin-left: auto;
  }

  @media (max-width: 60rem) {
    .top {
      grid-template-columns: minmax(0, 1fr);
      height: auto;
    }
    .say {
      min-height: 78px;
      padding: var(--space-sm) var(--space-md);
      border-right: 0;
      border-bottom: var(--rule-hair) solid var(--color-rule);
    }
    .prompt,
    .commit {
      height: 92px;
      padding: 0 var(--space-md);
    }
    .bar {
      flex-wrap: wrap;
      height: auto;
    }
    .rail {
      order: -1;
      flex: 1 0 100% !important;
      height: 44px;
      padding: 0 var(--space-md);
      border-bottom: var(--rule-hair) solid var(--color-rule);
    }
    .rail__stop {
      flex: 1 1 8px !important;
    }
    .rail__gap {
      flex: 2 1 72px !important;
    }
    .tool {
      height: 48px;
      padding: 0 var(--space-md);
    }
    .tool--skip {
      flex: 1;
      justify-content: center;
    }
    .chips {
      flex: 1;
      height: 48px;
    }
  }
  @media (max-width: 40rem) {
    /* The hour is in the note over it when it matters. */
    .commit__time {
      display: none;
    }
    .prompt {
      padding-right: var(--space-xs);
    }
    .prompt__line {
      gap: var(--space-xs);
    }
    .prompt input {
      font-size: var(--text-lg);
    }
    .prompt__send {
      padding: 0 var(--space-md);
    }
    .rail__track {
      font-size: 0.75rem;
    }
    .rail__stop::after {
      width: 8px;
      height: 8px;
    }
  }
</style>
