# AI DESIGN v3

## Purpose
Defines the governance model for AI-assisted engineering and AI-powered product capabilities.

## Repo governance
- `AGENTS.md` defines repo behavior and expectations
- `MEMORY.md` stores persistent project context where appropriate
- `.codex/` or equivalent stores agent-facing operational guidance
- all non-trivial agent work should produce durable artifacts

## Product governance
AI features must define:
- task class
- allowed tools
- autonomy level
- approval boundary
- failure handling
- eval gates
- observability requirements

## Companion standards
AI work is incomplete without:
- CONTEXT_ENGINEERING.md
- AGENT_EVALUATION_DESIGN.md
- MCP_DESIGN.md
- MULTI_AGENT_INTEROP.md
- OBSERVABILITY_DESIGN.md
