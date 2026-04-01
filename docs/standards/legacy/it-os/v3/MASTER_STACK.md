# MASTER STACK v3

## Purpose
This is the authority document for the engineering operating system.
It defines:
1. project types
2. maturity tiers
3. default stack
4. decision precedence
5. approved / optional / forbidden patterns
6. required companion standards

It does **not** duplicate detailed guidance from other documents.

## Decision precedence
When documents conflict, authority is:
1. `MASTER_STACK.md`
2. security / compliance requirements
3. project type standard
4. maturity tier requirements
5. domain-specific design documents
6. local ADRs
7. temporary implementation notes

## Project types
### P1. Marketing Site
Public web, SEO, content, forms, analytics.

### P2. SaaS Web App
Authenticated product, multi-tenant or single-tenant business app.

### P3. API / Service
REST, event-driven, background jobs, integrations.

### P4. Agentic System
AI workflows, tool calling, memory, evals, approvals, autonomy boundaries.

### P5. Platform / Internal Developer Platform
Scaffolds, golden paths, catalogs, deploy automation, shared capabilities.

## Maturity tiers
### T1 — Solo MVP
Fast validation. Minimum viable security, observability, CI, testing.

### T2 — Production Standard
Paying users, controlled rollout, reliable ops, full CI, structured observability.

### T3 — Enterprise / Regulated
Strict controls, audit trails, SSO, policy gates, stronger supply chain, formal approvals.

### T4 — High-Scale / Critical Agentic
Multiple teams and/or high autonomy. Strong evals, workload identity, advanced rollout controls, incident automation.

## Default stack by category
### Frontend
- Framework: Next.js
- Language: TypeScript
- Styling: Tailwind CSS
- Validation: Zod
- Forms: React Hook Form
- Remote state: TanStack Query
- Local UI state: Zustand only when needed

### Backend
- Runtime: Bun or Node.js LTS
- HTTP: Hono or equivalent typed minimal framework
- Validation: Zod
- DB: PostgreSQL
- ORM / query layer: Drizzle by default
- Queue / jobs: BullMQ or platform-approved equivalent
- Auth: session-based by default for web apps; OAuth/OIDC where required

### Infrastructure
- Containerization: Docker
- Reverse proxy: Traefik or approved managed gateway
- IaC: Terraform + Ansible for infra-heavy environments
- CI/CD: GitHub Actions or GitLab CI
- Secrets: managed secret store; no secrets in repo

### Agentic / AI
- Protocol-first: MCP for agent-to-tool/context
- Evaluation-first: agent eval suite mandatory for any production agentic workflow
- Memory: explicit, scoped, governed
- Model routing: configurable, observable, kill-switchable
- Human oversight: required by task class

## Mandatory / Recommended / Optional / Forbidden

### Mandatory
- TypeScript for application code
- Zod contracts at system boundaries
- Structured logging
- OpenTelemetry instrumentation for T2+
- PR-based delivery
- CI checks before merge
- ADRs for material architectural changes
- Technology radar review each quarter
- Explicit autonomy levels for agentic capabilities
- Supply-chain signing and provenance for release artifacts at T3+

### Recommended
- Monorepo when multiple apps/services share domain logic
- Design system and shared UI package
- Feature flags for risky changes
- Backstage or equivalent catalog for T3+
- Contract testing for API boundaries
- Shadow mode before production autonomy for agents

### Optional
- 3D / R3F / advanced animation only for products whose UX truly benefits
- Event-driven decomposition only when operationally justified
- Dedicated vector infrastructure only when retrieval needs are real

### Forbidden
- Framework churn without ADR
- Unbounded agent autonomy in production
- Hidden prompts / undocumented tool access
- Secrets in `.env.example` with real values
- “Enterprise” tools adopted without clear ROI
- Introducing infra complexity before T2 operational pain exists

## Required companion standards
- ENGINEERING_EXCELLENCE.md
- FRONTEND_DESIGN.md
- BACKEND_DESIGN.md
- SECURITY_DESIGN.md
- TESTING_DESIGN.md
- CICD_DESIGN.md
- AI_DESIGN.md
- CONTEXT_ENGINEERING.md
- AGENT_EVALUATION_DESIGN.md
- OBSERVABILITY_DESIGN.md
- POLICY_AS_CODE_DESIGN.md
- TECHNOLOGY_RADAR.md

## Technology adoption policy
Every major technology must be classified as:
- Adopt
- Trial
- Watch
- Sunset

No technology enters the default stack without:
- problem statement
- alternatives considered
- operational impact
- migration cost
- rollback path

## Minimum enforcement by tier
### T1
lint, typecheck, unit/integration tests, basic telemetry, basic auth hygiene

### T2
full CI, feature flags, OTel, SAST/secret scan, migration discipline, release notes

### T3
artifact signing, provenance, policy gates, stronger RBAC/SSO, audit trails, change approvals

### T4
agent eval gates, workload identity, progressive autonomy rollout, advanced incident controls, multi-agent protocol governance
