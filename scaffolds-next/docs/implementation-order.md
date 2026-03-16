# Implementation Order

> Phased plan for building out kit contents. Kits are ordered by dependency — foundational kits first, feature kits later.

---

## Tier 1: Foundation (Must Work First)

These kits form the backbone. Nothing else works without them.

| Order | Kit | Why First |
|:------|:----|:----------|
| 1 | `repo-core-kit` | Root monorepo: `package.json`, `turbo.json`, `tsconfig.base.json`, workspace config |
| 2 | `frontend-core-kit` | Next.js app skeleton: `layout.tsx`, `page.tsx`, `globals.css`, base components |
| 3 | `shared-types-kit` | Shared TypeScript types — everything imports from here |
| 4 | `shared-config-kit` | Shared constants and configuration |

**Gate**: After Tier 1, a generated project must `pnpm install`, `pnpm typecheck`, and `pnpm build` cleanly.

---

## Tier 2: Repository Infrastructure

These add developer tooling and repo governance. Independent of each other.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 5 | `repo-env-kit` | `.env.example`, env validation |
| 6 | `repo-quality-kit` | ESLint, Prettier, Husky, lint-staged |
| 7 | `repo-docs-kit` | `docs/` structure, ADR templates, walkthrough templates |
| 8 | `repo-gh-kit` | GitHub issue/PR templates, `CODEOWNERS` |
| 9 | `repo-ci-kit` | GitHub Actions workflows |
| 10 | `repo-docker-kit` | Dockerfiles, docker-compose |
| 11 | `repo-agent-kit` | `AGENTS.md`, `.codex/`, agent governance |

**Gate**: Repo should have complete DX tooling. Linting, formatting, and CI should work.

---

## Tier 3: Shell & Navigation

These define the application frame — what the user sees first.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 12 | `frontend-platform-shell-kit` | Authenticated shell: sidebar, topbar, user dropdown, mobile drawer |
| 13 | `frontend-marketing-shell-kit` | Public shell: header, footer, hero sections |
| 14 | `repo-theme-kit` | Theme provider, CSS variables, dark/light/system toggle |
| 15 | `repo-i18n-kit` | i18n provider, dictionaries, locale switcher |
| 16 | `repo-pwa-kit` | PWA manifest, service worker, offline route, icons |
| 17 | `shared-ui-kit` | Shared UI primitives: buttons, inputs, cards, modals |

**Gate**: App should render with proper navigation, theming, and i18n support.

---

## Tier 4: Auth & Account

These gate the authenticated experience.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 18 | `shared-auth-kit` | Auth utilities: token helpers, session types |
| 19 | `shared-validation-kit` | Zod schemas for auth forms and shared contracts |
| 20 | `frontend-auth-kit` | Login, register, forgot/reset password pages |
| 21 | `frontend-account-kit` | Account settings, profile management |
| 22 | `frontend-legal-kit` | Privacy, terms, cookies pages |

**Gate**: Full auth flow works. User can register, login, manage account, view legal pages.

---

## Tier 5: Core Features

These add the main product functionality.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 23 | `frontend-dashboard-kit` | Dashboard: welcome view, stats, activity feed |
| 24 | `frontend-admin-kit` | Admin panel: user management, system settings |
| 25 | `frontend-gallery-kit` | Gallery: grid view, detail pages, media display |
| 26 | `frontend-commerce-kit` | Commerce: pricing, packs, checkout, orders |

**Gate**: All authenticated app sections render and navigate correctly.

---

## Tier 6: API Foundation

These build the backend service layer.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 27 | `api-core-kit` | Hono server, middleware, health endpoint |
| 28 | `api-auth-kit` | Auth endpoints: login, register, password reset |
| 29 | `api-session-kit` | Session management: store, cookies |
| 30 | `api-admin-kit` | Admin endpoints: user CRUD, system config |
| 31 | `api-audit-kit` | Audit logging: event tracking |
| 32 | `api-openapi-kit` | OpenAPI spec generation, Swagger UI |

**Gate**: API service starts, responds to health check, handles auth flow.

---

## Tier 7: Domain Features (API)

These add domain-specific functionality. Include only when needed.

| Order | Kit | What It Adds |
|:------|:----|:-------------|
| 33 | `api-organization-kit` | Multi-tenancy: orgs, membership, roles |
| 34 | `api-media-kit` | File upload, storage (S3/R2), image processing |
| 35 | `api-gallery-kit` | Gallery/artwork CRUD, media associations |
| 36 | `api-billing-kit` | Stripe integration, subscriptions |
| 37 | `api-booking-kit` | Booking: availability, sessions, check-ins |
| 38 | `api-ai-assist-kit` | LLM integration, agentic helpers |

---

## Dependency Graph

```mermaid
graph TD
    RC[repo-core-kit] --> FC[frontend-core-kit]
    RC --> ST[shared-types-kit]
    RC --> SC[shared-config-kit]
    
    FC --> FPS[frontend-platform-shell-kit]
    FC --> FMS[frontend-marketing-shell-kit]
    FC --> SUI[shared-ui-kit]
    
    FPS --> FA[frontend-auth-kit]
    FPS --> FAC[frontend-account-kit]
    FPS --> FD[frontend-dashboard-kit]
    FPS --> FAD[frontend-admin-kit]
    FPS --> FG[frontend-gallery-kit]
    FPS --> FCO[frontend-commerce-kit]
    
    FA --> SAK[shared-auth-kit]
    FA --> SV[shared-validation-kit]
    
    RC --> AC[api-core-kit]
    AC --> AA[api-auth-kit]
    AC --> AS[api-session-kit]
    AA --> AD[api-admin-kit]
    AA --> AO[api-organization-kit]
    AC --> AM[api-media-kit]
    AM --> AG[api-gallery-kit]
    AC --> AB[api-billing-kit]
    AC --> ABK[api-booking-kit]
```

---

## Quality Gates Summary

| Tier | Gate Criteria |
|:-----|:-------------|
| Tier 1 | `install` + `typecheck` + `build` pass |
| Tier 2 | Linting, formatting, CI all functional |
| Tier 3 | App renders with shell, theme, i18n |
| Tier 4 | Auth flow complete, legal pages accessible |
| Tier 5 | All feature sections render and navigate |
| Tier 6 | API starts, health check responds, auth works |
| Tier 7 | Domain features route correctly |
