# AGENTS.md

## Mission
Maintain Engineering OS v1 as a reliable standards-plus-scaffolding system where generated projects are reproducible, verifiable, and safe for human and agent collaboration.

## Repository Intent
This repo has two connected products:
- Standards layer: `docs/`, `policies/`, `.codex/`, `examples/`, `scripts/`
- Scaffold layer: `scaffolds/` (baseline) and `scaffolds-next/` (composable generator)

When making changes, preserve alignment between both layers.

## Required Reading Order
Before non-trivial work, read in order:
1. `README.md`
2. `docs/standards/OPERATING_MODEL.md`
3. `policies/AGENT_POLICY.md`
4. `policies/REPO_POLICY.md`
5. `.codex/README.md` and linked files
6. `PLAN.md` and `TASKS.md`

## Working Rules
- Do not invent scope; derive objectives from standards, plan, and tasks.
- Keep changes minimal and coherent; avoid broad refactors unless required by a task.
- Preserve existing architecture: blueprint -> kit -> overlay -> generator pipeline.
- Do not silently change generation contracts.
- If behavior changes, update docs and verification accordingly.
- Do not claim validation passed unless commands were actually run.
- Never use destructive git commands unless explicitly requested.

## Scaffold-Specific Guardrails
- Treat `scaffolds-next/generator` as source of truth for generation behavior.
- Keep kit metadata (`manifest.yaml`, `vars.yaml`, `post-generate.md`) consistent with kit files.
- Ensure checks are blueprint-kind aware (`frontend-app`, `marketing-app`, `api-service`).
- Optional kits must remain optional: core kits cannot hard-import optional modules.
- Overlays must be deterministic and testable if they affect output.

## Validation Baseline
Run the smallest relevant subset for your change, and include exact commands in handoff.

Core:
- `cd scaffolds-next/generator && pnpm typecheck`
- `cd scaffolds-next && make verify`

Generation smoke:
- Frontend path: generate one platform app, then install + typecheck (+ build for UI-affecting changes)
- API path: generate one API service, then install + typecheck

If a command fails, report the failure and likely cause; do not hide it.

## Documentation Obligations
Update docs when changes affect:
- architecture or pipeline behavior
- required files/contracts
- validation workflow
- agent operating rules

For substantial work, update:
- `PLAN.md` (direction/status)
- `TASKS.md` (execution backlog)

## Handoff Contract
Every completion message must include:
1. Outcome summary
2. Files changed
3. Commands run
4. Validation results (pass/fail)
5. Remaining risks or follow-up tasks
