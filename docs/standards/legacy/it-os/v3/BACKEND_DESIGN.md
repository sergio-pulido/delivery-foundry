# BACKEND DESIGN v3

## Default backend shape
- Route / controller layer
- Service / use-case layer
- Repository / data access layer
- Policy / authorization layer
- Job / event handlers
- Integration adapters

## Standards
- Zod validation at input/output boundaries
- Opaque sessions by default for web apps
- Idempotency for external side effects
- Explicit transaction boundaries
- Background work for slow or retryable operations
- Audit trail for privileged actions
- Versioned APIs for public integrations

## Auth and access
- RBAC baseline
- ABAC where domain requires it
- Tenant scoping mandatory for multi-tenant systems
- Service-to-service access must not rely on shared long-lived secrets at T3+

## Reliability
- Health, readiness, and dependency probes
- Retry policy and dead-letter strategy where jobs exist
- Structured error taxonomy
- Rate limiting on exposed endpoints
