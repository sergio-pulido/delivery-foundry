# TESTING DESIGN v3

## Philosophy
Use the Testing Trophy:
- static analysis
- unit tests for isolated logic
- integration tests as the main investment
- end-to-end for critical journeys only

## Mandatory
- lint and typecheck
- integration tests for core business flows
- deterministic test data strategy
- flaky tests fixed or removed quickly
- contract verification for important boundaries

## Agentic addition
Tests are not enough for agentic systems.
Pair this with evals for:
- behavior quality
- tool correctness
- safety boundaries
- autonomy regression

## By project type
### Marketing Site
smoke + visual + form validation

### SaaS Web App
integration-heavy + critical E2E

### API / Service
contract + integration + job/webhook coverage

### Agentic System
integration + evals + shadow-mode validation + selective E2E
