# Workspace OS

A reproducible multi-repo developer workspace.

## Purpose

This repository is the workspace shell opened in Cursor, Windsurf, VS Code, Antigravity, Codex, and similar tools when shared context across many repositories is desired.

It is not the canonical source of engineering standards or agent runtime logic.

## Canonical siblings
- `delivery-foundry` — engineering and delivery standards, templates, scaffolds, policies
- `agent-harness-kit` — runtime agent skills, prompts, extensions, adapters

## Typical layout
- `clients/`
- `products/`
- `experiments/`
- `oss/`
- `infra/`
- `tools/`
- `runs/`
- `docs/`
- `.codex/`

## Tracking rule

Track bucket folders, root guidance, scripts, and workspace docs.
Do not track the contents of child repos through the workspace shell repo.
