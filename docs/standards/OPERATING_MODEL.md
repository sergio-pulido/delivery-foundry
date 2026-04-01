# Operating Model

## Goal

Build software that is:
- fast to start
- hard to break
- easy to reason about
- friendly to humans and coding agents
- verifiable in CI and production

## Project classes

### 1. `web-app`
Full product UI with authenticated and/or public experience.

### 2. `marketing-site`
Public acquisition site, high design quality, lower domain complexity.

### 3. `api-service`
Primary backend for domain logic and persistence.

### 4. `worker-service`
Async jobs, pipelines, webhooks, queues.

### 5. `ai-agent-service`
Tool-using agent workflows, memory, evals, MCP integration.

### 6. `shared-package`
Reusable library or domain package.

## Maturity levels

### L1 — MVP
Use the smallest safe path. Avoid speculative complexity.

### L2 — Production
Strong testing, observability, CI, release hygiene.

### L3 — Enterprise / regulated
Auditability, stronger policy gates, evidence, compliance.

### L4 — Advanced agentic platform
Context engineering, evals, multi-agent interoperability, stronger provenance.

## Rule taxonomy

Every standard should classify guidance as:

- **Mandatory**
- **Recommended**
- **Optional**
- **Advanced**
- **Forbidden**

## Non-negotiables

- Specs before major implementation
- Clear ownership
- Versioned contracts
- CI as merge gate
- Security and rollback considered before release
- No hidden magic in architecture
- No autonomous agent actions in risky domains without explicit boundaries

## Golden-path principle

The official path should make the correct choice easier than the clever choice.

## Companion standards

Use this file together with:
- `README.md`
- `PRINCIPLES.md`
- `TASK_CLASSIFICATION.md`
- `CONTEXT_ROUTING.md`
- `DEFINITION_OF_READY.md`
- `EXECUTION_STATE_MACHINE.md`
- `TASK_CONTRACTS.md`
- `DEFINITION_OF_DONE.md`
- `MASTER_STACK.md`
- `ENGINEERING_EXCELLENCE.md`
