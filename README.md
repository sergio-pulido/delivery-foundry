# Delivery Foundry

Opinionated engineering operating system for building high-quality web applications and agentic systems.

## Purpose

This repository converts delivery and engineering standards into executable artifacts:

- templates that force structured thinking
- scaffolds that reduce setup entropy
- repo rules for humans and agents
- `.codex/` guidance for IDE agents
- starter scripts and examples

## Directory layout

- `docs/templates/` — reusable templates, including workspace-shell templates and CI snippets
- `docs/standards/` — canonical engineering, delivery, and agentic operating rules
- `docs/standards/legacy/` — legacy source packs preserved for provenance and selective recanonization
- `docs/recipes/` — short execution playbooks for common task classes
- `scaffolds/` — official starter structures
- `scaffolds/legacy/` — imported legacy starter references not yet normalized into the golden path
- `.codex/` — agent-facing repo guidance
- `policies/` — cross-cutting enforcement rules
- `scripts/` — bootstrap helpers
- `examples/` — example filled-out docs and reference imports

## Recommended adoption order

1. Read `docs/standards/OPERATING_MODEL.md` and `docs/standards/README.md`
2. Use a scaffold from `scaffolds/`
3. Fill `SPEC_TEMPLATE.md` before implementation
4. Add `AGENTS.md` and `.codex/` to the target repo or workspace shell
5. Enforce CI + repo policies
6. Only then let coding agents implement tasks

## Core rule

No serious implementation starts without:
- a spec or explicit task brief
- a definition of ready and done for the change class
- a test/eval plan
- explicit ownership
- rollback awareness

## Consolidation note

This repo now absorbs the canonical standards previously scattered across:
- `tools/agent-development-os/`
- `standards/it-os/`
- `standards/best-practices/`
- reusable workspace templates formerly held only at the ad-hoc workspace root
- selected legacy starter structures and reference examples from `workspace-os`

Recent promotions now include:
- canonical delivery standards for frontend, backend, security, and testing
- an official static `scaffolds/marketing-site/` scaffold derived from the imported universal Next.js site reference
