# 📊 DATA_DESIGN.md: 2026 Data Intelligence Standard

## Principles
*   **Data as a Product**: Datasets must have owners, SLAs, and clear versioning.
*   **AI-Native Ops**: Metadata and pipelines are managed by autonomous agents.
*   **Data Sovereignty**: Compliance with local laws for multi-tenant data storage.

---

## 1. Multi-Tenant Modeling (Gold Standard)
*   **Primary Pattern**: **Row-Level Security (RLS)** in a shared database for 90% of tenants.
*   **Premium Pattern**: **Siloed Database** for high-compliance Tier-1 customers.
*   **Context Propagation**: Mandatory `organization_id` on every table and global middleware filtering.

## 2. Real-Time Vector Fabrics
*   **Embedding Pipeline**: Generate vector embeddings (via OpenAI/Cohere) in-flight during DB writes.
*   **Streaming Search**: Use **PgVector** with **HNSW** for instant semantic search in the reactive UI.
*   **Data Lineage**: Trace the origin of every vector to ensure AI "explainability" and trust.

## 3. Data Mesh & Governance
*   **Domain Ownership**: Data is decentralized. Each team owns their "Data Products".
*   **Data Contracts**: Formal schemas (Pact/Zod) between producers and consumers. If the schema breaks, the build fails.
*   **Embedded Governance**: Automated data classification and PII masking.

## 4. Intelligence Stack
*   **Warehouse**: **BigQuery** or **Snowflake** for large-scale analytics.
*   **ELT**: Use **dbt** for transformation and **Airbyte** for ingestion.
*   **Real-time**: **Apache Flink** or **Upstash Redis** for streaming state.

## 5. Migrations & Lifecycle
*   **Zero-Downtime**: Always use the **Expand/Contract** pattern for schema changes.
*   **Archival Policy**: Automated TTL (Time-to-Live) and tiered storage for cost optimization (FinOps).
