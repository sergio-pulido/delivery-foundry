# INFRA DESIGN v3

## Goals
Reliable, reproducible, auditable deployments with minimal operator surprise.

## Default stance
- Infrastructure declared in code
- Application deploys are immutable
- Secrets managed outside the repo
- Rollback path required
- Production changes should be attributable

## Standards
- Docker multi-stage builds
- Separate persistent data from ephemeral runtime
- Reverse proxy / gateway managed centrally
- Environment promotion strategy documented
- Backups tested, not assumed
- Disaster recovery assumptions written down

## T3+ additions
- workload identity strategy
- stronger network segmentation
- policy gates before prod deployment
- deployment provenance verification
