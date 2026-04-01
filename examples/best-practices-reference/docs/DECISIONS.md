# DECISIONS

## ADR-0001: Monorepo-first architecture
- Date: 2026-02-26
- Status: Accepted
- Context: The platform includes frontends, APIs, workers, infra, and shared libraries that must evolve together.
- Decision: Use a single monorepo with clear package/service boundaries.
- Consequences:
  - Better consistency and refactoring velocity.
  - Requires disciplined ownership and CI boundaries.

## ADR-0002: Type-safe JavaScript platform
- Date: 2026-02-26
- Status: Accepted
- Context: High change velocity requires safe refactoring and explicit contracts.
- Decision: Standardize on Node.js + TypeScript strict mode.
- Consequences:
  - Reduced runtime type errors.
  - Additional upfront typing effort.

## ADR-0003: Core stack baseline
- Date: 2026-02-26
- Status: Accepted
- Context: Need modern but stable stack for web, API, data, testing, and operations.
- Decision:
  - Frontend: Next.js + React
  - Backend: Fastify
  - Data: PostgreSQL + Prisma + Redis
  - Monorepo tooling: pnpm + Turborepo
- Consequences:
  - Strong ecosystem support and production readiness.
  - Requires governance to avoid over-expansion of dependencies.

## ADR-0004: Latest-stable security posture
- Date: 2026-02-26
- Status: Accepted
- Context: Security-sensitive frameworks require fast patch adoption to reduce exposure to known vulnerabilities.
- Decision: Keep framework/runtime dependencies on supported lines and latest patch versions, with regular recertification.
- Consequences:
  - Better security posture and reduced known-vulnerability window.
  - Continuous maintenance overhead for updates and compatibility checks.

## ADR-0005: Spec-driven and test-driven delivery
- Date: 2026-02-26
- Status: Accepted
- Context: High-change systems need explicit requirements and regression-resistant implementation flow.
- Decision: Require feature specs before implementation and encode acceptance criteria as tests first where practical.
- Consequences:
  - Higher implementation clarity and lower regression risk.
  - Slightly more upfront work per feature.

## ADR-0006: First vertical slice architecture
- Date: 2026-02-26
- Status: Accepted
- Context: Need immediate end-to-end learning value with low infrastructure overhead.
- Decision: Implement `auth-workspace-bootstrap` with shared contracts, in-memory repositories, and Redis-backed async event publishing.
- Consequences:
  - Fast iteration and contract-first validation.
  - Persistence replacement needed in next milestone.

## ADR-0007: Mandatory CI quality and security gates
- Date: 2026-02-26
- Status: Accepted
- Context: Prevent regressions and vulnerable changes before merge.
- Decision: CI must run lint, typecheck, tests, build, and high-severity dependency audit on every PR.
- Consequences:
  - Higher merge confidence.
  - Potentially longer CI times.
