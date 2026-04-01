# Learning and Memory

## Purpose

Delivery systems improve when repeated mistakes become explicit safeguards instead of folklore.

This standard defines how to capture learnings and recurring failure patterns without turning the standards repository into a stale scrapbook.

## What to capture

Store high-value learnings from:
- delivery incidents
- architecture mistakes
- repeated review comments
- repeated agent failure modes
- rollout or operational surprises

Each learning should include:
- date
- context
- what happened
- why it happened
- what rule, template, checklist, test, or heuristic should change

## Recurring failures

Track patterns worth turning into safeguards.
Examples:
- empty, loading, and error states are forgotten
- auth checks are missing in edge paths
- migration risk is underestimated
- i18n keys go missing after UI changes
- observability is not updated after a new critical flow lands

## Canonical rule

Do not keep memory as passive notes only.
Turn durable patterns into one or more of:
- standards updates
- template updates
- new checklist items
- regression tests
- eval tasks
- policy checks

## Where to record them

- short-term notes may live in project-local retrospectives or incident reviews
- only durable, reusable patterns should be folded into canonical standards/templates here
