# Agent Development OS Audit

This audit records the consolidation status of every file from the deprecated legacy folder:
- `/Users/nectios/nekotori/dev/tools/agent-development-os`

## Status legend
- **Consolidated**: content is now represented canonically in `engineering-os-v1`
- **Superseded**: a richer or more appropriate canonical file already existed and now serves the role

## File-by-file audit

| Legacy file | Status | Canonical target |
| --- | --- | --- |
| `README.md` | Superseded | `README.md`, `docs/standards/README.md`, `docs/standards/CONSOLIDATED_SOURCES.md` |
| `00-kernel/mission.md` | Consolidated | `docs/standards/PRINCIPLES.md` |
| `00-kernel/priorities.md` | Consolidated | `docs/standards/PRINCIPLES.md` |
| `00-kernel/non-negotiables.md` | Consolidated | `docs/standards/PRINCIPLES.md` |
| `00-kernel/anti-patterns.md` | Consolidated | `docs/standards/PRINCIPLES.md` |
| `01-routing/context-router.md` | Consolidated | `docs/standards/CONTEXT_ROUTING.md` |
| `01-routing/task-classifier.md` | Consolidated | `docs/standards/TASK_CLASSIFICATION.md` |
| `02-execution/definition-of-done.md` | Consolidated | `docs/standards/DEFINITION_OF_DONE.md` |
| `02-execution/definition-of-ready.md` | Consolidated | `docs/standards/DEFINITION_OF_READY.md` |
| `02-execution/execution-state-machine.md` | Consolidated | `docs/standards/EXECUTION_STATE_MACHINE.md` |
| `02-execution/failure-recovery.md` | Consolidated | `docs/standards/FAILURE_RECOVERY.md` |
| `02-execution/task-contracts.md` | Consolidated | `docs/standards/TASK_CONTRACTS.md` |
| `03-decisions/architecture-decision-trees.md` | Consolidated | `docs/standards/ARCHITECTURE_DECISIONS.md` |
| `03-decisions/refactor-vs-patch.md` | Consolidated | `docs/standards/REFACTOR_VS_PATCH.md` |
| `03-decisions/scope-control.md` | Consolidated | `docs/standards/SCOPE_CONTROL.md` |
| `04-stack/stack-overview.md` | Consolidated | `docs/standards/MASTER_STACK.md`, `docs/templates/STACK_PROFILE_TEMPLATE.md` |
| `05-recipes/bugfix-recipe.md` | Consolidated | `docs/recipes/BUGFIX_RECIPE.md` |
| `05-recipes/infra-change-recipe.md` | Consolidated | `docs/recipes/INFRA_CHANGE_RECIPE.md` |
| `05-recipes/new-feature-recipe.md` | Consolidated | `docs/recipes/NEW_FEATURE_RECIPE.md` |
| `06-templates/adr-template.md` | Superseded | `docs/templates/ADR_TEMPLATE.md` |
| `06-templates/spec-template.md` | Superseded | `docs/templates/SPEC_TEMPLATE.md` |
| `09-memory/lessons-learned.md` | Consolidated | `docs/standards/LEARNING_AND_MEMORY.md` |
| `09-memory/recurring-failures.md` | Consolidated | `docs/standards/LEARNING_AND_MEMORY.md` |

## Verdict

`agent-development-os` is now fully consolidated for canonical-use purposes.

The legacy folder may still be kept temporarily for provenance, but it should no longer be treated as an active source of truth.
