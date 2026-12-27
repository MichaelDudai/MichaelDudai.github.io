---
layout: ../../layouts/Project.astro
title: Batch cocktail prep tool
summary: A phone-first checklist that turns "how many servings" into exact amounts per container, replacing a screenshot of an Excel sheet on the production floor.
order: 3
short: Cocktail prep tool
metric: "30+ min"
metricLabel: "estimated saving on each preparation, in daily use"
thumb: cocktails
eyebrow: "Operations tool · In daily use"
challenge: "Batch amounts lived in an Excel screenshot"
approach: "Phone-first prep checklist with tested calculations"
evidence: "Used daily, saves an estimated 30+ minutes per prep"
tags: [Base44, Claude Code, Tested logic]
---

**Role:** solo builder · **Stack:** Base44 (React / TanStack Start) + Claude Code · **Status:** live, invite-only, in daily use (Dec 2026).

**Result:** used daily by the events team. It saves an estimated 30 minutes or more per preparation and removed the screenshot-and-mental-math step entirely.

## The problem
For events, the team batches up to 5 cocktails and 350 to 500 servings at once. Amounts were calculated in Excel, someone took a screenshot, and the worker on the floor followed the photo. The photo didn't update, there was no way to mark what was already poured, and with several cocktails at once it was easy to skip an ingredient.

**Success criterion:** a worker prepares a full event from the app, without a screenshot, without mental math, and always knows what's already poured.

## What I built
<figure class="beforeafter">
<div class="node quiet"><small>Before</small><ul><li>Amounts calculated in Excel</li><li>A screenshot sent to the floor</li><li>Mental math for each container</li><li>Nobody knows what is already poured</li></ul></div>
<div class="node"><small>After</small><ul><li>Servings go in, exact amounts come out</li><li>Always the current numbers, on a phone</li><li>One card for each container</li><li>Every check is shared between phones</li></ul></div>
</figure>

<figure>
<div class="phones" tabindex="0" role="group" aria-label="Three app screens">
<div><img src="/img/cocktails/phone-home.webp" width="585" height="1266" loading="lazy" alt="Home screen with one open preparation of 200 servings, 11 of 17 steps checked" /><p><b>1. Pick the event</b> Three cocktails, 200 servings, live progress.</p></div>
<div><img src="/img/cocktails/phone-top.webp" width="585" height="1266" loading="lazy" alt="Bring and prep screen listing the total of each ingredient with bottle counts, all checked" /><p><b>2. Bring and prep</b> Total for each ingredient across the event, with bottle counts.</p></div>
<div><img src="/img/cocktails/phone-mix.webp" width="585" height="1266" loading="lazy" alt="Mix screen: the first container is marked ready, the second is still open" /><p><b>3. Mix</b> One card per container. The first is ready, the second is next.</p></div>
</div>
<figcaption>The app's interface, in Hebrew for the team, halfway through a preparation. Cocktails, ingredients and amounts are invented. Real recipes stay inside the app.</figcaption>
</figure>

- **Cocktail catalog with a servings calculator.**
- **Preparation screen in two steps:** "bring and prep" (totals per ingredient, with bottle counts) and "mix" (one card per container), with large checkboxes for wet hands.
- **Checks are saved instantly** and shared between devices, so two workers see the same progress. A failed save is shown clearly instead of pretending it worked.
- **Permissions enforced at the table level:** workers can't edit recipes; people who weren't invited see nothing.

## Decisions worth noting
- **The calculation engine is plain, tested code (26 unit tests), not AI.** Amounts are never rounded in a way that changes a recipe.
- **A preparation stores a copy of the recipe**, so editing a recipe mid-shift doesn't change numbers someone already poured.
- **Checks live in a separate table**, so workers can mark progress without write access to the preparation itself.
- **Real recipes never leave the app.** Development used dummy recipes only; real ones were entered after management approval and the permission tests passed.

## What I learned
- "It's slow" needed measuring, not guessing: first load was 9s in the editor preview but 1.1s in the published app. The slowness was the preview, not the app.
- Writing "what counts as failure even if it works" (wrong rounding, tiny text, checks that disappear) made the acceptance tests obvious.
