<script lang="ts">
  // What a home page needed in 1999 and the rest of the hero does not have.
  const NEWS = [
    "Welcome to my home page!!!",
    "Under construction since 20 December 2023",
    "Now with MCP servers!",
    "Please sign my guestbook",
    "Tell your friends!",
  ];
</script>

<div class="news" aria-hidden="true">
  <div class="news__line">
    {#each [0, 1] as copy (copy)}
      <span>{#each NEWS as item}★ {item} &nbsp;{/each}</span>
    {/each}
  </div>
</div>
<div class="counter" aria-hidden="true">
  <span>You are visitor number</span>
  <span class="counter__digits">{#each "0000001" as digit}<i>{digit}</i>{/each}</span>
  <small>(in this tab)</small>
</div>

<style>
  .news {
    position: absolute;
    top: calc(-1 * var(--hero-top));
    right: var(--bleed);
    left: var(--bleed);
    z-index: 3;
    overflow: hidden;
    border-bottom: 3px ridge #c0c0c0;
    background: #000080;
    color: #ff0;
    font: 700 16px/27px "Comic Sans MS", "Comic Sans", "Chalkboard SE", cursive;
    white-space: nowrap;
  }
  .news__line {
    display: inline-flex;
    animation: news 30s linear infinite;
  }
  @keyframes news {
    to {
      transform: translateX(-50%);
    }
  }
  .counter {
    position: absolute;
    grid-row: 2 / 3;
    inset: auto 0 0;
    z-index: 2;
    display: grid;
    justify-items: center;
    gap: 4px;
    width: max-content;
    margin: 0 auto;
    translate: 22px 0;
    color: #0ff;
    font: 700 14px/1.2 "Comic Sans MS", "Comic Sans", "Chalkboard SE", cursive;
  }
  .counter__digits {
    display: flex;
    gap: 1px;
    padding: 3px;
    border: 3px inset #c0c0c0;
    background: #555;
  }
  .counter__digits i {
    width: 22px;
    background: #000;
    color: #0f0;
    font: 700 24px/30px "Courier New", monospace;
    text-align: center;
  }
  /* A narrow laptop has a smaller gap between the words and the buttons. */
  @media (max-width: 79.9375rem) {
    .counter {
      translate: 40px 0;
      font-size: 10px;
    }
    .counter__digits i {
      width: 15px;
      font-size: 17px;
      line-height: 22px;
    }
  }
  @media (max-width: 64rem) {
    .counter {
      display: none;
    }
  }
</style>
