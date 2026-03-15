# Gap Analysis: scaffolds-next vs. IT-OS v3 Standards

## 1. Technology Stack (MASTER_STACK.md)

| Category | Standard Requirement | Current Implementation | Gap |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | Next.js (App Router) | Next.js 16.1.6 (Placeholder?) | Alignment on version; ensure 15+ stability. |
| **Styling** | Tailwind CSS (Mandatory) | Custom CSS in `globals.css` | **CRITICAL**: Missing Tailwind integration. |
| **Validation** | Zod (Mandatory) | Missing | **CRITICAL**: Not in `package.json` or patterns. |
| **Forms** | React Hook Form | Missing | **CRITICAL**: Not in `package.json`. |
| **Remote State** | TanStack Query | Missing | **CRITICAL**: Not in `package.json`. |
| **Backend Runtime** | Bun or Node.js LTS | Node.js (default) | Explicit Bun support needed in scripts. |
| **Backend Framework**| Hono / Typed Minimal | Missing in core | Needs integration for API service types. |
| **ORM** | Drizzle | Missing | Needs integration for data-heavy kits. |
| **Agentic Protocol** | MCP | Missing | **MAJOR**: No MCP server templates. |

## 2. Frontend Design (FRONTEND_DESIGN.md)

- **UX Shell Model**: Standard requires explicit route groups for `(public)`, `(auth)`, `(app)`, `(account)`, and `(admin)`. Current implementation has some (`platform`, `account`) but is inconsistent and missing `public` and `admin` in the core blueprint.
- **Design Tokens**: Standard requires design tokens. Current implementation uses a few CSS variables but they are not systematically managed.
- **Components**: Missing consistent empty/loading/error states.

## 3. Engineering Excellence (ENGINEERING_EXCELLENCE.md)

- **ADRs**: No `docs/adr` directory or templates in `repo-docs-kit`.
- **Durable Artifacts**: Agentic workflows should produce `plan.md`, `walkthrough.md`. Generator should include templates for these.
- **Typed Contracts**: Missing Zod-backed contract patterns between frontend and backend.

## 4. AI & Agentic Governance (AI_DESIGN.md)

- **Repo Governance**: Missing `AGENTS.md`, `MEMORY.md`, and `.codex/` in the generated output.
- **Autonomy Boundaries**: No patterns for defining autonomy levels or human-in-the-loop triggers.

## 5. Testing (TESTING_DESIGN.md)

- **Testing Trophy**: Missing the setup for Vitest (unit/integration) and Playwright/Cypress (E2E).
- **Agent Evals**: No eval suite templates for agentic project types.

## 6. Infrastructure & Platform (PLATFORM_ENGINEERING_DESIGN.md)

- **Quality Kit**: `repo-quality-kit` is currently empty. Needs ESLint, Prettier, and Husky config.
- **CI/CD**: `repo-ci-kit` needs to be updated to match IT-OS v3 (GitHub Actions templates).
- **Secrets**: No clear pattern for secret management (beyond `.env.example`).

## 7. Scaffold Performance & Quality

- **Install/Build**: Current output might fail because of missing dependencies required by code (e.g. if a component uses a library not in `package.json`).
- **Premium UI**: The current `globals.css` is functional but doesn't meet the "Premium" aesthetic required by the standards and the user.

---
**Status**: Significant upgrades required across all core kits to reach IT-OS v3 compliance.
