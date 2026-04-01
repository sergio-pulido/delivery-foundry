# Best Practices Monorepo

A production-grade monorepo to explore, validate, and implement modern web engineering practices:
- clean code
- SOLID principles
- strong architecture boundaries
- secure-by-default delivery
- high reliability and developer velocity

## Vision
Build a high-profile web application platform where every layer follows measurable engineering standards:
- maintainability
- testability
- scalability
- observability
- cost awareness

## Monorepo Scope
This repository intentionally keeps all capabilities in one place:
- frontends (`apps/`)
- backend and background services (`services/`)
- shared libraries and configs (`packages/`)
- database assets (`db/`)
- infrastructure as code and local environments (`infra/`)
- documentation and architecture decisions (`docs/`)
- automations (`automations/`)

## Verified Technology Baseline (as of 2026-02-26)

This baseline is verified against official package registries/docs on **February 26, 2026** and must be treated as a moving target.

### Core Platform
- `Node.js 24.x (Active LTS)`: current LTS line with strongest forward support window.
- `TypeScript 5.9.3`
- `pnpm 10.30.2`
- `Turborepo 2.8.11`

Why this combination:
- proven in large monorepos
- fast local/CI iteration
- enforces package boundaries and reuse

### Frontend
- `Next.js 16.1.6` + `React 19.2.4`: modern SSR/ISR/RSC patterns for performance and SEO.
- `Tailwind CSS 4.2.1`
- `TanStack Query 5.90.21`
- `Zod 4.3.6`

Why:
- production-grade DX/performance balance
- scalable component architecture
- strong typing from API to UI

### Backend & Services
- `Fastify 5.7.4` (HTTP API): high performance, low overhead, plugin-driven architecture.
- `OpenAPI` contract generation: explicit API surface and tooling interoperability.
- `BullMQ 5.70.1` (worker queue): async jobs, retries, idempotent processing.

Why:
- clean separation between interactive and async workloads
- explicit contracts reduce integration drift

### Data Layer
- `PostgreSQL 18.x` (latest major; keep latest minor patched)
- `Prisma 7.4.1`: type-safe data access, migrations, and schema workflow.
- `Redis 8.x`: caching, distributed locks, queue backend.

Why:
- pragmatic balance of velocity and correctness
- supports transactional integrity and scale patterns

### Quality, Security, and Observability
- `Vitest 4.0.18` + `Testing Library`: unit/integration testing.
- `Playwright 1.58.2`: end-to-end browser tests for critical journeys.
- `ESLint 10.0.2` + `Prettier 3.8.1`: consistent code quality and formatting.
- `Husky` + `lint-staged`: pre-commit quality gates.
- `GitHub Actions`: CI pipelines (lint, test, build, security checks).
- `OpenTelemetry API 1.9.0` + `Sentry 10.40.0`: tracing + error monitoring.

Why:
- defects caught early
- clear operational visibility
- stable release confidence

## SOLID and Clean Code Strategy
- single responsibility per module/package
- dependency inversion at service boundaries
- explicit interfaces and adapters
- no hidden side effects
- domain logic isolated from framework details
- test pyramid enforcement (unit > integration > e2e)

## Initial Monorepo Layout
```txt
.
├── apps/
│   ├── web/              # Public web app (Next.js)
│   ├── admin/            # Admin portal (Next.js)
│   └── docs/             # Documentation site (optional)
├── services/
│   ├── api/              # Fastify API service
│   └── worker/           # Background jobs/consumers
├── packages/
│   ├── ui/               # Shared UI components
│   ├── shared/           # Shared types, utils, schemas
│   ├── config-eslint/    # Shared lint config
│   └── config-ts/        # Shared TypeScript configs
├── db/
│   └── prisma/           # Prisma schema and migrations
├── infra/
│   ├── docker/           # Local docker-compose and envs
│   └── terraform/        # IaC for cloud provisioning
├── docs/
│   ├── PROJECT_STATE.md
│   └── DECISIONS.md
├── automations/          # Project automations/scripts
└── .github/workflows/    # CI/CD workflows
```

## Dependency Philosophy
- prefer mature, widely adopted libraries
- avoid introducing dependencies without a clear capability gap
- keep framework/core dependencies centralized and version-aligned
- apply strict semver ranges and regular upgrade windows

## Security and Version Currency Policy
- Do not pin to stale majors when active LTS/current stable exists and migration cost is acceptable.
- Always run latest patch on chosen major for security-sensitive frameworks (especially Next.js, React, Fastify).
- Dependabot/Renovate PRs must run daily for security updates.
- CI must fail on known vulnerable production dependencies (`npm audit`/OSV gate).
- A monthly “stack recertification” updates this README with exact verification date and version snapshot.

## Delivery Model: Spec-Driven + Test-Driven
- Every feature starts with a spec in `docs/specs/<feature>.md`:
  - problem statement
  - scope and non-goals
  - acceptance criteria
  - API/data contract changes
  - rollout and observability requirements
- Use `docs/specs/_TEMPLATE.md` as the default spec template.
- Tests are authored before implementation where practical:
  - contract tests first for API boundaries
  - domain unit tests for business rules
  - integration tests for adapters
  - e2e tests for critical user journeys
- Definition of Done requires:
  - approved spec
  - passing tests and quality gates
  - docs/decisions updated when architecture changed

## Delivery Standards
- trunk-based development with short-lived branches
- conventional commits + semantic release strategy (planned)
- mandatory CI checks before merge
- feature flags for risky changes
- architecture decisions recorded in `docs/DECISIONS.md`

## Next Implementation Milestone
1. Initialize workspace tooling (`pnpm`, `turbo`, root scripts).
2. Scaffold `apps/web` and `services/api` with shared contracts.
3. Add local infra (`docker-compose` for Postgres/Redis).
4. Establish CI quality gates and baseline tests.

## Current Delivered Slice
- `apps/web`: first production-style objectives landing page.
- `packages/shared`: typed contracts and domain event schemas.
- `services/api`: `POST /v1/auth/workspace-bootstrap` with schema validation and domain tests.
- `services/worker`: queue consumer for `workspace.bootstrapped` events.
- `infra/docker`: PostgreSQL + Redis local environment with health checks.
- `.github/workflows/ci.yml`: quality + security gate workflow.

## Local Runbook
```bash
pnpm install
docker compose -f infra/docker/docker-compose.yml up -d
pnpm --filter @services/api dev
pnpm --filter @services/worker dev
pnpm --filter @apps/web dev
```
