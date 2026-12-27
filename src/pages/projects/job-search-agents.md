---
layout: ../../layouts/Project.astro
title: Scheduled AI agents for my own job search
summary: Two daily agents replace the morning routine of reading dozens of job alert emails, scoring each listing and tailoring a CV by hand.
order: 1
short: Job search agents
metric: "25 to 35"
metricLabel: "job alert emails read every morning, one report out"
thumb: agents
eyebrow: "AI agents · Running daily"
challenge: "Dozens of noisy job alerts every morning"
approach: "Two scheduled agents: score, draft, file"
evidence: "One report instead of a full inbox"
tags: [Claude Code, Gmail, Scheduled tasks]
---

**Role:** solo builder · **Stack:** Claude Code scheduled tasks, Gmail, Google Drive · **Status:** running every morning since mid-December 2026.

**Result:** each run reads about 25 to 35 new alert emails (60 to 115 listings, with duplicates), scores them, and leaves a single report to read instead of a full inbox.

## The problem
Job alerts from several job boards arrive all day. Most are noise: senior roles, wrong field, wrong city. Reading them, judging each one and tailoring a CV for the few that fit took a real chunk of every morning, and it was easy to miss a good one.

## What I built
<figure class="flow">
<ol>
<li><div class="node"><b>Job alert emails</b><span>25 to 35 new ones a day, from several job boards</span></div></li>
<li><div class="node"><small>Agent 1 · around 07:45</small><b>Extract, remove duplicates, score 0 to 100</b><span>Role direction 30 · availability 20 · realistic requirements 20 · learning 15 · location 10 · salary 5</span></div></li>
<li><div class="split">
<div class="node"><small>60+, has an email address</small><b>Tailored CV and Gmail draft</b></div>
<div class="node"><small>65+, no email address</small><b>CV for manual application</b></div>
<div class="node quiet"><small>Everything else</small><b>Rejected, with a reason</b></div>
</div></li>
<li><div class="node"><b>One daily report in Drive</b><span>The numbers, a decision for each email, and an honest critique</span></div></li>
<li><div class="split two">
<div class="node human"><small>Human step</small><b>I review and send</b><span>The agents only prepare drafts</span></div>
<div class="node"><small>Agent 2 · later that morning</small><b>Labels and files the emails</b><span>Only if the report says the run completed</span></div>
</div></li>
</ol>
<figcaption>From inbox to decision. Both agents also report each run to <a href="/projects/workflow-monitor/">MONITOR</a>.</figcaption>
</figure>

The CV files come as PDF and Word. The report is what I actually read each morning:

<figure class="report">
<div class="sheet">
<p class="sheet-title"><b>Daily job report</b><span class="sample">Sample, invented listings</span></p>
<table>
<thead><tr><th>Listing</th><th>Score</th><th>Decision</th></tr></thead>
<tbody>
<tr><td><b>AI Operations Specialist</b><span>Company A</span></td><td class="num">85</td><td><b>Draft ready</b><span>Close to my direction, part-time possible</span></td></tr>
<tr><td><b>Automation Implementer</b><span>Company B</span></td><td class="num">75</td><td><b>CV for manual application</b><span>No email address in the listing</span></td></tr>
<tr><td><b>AI Support Analyst</b><span>Company C</span></td><td class="num">70</td><td><b>Draft ready</b><span>Good fit, but see the critique</span></td></tr>
<tr><td><b>Senior ML Engineer</b><span>Company D</span></td><td class="num low">46</td><td><b>Rejected</b><span>Asks for 5+ years of experience</span></td></tr>
</tbody>
</table>
<p class="critique"><b>Honest critique:</b> the 70 looks good on paper, but its shifts overlap with my classes. Ask about hours before sending.</p>
</div>
<figcaption>A simplified reconstruction of the report. Companies, listings and scores are invented; the thresholds are the real ones.</figcaption>
</figure>

## Decisions worth noting
- **Nothing is ever sent.** The agent writes drafts; I review and send. Sending in my name is the one step that stays human.
- **The CV is built only from an approved facts file.** The agent may reorder and emphasize, never invent experience. This was the main guardrail against hallucinated CVs.
- **Two agents, not one.** Labeling emails is a separate, simpler job that runs only after the report says the run completed, so a failed run can't mislabel my inbox.
- **Uncertainty is written down.** When a listing was judged by its title only, or the employer is unclear, the report says so instead of guessing.

## What I learned
- Most of the value was in the rubric and the rules, not the model. Writing "what score means apply" forced me to decide what I actually want.
- The agent's critique turned out to be useful feedback on my alert setup: some alerts sent only senior roles and should be cut.
- Weak spot, now addressed: at first there was no monitoring, so a quiet failure only showed up as a missing report. Both agents now report each run to MONITOR, a monitoring app I built in Base44, so a missed or failed run is visible the same day.
