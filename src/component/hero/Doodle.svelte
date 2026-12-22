<script lang="ts">
  // The headline as a drawing: every letter is somebody, with eyes that follow the pointer and shoes to dance in.
  // It lies over the real h1, which keeps the words for everyone who is not looking.
  import { onMount } from "svelte";

  export let text: string;
  /** Goes up by one each time the name is pressed: everybody jumps. */
  export let hops = 0;

  const CRAYONS = [
    "oklch(70% 0.19 32)",
    "oklch(84% 0.16 88)",
    "oklch(72% 0.15 245)",
    "oklch(76% 0.16 150)",
    "oklch(74% 0.16 350)",
    "oklch(80% 0.15 65)",
    "oklch(68% 0.16 300)",
  ];
  const TILT = [-5, 8, 3, -4, 4, -3, 2, -5, 4];
  /** Where each one looks before there is a pointer: one of them always looks at the wrong thing. */
  const GAZE = [
    [0.5, 0.7],
    [0, 0],
    [0.8, 0.2],
    [0.7, 0.6],
    [-0.8, 0.3],
    [0.2, 0.9],
    [-0.6, 0.6],
    [0.9, -0.1],
    [-0.9, 0.2],
  ];
  /** The hole in a round letter is its mouth: how far in it is, and how far over the line. */
  const MOUTH: Record<string, [number, number]> = {
    a: [0.255, 0.15],
    e: [0.29, 0.36],
    o: [0.3, 0.26],
    b: [0.32, 0.26],
    d: [0.28, 0.26],
    p: [0.32, 0.26],
    q: [0.28, 0.26],
    g: [0.28, 0.28],
  };
  const isTall = (ch: string) => /[\p{Lu}\p{N}bdfhijklt]/u.test(ch);
  const isThin = (ch: string) => /[Iijl1tf]/.test(ch);
  const isMark = (ch: string) => !/[\p{L}\p{N}]/u.test(ch);

  let line: HTMLElement;
  let fit = 1;
  let ready = false;
  let frame = 0;

  $: letters = [...text].map((ch, i) => ({
    ch,
    crayon: isMark(ch) ? "var(--line)" : CRAYONS[i % CRAYONS.length],
    tilt: TILT[i % TILT.length],
    gaze: GAZE[i % GAZE.length],
    top: isTall(ch) ? 0.71 : 0.53,
    eyes: isMark(ch) ? 0 : isThin(ch) ? 1 : 2,
    mouth: MOUTH[ch],
  }));
  $: if (ready) measure(letters.length);

  onMount(() => {
    ready = true;
    return () => cancelAnimationFrame(frame);
  });

  /** The dancers take more room than the type did: the line is made to fit its headline. */
  function measure(_: number) {
    requestAnimationFrame(() => {
      if (!line?.parentElement) return;
      const room = line.parentElement.clientWidth;
      const now = line.offsetWidth;
      if (now) fit = Math.min(1, (fit * room) / now);
    });
  }

  function look(event: PointerEvent) {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!line) return;
      const boxes = [...line.querySelectorAll<HTMLElement>(".eyes")].map((el) => ({ el, box: el.getBoundingClientRect() }));
      for (const { el, box } of boxes) {
        const x = event.clientX - (box.left + box.width / 2);
        const y = event.clientY - (box.top + box.height / 2);
        const away = Math.hypot(x, y) || 1;
        const pull = Math.min(1, away / 80);
        el.style.setProperty("--x", String((x / away) * pull));
        el.style.setProperty("--y", String((y / away) * pull));
      }
    });
  }
</script>

<svelte:window on:pointermove={look} />

