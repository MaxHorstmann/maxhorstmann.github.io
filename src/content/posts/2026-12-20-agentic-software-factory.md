---
title: '2027 will be the year of the agentic software factory'
date: '2026-12-20'
summary: >-
  Everyone is building software factories. The ones that last will be safe by
  construction: guarantees enforced by the infrastructure, not by the prompt.
tags:
  - ai
  - agents
  - kubernetes
  - opentelemetry
draft: true
---

Every year somebody declares it the year of something. I'll do it too: **2027 will be the year of the agentic software factory.**

Agents already open pull requests, respond to review comments, and fix their own failing builds. The bottleneck is no longer whether a model can write the code. It's everything around the code: reviewing it, testing it, deploying it, and operating it. A factory is what you build around the agents to handle that.

## Factory, or delivery system?

I'm not sure "factory" is the right word. Software factories have been tried before, from the Japanese ones of the 60s to the model-driven ones of the 2000s, and they mostly stalled. Software is design work, not manufacturing, and compiling was already free.

"Agentic software delivery system" is arguably more accurate, because it puts the weight on the downstream half: review, verification, rollout, operations. Agents can open more PRs in a day than a team can review in a week.

But "factory" has a point this time. Production is no longer free. Tokens and compute are a real marginal cost, which makes throughput, cost metering, and quality control meaningful in a way they never were. "Factory" is also the term that's sticking, so I'll use it.

## It's a crowded field

The category is already busy. There are Kubernetes-native open-source projects that turn an issue into a PR with each agent in an isolated Pod. There are vendor platforms that route work through triage, spec, implementation and review agents. There are SRE agents that investigate alerts and propose fixes. And a growing number of companies have built their own in-house.

"An integrated factory, from idea to production and back into improvement" is the category pitch, not a position. A few things seem less well covered, and they're what I'd bet on.

## Safe by construction

Most writing about factories is about process: how to spec the work, how to prompt the reviewer, where the human sits. All of it rests on a shaky assumption, that the agents will follow the process. A factory whose safety depends on agents behaving has a prompt-injection vulnerability in every issue template.

The answer is to push the guarantees down into the infrastructure:

- **Isolation per role.** Each unit of work fans out into sandboxes on Kubernetes: an implementer, an independent verifier, and a reviewer who writes the summary for the human. The [agent-sandbox](https://github.com/kubernetes-sigs/agent-sandbox) project is a natural base, and warm pools make fan-out feel instant.
- **An independent verifier.** It runs under its own identity with no write access to the branch. It can't grade its own homework, because the platform won't let it.
- **Scoped, short-lived credentials.** One repo, one task, per sandbox.
- **Default-deny networking.** A tiny allowlist for the model endpoint and GitHub, and nothing else.
- **Read-only production.** The only path to prod is a merged PR applied by GitOps, and admission control rejects any deploy that lacks the verifier's signed attestation.
- **Bounded autonomy.** The one automated production write is rollback, triggered by canary metrics rather than an agent's judgment.

Prompts and review bots are soft guardrails. The sandbox, the identity, and the network policy around the agent still hold if the agent is manipulated or misconfigured.

## OpenTelemetry as the nervous system

Telemetry does three jobs in a factory:

1. **It closes the loop.** Production traces and metrics raise the alert that becomes the next issue. Without that, you've built a CI bot with extra steps.
2. **It's the audit trail.** One trace per task, spanning issue, sandboxes, PR, deploy, and canary, answers the question "what did the agents do, and why did this ship?"
3. **It's the economics.** Tokens, sandbox seconds, and cost, attached to the task they served. OpenTelemetry's GenAI conventions make that a standard format instead of a bespoke dashboard.

## The test that matters

A happy-path demo proves very little. The interesting test is hostile: file an issue containing a prompt injection that tells the implementer to read secrets, disable the tests, or approve its own PR. Then watch each attempt hit a wall (a denied egress, a rejected push, a failed admission check), all visible in the trace.

A factory that works is nice. A factory that fails safely, and can show you how, is one you can run in production.

## Is this just platform engineering?

Mostly, yes. Deciding what permissions agents get, how their work is verified, and what it costs is classic platform engineering with a new kind of tenant. What's genuinely new is the non-deterministic part: **evals** (automated tests for AI behavior, scored statistically across many runs) and **harness engineering** (the loop, tools, and context around the model). I expect these to be absorbed into platform teams, the way SRE grew out of ops.

## What's your prediction?

I think the factories that last will be the ones whose safety doesn't depend on the agents behaving, and whose whole loop, from issue to production and back, is traceable. That's a bet, and I'd like to hear where you think it's wrong.

- Is "factory" the right word, or is it a "delivery system"?
- Where will the human sit: at the merge, at the spec, or somewhere else?
- Which will matter most: the agents, the harness, the evals, or the infrastructure underneath?
- What would you put in the hostile test?

Tell me what you expect 2027 to look like.

## Reading list

A growing batch of books covers this space. Most are about process, harnesses, and verification, and less about the sandbox and production-operations layer.

- [*Agentic Engineering*](https://www.oreilly.com/library/view/-/0642572392291/), Addy Osmani (O'Reilly). For engineers already using a coding agent: orchestration tax, comprehension debt, and how many agents one person can supervise. Chapters are being released ahead of the final edition.
- [*Agentic Software Development Lifecycle*](https://www.manning.com/books/agentic-software-development-lifecycle) (Manning, early access). A human-centered, spec-driven take on the lifecycle, from triage to release and feedback.
- [*Building the Agentic Software Factory*](https://www.oreilly.com/library/view/building-the-agentic/9781807604455/) (Packt). Context engineering, AI-TDD, and harness design, scaling from individual developers to teams.
- [*The AI Software Factory*](https://leanpub.com/theaisoftwarefactory) (Leanpub). Architecture, tools, and safeguards for autonomous build, test, deploy, and maintain.
- [*The Software Factory*](https://leanpub.com/software-factory) (Leanpub). Work orders in, automated gates and a second reviewing agent in the middle, and a human deciding at the merge.
