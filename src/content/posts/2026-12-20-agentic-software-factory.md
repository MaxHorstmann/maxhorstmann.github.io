---
title: '2027 will be the year of the agentic software factory'
date: '2026-12-20'
summary: >-
  Coding agents have gotten good at writing code. Next year the interesting
  work is building the factory around them.
tags:
  - ai
  - agents
draft: true
---

Every year somebody declares it the year of something. I'm going to do it too: **2027 will be the year of the agentic software factory.**

## From copilot to coworker

For the last few years, AI in software development meant a smart autocomplete, then a chat window, then an agent you supervised closely in your terminal. You gave it a task, watched it work, and steered when it drifted.

That's already changing. Agents now run for hours, open pull requests, respond to review comments, and fix their own failing builds. The bottleneck is no longer *can the model write the code?* It's everything around the code.

## What I mean by "factory"

A factory isn't one very good worker. It's a system: inputs, stations, quality gates, and throughput you can measure and improve. Applied to software, that looks like:

- **Intake**: issues, bug reports, and feature requests turn into well-scoped tasks that an agent can pick up.
- **Parallel workers**: many agents, each in its own isolated environment, working on separate tasks at once.
- **Quality gates**: tests, linters, type checks, security scans, and review agents catch problems before a human has to.
- **Feedback loops**: failures flow back to the agent, and recurring failures flow back into the process (better prompts, better tests, better docs).
- **Humans at the right spots**: deciding what to build, reviewing what matters, and owning what ships.

## What changes for developers

The craft doesn't disappear. It moves up a level.

- **Specs become code.** A clear description of the desired behavior is the highest-leverage artifact you can write.
- **Tests become the contract.** If an agent can't tell whether it succeeded, neither can you.
- **CI/CD is the assembly line.** Fast, reliable pipelines matter more than ever, because agents run them constantly.
- **Review becomes the scarce resource.** The teams that win will be the ones who figure out what deserves human attention and what doesn't.

## What could go wrong

A factory can also produce defects at scale. Without good gates, you just get more bugs, faster. Cost, security, and accountability all need real answers: who is responsible when an agent ships something broken at 3am?

## Where I'm placing my bets

I've spent my career on the tools and infrastructure developers rely on: CI/CD, cloud environments, Kubernetes. That's exactly the layer the factory runs on. If 2025 and 2026 were about getting agents to write good code, 2027 is about building the systems that let a team put dozens of them to work, safely.

I'm excited to find out how much of this I've got right. Check back next December.
