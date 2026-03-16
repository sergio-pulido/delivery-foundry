# System Analysis: scaffolds-next

> Comprehensive review of the scaffolds-next project — March 2026

---

## 1. Project Health Overview

| Area | Status | Notes |
|:-----|:-------|:------|
| **Blueprints** | ✅ Solid | 6 blueprints well-structured and complete |
| **Overlays** | ✅ Solid | 7 overlays with clear effect descriptions |
| **Kits** | ⚠️ Partial | 38 kits exist; manifests populated but `catalog/` empty |
| **Generator** | ✅ Working | Pipeline functional; has leftover fix scripts |
| **Documentation** | 🔴 Critical | `docs/` 5 files all empty; root `README.md` empty |
| **Scripts** | 🔴 Missing | `scripts/` directory is empty |
| **Examples** | 🔴 Missing | `examples/` mostly empty placeholders |
| **Reports** | ⚠️ Partial | Only gap analysis exists |

---

## 2. Files to Clean Up

### 2.1 One-Shot Fix Scripts in `generator/` — DELETE or MOVE

These shell scripts were used to bootstrap/repair the generator and kit files. They have already been executed and their content is now reflected in the actual source files. They are **not reusable**.

| File | Size | Recommendation |
|:-----|:-----|:---------------|
| `generator/fix-generator.sh` | 11.8 KB | **DELETE** — Rewrites all generator TS files; already applied |
| `generator/fix-generated-monorepo.sh` | 7.5 KB | **DELETE** — Patches repo-core-kit and generator files; already applied |
| `generator/fix-frontend-aliases.sh` | 618 B | **DELETE** — One-line tsconfig fix; already applied |

> **Rationale**: These scripts contain hardcoded `cat > file` heredocs that overwrite entire files. They are snapshot-in-time patches, not idempotent utilities. Keeping them creates confusion about which version of the code is authoritative.

### 2.2 Empty Placeholder Files in `generator/` — DELETE

| File | Recommendation |
|:-----|:---------------|
| `generator/contract.md` | **DELETE** — 0 bytes, never populated |
| `generator/bootstrap-prompt.md` | **DELETE** — 0 bytes, never populated |
| `generator/verification-matrix.md` | **DELETE** — 0 bytes, never populated |
| `generator/workspace-prompt.md` | **DELETE** — 0 bytes, never populated |
| `generator/variables-schema.yaml` | **DELETE** — 0 bytes, never populated |

> If any of these concepts are needed, they should be recreated in `docs/` with proper content.

### 2.3 Empty Placeholder Files in `docs/` — POPULATE or DELETE

All 5 files in `docs/` are 0 bytes:

| File | Recommendation |
|:-----|:---------------|
| `docs/system-overview.md` | **POPULATE** — Document the overall architecture |
| `docs/generator-architecture.md` | **POPULATE** — Document the generator pipeline |
| `docs/kits-catalog.md` | **REPLACE** — Superseded by `kits/README.md` |
| `docs/implementation-order.md` | **POPULATE** — Define the phased implementation plan |
| `docs/output-contract.md` | **POPULATE** — Define what a generated project must contain |

### 2.4 Empty Files in `kits/catalog/` — POPULATE or REMOVE

All 38 YAML files in `kits/catalog/` are 0 bytes. This is a **duplicate index** of the kit manifests that already exist in each kit directory.

| Recommendation | Detail |
|:---------------|:-------|
| **OPTION A** (Preferred) | DELETE `kits/catalog/` — The `kits/README.md` now serves as the catalog. Keeping empty duplicates creates maintenance burden. |
| **OPTION B** | POPULATE them with kit summaries if you want machine-readable catalog entries beyond the manifests. |

### 2.5 Empty Files in `examples/`

| File | Recommendation |
|:-----|:---------------|
| `examples/b2c-platform-app/README.md` | **POPULATE** — Should show what a generated b2c-platform-app looks like |
| `examples/resolved-b2c-platform-app.txt` | **POPULATE** — Should show the resolved file tree |
| `examples/b2b-api-service/` | Verify if populated |
| `examples/b2b-platform-app/` | Verify if populated |

