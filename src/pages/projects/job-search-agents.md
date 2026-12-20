---
layout: ../../layouts/Project.astro
title: Scheduled AI agents for my own job search
summary: Two daily agents replace the morning routine of reading dozens of job alert emails, scoring each listing and tailoring a CV by hand.
order: 3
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
- **Agent 1, the daily run (07:45):** reads new alert emails, extracts the listings, removes duplicates, and scores each one on a fixed rubric: role direction (30), availability alongside my studies (20), realism of the requirements (20), learning (15), location (10), salary (5).
- **Thresholds:** 70 and above gets a tailored CV (PDF and Word) and, if the listing has an email, a Gmail **draft**. 60 to 69 is listed for me to judge. Everything else is rejected with a reason.
- **Daily report** in Drive: the bottom line, the numbers, why listings were rejected, a per-email decision table, and an "honest critique" section, for example when a 70 still clashes with my schedule.
- **Agent 2, the cleaner:** later that morning it reads the report's decision table and labels and files every email in Gmail ("move forward", "not sure", "not relevant"), so the inbox matches the decisions.

## Decisions worth noting
- **Nothing is ever sent.** The agent writes drafts; I review and send. Sending in my name is the one step that stays human.
- **The CV is built only from an approved facts file.** The agent may reorder and emphasize, never invent experience. This was the main guardrail against hallucinated CVs.
- **Two agents, not one.** Labeling emails is a separate, simpler job that runs only after the report says the run completed, so a failed run can't mislabel my inbox.
- **Uncertainty is written down.** When a listing was judged by its title only, or the employer is unclear, the report says so instead of guessing.

## What I learned
- Most of the value was in the rubric and the rules, not the model. Writing "what score means apply" forced me to decide what I actually want.
- The agent's critique turned out to be useful feedback on my alert setup: some alerts sent only senior roles and should be cut.
- Weak spot: there is no monitoring yet. If a run fails quietly, I only notice when the report is missing. That's exactly why my next project is a workflow monitor.
