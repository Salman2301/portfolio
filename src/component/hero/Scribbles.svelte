<!-- Notes in the margin of the silly page: what the eyes are doing, and which button to press. -->
<div class="note note--eyes" aria-hidden="true">
  <span>we can see you</span>
  <svg viewBox="0 0 60 44" width="60" height="44"><path d="M4 8 C 22 4, 44 10, 50 34 M50 36 L 40 28 M50 36 L 56 24" /></svg>
</div>
<div class="note note--press" aria-hidden="true">
  <span>press this one</span>
  <svg viewBox="0 0 96 40" width="96" height="40"><path d="M4 30 C 26 4, 60 2, 88 20 M90 21 L 74 20 M90 21 L 84 7" /></svg>
</div>

<style>
  .note {
    position: absolute;
    z-index: 2;
    display: flex;
    gap: 8px;
    font-family: var(--hand);
    font-size: 21px;
    line-height: 1.1;
    color: oklch(50% 0.2 300);
    pointer-events: none;
  }
  .note svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    overflow: visible;
  }
  .note--eyes {
    grid-row: 1 / 2;
    top: 14px;
    right: 118px;
    rotate: 3deg;
  }
  .note--press {
    grid-row: 2 / 3;
    right: 336px;
    bottom: 34px;
    align-items: flex-end;
    rotate: -4deg;
  }
  @media (max-width: 60rem) {
    .note--press {
      display: none;
    }
    .note--eyes {
      top: -22px;
      right: 6px;
      font-size: 15px;
    }
    .note--eyes svg {
      width: 30px;
      height: 22px;
    }
  }
</style>
