# Engineering OS v1 Plan

Updated: 2026-03-20

## 1. Objective
Engineering OS v1 exists to turn software standards into executable delivery assets so teams and coding agents can ship safely and consistently.

Primary outcomes:
- reusable standards and templates (`docs/`, `policies/`, `.codex/`)
- starter scaffolds (`scaffolds/`)
- composable next-generation scaffold engine (`scaffolds-next/`)
- reproducible bootstrap workflow (`scripts/`, examples)

## 2. How The Project Works
This repository operates in two layers.

Layer A: Standards and governance
- `docs/standards/OPERATING_MODEL.md` defines project classes and maturity levels.
- `docs/standards/README.md` indexes consolidated delivery, architecture, context, and agentic standards.
- `docs/recipes/` provides lightweight execution playbooks for common task classes.
- `docs/templates/` provides reusable product, engineering, security, release, CI, and workspace-shell templates.
- `policies/` and `.codex/` define human/agent behavior and completion criteria.

Layer B: Scaffold generation
- `scaffolds/` provides baseline static scaffold references.
- `scaffolds-next/` provides a TypeScript generator that composes:
  - Blueprints (what to build)
  - Kits (file bundles)
  - Overlays (cross-cutting modifiers)
- Pipeline: resolve blueprint -> resolve kits -> resolve overlays -> merge files -> substitute vars -> write output -> verify output.

## 3. Current State Snapshot
Validation executed on 2026-03-20:
- `scaffolds-next/generator`: `pnpm typecheck` passes.
- `scaffolds-next`: `make verify` passes (structure-only check).
- Frontend generation (`b2c-platform-app`) produces installable, typecheck-clean, build-clean output.
- API generation (`b2c-api-service`) currently fails at generator verification because verification is frontend-specific.

Observed gaps:
- `verify-output.ts` enforces web checks for all blueprint kinds, blocking API scaffolds.
- `api-core-kit` imports optional modules (`booking`, `billing`, `ai`) unconditionally.
- API TypeScript config expects `bun-types` while package installs `@types/bun`.
- 19/38 kits have empty `manifest.yaml`, `vars.yaml`, and `post-generate.md`.
- 11/38 kits have empty `files/` directories.
- Overlay logic is metadata-only (no file-graph effects yet).
- Several intended artifacts are placeholders (examples and generator support docs/schema files).

## 4. Consolidation Progress

Completed since the previous snapshot:
- absorbed agent-execution standards from `tools/agent-development-os/` into `docs/standards/` and `docs/recipes/`
- absorbed selected `standards/it-os/v3` material into canonical platform and agentic standards
- promoted additional legacy standards into canonical docs: `FRONTEND_ENGINEERING.md`, `BACKEND_ENGINEERING.md`, `SECURITY_ENGINEERING.md`, `TESTING_STRATEGY.md`
- added reusable templates for workspace shells, project state, decisions, and CI snippets
- imported remaining useful legacy standards packs into `docs/standards/legacy/` for provenance and later recanonization
- imported reusable/reference starter structures into `scaffolds/legacy/` and `examples/` from `workspace-os`
- promoted the universal Next.js public-site reference into the official static scaffold `scaffolds/marketing-site/`

## 5. Execution Plan

### Phase 0: Correctness Hotfixes (P0)
Goal: unblock valid generation and baseline API compile.

Deliverables:
- Kind-aware output verification (`frontend-app`, `marketing-app`, `api-service`).
- `api-core-kit` route registration that does not assume optional kits.
- API TypeScript config/dependency alignment for Bun types.
- Add at least one API generation smoke path to prevent regression.

Exit criteria:
- `b2c-api-service` generation exits 0.
- Generated API project passes install + typecheck.

### Phase 1: Contract Completeness (P1)
Goal: make all kits self-describing and enforceable.

Deliverables:
- Populate missing `manifest.yaml`, `vars.yaml`, `post-generate.md` for all kits.
- Fail verification when required kit metadata is absent.
- Add variable schema and unresolved-token checks.
- Enforce `required_vars` coverage from kit metadata.

Exit criteria:
- 38/38 kits have non-empty contract files.
- Generator fails fast on missing vars and unresolved `{{...}}` tokens.

### Phase 2: Composition Maturity (P1)
Goal: make blueprint+overlay composition behaviorally meaningful.

Deliverables:
- Implement overlay file effects (include/exclude/patch semantics).
- Add kit dependency resolution (`depends_on`) and conflict diagnostics.
- Improve `package.json` merge strategy for more fields.

Exit criteria:
- Overlay effects modify output deterministically.
- Dependency order and conflicts are explicit in generator logs.

### Phase 3: Quality and Governance (P1)
Goal: raise confidence in generated repositories.

Deliverables:
- Expand scaffold verification matrix by blueprint kind.
- Add automated generation smoke tests in CI.
- Add lint/test/build checks for representative generated apps.

Exit criteria:
- CI covers generator typecheck + scaffold smoke tests.
- Regressions in any core blueprint are detected before merge.

### Phase 4: Documentation and Adoption (P2)
Goal: make the system easy to adopt without tribal knowledge.

Deliverables:
- Populate empty examples (`scaffolds-next/examples/*`).
- Populate generator support docs (`contract.md`, `verification-matrix.md`, etc.) or remove if obsolete.
- Keep roadmap and decision logs current in docs.

Exit criteria:
- Every blueprint has at least one reference output/documented walkthrough.
- No ambiguous placeholder files remain in active paths.

## 6. Success Metrics
- Generation success rate: 100% for all core blueprints.
- Verification fidelity: failures reflect real contract violations, not blueprint mismatch.
- Kit contract coverage: 100% non-empty manifest/vars/post files.
- Smoke reliability: generated frontend and API samples pass install + typecheck in CI.
