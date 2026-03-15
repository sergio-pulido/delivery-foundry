# Engineering OS v1

Opinionated engineering operating system for building high-quality web applications and agentic systems.

## Purpose

This repository converts architectural standards into executable artifacts:

- templates that force structured thinking
- scaffolds that reduce setup entropy
- repo rules for humans and agents
- `.codex/` guidance for IDE agents
- starter scripts and examples

## Directory layout

- `docs/templates/` — reusable templates
- `docs/standards/` — compact operating rules
- `scaffolds/` — official starter structures
- `.codex/` — agent-facing repo guidance
- `policies/` — cross-cutting enforcement rules
- `scripts/` — bootstrap helpers
- `examples/` — example filled-out docs

## Recommended adoption order

1. Read `docs/standards/OPERATING_MODEL.md`
2. Use a scaffold from `scaffolds/`
3. Fill `SPEC_TEMPLATE.md` before implementation
4. Add `AGENTS.md` and `.codex/` to the target repo
5. Enforce CI + repo policies
6. Only then let coding agents implement tasks

## Core rule

No serious implementation starts without:
- a spec
- a definition of done
- a test/eval plan
- explicit ownership
- rollback awareness
