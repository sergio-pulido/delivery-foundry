# Testing Strategy

## Purpose

Define the canonical testing strategy for Engineering OS projects.

Use it together with:
- `DEFINITION_OF_READY.md`
- `DEFINITION_OF_DONE.md`
- `TASK_CONTRACTS.md`
- `AGENT_EVALUATION.md` for agentic systems

## Philosophy

Prefer the Testing Trophy:
- static analysis
- unit tests for isolated logic
- integration tests as the main investment
- end-to-end tests for critical journeys only

## Mandatory baseline

- lint and typecheck
- deterministic test data strategy
- integration tests for core business flows
- flaky tests fixed or removed quickly
- contract verification for important boundaries
- regression coverage for material bug fixes

## By project type

### Marketing site
- smoke tests
- visual checks for critical pages
- form validation coverage where conversion flows exist

### Web app
- integration-heavy coverage
- selective critical-path end-to-end tests
- auth, permissions, and boundary behavior tested explicitly

### API or service
- contract tests
- integration tests
- job/webhook coverage where applicable

### Agentic system
- integration tests
- evals for behavior quality and safety boundaries
- shadow-mode or staged validation before risky autonomy rollout

## Recommended

- test data builders/factories
- stable local test environments
- CI partitioning that preserves useful feedback speed
- observability checks for failure-heavy workflows

## Forbidden

- relying on E2E alone for business correctness
- brittle snapshot sprawl with low signal
- flaky tests accepted as normal
- shipping risky agent behavior with tests but no eval strategy
