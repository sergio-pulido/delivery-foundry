# DATA DESIGN v3

## Principles
- Data models reflect the domain.
- Ownership and lineage must be knowable.
- Multi-tenant isolation is explicit.
- Analytics and retrieval are separate concerns.

## Default
- PostgreSQL as system of record
- Expand/contract migrations
- RLS where justified, not as a substitute for careful app-layer scoping
- Data contracts for integrations and event boundaries
- Vector storage only when retrieval use cases are real

## Agentic data concerns
- knowledge sources are versioned
- embeddings pipelines are traceable
- retrieval sources must be attributable
- evaluation datasets are separated from production data
- lineage required for transformed datasets at T3+
