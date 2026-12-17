---
title: "Learning AI safety by taking apart Clocktower Bench"
date: "2026-12-16"
slug: "learning-ai-safety-clocktower-bench"
summary: "Starting from scratch on the technical side of AI safety by digging into how Clocktower Bench's harness works under the hood."
---

I'm a software engineer at Amazon, about a year out of UW, and I'm trying to get into AI safety. This is the first post in a series documenting how I'm learning the technical side from scratch. To start, I'm going to dig into [Clocktower Bench](https://www.dwarkesh.com/p/clocktower) and understand how its harness works under the hood.

Two things pushed me from casually following AI news to taking existential risk seriously. The first was Geoffrey Hinton's Nobel Prize banquet speech in December 2024, where he talked plainly about building systems smarter than us without knowing how to stay in control. The second was reading [AI 2027](https://ai-2027.com/) a few months later. Even if you disagree with the timeline, seeing a concrete year-by-year scenario made the problem much harder to ignore.

After that, I mostly did nothing for a year. I graduated, started work, spent time with family, and saved money. I took BlueDot Impact's AGI Strategy course and started ARENA, but I dropped ARENA pretty quickly. Reading about alignment failure modes while grinding through exercises alone mostly just made me feel pessimistic about the whole thing, so I stopped.

That feeling has mostly passed, and 2027 is now a few weeks away. I want to actually contribute instead of just worrying in the background, and I know I stick with things much better when I'm working through a real codebase than when I'm working through a course.

## Where I'm starting from

I figure it's better to be upfront about my baseline:

- Quite rusty with linear algebra, statistics, and probability.
- I took intro ML and NLP at UW and learned how transformers work in 2024. I remember the general ideas, though I'm rusty on the details and not sure how much frontier architectures have drifted since then.

## Why Blood on the Clocktower

In college I used to play Blood on the Clocktower about once a month. Ten or fifteen of us would cram into a small apartment, bring food, and play for a few hours. I mostly went to make friends and wasn't thinking about AI at all.

A couple months ago Dwarkesh Patel put out [Clocktower Bench](https://www.dwarkesh.com/p/clocktower), an eval where LLMs play the game against each other to test deception and lie detection. Seeing a game I already knew used as a benchmark gave me an obvious starting point.

Before trying to build anything original or contribute to the project, I just want to understand the harness as deeply as I can. How do you actually turn a stateless text model into an agent playing a multi-turn game with hidden roles, private information, and social deduction? Reading through a real eval codebase and taking it apart feels like a much better first step than jumping straight into a new idea I don't fully understand yet.

## What's next

I'm going to write up what I learn as I go through the codebase: how the game loop and harness work under the hood, how private versus public context gets managed for each player, and whatever else trips me up along the way. Once I actually understand how it all fits together, I'll figure out what to experiment with next. If you work in safety and notice I'm missing something obvious, feel free to tell me.
