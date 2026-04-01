# SECURITY DESIGN v3

## Security posture
Security is a design constraint, not a later audit task.

## Mandatory baseline
- Least privilege
- MFA or passkeys where appropriate
- Secrets never stored in source control
- Dependency and container scanning
- Audit logging for privileged actions
- Tenant isolation controls
- Secure defaults for cookies, sessions, and headers

## Agentic security additions
- Agents have explicit capability scopes
- Tool access is allowlisted
- Sensitive actions require approval or stronger controls by task class
- Prompts, policies, tools, and memory sources are versioned

## T3+ / regulated
- signed release artifacts
- provenance attestations
- stronger key / secret lifecycle management
- workload identity over shared service secrets
- formal incident response playbooks

## Notes
Post-quantum or hybrid crypto is not a universal default.
Treat crypto-agility as roadmap or regulated requirement unless justified by threat model.
