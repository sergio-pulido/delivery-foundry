# Nekotori Master CI/CD & Automation Standards

This document defines the automated pipeline standards for the Nekotori workspace. Every project MUST implement these stages to ensure excellence in software delivery and safety.

---

## 🛠️ The Core Pipeline (GitHub Actions)

We standardize on **GitHub Actions** as the primary automation engine. Parallel execution and aggressive caching are mandatory for sub-5-minute pipelines.

### 1. Essential CI Stages
Every pull request or push to `main` MUST trigger these stages:

1.  **Preparation**: Install dependencies using `pnpm i --frozen-lockfile` or `bun install`.
2.  **Hygiene**: Run `pnpm lint` and `pnpm format:check`.
3.  **Correctness**: 
    - **Type-Check**: Strict TypeScript validation (`tsc --noEmit`).
    - **Unit/Integration Tests**: Run `pnpm test` (Vitest).
4.  **Security Audit**:
    - `pnpm audit`: Check for vulnerable dependencies.
    - **Secret Scan**: Use `trufflehog` or GitHub's native secret scanning.
5.  **Build Verification**: Execute `pnpm build` to ensure the project compiles successfully.

---

## 🚀 Continuous Deployment (CD)

We prefer **Pull-based CD** (Webhooks) or **Push-based CD** (SSH) targeting **Coolify**.

### 1. Deployment Triggers
*   **Staging**: Automated deployment on every push to the `develop` or `main` branch.
*   **Production**: Triggered manually via GitHub Action inputs or by creating a `v*` tag.

### 2. Multi-Tenant Deployments
For SaaS platforms supporting tenants (like Nectios/Nexos), use a parameterized deployment pattern:
```yaml
jobs:
  deploy:
    strategy:
      matrix:
        tenant: [nectios, nexos, gencat]
    steps:
      - name: Trigger Webhook
        run: |
          curl -X POST "${{ secrets.COOLIFY_WEBHOOK_URL }}?tenant=${{ matrix.tenant }}"
```

---

## 🔐 Secret Management

*   **Zero Leakage Policy**: NEVER store secrets in `.github/workflows`. Use **GitHub Environments** and **Action Secrets**.
*   **Dynamic Injection**: Environment variables for Docker builds should be injected via the CI runner, not hardcoded in the Dockerfile.

---

## 🧪 E2E & Monitoring

### 1. Post-Deployment Tests
*   Trigger a Playwright smoke test (`pnpm test:e2e`) immediately after a successful deployment to verify the environment is `/livez`.

### 2. Deployment Notifications
*   Send a summary to a designated Discord/Slack channel or Telegram bot upon success/failure.

---

## 🚦 AI-Agent Instructions
When an AI agent is tasked with a new feature:
1.  **Verify CI passes** locally before requesting a review.
2.  **Update specs** if a change breaks existing automated verification commands.
3.  **Add tests** for new logic as part of the implementation diff.
