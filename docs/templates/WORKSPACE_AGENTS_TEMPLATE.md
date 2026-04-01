# AGENTS.md

## Scope

This file governs the workspace shell repository.
It provides workspace-level routing, safety, and reporting rules.
It does not replace project-local truth inside child repositories.

## Core rule

When the IDE is opened at the workspace root:
- identify the target repo first
- read the target repo local context
- implement inside that target
- verify inside that target
- report completion only with proof from that target

## Canonical ownership
- workspace shell repo owns routing and cross-repo context
- `engineering-os-v1` owns standards and templates
- `agent-harness-kit` owns runtime agent assets
