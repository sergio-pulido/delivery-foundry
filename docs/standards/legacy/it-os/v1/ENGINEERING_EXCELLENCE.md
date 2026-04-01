# Nekotori Codex: Global Engineering Excellence

This document codifies the "Nekotori Way"—the engineering philosophy and technical principles that separate elite software from common codebases. We don't just write code; we engineer **sustainable systems**.

---

## 🏛️ The Three Pillars of Engineering

### 1. Spec-Driven Development (SDD) — *Logic Before Lines*
In the AI-agent era, **SDD is the primary defense against entropy.**
*   **The Spec-as-Source**: The specification (`docs/specs/`) is the source of truth, not the implementation.
*   **Architectural Guardrails**: Define constraints (security, infra, scaling) *before* the first line of code.
*   **AI-Alignment**: Agents hallucinate less when following a rigid spec. Never prompt an agent to "build feature X" without a `feature_X.md` specification.

### 2. Domain-Driven Design (DDD) — *Business as Code*
We model our systems after the real world they serve.
*   **Bounded Contexts**: Divide the monorepo into clear domain packages (e.g., `/packages/billing`, `/packages/identity`). No circular dependencies between domains.
*   **Ubiquitous Language**: The variables in the code MUST match the terms used by the business. If the user calls it an "Entry Pass," the DB table is not called `tickets`.
*   **Aggregates**: Group related entities. A `User` and their `Sessions` are a single aggregate; you never modify a session without going through the user domain logic.

### 3. Verification Excellence (TDD + BDD) — *Safety First*
*   **Red-Green-Refactor**: Testing isn't an afterthought; it's the design phase.
*   **Behavioral Alignment**: Use BDD-style language (`Given... When... Then...`) in specs and E2E tests to ensure we build what the stakeholder actually needs.
*   **Safe-to-Fail**: Build systems with graceful degradation. If the mailing service is down, the core signup Flow MUST still succeed (Event-Driven).

---

## 🏗️ Design Principles for 2025

### 🧩 Modern SOLID
*   **Single Responsibility (SRP)**: A component/function should do one thing and do it perfectly. If you can't describe it in one sentence without "and," it's too big.
*   **Open-Closed (OCP)**: Design for extension, not modification. Use dependency injection and plugins.
*   **Interface Segregation (ISP)**: Clients shouldn't depend on interfaces they don't use. Smaller, focused interfaces > Monolithic ones.
*   **Dependency Inversion (DIP)**: Depend on abstractions (interfaces/types), not concrete implementations. This makes mocking and infrastructure swaps (e.g., AWS to Hetzner) trivial.

### 🪚 The Lean Toolbox (KISS, DRY, YAGNI)
*   **KISS (Keep It Simple)**: Complexity is the enemy of security. Use the simplest tool that solves the problem reliably.
*   **DRY (Don't Repeat Yourself)**: Knowledge should have a single representation. However, **A little duplication is better than a wrong abstraction.**
*   **YAGNI (You Aren't Gonna Need It)**: Do not build features for the "future." Build what the spec requires today.

---

## 🚦 The Nekotori Engineering Duty
1.  **Read the Spec**: Never implementation without full context.
2.  **Think in Systems**: Every change has an impact on monitoring, security, and infra.
3.  **Leave it Better**: Every PR must move the file/package closer to these excellence standards.
4.  **Automate Everything**: If you do it twice, script it. If it can break, test it.
