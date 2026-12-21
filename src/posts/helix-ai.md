---
title: "How Helix AI won an Honorable Mention in Google’s Chrome Built-in AI Challenge"
description: "Four of us built Helix AI in a two-week hackathon: a Chrome extension that lets anyone chat with the page they are on, running on Chrome's on-device Gemini Nano. Out of more than 1,300 submissions, Google gave it an Honorable Mention."
date: 2026-12-17
tags: [chrome extension, ai, gemini nano, hackathon]
image: /asset/projects/helix-ai.jpg
imageSize: [1440, 900]
imageAlt: "The Helix AI site: 'Chat with Any Website. Keep Your Privacy Intact.' inside a glowing ring, with an Install Extension button"
---

In 2025 Google ran the [Chrome Built-in AI Challenge](https://googlechromeai2025.devpost.com/), a hackathon to build something
with the AI models that now ship inside Chrome itself. Four of us had two weeks. We built
[Helix AI](https://helix-ai.ascodelabs.com), and out of more than 1,300 submissions Google
[gave it an Honorable Mention](https://developer.chrome.com/blog/ai-challenge-winners-2025).

## The problem we started with

We began with a narrow goal: help people who find the web hard to use, such as people with low vision and older
users who struggle with busy, complex sites every day. The idea grew into a sidebar that anyone can use to
summarize a page, ask questions about it and chat with it, without leaving the tab.

## Experimental features, inside the browser

The interesting part of the challenge was the material. Chrome now ships Gemini Nano, a small model that runs on
the device, with experimental APIs on top of it. We used almost all of them:

- **Prompt** for chatting with the page, with images attached.
- **Summarize** for long articles, with a choice of tone and length.
- **Write and Rewrite** for drafting emails, posts and replies in any text field.
- **Translate and Language Detection** to read a page in your own language.
- **Proofreader** to clean up what you wrote.

Because the model runs on the device, the page you are reading never leaves your machine. For harder questions,
Helix can switch to a cloud model such as Gemini or OpenAI with your own key.

## What we built

- **A sidebar chat** that knows the page you are on and pulls in its content when your question needs it.
- **A selection popup:** highlight any text to summarize, explain, rewrite, translate or add it to the chat.
- **Right-click to add an image** from any page to the conversation, or ask out loud with the microphone.
- **A writer popup** for drafting in any input on any site, with tone and output language options.
- **Settings** to pick the model, turn each surface on or off and set keyboard shortcuts.

We built it with [WXT](https://wxt.dev), TypeScript and Svelte 5. Each surface is its own entry point, and the
popups are injected into pages inside a Shadow DOM so a site's styles can't break them. The Vercel AI SDK puts
the built-in model and the cloud providers behind one interface, with streaming and timeouts.

## What was hard

- **Page context.** Pulling the right content out of any page, cleaning it so it can't inject anything, turning
  it into markdown and keeping it in step as you browse took a lot of care.
- **Every provider is different.** The built-in APIs, Gemini and OpenAI each stream, fail and limit requests in
  their own way. One interface that still kept what each one does well needed fallbacks and a lot of testing.
- **Many features, one simple interface.** Prompt, write, rewrite, summarize, translate and images across four
  surfaces could easily have been overwhelming. We spent much of the time making the right tool obvious.

## What I took from it

- **Two weeks is enough to ship something real** when the team agrees on a narrow problem first.
- **On-device AI changes the privacy story.** "Your page never leaves your browser" is a feature people
  understand immediately.
- **Small models need small, clear jobs.** Gemini Nano was good at focused tasks like summarizing a selection,
  and we sent the open-ended questions to a bigger model.

Helix AI was built with Shalini Munusami, who designed the extension and its site, Rafiq Sheriff S and Shahul
Hammeed. You can [install it from the Chrome Web Store](https://chromewebstore.google.com/detail/helix-ai/bjgjagobelgbchmjkgeimeadpnbgldid)
or read [our Devpost submission](https://googlechromeai2025.devpost.com/submissions/790380-helix-ai).
