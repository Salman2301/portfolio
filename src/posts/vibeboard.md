---
title: "vibeboard: every screen of your app on one board"
description: "Why I built vibeboard, a board of every screen of an app captured by its e2e flows and tied to git, where a comment on a screenshot becomes a coding-agent task."
date: 2026-12-17
tags: [vibeboard, open source, e2e testing, coding agents]
image: /asset/projects/vibeboard-board.jpg
imageSize: [1600, 1000]
imageAlt: "The vibeboard board: two user flows as lanes of screenshots, with pinned comments beside them"
---

Every app is really a collection of screens. But the screens you picture in your head drift away from the ones
your users get. A change on the dashboard shifts a button on mobile. A redesign lands on desktop and nobody checks
the tablet. And now coding agents change the UI too, often without ever looking at it.

Reviewing all of that used to mean clicking through the app, resizing the browser and pasting screenshots into
chat. I wanted one place where I could see every screen at once, know exactly which code each screenshot came
from, and point at the thing that should change.

That is [vibeboard](https://github.com/Salman2301/vibeboard). It's open source under the Apache 2.0 license.

![The vibeboard board: two flows as lanes, four screens, pinned comments and sticky notes](/asset/projects/vibeboard-board.jpg)

## The idea

Four rules shape it:

1. **Your e2e tests take the screenshots.** A screen exists on the board only because a Playwright flow (web) or
   a Maestro flow (iOS) reached it and took a screenshot. Nothing on the board is taken by hand.
2. **Every screenshot is a git state.** Each one records the branch, the commit and even the uncommitted changes
   it was captured from.
3. **A comment is a task.** Pin a comment on a screenshot and it becomes a thread in
   [T3 Code](https://t3.codes), the app that runs the coding agents, with the screenshot and the element you
   pinned.
4. **vibeboard does the bookkeeping, the agent does the code.** When the agent's turn ends, vibeboard runs the
   flows again from the agent's checkout. The agent never has to remember to.

## How it works

**Projects and flows.** A project is a git repository with a `vibeboard.config.json` that lists its apps, their
flows and the dev servers the flows need. `vibeboard init` finds the apps and flows in a repo and proposes that
config; nothing is written until you confirm it. Each flow becomes a lane on the board, and each screenshot a
card in it. Arrows show the step that led from one screen to the next.

**Versions.** When the code changes, the screens it touches are captured again, and each screen keeps every
version it ever had. You can compare any two side by side, with a swipe, as an onion skin or as a pixel diff that
shows how much changed. Screens that changed when no task asked for it are flagged as unexpected.

**Comments become tries.** Press C, click the spot that should change and say what you want. vibeboard forks a T3
Code thread from that exact git state. When the agent's turn ends, its flows run again and the new screenshots
appear as a *try* next to the old screen. Compare the tries, apply the one you like, and vibeboard lands it on the
branch the screenshot came from. It never touches your index, working tree or branches unless you ask: its own git
writes are plumbing and fast-forward-only merges.

**Stations.** A thread doesn't get a fresh worktree each time. It works in one of the project's stations: a few
checkouts vibeboard keeps warm, with `node_modules`, build caches and dev servers still there from the last thread.
That is what keeps a try fast.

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

vibeboard keeps everything in `~/.vibeboard`, listens on `127.0.0.1` only and sends no telemetry.

## What's next

Screen sizes on every runner, mobile included, and git and code as first-class parts of the board, so you can
stage, commit and edit without leaving it. Android isn't supported yet.

Issues and pull requests are welcome, especially flow examples and new runners:
[github.com/Salman2301/vibeboard](https://github.com/Salman2301/vibeboard).
