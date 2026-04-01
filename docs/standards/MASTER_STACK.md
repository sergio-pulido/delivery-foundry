# Master Stack

## Purpose

This is the authority document for the engineering operating system.
It defines:
1. project types
2. maturity tiers
3. default stack
4. decision precedence
5. approved, optional, and forbidden patterns

It should not duplicate lower-level details already captured in the domain standards.

## Decision precedence

When documents conflict, authority is:
1. `MASTER_STACK.md`
2. security or compliance requirements
3. project-type standard
4. maturity-tier requirements
5. domain-specific design documents
6. local ADRs
7. temporary implementation notes

## Project types
- marketing site
- SaaS web app
- API or service
- worker or async service
- agentic system
- platform or internal developer platform

## Maturity tiers
- **T1 — Solo MVP**: minimum viable security, observability, CI, and testing
- **T2 — Production Standard**: reliable ops, controlled rollout, full CI, structured observability
- **T3 — Enterprise / Regulated**: policy gates, SSO/RBAC, supply-chain hardening, auditability
- **T4 — High-scale / Critical Agentic**: strong evals, progressive autonomy controls, advanced incident response

## Default stack stance

### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- Zod
- React Hook Form
- TanStack Query

### Backend
- Bun or Node.js LTS
- typed minimal HTTP framework
- Zod at boundaries
- PostgreSQL
- Drizzle by default unless an approved exception exists
- BullMQ or platform-approved equivalent for jobs

### Infrastructure
- Docker
- Terraform + Ansible where infra-heavy environments justify them
- GitHub Actions or GitLab CI
- managed secret store; never secrets in repo

### Agentic / AI
- MCP or equivalent protocol-first tool integration
- evaluation-first rollout for production agentic workflows
- explicit memory scope and retention rules
- configurable and observable model routing
- human oversight by task class

## Mandatory
- TypeScript for application code
- typed contracts at system boundaries
- structured logging
- OpenTelemetry for T2+
- CI checks before merge
- ADRs for material architectural changes
- explicit autonomy levels for agentic capabilities

## Recommended
- monorepo when multiple apps or services share domain logic
- feature flags for risky changes
- contract testing for API boundaries
- shadow mode before production agent autonomy

## Forbidden
- framework churn without ADR
- unbounded agent autonomy in production
- hidden prompts or undocumented tool access
- secrets committed to repo history
- infra complexity before operational pain justifies it
