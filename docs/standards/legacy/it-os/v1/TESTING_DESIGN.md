# Nekotori Master Testing & Verification Standards (The Testing Trophy)

This document defines the world-class testing standards for Nekotori. We prioritize **High Confidence** and **Return on Investment (ROI)** over dogmatic coverage metrics.

---

## 🏛️ The Testing Trophy Model

We follow the **Testing Trophy** (by Kent C. Dodds), prioritizing integration tests for maximum ROI.

1.  **Static (Base)**: Use TypeScript (Strict) and ESLint to catch type errors before execution.
2.  **Unit**: Test isolated logic, utilities, and edge cases. (Vitest/Bun).
3.  **Integration (CORE)**: Test how components and services work together (e.g., API + DB). This is our largest layer.
4.  **E2E (Top)**: Test critical user journeys (Auth, Checkout). Keep minimal but robust. (Playwright).

---

## 🧪 Advanced Verification Patterns

### 1. Integration-First ROI
*   **Database Testing**: Use "Production-like" temporary databases (e.g., Postgres in Docker) for integration tests to ensure query compatibility.
*   **Contract Testing**: Use Zod schemas to verify that the Backend and Frontend are in sync.

### 2. Playwright E2E Excellence
*   **Stable Selectors**: Use `data-testid` or ARIA roles (`role="button"`) only. NEVER use CSS selectors or fragile XPaths.
*   **Session Sharing**: Use `storageState` to log in once per suite.
*   **Visual Regression**: For critical UI (Checkouts, Brand elements), use `expect(page).toHaveScreenshot()` to catch pixel-level drifts.

### 3. Mocking & Fakes Excellence
*   **Infrastructure Fakes**: Use real-behaving Fakes (e.g., local S3-compatible MinIO or in-memory Mail fakes) instead of fragile `vi.mock` spikes.
*   **Realistic Data**: Use **Faker.js** to ensure tests encounter realistic strings, emails, and dates.

---

## 🚦 Verification Duty

1.  **Shift-Left**: Run Unit/Integration tests on every local save (Vite Watch Mode).
2.  **CI Blockers**: 100% pass rate required for Production merge. No "flaky" tests allowed—if a test is flaky, it must be fixed or deleted immediately.
3.  **Performance Budget**: E2E suites MUST run in <5 minutes via sharding and parallel execution.
