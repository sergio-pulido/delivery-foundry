# Consolidated Sources

This file records the main legacy inputs merged into `engineering-os-v1`.

## Imported from `tools/agent-development-os/`

- `00-kernel/*` → `PRINCIPLES.md`
- `01-routing/context-router.md` → `CONTEXT_ROUTING.md`
- `01-routing/task-classifier.md` → `TASK_CLASSIFICATION.md`
- `02-execution/definition-of-ready.md` → `DEFINITION_OF_READY.md`
- `02-execution/definition-of-done.md` → `DEFINITION_OF_DONE.md`
- `02-execution/execution-state-machine.md` → `EXECUTION_STATE_MACHINE.md`
- `02-execution/task-contracts.md` → `TASK_CONTRACTS.md`
- `02-execution/failure-recovery.md` → `FAILURE_RECOVERY.md`
- `03-decisions/architecture-decision-trees.md` → `ARCHITECTURE_DECISIONS.md`
- `03-decisions/refactor-vs-patch.md` → `REFACTOR_VS_PATCH.md`
- `03-decisions/scope-control.md` → `SCOPE_CONTROL.md`
- `04-stack/stack-overview.md` → `MASTER_STACK.md` and `docs/templates/STACK_PROFILE_TEMPLATE.md`
- `05-recipes/*` → `docs/recipes/*`
- `06-templates/adr-template.md` → existing `docs/templates/ADR_TEMPLATE.md`
- `06-templates/spec-template.md` → existing `docs/templates/SPEC_TEMPLATE.md`
- `09-memory/*` → `LEARNING_AND_MEMORY.md`

## Imported from `standards/it-os/v3/`

- `MASTER_STACK.md` → `MASTER_STACK.md`
- `ENGINEERING_EXCELLENCE.md` → `ENGINEERING_EXCELLENCE.md`
- `FRONTEND_DESIGN.md` → `FRONTEND_ENGINEERING.md`
- `BACKEND_DESIGN.md` → `BACKEND_ENGINEERING.md`
- `SECURITY_DESIGN.md` → `SECURITY_ENGINEERING.md`
- `TESTING_DESIGN.md` → `TESTING_STRATEGY.md`
- `CONTEXT_ENGINEERING.md` → `CONTEXT_ENGINEERING.md`
- `AGENT_EVALUATION_DESIGN.md` → `AGENT_EVALUATION.md`
- `MULTI_AGENT_INTEROP.md` → `MULTI_AGENT_INTEROP.md`
- `OBSERVABILITY_DESIGN.md` → `OBSERVABILITY.md`
- `POLICY_AS_CODE_DESIGN.md` → `POLICY_AS_CODE.md`
- `TECHNOLOGY_RADAR.md` → `TECHNOLOGY_RADAR.md`

## Imported from `standards/best-practices/`

- `docs/PROJECT_STATE.md` → `docs/templates/PROJECT_STATE_TEMPLATE.md`
- `docs/DECISIONS.md` → `docs/templates/DECISIONS_TEMPLATE.md`

## Imported from `standards/ci-templates/`

- `gh-actions-docker-build.yml` → `docs/templates/ci/gh-actions-docker-build.yml`
- `gl-swarm-deploy.yml` → `docs/templates/ci/gl-swarm-deploy.yml`

## Evaluated but not directly canonized from `templates/`

The repo-level starter folders under `templates/` are concrete starter projects, not yet normalized engineering-OS templates.
They should either be converted into scaffold kits/blueprints later or kept as examples until then.

## Imported as legacy/reference material from `workspace-os`

- `standards/it-os/v1/*` → `docs/standards/legacy/it-os/v1/*`
- residual `standards/it-os/v3/*` not yet folded into canon → `docs/standards/legacy/it-os/v3/*`
- `standards/best-practices/*` → `examples/best-practices-reference/*`
- `templates/starter-new-project/*` → `scaffolds/legacy/starter-new-project/*`
- `templates/template-web-ui/*` (cleaned copy) → `scaffolds/legacy/web-app-universal-next/*`, then promoted selectively into `scaffolds/marketing-site/*`
- `templates/starter-new-frontend-project/*` (cleaned copy) → `examples/consultpro-dashboard-sample/*`

These imports are preserved for provenance, comparison, and later normalization. Material promoted into first-class canonical paths becomes part of the golden path; the legacy copies remain provenance/reference only.
