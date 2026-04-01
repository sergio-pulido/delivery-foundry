# Nekotori Master Tech Stack & Project Standards

This document is the **Ultimate Source of Truth** for technical choices, project architecture, and third-party tools within the Nekotori workspace.

---

## 🏗️ The Nekotori Project Skeleton

Every project in this workspace MUST follow this structure to ensure AI-agent compatibility and human maintainability.

### Mandatory Root Files
1.  [ENGINEERING_EXCELLENCE.md](file:///Users/nectios/nekotori/dev/standards/ENGINEERING_EXCELLENCE.md) — The "Constitution".
2.  [FRONTEND_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/FRONTEND_DESIGN.md) — UI/UX & Interaction.
3.  [BACKEND_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/BACKEND_DESIGN.md) — Logic & Core.
4.  [INFRA_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/INFRA_DESIGN.md) — Stability & Scaling.
5.  [TESTING_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/TESTING_DESIGN.md) — Quality & Antifragility.
6.  [SECURITY_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/SECURITY_DESIGN.md) — Sovereignty & ZTA. **[NEW 2026]**
7.  [DATA_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/DATA_DESIGN.md) — Intelligence & Mesh. **[NEW 2026]**
8.  [PRODUCT_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/PRODUCT_DESIGN.md) — Strategy & Outcomes. **[NEW 2026]**
9.  [AI_DESIGN.md](file:///Users/nectios/nekotori/dev/standards/AI_DESIGN.md) — Agent Orchestration.
*   **[SOUL.md](file:///Users/nectios/nekotori/dev/standards/AI_DESIGN.md#L11)**: Agent persona & interaction style.
*   **[MEMORY.md](file:///Users/nectios/nekotori/dev/standards/AI_DESIGN.md#L17)**: Project-specific learned context.
*   **[Makefile](file:///Users/nectios/nekotori/dev/products/alodai/alodai-ecosystem/Makefile)**: Standardized command interface for dev/ops tasks.
*   **package.json**: Standardized dependencies and scripts (`dev`, `build`, `lint`, `test`).
*   **tsconfig.json**: Strict TypeScript configuration.

### 2. Standardized Directory Layout
```
/
├── docs/               # Essential Documentation
│   ├── specs/          # Feature specifications (Spec-first development)
│   ├── decisions/      # Contextual records for architectural choices (ADRs)
│   └── walkthroughs/   # Post-implementation proof-of-work
├── src/                # Source Code
│   ├── app/            # Next.js App Router (Routes, Layouts)
│   ├── components/     # UI Components
│   │   ├── ui/         # Base primitives (shadcn/ui)
│   │   └── modules/    # Large feature-specific components
│   ├── hooks/          # Reusable React hooks
│   ├── lib/            # Third-party wrappers and shared logic
│   ├── services/       # Domain business logic and API callers
│   └── types/          # Centralized TypeScript definitions
├── tests/              # E2E and Integration test suites
├── .agents/            # AI Agent Workflows (// turbo)
├── .codex/             # Architectural Memory & AI Plans
├── .cursor/            # IDE rules (.mdc)
├── .github/            # CODEOWNERS (AI vs Human)
├── .ai/                # Evals & Performance metrics
└── public/             # Static assets
```

---

## 🏆 Current Strategic Stack (The "Nekotori Gold")

| Category | Recommended Tech | Versions / Alternatives |
| :--- | :--- | :--- |
| **Runtime** | **Bun** | High-perf JS runtime + Fast package manager. |
| **Framework** | **Next.js 16** | LTS Version (v16.0.7+ for RCE security patches). |
| **API Layer** | **Hono** | Lightweight, type-safe backend for microservices. |
| **ORM** | **Drizzle**### 💎 The "Nekotori Gold Standard"
Every project in this workspace MUST adhere to these primitives for Excellence:

| Domain | Excellence Primitive | Tooling |
| :--- | :--- | :--- |
| **Engineering** | **SDD + C4 + AI-Sovereignty**| Living architecture & safe AI orchestration. |
| **Security** | **Zero Trust + PQC + SOC2** | Post-Quantum Crypto & Continuous Compliance.|
| **Data** | **Mesh + Lineage + Vectors** | AI-native data fabrics & real-time search. |
| **Product** | **Outcomes + Agentic UX** | Spec-Driven growth & intent-based design. |
| **Backend** | **XState + Speakeasy + PgVector**| Predictable logic & automatic pro-SDKs. |
| **Infra** | **OpenTofu + Infisical + FinOps**| Encrypted IaC & Cost-aware sovereignty. |
| **Testing** | **Chaos + k6 + Playwright** | Antifragile systems & performance-first QA. |
| **Backend** | **Event-Driven + Idempotent** | Decoupled logic with mandatory retry safety. |
| **Infra** | **GitOps + Blue-Green** | Pull-based, zero-downtime declarative infra. |
| **Verification**| **The Testing Trophy** | Static -> Unit -> Integration (Priority) -> E2E. |
| **Intelligence**| **Agentic Sovereignty** | SOUL.md, MEMORY.md, and .agents workflows. |

---

## 🛠️ Infrastructure & Observability
| Layer | Best-in-Class Tool | Why? |
| :--- | :--- | :--- |
| **Hosting** | **Coolify** (Self-Hosted PaaS) | Sovereignty over Vercel/Heroku. |
| **Database** | **Postgres** + **Atlas** | Safety, migrations, and schema management. |
| **Observability**| **OpenTelemetry (OTEL)** | Industry standard for distributed tracing. |
| **Product Analytics**| **PostHog** | Feature flags, session replay, and heatmaps. |
| **Error Tracking** | **Sentry** | Full-stack error context and tracing. |
| **CI/CD** | **GitHub Actions** | Deep integration with the GitOps flow. |
## 📦 Premium Library Selection (Must-Haves)

Every Nekotori project starts with this high-performance toolkit:

*   **next-intl**: The definitive i18n library for Next.js App Router.
*   **next-themes**: Flicker-free theme management (Dark/Light/System).
*   **@shadcn/ui**: Component library based on **Radix UI** and **Tailwind CSS**.
*   **TanStack Query (React Query)**: Mandatory for server-state management and caching.
*   **Zustand**: Minimalist and powerful global state management.
*   **Lucia Auth**: Developer-friendly authentication library.
*   **Zod**: Schema-first validation for everything.
*   **Sonner**: Premium toast notifications.
*   **XState**: Mandatory for complex state machines and business logic.
*   **Speakeasy**: Automatic SDK generation from OpenAPI.
*   **PgVector**: AI-native vector search for PostgreSQL.
*   **OpenTofu**: Community-driven, secure Infrastructure-as-Code.
*   **Infisical**: Centralized, auditable secret management.
*   **k6**: High-performance load and performance testing.
### 🎨 UI & Design
*   **Lucide Icons**: Clean, performant, SVG icons.
*   **Heroicons**: Secondary icon set (React optimized).
*   **Framer Motion**: Smooth micro-animations and transitions.
*   **React Grid Layout**: Advanced, draggable dashboard layouts.
*   **Tailwind Merge / clsx**: Essential for dynamic CSS classes.

### ⚙️ State & Data Flow
*   **React Hook Form**: Standard for robust, performant forms.
*   **i18next / react-i18next**: Mandatory for production globalization.
*   **Zod**: The single source of truth for validation.
*   **Dompurify**: High-performance HTML sanitization (Client/Server).
*   **Quill / React Quill**: Recommended for rich-text editing.

### 🔐 Auth & Security
*   **Custom Opaque Sessions**: DB-backed (Higher security than stateless JWT).
*   **@simplewebauthn/server**: Native **Passkey** support.
*   **Speakeasy**: TOTP/MFA support.
*   **Argon2**: Industry-standard hashing for passwords.
*   **jsonwebtoken**: For scoped API tokens.
*   **xss / sanitize-html**: Prevent XSS in user-generated content.

### 🧪 Quality & DX
*   **Vitest**: Modern testing framework (Vite-native).
*   **Playwright**: Reliable E2E browser testing.
*   **Faker.js / Falso**: Mandatory for realistic test data generation.
*   **ESLint / Prettier**: Automated code hygiene.

---

## 🌐 Infrastructure & Platforms

| Use Case | Tool / Platform |
| :--- | :--- |
| **Hosting** | **Hetzner** Bare Metal / Cloud. |
| **Orchestration** | **Docker Swarm** (Multi-node scaling). |
| **Traffic/Proxy** | **Traefik** (Native Swarm discovery) or **Caddy**. |
| **DNS/CDN/WAF** | **Cloudflare** (Fundamental production layer). |
| **Cloud Storage** | **Backblaze B2** (S3-compatible, affordable). |
| **Emails** | **Resend** (API) + **React Email** (Templates). |
| **Monitoring** | **BetterStack** (Uptime) + **Axiom** (Logs). |
| **Rate Limiting**| **Upstash** (Distributed/Serverless). |
| **Jobs/Queues** | **BullMQ** (Redis-backed, reliable). |
| **CI/CD engine** | **GitHub Actions** (Primary automation). |
| **Security Audit**| **TruffleHog** (Secret scanning in CI). |
| **DB Mgmt / Safety** | **Atlas** | Mandatory for enterprise-grade schema safety. |
| **AI Integration** | **Vercel AI SDK** (Unified OpenAI / Gemini / DeepSeek). |

---

---

## 📜 Maintenance Cadence
1.  **Weekly Update**: `bun update` and security audit.
2.  **Spec First**: No implementation without a `docs/specs/` entry.
3.  **TDD mindset**: Critical features must have a Playwright or Vitest equivalent.
