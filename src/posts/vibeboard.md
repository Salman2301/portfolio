---
title: "Vibeboard: every screen of your app on one board"
description: "Why I built Vibeboard, a board of every screen of an app captured by its e2e flows and tied to git, where a comment on a screenshot becomes a coding-agent task."
date: 2026-12-17
tags: [vibeboard, open source, e2e testing, coding agents]
image: /asset/projects/vibeboard-board.jpg
imageSize: [1600, 1000]
imageAlt: "The Vibeboard board of ProShop, an e-commerce app: its home and product pages as screenshots in user-flow lanes"
---

Every app is really a collection of screens. But the screens you picture in your head drift away from the ones
your users get. A change on the dashboard shifts a button on mobile. A redesign lands on desktop and nobody checks
the tablet. And now coding agents change the UI too, often without ever looking at it.

Reviewing all of that used to mean clicking through the app, resizing the browser and pasting screenshots into
chat. I wanted one place where I could see every screen at once, know exactly which code each screenshot came
from, and point at the thing that should change.

That is [Vibeboard](https://github.com/Salman2301/vibeboard). It's open source under the Apache 2.0 license.

<video src="/asset/projects/vibeboard-walkthrough.mp4" poster="/asset/projects/vibeboard-walkthrough.jpg" controls muted playsinline preload="metadata" width="1280" height="800" aria-label="A walkthrough of Vibeboard on real open-source apps: the home page, ProShop's board, a screen and its steps, the hackathon-starter board, a try built by Claude, the design canvas and the stations"></video>

A minute of Vibeboard on real open-source apps, running on my Mac mini.

## Why I built it

I run several coding agents at once, and the tools around them kept getting in my way. Each of these is a problem
I hit myself:

- **Worktrees were eating my disk.** Every agent thread made a fresh git worktree with its own `node_modules`,
  build caches and dev servers, and my 1 TB MacBook kept running out of space. Vibeboard keeps a few warm
  checkouts per project, called stations, and reuses them across threads.
- **Reviewing flows as a team.** The e2e flows lay every screen out on a whiteboard, so a team can walk through
  each user flow together and leave comments and sticky notes right on the screens.
- **Catching AI slop quickly.** A before-and-after comparison puts the new screen next to the old one, so an
  unwanted change an agent slipped in is obvious at a glance.
- **Simulators that don't sink the machine.** It runs one to three iOS simulators at most, so agents share CPU
  and memory instead of starting one each until the laptop grinds to a halt.
- **Works with the tools I already use.** It is tightly connected to [T3 Code](https://t3.codes), so I keep my
  favourite agent tools, switch between model providers and move between tasks without losing context.
- **Manual testing from anywhere.** Right-click anywhere on a screen to start its Maestro flow automatically,
  then carry on testing by hand from that point.

## The idea

Four rules shape it:

1. **Your e2e tests take the screenshots.** A screen exists on the board only because a Playwright flow (web) or
   a Maestro flow (iOS) reached it and took a screenshot. Nothing on the board is taken by hand.
2. **Every screenshot is a git state.** Each one records the branch, the commit and even the uncommitted changes
   it was captured from.
3. **A comment is a task.** Pin a comment on a screenshot and it becomes a thread in
   [T3 Code](https://t3.codes), the app that runs the coding agents, with the screenshot and the element you
   pinned.
4. **Vibeboard does the bookkeeping, the agent does the code.** When the agent's turn ends, Vibeboard runs the
   flows again from the agent's checkout. The agent never has to remember to.

## How it works

**Projects and flows.** A project is a git repository with a `vibeboard.config.json` that lists its apps, their
flows and the dev servers the flows need. `vibeboard init` finds the apps and flows in a repo and proposes that
config; nothing is written until you confirm it. Each flow becomes a lane on the board, and each screenshot a
card in it. Arrows show the step that led from one screen to the next.

![The board of hackathon-starter: its AI chat and examples pages, captured by flows a coding agent wrote](/asset/blog/vibeboard-board-hackathon.jpg)

**Versions.** When the code changes, the screens it touches are captured again, and each screen keeps every
version it ever had. You can compare any two side by side, with a swipe, as an onion skin or as a pixel diff that
shows how much changed. Screens that changed when no task asked for it are flagged as unexpected.

![One screen of ProShop with the steps its flow took to get there, and a try waiting for review](/asset/blog/vibeboard-screen-viewer.jpg)

**Comments become tries.** Press C, click the spot that should change and say what you want. Vibeboard forks a T3
Code thread from that exact git state. When the agent's turn ends, its flows run again and the new screenshots
appear as a *try* next to the old screen. Compare the tries, apply the one you like, and Vibeboard lands it on the
branch the screenshot came from. It never touches your index, working tree or branches unless you ask: its own git
writes are plumbing and fast-forward-only merges.

![A try: the screens Claude built, next to its thread explaining what it changed and how it checked it](/asset/blog/vibeboard-try.jpg)

**Design first.** The canvas is a design page. Draw a screen or ask the AI for one, then Build turns it into real
code, and each frame shows when its try is ready.

![The design canvas with three frames, Today, Habit detail and an empty state, each marked Try ready](/asset/blog/vibeboard-design-canvas.jpg)

**Stations.** A thread doesn't get a fresh worktree each time. It works in one of the project's stations: a few
checkouts Vibeboard keeps warm, with `node_modules`, build caches and dev servers still there from the last thread.
That is what keeps a try fast.

**Right-click a screen.** The menu holds what you can do with that screen: open its URL in your own browser, copy
its route or image, share it as a guest link, leave a comment on that spot, look through its component tree or
capture it again. When a flow reaches the screen, you can open it in a test browser too.

![The right-click menu on this site's own "Post not found" screen, with its actions to open, share, comment on and recapture it](/asset/blog/vibeboard-right-click.jpg)

**Guests.** A guest link shares a board through a tunnel (zrok, cloudflared or Tailscale Funnel). Teammates can
view or comment, and nothing they write reaches an agent until you approve it.

**Agents.** `vibeboard mcp install` registers its MCP server with Claude Code, Codex and Claude Desktop, so agents
can capture screens, read the board and answer comments themselves. Anything you can do in the app, an agent can
do over MCP.

## Try it

You need Node.js 22.18 or newer, pnpm and git.

```sh
git clone https://github.com/Salman2301/vibeboard.git
cd vibeboard
pnpm install
pnpm build
pnpm exec playwright install chromium
npm install -g .
vibeboard serve
```

`vibeboard serve` opens the board at `http://127.0.0.1:4747`. On the empty home page, **Try the demo project**
adds a small demo app and captures its screens in a few seconds. `vibeboard doctor` checks what is installed and
says how to fix what is missing. To turn comments into code changes, start T3 Code on the same machine and pair it
from the home page.

Vibeboard keeps everything in `~/.vibeboard`, listens on `127.0.0.1` only and sends no telemetry.

## What's next

Screen sizes on every runner, mobile included, and git and code as first-class parts of the board, so you can
stage, commit and edit without leaving it. Android isn't supported yet.

Issues and pull requests are welcome, especially flow examples and new runners:
[github.com/Salman2301/vibeboard](https://github.com/Salman2301/vibeboard).
