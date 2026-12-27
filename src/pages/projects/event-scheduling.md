---
layout: ../../layouts/Project.astro
title: Shift scheduling for a mobile bar company
summary: Replaced a weekly spreadsheet-and-WhatsApp routine with one app where the manager sees conflicts before publishing and each worker sees only their own shifts.
order: 4
short: Shift scheduling
metric: "4 hours"
metricLabel: "a day of manual scheduling it set out to replace. Demoed, not adopted"
thumb: scheduling
eyebrow: "Scheduling system · Course project"
challenge: "Double bookings found after the schedule went out"
approach: "Conflict detection before publishing, read-only AI helper"
evidence: "Demoed to management; not adopted"
tags: [Base44, Row-level security, AI assistant]
---

**Role:** solo builder (product spec, data model, build, testing) · **Stack:** Base44 + Claude Code · **Status:** course project, Digital Solutions Development at Analiza (Dec 2026). Demoed to management; demo data only. Management did not move forward with it, so it is not in use.

**Context:** an events team of about 10 workers running 200 to 400 events a month. The manager estimated about 4 hours a day spent on manual scheduling.

<figure>
<img src="/img/scheduling/board.webp" width="1600" height="719" alt="Scheduling board for one day with four events: one ready, one missing a worker, and two marked as conflicts" />
<figcaption>One day on the scheduling board. Green is ready, yellow is missing a worker, red is a conflict. The interface is in Hebrew; events and workers are invented.</figcaption>
</figure>

## The problem
A manager at a mobile bar and events company built the weekly schedule by hand, collected availability from scattered WhatsApp messages, and sent workers a spreadsheet. Nothing checked for conflicts, so double bookings and missing staff were found after the schedule went out, and workers kept asking when they work.

Root cause (three "whys" deep): there was no single place where the manager and the workers see the same events, availability and assignments.

## What I built
- **Manager dashboard:** weekly metrics and a "before publishing" card that lists what still needs fixing.
- **Scheduling board:** each event with its crew and lead. The system flags double bookings, missing workers, missing certifications, out-of-availability assignments and inactive workers. The manager can override with explicit approval.
- **Availability flow:** workers submit next week's availability from their phone; the manager opens and closes the window and approves or rejects change requests, seeing the impact on existing assignments.
- **Publishing:** a summary window that blocks publishing while there is an open problem, plus "republish" after changes.
- **"Merlin", a read-only AI assistant** for the manager: answers questions like "who can work Thursday evening?" based only on the data the app already computed. It suggests, the manager decides.

<figure class="callouts">
<img src="/img/scheduling/conflict.webp" width="720" height="1532" loading="lazy" alt="Event panel showing the day timeline, the assigned crew and a red double-booking warning" />
<div>
<h3>What the manager sees on a conflict</h3>
<ol>
<li><b>The day's timeline.</b> This event is dark green. The one it collides with is red.</li>
<li><b>The assigned crew.</b> Each worker can be replaced or removed on the spot.</li>
<li><b>The exact problem.</b> Worker D is booked for E002 and E003, and the times overlap once arrival and a 30-minute buffer are counted.</li>
<li><b>Two ways out.</b> Replace the worker, or mark the conflict as settled.</li>
</ol>
</div>
</figure>

## Decisions worth noting
- **Conflict detection is plain code, not AI.** The AI only explains and suggests, so it can't create a wrong schedule.
- **Row-level security** on every table by the worker's email, tested with extra accounts in incognito.
- **Added an Assignment entity after a feedback round**, instead of storing crews inside events. It made conflicts and reporting much simpler.
- **Out of scope on purpose:** inventory, vehicles, payroll, SMS, Excel sync.

## What I learned
- Writing a PRD with personas, 5W1H and acceptance tests before building saved more time than any prompt trick.
- Low-code is fast until you hit platform limits (single admin on the starter plan, cron limits). Document them early.
- Validating the idea with real users matters: my interviews were informal and undocumented, which is the weakest part of this project.
- A working demo is not adoption. The blockers were time, cost and an established hands-on routine, not features. I never secured a pilot with a start date and an owner. Next time I'd agree on a small pilot, and on who pays for it in time, before building.
