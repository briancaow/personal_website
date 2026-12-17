---
title: "Learning AI safety by building a Blood on the Clocktower monitor"
date: "2026-12-16"
slug: "learning-ai-safety-botc-monitor"
summary: "The first post in a series on learning the technical side of AI safety by building a collusion monitor for LLMs playing Blood on the Clocktower."
---

I'm a software engineer at Amazon, about a year out of UW, and I'm trying to get into AI safety. This is the first post in a series documenting how I'm learning the technical side from scratch by building a project: a collusion monitor for LLMs playing Blood on the Clocktower.

Two things pushed me from casually following AI news to taking existential risk seriously. The first was Geoffrey Hinton's Nobel Prize banquet speech in December 2024, where he talked plainly about building systems smarter than us without knowing how to stay in control. The second was reading [AI 2027](https://ai-2027.com/) a few months later. Even if you disagree with the timeline, seeing a concrete year-by-year scenario made the problem much harder to ignore.

After that, I mostly did nothing for a year. I graduated, started work, spent time with family, and saved money. I took BlueDot Impact's AGI Strategy course and started ARENA, but I dropped ARENA pretty quickly. Reading about alignment failure modes while grinding through exercises alone mostly just made me feel pessimistic about the whole thing, so I stopped.

That feeling has mostly passed, and 2027 is now a few weeks away. I want to actually contribute instead of just worrying in the background, and I know I stick with things much better when I'm building something than when I'm working through a course.

## Where I'm starting from

I figure it's better to be upfront about my baseline:

- I took intro ML and NLP at UW and learned how transformers work in 2024. I remember the general ideas, though I'm rusty on the details and not sure how much frontier architectures have drifted since then.
- I know conceptually what an eval is, just not how one is actually built or run.
- I'm comfortable shipping normal software (in college I built [Amethyst](/projects/amethyst) and a Mac app called [QuikSwitch](/projects/quikswitch)). The engineering part I'm fine with; it's the ML and research side I'm learning.

## Why Blood on the Clocktower

In college I used to play Blood on the Clocktower about once a month. Ten or fifteen of us would cram into a small apartment, bring food, and play for a few hours. I mostly went to make friends and wasn't thinking about AI at all.

A couple months ago Dwarkesh Patel put out [Clocktower Bench](https://www.dwarkesh.com/p/clocktower), an eval where LLMs play the game against each other to test deception and lie detection. Seeing a game I already knew used as a benchmark gave me an obvious starting point.

Since the base benchmark already exists, I want to add one specific piece: a monitor that only reads the public chat and tries to identify which players are secretly on the evil team. In Blood on the Clocktower, the evil players know who each other are and have to coordinate without giving themselves away. Checking whether a separate model can spot that kind of coordination from public transcripts seems like a reasonable toy version of monitoring multi-agent collusion.

## What's next

I'm going to write up each piece as I figure it out: how a game harness works under the hood, how you structure an eval, what breaks when you run it, and eventually whether the monitor actually works. If you work in safety and notice I'm missing something obvious, feel free to tell me.
