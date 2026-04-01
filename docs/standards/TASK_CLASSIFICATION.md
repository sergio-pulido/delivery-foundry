# Task Classification

Every incoming task should be classified before execution.

## Primary types

1. **Feature** — adds new user-facing or system behavior.
2. **Bugfix** — corrects behavior that deviates from intended or documented behavior.
3. **Refactor** — improves structure without intended behavior change.
4. **Infra** — changes deployment, runtime, networking, CI/CD, monitoring, secrets, environments, or ops tooling.
5. **Security** — touches auth, permissions, secrets, encryption, validation, attack surface, or compliance-sensitive areas.
6. **Migration** — changes schemas, data shape, event contracts, or moves logic between modules or systems.
7. **Incident** — reactive work caused by production failure or serious degradation.
8. **Research** — decision support without immediate implementation.
9. **Docs-only** — improves documentation, specs, ADRs, or runbooks without behavior change.

## Secondary labels

Apply when useful:
- UI
- API
- data
- auth
- billing
- notifications
- integrations
- performance
- observability
- developer-experience

## Why this matters

Task type determines:
- context to load
- required artifacts
- validation depth
- rollback expectations
- documentation requirements
