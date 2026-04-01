# 🎯 PRODUCT_DESIGN.md: 2026 Strategic Excellence

## Principles
*   **Outcome over Output**: We measure success by KPIs, not JIRA ticket counts.
*   **Spec-Driven (SDD)**: The Spec is the contract between the Idea and the AI Agent.
*   **Agentic UX**: We design for user intent, not just clicks.

---

## 1. The SDD Workflow (Nekotori Standard)
*   **PRD to Spec**: PMs draft the vision; AI Agents refine it into a "Technical Spec" (`docs/specs/*.md`).
*   **Verification Commands**: Every feature Spec MUST include the exact shell commands to verify success.
*   **Feedback Loops**: Use **PostHog** or **June.so** for real-time validation of new feature specs.

## 2. Agentic UX & Intent Mapping
*   **Goal Trees**: Design user journeys as a hierarchy of intents, allowing AI agents to navigate the UI on behalf of the user.
*   **Trust Design**: Clear "Human-in-the-Loop" checkpoints for autonomous agent actions.
*   **Predictive UX**: Anticipate user needs (e.g., auto-generating reports before the user asks).

## 3. Metrics-Driven Growth
*   **High-Signal KPIs**: Focus on LTV, Churn, and Time-to-Value (TTV).
*   **Experimental Velocity**: Minimum 2 A/B tests running at all times.
*   **Feedback Synthesis**: AI agents autonomously synthesize customer feedback from Intercom/Slack into actionable product debt.

## 4. GTM (Go-To-Market) Readiness
*   **AI-Powered ICP**: Use real-time signals to refine the "Ideal Customer Profile".
*   **Buyer Journey Alignment**: Context-aware messaging at every stage (Discover -> Evaluate -> Buy).
*   **Enablement**: Automated GTM playbooks and collateral for every release.

## 5. Product Ethics & Safety
*   **AI Guardrails**: Strict documentation on model boundaries and hallucination management.
*   **Data Privacy**: "Privacy-by-Design" is a core product requirement, not a checkbox.
