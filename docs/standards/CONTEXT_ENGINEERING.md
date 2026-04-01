# Context Engineering

## Purpose

Context engineering defines what information an agent receives, how it is prioritized, how long it lives, and how trust is established.

## Context classes
- system context: stable global rules
- repo context: architecture, standards, conventions
- task context: current objective and acceptance criteria
- retrieved context: docs, code, tickets, external sources
- memory context: durable user or project facts
- runtime context: recent actions, tool outputs, and state

## Rules
- prefer minimal sufficient context over maximal context
- separate trusted from untrusted retrieved context
- summarize aggressively after long tool chains
- treat stale context as risk
- define token/time budgets by task class
- refresh context explicitly before critical actions

## Mandatory artifacts
- context source hierarchy
- compaction strategy
- memory retention rules
- task handoff summary format
- escalation triggers when context confidence is low
