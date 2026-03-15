# Repo Policy

## Mandatory files
- `README.md`
- `AGENTS.md`
- `.codex/`
- `docs/specs/` for non-trivial work
- CI workflow
- `CODEOWNERS` for important repos

## Mandatory folder conventions
- `apps/` for deployable apps
- `packages/` for shared code
- `docs/` for documentation
- `scripts/` for automation

## Naming
- clear nouns for domains
- no vague utility folders like `misc`, `helpers2`, `temp-final`

## Forbidden
- hidden business logic in UI
- silent side effects in shared utilities
- testless critical paths
- speculative abstractions with no active need
