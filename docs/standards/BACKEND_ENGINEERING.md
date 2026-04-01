# Backend Engineering

## Purpose

Define the canonical backend/service architecture for Engineering OS.

This document applies most directly to:
- `api-service`
- `worker-service`
- backend portions of `web-app`

Use it together with:
- `MASTER_STACK.md`
- `ENGINEERING_EXCELLENCE.md`
- `OBSERVABILITY.md`
- `POLICY_AS_CODE.md`

## Default backend shape

- route/controller layer
- service/use-case layer
- repository/data-access layer
- policy/authorization layer
- integration adapters
- jobs/events/workers for asynchronous work

## Mandatory

- typed validation at input and output boundaries
- explicit authn/authz decisions
- tenant scoping for multi-tenant systems
- idempotency for externally visible side effects
- explicit transaction boundaries
- structured logging and health/readiness checks
- rate limiting for exposed endpoints when abuse risk exists
- audit trail for privileged or security-sensitive actions

## Recommended

- versioned public APIs
- background execution for slow or retryable workflows
- dead-letter and retry strategy for jobs
- domain errors with explicit taxonomy
- contract tests for important integration boundaries
- secretless or workload-identity patterns for service-to-service auth at higher maturity levels

## Forbidden

- business logic embedded directly in route handlers
- hidden side effects in repositories or utilities
- long-lived shared service secrets where stronger identity is justified
- validation only at the UI with no server boundary enforcement
- unbounded retries with no idempotency or dead-letter strategy

## Reliability notes

Backend reliability is not an ops afterthought.
Every service should make failure modes observable and recoverable.
Prefer boring, explicit boundaries over magical framework behavior.
