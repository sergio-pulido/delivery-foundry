# 🛡️ SECURITY_DESIGN.md: The 2026 Sovereignty Standard

## Principles
*   **Zero Trust (NEVER Trust, ALWAYS Verify)**: No implicit trust for anyone or anything, inside or outside the network.
*   **Crypto-Agility**: Systems must be ready to swap cryptographic algorithms without re-architecting (NIST FIPS 203/204/205).
*   **Least Privilege (PoLP)**: Access is granted for the minimum time and minimum scope required.

---

## 1. Zero Trust Architecture (ZTA)
*   **Identity First**: Strong MFA (WebAuthn/Passkeys) is mandatory for all access.
*   **Micro-Segmentation**: Network and service isolation at the identity level, not just the IP level.
*   **Continuous Verification**: Auth tokens MUST be short-lived and subject to real-time risk assessment (Location, Device Posture).

## 2. Access Control: Hybrid RBAC + ABAC
*   **RBAC (Structural)**: Roles define the baseline (e.g., `Admin`, `Editor`, `Viewer`).
*   **ABAC (Contextual)**: Attributes define the exceptions (e.g., "Allow access ONLY if user is in Spain AND it's between 9 AM - 5 PM").

## 3. Post-Quantum & Encryption
*   **PQC Readiness**: All new TLS and data-at-rest encryption MUST use **Hybrid Classical + Post-Quantum** algorithms.
*   **End-to-End (E2EE)**: Sensitive PII (Personally Identifiable Information) must be encrypted at the application layer before reaching the DB.

## 4. SOC2 & Continuous Compliance
*   **Automation-First**: Use **Vanta** or **Drata** to automate compliance evidence collection.
*   **Agentic SOC**: Use AI security agents to autonomously investigate logs and posture drifts.
*   **Secret Sovereignty**: No secrets in source code. Mandatory use of **Infisical**.

## 5. OWASP 2026 Priorities
*   **A01: Broken Access Control**: Rigorous unit tests for every permission node.
*   **A03: Supply Chain Security**: Mandate **SBOM (Software Bill of Materials)** for all releases and signed container images.
