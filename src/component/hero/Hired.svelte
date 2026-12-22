<script lang="ts">
  // The offer, accepted: a rubber stamp with today's date on the headline, and confetti that lands on the seam.
  const COLOURS = ["var(--color-accent)", "var(--color-cool)", "var(--color-ok)", "var(--color-bad)", "var(--color-ink)"];
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  // The same throw every time, so the pieces do not jump when the page is drawn again.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const confetti = Array.from({ length: 90 }, (_, i) => ({
    x: random() * 100,
    y: Math.floor(random() ** 3 * 18) - 2,
    turn: Math.round(random() * 360),
    size: 7 + Math.round(random() * 7),
    long: random() > 0.5,
    late: Math.round(random() * 700),
    colour: COLOURS[i % COLOURS.length],
  }));
</script>

<div class="stamp" aria-hidden="true">
  <span>Offer accepted</span>
  <small>{today}</small>
</div>
<div class="confetti" aria-hidden="true">
  {#each confetti as c}
    <i
      style="left: {c.x}%; bottom: {c.y}px; width: {c.size}px; height: {c.long ? c.size / 2 : c.size}px; background: {c.colour}; rotate: {c.turn}deg; animation-delay: {c.late}ms"
    ></i>
  {/each}
</div>

<style>
  .stamp {
    position: absolute;
    grid-row: 1 / 2;
    right: 0;
    bottom: 26%;
    z-index: 3;
    display: grid;
    justify-items: center;
    gap: 2px;
    padding: 0.7em 1.1em 0.6em;
    border: 5px double var(--stamp, var(--color-accent));
    border-radius: 12px;
    color: var(--stamp, var(--color-accent));
    font-size: clamp(13px, 2cqi, 25px);
    font-weight: 500;
    line-height: 1.1;
    white-space: nowrap;
    transform: rotate(-9deg);
    animation: press 380ms 520ms cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
  }
  .stamp small {
    font-family: var(--font-outlier);
    font-size: 0.7em;
  }
  @keyframes press {
    from {
      opacity: 0;
      transform: rotate(4deg) scale(2.6);
    }
  }

  /* Beside “hired” there is room for one word on a line. */
  @media (max-width: 40rem) {
    .stamp {
      bottom: 34%;
      padding: 0.5em 0.6em;
      border-width: 4px;
      font-size: 12px;
      text-align: center;
      white-space: normal;
    }
    .stamp span {
      width: min-content;
    }
    .stamp small {
      white-space: nowrap;
    }
  }

  /* It falls through the whole hero and comes to rest on the thick rule over the record. */
  .confetti {
    position: absolute;
    grid-row: 1 / 3;
    inset: 0 0 -28px;
    z-index: 2;
    pointer-events: none;
  }
  .confetti i {
    position: absolute;
    animation: fall 1300ms cubic-bezier(0.35, 0, 0.7, 1) backwards;
  }
  @keyframes fall {
    from {
      transform: translate3d(40px, -640px, 0) rotate(540deg);
    }
  }
</style>
