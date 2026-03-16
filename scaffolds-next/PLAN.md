# PLAN.md — scaffolds-next Roadmap

> Living document tracking all planned work. Updated: 2026-03-16

---

## Phase 0: Housekeeping & Foundation 🧹

> **Goal**: Clean up tech debt, remove dead files, write missing docs.

- [ ] **Delete one-shot fix scripts** from `generator/`:
  - `fix-generator.sh`, `fix-generated-monorepo.sh`, `fix-frontend-aliases.sh`
- [ ] **Delete empty placeholder files** from `generator/`:
  - `contract.md`, `bootstrap-prompt.md`, `verification-matrix.md`, `workspace-prompt.md`, `variables-schema.yaml`
- [ ] **Write root `README.md`** — project description, architecture overview, quick start
- [ ] **Create root `Makefile`** — common commands (generate, typecheck, clean, verify)
- [ ] **Populate `docs/system-overview.md`** — architecture diagram and component explanations
- [ ] **Populate `docs/generator-architecture.md`** — pipeline stages and extension points
- [ ] **Populate `docs/output-contract.md`** — what a generated project must contain
- [ ] **Populate `docs/implementation-order.md`** — phased kit implementation roadmap
- [ ] **Decide on `kits/catalog/`** — either populate with machine-readable entries or delete (38 empty YAMLs)
- [ ] **Delete or replace `docs/kits-catalog.md`** — now superseded by `kits/README.md`
- [ ] **Create reusable scripts** in `scripts/`:
  - `scripts/generate-demo.sh` — quick demo app generation
  - `scripts/verify-all-kits.sh` — validate every kit has manifest + files
  - `scripts/clean-tmp.sh` — clean temp output
- [ ] **Populate `examples/`** — generate and commit reference outputs for each blueprint type

---

## Phase 1: Generator Enhancements ⚙️

> **Goal**: Make the generator production-quality.

- [ ] **Implement overlay file effects** — overlays should conditionally include/exclude files or inject content
- [ ] **Read kit `vars.yaml`** — validate that all `required_vars` in manifests are satisfied by the generated vars
- [ ] **Add `--dry-run` flag** — preview the file tree without writing to disk
- [ ] **Add `--list-kits` flag** — print available kits and what they provide
- [ ] **Add `--list-blueprints` flag** — print available blueprints
- [ ] **Improve `package.json` merge** — handle `engines`, `peerDependencies`, `overrides`, array fields
- [ ] **Add manifest-based kit dependency resolution** — kits declaring `depends_on: [other-kit]`
- [ ] **Create `variables-schema.yaml`** — formal schema for all template variables with types & defaults
- [ ] **Add colored CLI output** — success/fail indicators, kit resolution log
- [ ] **Add generation report** — after generation, output a summary of what was created

---

## Phase 2: IT-OS v3 Compliance 🎯

> **Goal**: Close all gaps identified in `reports/gap_analysis_it_os_v3.md`.

- [ ] **Integrate Tailwind CSS** into `frontend-core-kit` globals and config
- [ ] **Add Zod** to `shared-validation-kit` with real schema patterns
- [ ] **Add React Hook Form** integration in `frontend-auth-kit` and `frontend-account-kit`
- [ ] **Add TanStack Query** client setup in `frontend-core-kit`
- [ ] **Populate `repo-quality-kit`** — ESLint flat config, Prettier, Husky + lint-staged
- [ ] **Add ADR templates** to `repo-docs-kit`
- [ ] **Add Vitest setup** to kits for unit/integration testing
- [ ] **Add Playwright setup** for E2E test scaffolding
- [ ] **Add `AGENTS.md` / `MEMORY.md`** templates to `repo-agent-kit`
- [ ] **Add MCP server template** to `api-core-kit` or new `api-mcp-kit`

---

## Phase 3: Premium UI & Design Tokens 🎨

> **Goal**: Ensure generated projects look production-ready from day one.

- [ ] **Design token system** — systematic CSS variables for colors, spacing, typography, shadows
- [ ] **Premium `globals.css`** — Inter/Outfit fonts, smooth gradients, glassmorphism, micro-animations
- [ ] **Upgrade `frontend-platform-shell-kit`** — polished sidebar, contextual navigation, responsive drawer
- [ ] **Upgrade `frontend-admin-kit`** — premium data tables, charts, audit log views
- [ ] **Empty/loading/error states** — consistent patterns across all frontend kits
- [ ] **Responsive design audit** — ensure all generated pages work on mobile/tablet/desktop

---

## Phase 4: API Kits Maturity 🔌

> **Goal**: Ensure API service generation is as robust as frontend generation.

- [ ] **Verify all API kit `files/`** directories have real Hono route handlers
- [ ] **Add Drizzle ORM schemas** to API kits that declare `database: postgresql+drizzle`
- [ ] **Add typed API contracts** — Zod schemas shared between frontend/API via `shared-validation-kit`
- [ ] **Add `api-billing-kit`** Stripe integration templates
- [ ] **Add `api-booking-kit`** availability/calendar logic templates
- [ ] **API verification** — extend `verify-output.ts` to check API structure when kind=api-service

---

## Phase 5: Advanced Features 🚀

> **Goal**: Elevate the scaffold system to a full platform tool.

- [ ] **Interactive CLI** — `npx scaffolds-next create` with prompts (Inquirer/Clack)
- [ ] **Kit marketplace** — allow third-party or team-specific kit repos
- [ ] **Config file** — `scaffolds.config.yaml` for user project defaults
- [ ] **Post-generate hooks** — run `post-generate.md` instructions automatically
- [ ] **Migration support** — upgrade existing generated projects when kits change
- [ ] **CI integration** — GitHub Action to validate generated projects build/typecheck

---

## Decision Log

| Date | Decision | Rationale |
|:-----|:---------|:----------|
| 2026-03-16 | Delete fix scripts from `generator/` | Already applied; create confusion about source of truth |
| 2026-03-16 | Create `kits/README.md` as the kit catalog | More maintainable than 38 empty YAML files in `catalog/` |
| 2026-03-16 | Add root `Makefile` | Standard entry point for common operations |