<!-- Three drawings of the same wobble: switching between them makes the ink look alive. -->
<svg class="ink" width="0" height="0" aria-hidden="true">
  {#each [3, 11, 27] as seed, i}
    <filter id="hero-ink-{i}" x="-5%" y="-10%" width="110%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="1" {seed} result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
      <!-- The displaced edge comes out in steps; this rounds them off. -->
      <feGaussianBlur stdDeviation="0.45" />
    </filter>
  {/each}
</svg>

<span class="doodle" aria-hidden="true" style="--fit: {fit}">
  <span class="line" bind:this={line}>
    {#key hops}
      {#each letters as l, i}
        <span class="one" class:is-space={l.ch === " "} style="--i: {i}; --crayon: {l.crayon}; --tilt: {l.tilt}deg">
          {#if l.eyes}
            <span class="legs"><i></i><i></i></span>
          {/if}
          {#if l.mouth}
            <span class="mouth" style="left: {l.mouth[0]}em; bottom: calc(var(--below) + {l.mouth[1]}em)"></span>
          {/if}
          <span class="glyph">{l.ch}</span>
          {#if l.eyes}
            <span class="eyes" class:is-one={l.eyes === 1} style="bottom: calc(var(--below) + {l.top}em); --x: {l.gaze[0]}; --y: {l.gaze[1]}">
              {#each Array(l.eyes) as _}<i></i>{/each}
            </span>
          {/if}
        </span>
      {/each}
    {/key}
  </span>
</span>

<style>
  .ink {
    position: absolute;
  }
  .doodle {
    --line: oklch(22% 0.03 60);
    /* From the bottom of a letter's box up to the line it stands on. */
    --below: 0.21em;
    position: absolute;
    /* The headline hangs a little into the margin; the drawing stands in the middle of the measure. */
    inset: 0 0 0 0.062em;
    z-index: 1;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    font-size: calc(1em * var(--fit) * 0.94);
    line-height: 1;
    letter-spacing: 0;
    pointer-events: none;
    filter: url(#hero-ink-0);
    animation: boil 480ms steps(1) infinite;
  }
  @keyframes boil {
    0% {
      filter: url(#hero-ink-0);
    }
    33% {
      filter: url(#hero-ink-1);
    }
    66% {
      filter: url(#hero-ink-2);
    }
  }
  .line {
    display: inline-flex;
    margin-bottom: 0.03em;
  }
  .one {
    position: relative;
    display: inline-block;
    transform: rotate(var(--tilt));
    transform-origin: 50% 80%;
    animation:
      land 520ms calc(var(--i) * 45ms) var(--ease-out) backwards,
      dance 900ms calc(600ms + var(--i) * 110ms) ease-in-out infinite alternate;
  }
  .one.is-space {
    width: 0.2em;
  }
  @keyframes land {
    0% {
      transform: translateY(-1.2em) rotate(calc(var(--tilt) * -4));
    }
    60% {
      transform: translateY(0) scaleY(0.82) rotate(var(--tilt));
    }
  }
  @keyframes dance {
    from {
      transform: rotate(var(--tilt));
    }
    50% {
      transform: translateY(-0.035em) rotate(0deg);
    }
    to {
      transform: rotate(calc(var(--tilt) * -1));
    }
  }
  .glyph {
    position: relative;
    color: var(--crayon);
    -webkit-text-stroke: 0.05em var(--line);
    paint-order: stroke fill;
  }

  .eyes {
    position: absolute;
    left: 50%;
    display: flex;
    transform: translate(-50%, 50%);
  }
  .eyes i {
    position: relative;
    width: 0.19em;
    height: 0.2em;
    border: 0.022em solid var(--line);
    border-radius: 50%;
    background: white;
  }
  .eyes i + i {
    width: 0.16em;
    height: 0.17em;
    margin: 0.02em 0 0 -0.03em;
  }
  .eyes.is-one i {
    width: 0.21em;
    height: 0.22em;
  }
  .eyes i::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0.075em;
    height: 0.08em;
    border-radius: 50%;
    background: var(--line);
    transform: translate(calc(-50% + var(--x) * 0.036em), calc(-50% + var(--y) * 0.036em));
  }

  /* Behind the letter: only the hole shows it. */
  .mouth {
    position: absolute;
    width: 0.32em;
    height: 0.24em;
    border-radius: 45%;
    background: radial-gradient(ellipse 42% 50% at 46% 100%, oklch(76% 0.15 10) 96%, oklch(36% 0.13 20) 100%);
    transform: translate(-50%, 50%);
  }

  .legs {
    position: absolute;
    right: 18%;
    bottom: 0;
    left: 18%;
    display: flex;
    justify-content: space-between;
    height: calc(var(--below) + 0.03em);
  }
  .legs i {
    position: relative;
    width: 0.034em;
    height: 100%;
    background: var(--line);
  }
  .legs i::after {
    content: "";
    position: absolute;
    bottom: -0.02em;
    left: -0.02em;
    width: 0.12em;
    height: 0.062em;
    border: 0.016em solid var(--line);
    border-radius: 0.05em 0.07em 0.02em 0.02em;
    background: var(--crayon);
  }
  .legs i:first-child::after {
    right: -0.02em;
    left: auto;
    border-radius: 0.07em 0.05em 0.02em 0.02em;
  }
</style>
