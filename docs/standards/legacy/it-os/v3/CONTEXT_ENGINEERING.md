# CONTEXT ENGINEERING v3

## Purpose
Context engineering defines what information an agent receives, how it is prioritized, how long it lives, and how trust is established.

## Context classes
- System context: stable global rules
- Repo context: architecture, standards, conventions
- Task context: current objective, acceptance criteria
- Retrieved context: docs, code, tickets, external sources
- Memory context: durable user/project facts
- Runtime context: recent actions, tool outputs, state

## Rules
- Prefer minimal sufficient context over maximal context
- Separate trusted from untrusted retrieved context
- Summarize aggressively after long tool chains
- Treat stale context as risk
- Define token/time budgets by task class
- Refresh context explicitly before critical actions

## Mandatory artifacts
- context source hierarchy
- compaction strategy
- memory retention rules
- task handoff summary format
- escalation triggers when context confidence is low
