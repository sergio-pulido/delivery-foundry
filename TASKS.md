# Engineering OS v1 Tasks

Updated: 2026-03-20

## P0 - Must Fix First

| ID | Status | Task | Done When |
|---|---|---|---|
| T-001 | TODO | Make `verify-output.ts` blueprint-kind aware | Frontend and API blueprints both generate with exit code 0 and correct kind-specific checks |
| T-002 | TODO | Refactor `api-core-kit` app bootstrap to avoid unconditional optional-module imports | API scaffolds compile when optional kits are not included |
| T-003 | TODO | Fix Bun type configuration mismatch (`bun-types` vs installed dependency) | Generated API scaffold passes `pnpm run typecheck` |
| T-004 | TODO | Add generator smoke test for at least one frontend and one API blueprint | CI/local script fails on generation regressions |

## P1 - Core Reliability

| ID | Status | Task | Done When |
|---|---|---|---|
| T-005 | TODO | Populate empty `manifest.yaml` files across kits | 38/38 kits have non-empty manifest metadata |
| T-006 | TODO | Populate empty `vars.yaml` files across kits | Kit variable contracts are explicit and reviewable |
| T-007 | TODO | Populate empty `post-generate.md` files across kits | Every kit has actionable post-generate guidance |
| T-008 | TODO | Implement unresolved token detection for generated output | Generator fails if any `{{...}}` remains |
| T-009 | TODO | Enforce `required_vars` declared by kit manifests | Missing variables fail before file write |
| T-010 | TODO | Improve `package.json` merge strategy (`engines`, `peerDependencies`, `overrides`, arrays) | Merged package manifests retain full intended fields |

## P1 - Composition Maturity

| ID | Status | Task | Done When |
|---|---|---|---|
| T-011 | TODO | Implement overlay effects beyond metadata | Overlay selection changes generated file graph deterministically |
| T-012 | TODO | Add kit dependency resolution (`depends_on`) | Kit order/dependency conflicts are validated and surfaced clearly |
| T-013 | TODO | Emit generation report (resolved kits/overlays, conflicts, verification summary) | CLI output is actionable for debugging and audits |

## P2 - Documentation And Adoption

| ID | Status | Task | Done When |
|---|---|---|---|
| T-014 | TODO | Populate `scaffolds-next/examples/*` placeholders | Each blueprint has a usable reference example |
| T-015 | TODO | Populate or remove empty generator support files (`contract.md`, `verification-matrix.md`, `variables-schema.yaml`, prompts) | No dead placeholder artifacts in active generator paths |
| T-016 | TODO | Add/update scripts for demo generation and full kit validation | Contributors can run repeatable local validation in one command |
| T-017 | TODO | Align docs with current real behavior (especially API vs frontend verification) | Documentation matches executable behavior with no contradictions |

## P2 - Documentation And Adoption (completed)

| ID | Status | Task | Done When |
|---|---|---|---|
| T-021 | DONE | Import remaining useful legacy standards and starter references from `workspace-os` | Legacy material lives under `docs/standards/legacy/`, `scaffolds/legacy/`, or `examples/` with provenance documented |
| T-022 | DONE | Promote selected legacy v3 standards into first-class canonical docs | Frontend, backend, security, and testing standards exist as top-level canonical files |
| T-023 | DONE | Promote universal Next.js public-site reference into an official static scaffold | `scaffolds/marketing-site/` exists with normalized README, AGENTS, and package metadata |

## P3 - Quality Expansion

| ID | Status | Task | Done When |
|---|---|---|---|
| T-018 | TODO | Add CI workflow to run generator typecheck + scaffold smoke tests | PRs cannot merge with broken generator/scaffold output |
| T-019 | TODO | Add representative generated-app checks (`install`, `typecheck`, `build`) | Regression signal reflects end-to-end usability |
| T-020 | TODO | Add governance test that fails on empty kit contract files | Empty critical kit metadata cannot be introduced |

## Suggested Execution Order
1. T-001 -> T-004
2. T-005 -> T-010
3. T-011 -> T-013
4. T-014 -> T-017
5. T-018 -> T-020
