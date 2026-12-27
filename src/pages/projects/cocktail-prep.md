---
layout: ../../layouts/Project.astro
title: Batch cocktail prep tool
summary: A phone-first checklist that turns "how many servings" into exact amounts per container, replacing a screenshot of an Excel sheet on the production floor.
order: 3
short: Cocktail prep tool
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
![Home screen: open preparations with servings per cocktail and live progress (dummy data)](/img/cocktails/home.webp)

- **Cocktail catalog with a servings calculator.**
- **Preparation screen in two steps:** "bring and prep" (totals per ingredient, with bottle counts) and "mix" (one card per container), with large checkboxes for wet hands.
- **Checks are saved instantly** and shared between devices, so two workers see the same progress. A failed save is shown clearly instead of pretending it worked.
- **Permissions enforced at the table level:** workers can't edit recipes; people who weren't invited see nothing.

![Step 1, "bring and prep": total per ingredient across the whole event (dummy data)](/img/cocktails/prep-fetch.webp)

![Step 2, "mix": one card per container with large checkboxes (dummy data)](/img/cocktails/prep-container.webp)

*Screenshots show dummy cocktails, ingredients and amounts. Real recipes stay inside the app.*

## Decisions worth noting
- **The calculation engine is plain, tested code (26 unit tests), not AI.** Amounts are never rounded in a way that changes a recipe.
- **A preparation stores a copy of the recipe**, so editing a recipe mid-shift doesn't change numbers someone already poured.
- **Checks live in a separate table**, so workers can mark progress without write access to the preparation itself.
- **Real recipes never leave the app.** Development used dummy recipes only; real ones were entered after management approval and the permission tests passed.

## What I learned
- "It's slow" needed measuring, not guessing: first load was 9s in the editor preview but 1.1s in the published app. The slowness was the preview, not the app.
- Writing "what counts as failure even if it works" (wrong rounding, tiny text, checks that disappear) made the acceptance tests obvious.