---

## 3. Root-Level Gaps

### 3.1 Root `README.md` — Currently Empty

The root README is completely empty. It should include:
- Project description (what scaffolds-next is)
- Architecture overview with directory layout
- Quick start guide
- Link to `docs/` and `kits/README.md`

### 3.2 `scripts/` — Currently Empty

Should contain reusable operational scripts:
- `scripts/generate-demo.sh` — Generate a demo app for testing
- `scripts/verify-all-kits.sh` — Validate all kit manifests have files
- `scripts/clean-tmp.sh` — Clean generated temp output
- `scripts/list-kits.sh` — Quick kit listing

### 3.3 Missing `Makefile`

No root Makefile exists. Recommended commands are documented in `PLAN.md`.

---

## 4. Generator Improvements

### 4.1 Overlays Are Resolved But Not Applied

`apply-overlays.ts` loads overlay YAML and returns metadata, but **overlays do not modify the file graph**. The effects are purely descriptive. This is a significant gap — overlays should conditionally include/exclude files or modify content.

### 4.2 Variables Schema Not Enforced

`variables-schema.yaml` is empty. The vars object in `scaffold.ts` hardcodes ~25 variables but there's no validation that kits receive the variables they declare in `required_vars`.

### 4.3 Kit `vars.yaml` Not Read

Each kit has a `vars.yaml` but the generator doesn't read it. The variable substitution uses a global vars object constructed in `scaffold.ts`. The per-kit vars declarations are purely documentation.

### 4.4 `package.json` Merge Could Be Improved

The `merge-file-graph.ts` deep-merges `scripts`, `dependencies`, and `devDependencies` but **drops other fields** like `engines`, `peerDependencies`, `overrides`, etc.

### 4.5 Version Drift in `scaffold.ts`

`scaffold.ts` has `pnpm@10.4.1` while `fix-generated-monorepo.sh` has `pnpm@10.30.0`. The live source should be the single source of truth; the fix scripts should be deleted.

---

## 5. Kit Quality Assessment

### 5.1 Well-Populated Kits (Have Real Files)

The following kits have been built out with actual component files:
- `repo-core-kit`, `repo-agent-kit`, `repo-ci-kit`, `repo-docker-kit`, `repo-docs-kit`
- `repo-env-kit`, `repo-gh-kit`, `repo-i18n-kit`, `repo-pwa-kit`, `repo-quality-kit`, `repo-theme-kit`
- `frontend-core-kit`, `frontend-platform-shell-kit`, `frontend-marketing-shell-kit`
- `frontend-auth-kit`, `frontend-account-kit`, `frontend-admin-kit`
- `frontend-dashboard-kit`, `frontend-gallery-kit`, `frontend-commerce-kit`, `frontend-legal-kit`
- `shared-types-kit`, `shared-validation-kit`, `shared-ui-kit`, `shared-config-kit`, `shared-auth-kit`
- `api-core-kit`, `api-auth-kit`, `api-session-kit`, and other API kits

### 5.2 Areas Needing Attention

- **API kits**: May need real Hono route/handler files (verify file contents)
- **shared-validation-kit**: Should include Zod schemas (per IT-OS v3 gap analysis)
- **repo-quality-kit**: Flagged as empty in gap analysis — needs ESLint/Prettier/Husky

---

## 6. Architecture Observations

### Strengths
- Clean separation: blueprints → kits → overlays → generator
- Consistent kit structure with `manifest.yaml`, `vars.yaml`, `post-generate.md`, `files/`
- Good blueprint taxonomy covering B2B/B2C × platform/marketing/api
- Package.json merge is a smart approach for composable dependencies

### Weaknesses
- Overlays are metadata-only; no runtime effect on file generation
- No CLI interface (just `tsx scaffold.ts` with raw args)
- No dry-run mode to preview what would be generated
- No kit dependency resolution (kits can't declare they depend on other kits)
- docs/ and examples/ are entirely empty
