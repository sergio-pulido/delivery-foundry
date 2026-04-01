# Nekotori Master AI Agent & Workspace Standards

This document defines the definitive, world-class standards for "Agentic Engineering" in the Nekotori workspace. We do not just build codebases; we build **collaborative environments** where AI and Humans operate with total alignment, safety, and peak performance.

---

## 🏛️ The Three Pillars of Agentic Excellence

### 1. Sovereignty (Rules & Protection)
Every project MUST have an authoritative "Soul" and "Rulebook" that prevents hallucinations and ensures safety.
*   **`AGENTS.md` (Mandatory)**: The constitutional root. Defines Mission, Workflow, and Security.
*   **`SOUL.md` (Premium)**: Defines the agent's behavioral persona (Concise, Proactive, TDD-focused).
*   **`.cursor/rules/*.mdc`**: Optimized rules for the Cursor editor, using the latest Markdown context format.
*   **`.clinerules`**: Standardized instructions for the Cline agent.

### 2. Cognition (Memory & Intelligence)
We move beyond stateless chat history into structured architectural memory.
*   **`.codex/` (Plans & ADRs)**: Permanent record of *why* things were built, not just *how*.
*   **`MEMORY.md`**: A living document where the agent tracks learned patterns, specific user preferences, and project-specific "gotchas" discovered during implementation.
*   **`.brain/`**: Internal data store for agentic logs and intermediate task states.

### 3. Capability (Model Context Protocol - MCP)
Standardization of how agents bridge to the real world beyond the filesystem.
*   Every monorepo SHOULD expose an **MCP Server** to provide:
    - **Database Tools**: Direct, safe query access for schema exploration.
    - **API Tools**: Automatic endpoint testing and documentation.
    - **Domain Tools**: Specialized scripts (e.g., seeding, migrations) wrapped as MCP functions.

---

## 🏗️ Directory Layout for Excellence

```bash
/
├── .agents/            # The "Actuator" Layer
│   └── workflows/      # // turbo automated instructions
├── .codex/             # The "Memory" Layer
│   ├── plans/          # Historical blueprints
│   └── decisions/      # Symlinked ADRs
├── .cursor/            # IDE-Specific Cognition
│   └── rules/*.mdc     # Specialized context rules
├── .clinerules         # IDE-Specific Cognition
├── .github/            # Governance
│   └── CODEOWNERS      # AI vs. Human specific review paths
├── .ai/                # Quality Layer
│   └── evals/          # Automated benchmarks for agent performance
├── MEMORY.md           # The "Learned Context" layer
└── SOUL.md             # The "Persona/Interaction" layer
```

---

## 🚦 Advanced Interaction Patterns

### 1. The "Spec-First" Prime Directive
Agents MUST NEVER write code without a spec. If a spec doesn't exist in `docs/specs/`, the agent's first task is to write one.

### 2. Policy-as-Code
Safety rules (like "Never read .env") MUST be mirrored in:
- `AGENTS.md` (for the human)
- `.cursorrules` / `.clinerules` (for the IDE)
- CI/CD hooks (for enforcement)

### 3. AI-Tailored Documentation
Standard `README.md` is for humans. `CONTRIBUTING.md` in Nekotori MUST be written specifically for **LLM parsing**:
- Use clear semantic headers.
- Provide JSON-like structures for configuration maps.
- Include explicit "What NOT to do" sections.

---

## 🔐 Governance & Code Ownership
*   **`CODEOWNERS`**: We tag specific architectural cores (e.g., `/packages/db`) that require mandatory Human Approval, while allowing Agents high-autonomy in `/apps/[feature]`.
*   **Auditability**: Every complex agentic task MUST generate a `walkthrough.md` in the `.codex/walkthroughs/` directory.
