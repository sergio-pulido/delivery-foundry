# AGENTS.md

This file defines how coding agents should operate in this monorepo.

## Mission
Build and evolve a high-profile web application platform using modern, maintainable, and secure engineering practices.

## Non-Negotiable Principles
- clean code and SOLID by default
- strict type safety (TypeScript strict mode)
- explicit contracts between layers
- security and privacy by design
- observability as a first-class requirement
- no silent failures
- spec-driven and test-driven delivery by default

## Architecture Rules
- Monorepo boundaries are mandatory:
  - `apps/*` only consume public interfaces from `packages/*` and service APIs.
  - `services/*` own domain/application logic and persistence orchestration.
  - `packages/*` must stay framework-aware only when explicitly required.
- Domain logic must not depend directly on framework/runtime adapters.
- Use dependency inversion for external systems (DB, cache, message broker, third-party APIs).

## Approved Core Stack (v1)
## Approved Core Stack (validated on 2026-02-26)
- Runtime: `Node.js 24.x Active LTS` (prefer latest LTS line)
- Language: `TypeScript 5.9.3` with `strict: true`
- Monorepo: `pnpm 10.30.2` + `Turborepo 2.8.11`
- Frontend: `Next.js 16.1.6`, `React 19.2.4`, `Tailwind CSS 4.2.1`, `TanStack Query 5.90.21`, `Zod 4.3.6`
- Backend: `Fastify 5.7.4`, `OpenAPI`, `BullMQ 5.70.1`
- Data: `PostgreSQL 18.x`, `Prisma 7.4.1`, `Redis 8.x`
- Testing: `Vitest 4.0.18`, `Playwright 1.58.2`, `Testing Library`
- Quality: `ESLint 10.0.2`, `Prettier 3.8.1`, `Husky`, `lint-staged`
- CI/CD & Ops: `GitHub Actions`, `OpenTelemetry API 1.9.0`, `Sentry 10.40.0`

## Why These Technologies
- Optimize for long-term maintainability, performance, and hiring familiarity.
- Keep contracts explicit and type-safe across frontend/backend.
- Ensure reliable scale through robust data and async processing patterns.
- Enforce quality gates automatically to reduce regressions.

## Dependency Policy
- Add a dependency only with documented justification:
  - what problem it solves
  - alternatives considered
  - impact on bundle/runtime/maintenance
- Prefer existing utilities in repo before adding new packages.
- Remove dead dependencies proactively.
- Keep security-sensitive dependencies on latest patch versions.
- Revalidate stack versions monthly and update this file date/version snapshot.
- Do not accept framework majors below currently supported security-maintained lines unless explicitly approved and isolated.

## Spec-Driven + Test-Driven Workflow
1. Author a feature spec in `docs/specs/<feature>.md` before implementation.
2. Encode acceptance criteria into tests before production code where practical.
3. Implement minimal code to satisfy tests and contracts.
4. Refactor while preserving green tests and clean architecture boundaries.
5. Merge only when lint, typecheck, tests, and security gates pass.

## Coding Standards
- Prefer pure functions and deterministic behavior.
- Keep files/modules small and cohesive.
- Name by business intent, not implementation detail.
- Avoid `any`, broad casts, and broad `try/catch` blocks.
- Validate all external input at boundaries.
- Return typed error objects or throw typed exceptions per service pattern.

## Testing Standards
- Every feature requires test coverage at the right level:
  - unit tests for domain logic
  - integration tests for adapters and persistence
  - e2e tests for critical user flows
- Bug fixes must include regression tests.

## Security Baseline
- No secrets in code or git history.
- Use environment variables + secret managers.
- Enforce authn/authz checks server-side.
- Sanitize/validate all untrusted input.
- Keep dependencies updated and monitored for CVEs.

## Documentation Requirements
For substantial changes, update:
- `docs/PROJECT_STATE.md`: current state, completed milestones, next milestones.
- `docs/DECISIONS.md`: short ADR entries for meaningful architectural decisions.

## Agent Workflow
1. Read relevant local context before editing.
2. Implement cohesive, minimal, high-confidence changes.
3. Run lint/test/build checks affected by the change.
4. Update docs and decisions when needed.
5. Summarize outcome, changes, verification, and next best steps.
