# {{projectName}}

Production-minded monorepo scaffold generated from `scaffolds-next`.

## What this repository is

This repository is structured for:
- consistent developer experience
- strong agent compatibility
- reproducible verification
- scalable project evolution

## Repo structure

- `apps/` — deployable applications
- `packages/` — shared libraries
- `docs/specs/` — feature and system specs
- `docs/decisions/` — ADRs
- `docs/walkthroughs/` — implementation walkthroughs
- `scripts/` — repo automation
- `.github/` — CI and repo automation
- `.codex/` — agent control surface

## Standard commands

### Install
`{{packageManager}} install`

### Develop
`{{packageManager}} dev`

### Verify
`{{packageManager}} run verify`

## Completion rule

A task is not done because files were created.

A task is done when the affected scope:
- installs
- typechecks
- tests
- builds
- passes smoke checks where relevant
