# Kits Catalog

> Kits are composable file bundles that the generator merges to produce a complete project scaffold.
> Each kit has: `manifest.yaml`, `vars.yaml`, `post-generate.md`, and a `files/` directory.

---

## Kit Categories

### 🏗️ Repo Kits (Infrastructure & Tooling)

| Kit | Purpose |
|:----|:--------|
| **repo-core-kit** | Root monorepo structure: `package.json`, `turbo.json`, `tsconfig.base.json`, `Makefile`, `.gitignore`, `.editorconfig`, `.npmrc`, `.env.example`, `docs/`, `scripts/`, `packages/` |
| **repo-agent-kit** | AI agent governance files: `AGENTS.md`, `.codex/`, agent config |
| **repo-ci-kit** | CI/CD pipelines: GitHub Actions workflows |
| **repo-docker-kit** | Docker/Compose configs for local dev and deploy |
| **repo-docs-kit** | Documentation structure: `docs/specs/`, `docs/decisions/`, `docs/walkthroughs/` |
| **repo-env-kit** | Environment management: `.env.example`, env validation |
| **repo-gh-kit** | GitHub repo setup: issue templates, PR templates, `CODEOWNERS` |
| **repo-i18n-kit** | Internationalization: dictionaries, locale providers, language switcher |
| **repo-pwa-kit** | PWA support: `manifest.json`, service worker, offline route, icon placeholders |
| **repo-quality-kit** | Code quality: ESLint, Prettier, Husky configs |
| **repo-theme-kit** | Theming: CSS variable system, theme provider, Auto/Light/Dark support |

### 🌐 Frontend Kits (UI & Pages)

| Kit | Purpose |
|:----|:--------|
| **frontend-core-kit** | Foundational Next.js App Router structure: `layout.tsx`, `page.tsx`, `globals.css`, common components (`ui/`, `layout/`, `features/`), hooks, providers, lib |
| **frontend-platform-shell-kit** | Authenticated app shell: sidebar navigation, top bar, user dropdown, notifications bell, mobile drawer |
| **frontend-marketing-shell-kit** | Public/marketing shell: header, footer, hero sections |
| **frontend-auth-kit** | Authentication pages: login, register, forgot/reset password |
| **frontend-account-kit** | User account management: profile, settings, preferences |
| **frontend-admin-kit** | Admin panel: user management, system settings, audit logs |
| **frontend-dashboard-kit** | Dashboard: welcome view, stats cards, activity feed |
| **frontend-gallery-kit** | Gallery/portfolio: grid view, detail pages, media display |
| **frontend-commerce-kit** | Commerce: pricing, packs, checkout, order history |
| **frontend-legal-kit** | Legal pages: privacy policy, terms of service, cookie policy |

### ⚡ API Kits (Backend Services)

| Kit | Purpose |
|:----|:--------|
| **api-core-kit** | Hono server foundation: app setup, middleware, health endpoint |
| **api-auth-kit** | Authentication: login, register, password reset, token management |
| **api-session-kit** | Session management: session store, cookie handling |
| **api-admin-kit** | Admin endpoints: user management, system config |
| **api-audit-kit** | Audit logging: event tracking, audit trail endpoints |
| **api-billing-kit** | Billing: Stripe integration, subscription management |
| **api-booking-kit** | Booking: session/event booking, availability, check-ins |
| **api-gallery-kit** | Gallery API: artwork CRUD, media associations |
| **api-media-kit** | Media management: upload, storage (S3/R2), image processing |
| **api-openapi-kit** | OpenAPI documentation: auto-generated spec, Swagger UI |
| **api-organization-kit** | Multi-tenancy: org management, membership, roles |
| **api-ai-assist-kit** | AI assistance: LLM integration, agentic helpers |

### 📦 Shared Kits (Cross-Cutting Packages)

| Kit | Purpose |
|:----|:--------|
| **shared-types-kit** | Shared TypeScript types across frontend and API |
| **shared-validation-kit** | Shared Zod schemas for cross-stack validation |
| **shared-ui-kit** | Shared UI primitives used across apps |
| **shared-config-kit** | Shared configuration utilities and constants |
| **shared-auth-kit** | Shared auth utilities: token helpers, session types |

---

## Kit Structure Convention

```
kits/<kit-id>/
├── manifest.yaml       # Kit metadata: id, kind, purpose, applies_to, creates, verification
├── vars.yaml           # Variables this kit consumes (template placeholders)
├── post-generate.md    # Instructions to run after generation
└── files/              # Actual file tree merged into the output
    └── ...             # Mirrors the target project structure
```

## Supporting Directories

| Directory | Purpose |
|:----------|:--------|
| `kits/catalog/` | Per-kit YAML descriptors (currently empty — to be populated) |
| `kits/manifests/` | Example project manifests (e.g. `example-lifedrawing-platform.yaml`) |

---

## Usage

Kits are selected by **blueprints** (in `blueprints/`). Each blueprint defines:
- `required_kits` — always included
- `optional_kits` — can be added via `--extraKit`

The generator resolves each kit, merges their `files/` directories, substitutes `{{variables}}`, and writes the output.

```bash
cd generator
pnpm scaffold --type b2c-platform-app --name my-app --extraKit frontend-gallery-kit
```
