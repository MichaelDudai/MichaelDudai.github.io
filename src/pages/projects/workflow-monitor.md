---
layout: ../../layouts/Project.astro
title: MONITOR, a monitor for my scheduled AI agents
summary: One dashboard replaces "I'll notice when the report is missing" for the agents that run on their own every day.
order: 4
eyebrow: "Monitoring · Running daily"
challenge: "Scheduled agents can fail without anyone noticing"
approach: "Each agent reports its own run to one webhook"
evidence: "3 of 3 acceptance days self-reported"
tags: [Base44, Webhooks, Claude Code]
---

**Role:** solo builder (spec, data model, build, testing) · **Stack:** Base44 (React / TanStack Start, backend route) + Claude Code · **Status:** live since Dec 2026, with a public read-only view.

**Result:** in the 3-day acceptance test (22 to 24 Dec 2026), both job-search agents reported every run on their own, within minutes of finishing. The cleaner succeeded all three days. The daily search run was "partial" all three days, each time with a real reason, such as a job page that would not load on a second try.

## The problem
My job-search agents run every morning with nobody watching. When a run failed, the only signal was a missing report, and I'd notice it hours later, or not at all. While moving my weekly AI news task off ChatGPT, I found a scheduled task there that had been failing silently for a month. That is the failure I wanted to make visible.

**Success criterion:** every scheduled run either reports itself or shows up as missing by its deadline, without me checking anything by hand.

## What I built
- **One reporting endpoint.** At the end of each run, an agent sends one short report: which workflow, when it ran, status (success, partial or failed), items in and out, and an optional reason. Reports are idempotent by run ID, so a retry updates the run instead of duplicating it.
- **Missing runs are a status of their own.** Each workflow has a schedule (days of the week, or a day of the month) and a deadline. A scheduled day with no report by its deadline counts as missing.
- **An automation card for each workflow:** what it does, its inputs and outputs, and the estimated time saved, each field marked public or private.
- **A public view** for this portfolio, with only the safe fields: no emails, personal details, error text or links to reports.

## Decisions worth noting
- **The agents report, the monitor does not poll.** Every agent already knows when it finished and why. Pulling that from Gmail or the scheduler would have been fragile.
- **The secret never sits in a prompt.** Agents send a placeholder header, and the network proxy swaps in the real token. The first live run returned 401 because the two stored values differed. A temporary diagnostic reason in the error made it a five-minute fix, and I removed it once the reports were stable.
- **"Partial" is honest, not hidden.** A run that finished with a known gap is not a failure and not a success. Showing it is what makes the green days believable.
- **Privacy is per field, not per page.** One workflow tracks a personal topic. It appears publicly under a generic name, and its details stay private.

## What I learned
- The hardest bug wasn't code: it was two copies of a secret that looked identical. Clear, temporary diagnostics beat guessing.
- Acceptance needs a definition up front. "Three consecutive days of self-reports, no manual entry" turned "it seems to work" into a yes or no.
- Weak spot: the job-search run came out "partial" all three days, because a single unreachable job page triggered it. I decided on a new threshold, still being rolled out to the agent: a run is partial only if at least 20% of the job pages it tried to open could not be loaded. Below that it counts as success, and the gap stays visible as a note.
