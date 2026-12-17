---
title: "How I built my first eval by hand: fixing OCR on upside-down timesheets"
description: "Our timesheet scanner kept failing on photos that were tilted or upside down. A small model to fix the rotation first, and a human review step for low-confidence rows, made it reliable. That was my first eval, before I knew the word."
date: 2026-12-17
tags: [ai, ocr, evals, whatsapp]
image: /asset/blog/first-eval.jpg
imageSize: [1600, 1000]
imageAlt: "The pipeline: a timesheet photo, a small model checks the angle, the page is rotated and read, and each row is scored; rows at 75% confidence or more are saved, the rest go to a person"
---

At Buildway AI we were building a timesheet scanner that works over WhatsApp. An employee sends a photo of a paper
timesheet, the app reads the table with OCR, and the hours land in the system as charts and a calendar without
anyone typing them in.

On clean, straight scans it worked well. On real photos it often didn't.

## Finding the pattern

Nobody photographs a timesheet like a scanner would. People take the picture on a desk, on a car seat, from
across a table. So I collected the scans that had failed and went through them one by one, and a pattern showed
up quickly: most of the failures were images that were **upside down or tilted**. The same sheet that read
perfectly when straight came back as garbage when it was rotated.

Our guess was that it came from how the models were trained. They had mostly seen documents the right way up, so
a rotated page was a different problem to them. We couldn't prove it, but it was a good enough guess to test.

## A small model to straighten the page first

This was before structured output and tool calling were something we could lean on, so we built the pipeline
ourselves in two steps:

1. **Check the orientation first.** A smaller, faster model (o3) looks at the photo and answers one question: is
   this the right way up, and if not, which way is it turned?
2. **Rotate, then read.** If the image is rotated, we turn it upright, and only then send it to the bigger model
   for the full OCR of the table.

Splitting one hard job into a cheap question and a focused one made a big difference. That first step alone
improved our success rate by around 50%.

## A human for the rows we weren't sure about

Getting more rows right still isn't the same as getting every row right, and in a timesheet a wrong number means a
wrong paycheck. So we added a human in the loop.

Every row came back with a confidence score. **Any table or row below 75% confidence was flagged** for an
independent reviewer, who checked it against the photo and fixed it. Everything above that went straight
through. The reviewer only saw the hard cases instead of every sheet, and the numbers people got paid on were
checked.

## It turned out to be an eval

Looking back, this was my first eval, built by hand. I didn't call it that then. But that is what it was:

- a set of real inputs that had failed,
- a clear way to tell a pass from a fail,
- a guess about the cause,
- a change, and a run over the same inputs to see if it helped.

We went round that loop by trial and error until the results held. No framework, no dashboard, just a folder of bad
photos and a spreadsheet of what passed.

Some time later we noticed ChatGPT doing the same thing: straightening an image before reading the text in it. It
was nice to see that the fix we found by looking closely at our own failures was the one a much bigger team landed
on too.

## What I took from it

- **Look at the failures, not the average.** The pattern was obvious once I put the bad scans side by side.
- **Ask a small model the small question first.** One cheap check can make the expensive step much more reliable.
- **Decide what happens when the model isn't sure.** A confidence threshold and a person to review gave us
  accuracy where it mattered without slowing everything down.
- **You don't need tooling to start evaluating.** A handful of real examples and an honest pass or fail is
  already an eval.
