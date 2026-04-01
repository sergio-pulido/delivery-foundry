# CI/CD DESIGN v3

## Pipeline baseline
1. install / bootstrap
2. lint + format checks
3. typecheck
4. tests
5. security scans
6. build
7. artifact packaging
8. release / deploy
9. post-deploy smoke checks

## T3+ additions
- artifact signing
- provenance attestation
- policy gates
- SBOM generation and storage

## Agentic additions
- eval stage for agent workflows
- model/config change validation
- progressive rollout controls
- rollback or kill-switch path for autonomy changes
