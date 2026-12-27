---
layout: ../../layouts/Project.astro
title: MONITOR, a monitor for my scheduled AI agents
summary: One dashboard replaces "I'll notice when the report is missing" for the agents that run on their own every day.
order: 2
short: MONITOR
metric: "3 of 3"
metricLabel: "acceptance days in which every run reported itself"
thumb: monitor
live: "https://ingenious-flow-watch-pro.base44.app/public"
liveLabel: "Open the live public view"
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
<figure class="flow">
<ol>
<li><div class="node"><b>Scheduled agents</b><span>Job search and cleaner every day, AI radar every week</span></div></li>
<li><div class="node"><small>Last step of every run</small><b>Send one short report</b><span>Workflow, run ID, status, items in and out, optional reason</span></div></li>
<li><div class="node"><small>Network proxy</small><b>Swap the placeholder for the real token</b><span>The agent never sees the secret</span></div></li>
<li><div class="node"><small>MONITOR</small><b>Compare reports with each schedule</b><span>The same run ID updates the run, never duplicates it</span></div></li>
<li><div class="split two">
<div class="node"><small>Report arrived</small><b><i class="dot ok"></i>Success <i class="dot part"></i>Partial <i class="dot fail"></i>Failed</b></div>
<div class="node quiet"><small>No report by the deadline</small><b><i class="dot miss"></i>Missing</b><span>The silent failure, now visible</span></div>
</div></li>
</ol>
<figcaption>How a run becomes a status. An agent that dies can't report, so silence is a status too.</figcaption>
</figure>

<figure>
<a href="https://ingenious-flow-watch-pro.base44.app/public"><img src="/img/monitor/public-view.webp" width="1600" height="779" loading="lazy" alt="MONITOR public view: the job search agent with one missing day, three partial days and three successes, next to the cleanup agent with seven successes" /></a>
<figcaption>The public view on 27 December 2026. Each square is one scheduled run. The brown "partial" days are the acceptance test, before I changed the threshold.</figcaption>
</figure>

- **One reporting endpoint** for every agent, idempotent by run ID, so a retry is safe.
- **Missing runs are a status of their own.** Each workflow has a schedule (days of the week, or a day of the month) and a deadline.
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
- Weak spot: the job-search run came out "partial" all three days, because a single unreachable job page triggered it. I set a new threshold, live since 25 December: a run is partial only if at least 20% of the job pages it tried to open could not be loaded. Below that it counts as success, and the gap stays visible as a note.
