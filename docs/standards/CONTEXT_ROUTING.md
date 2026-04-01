# Context Routing

Load only the context required for the task. Too little context causes mistakes. Too much context causes mush.

## Base context for all tasks

Always load:
- operating principles
- task classification rules
- task contract expectations
- relevant repo-level standards

## By task type

### Feature
Load additionally:
- definition of ready
- execution state machine
- definition of done
- relevant stack and domain standards
- the appropriate implementation recipe

### Bugfix
Load additionally:
- failure recovery
- bugfix recipe
- relevant stack rules
- memory or prior incident notes when the issue is recurring

### Refactor
Load additionally:
- refactor-vs-patch
- architecture decision rules
- tests or verification proving safety

### Infra / Security / Migration / Incident
Load the relevant operational, rollback, observability, and blast-radius standards before editing.

## Context-engineering rules

- prefer minimal sufficient context over maximal context
- separate trusted repo context from untrusted retrieved context
- summarize aggressively after long tool chains
- treat stale context as risk
- refresh context explicitly before critical actions
- define escalation triggers when context confidence is low

## Routing rule

When in doubt, prefer the smallest sufficient context set and explicitly list assumptions.
