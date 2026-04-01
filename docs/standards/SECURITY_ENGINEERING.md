# Security Engineering

## Purpose

Define the canonical security baseline for Engineering OS repositories and generated systems.

Use it together with:
- `MASTER_STACK.md`
- `POLICY_AS_CODE.md`
- `DEFINITION_OF_DONE.md`
- repo-local security reviews and ADRs

## Security posture

Security is a design constraint, not a final audit step.

## Mandatory baseline

- least privilege
- secrets never committed to source control
- secure defaults for sessions, cookies, and headers
- dependency and image scanning in the delivery pipeline where relevant
- audit logging for privileged actions
- clear ownership of secret rotation and incident response
- explicit capability scoping for agentic systems
- allowlisted tool access for agents in sensitive contexts

## Recommended

- MFA or passkeys where appropriate
- signed artifacts and provenance for higher-risk releases
- workload identity over shared service credentials
- threat-model review for external integrations and agent tool access
- rollback-aware release procedures for risky security changes

## T3+ and regulated expectations

- stronger key lifecycle management
- provenance attestations
- stricter privileged-access review
- documented incident response playbooks
- evidence collection suitable for audit requirements

## Forbidden

- secrets in git history
- undocumented privileged access paths
- hidden prompts or undocumented tool capabilities in production agent systems
- production autonomy beyond approved task-class boundaries
- security exemptions justified only by convenience

## Notes

Post-quantum or hybrid cryptography is not the default baseline.
Treat crypto-agility as a roadmap or regulated requirement unless the threat model says otherwise.
