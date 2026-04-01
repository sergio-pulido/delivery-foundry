# Nekotori Master Infrastructure & CI/CD Standards

This document defines the standards for **Immutable Infrastructure** and **Automated Delivery** excellence at Nekotori. We treat Infrastructure-as-Source-of-Truth.

---

## 🌐 Infrastructure Excellence

### 1. GitOps & Declarative Operations
*   **Single Source of Truth**: The Git repository is the ONLY authority for infrastructure state. No manual changes via UI (Portainer/Coolify) for production.
*   **Pull-Based Syncing**: Our CI/CD pipeline "pulls" the desired state into production. If production deviates from Git, it MUST be automatically reconciled.

### 2. Deployment Architecture
*   **Zero-Downtime Blue-Green**: Use **Traefik** to manage weighted traffic switching between "Blue" (Active) and "Green" (New) deployments.
*   **Immutable Containers**: Every deployment MUST use a unique, immutable image tag (Git SHA). Never use `:latest` in production.
*   **Persistent Data Separation**: Databases and state MUST be externalized from app containers to ensure stateless application nodes.

---

## 🚦 CI/CD & Pipeline Excellence

### 1. DORA Metrics Optimization
*   **Deployment Frequency**: Automated pipelines aiming for multiple deployments per day.
*   **Lead Time for Changes**: <1 hour from Merge to Production.
*   **Change Failure Rate**: Tracked via automated rollbacks.

### 2. The Safety Net: Automated Rollbacks
*   **Health-Gated Deployment**: If a new container fails health checks (`/healthz`) for 60 seconds, the pipeline MUST automatically revert to the previous Git SHA.
*   **One-Click Rollback**: Provide a "manual trigger" to instantly revert traffic in Traefik if business metrics degrade (e.g., spikes in 500 errors).

### 3. Environment Parity
*   **Local = CI = Prod**: Use the same Dockerfile and Compose configurations across all environments using `.env` overrides.

---

## 🐳 Docker Engineering

### 1. Multi-Stage Dockerfile (Standard)
Every production image MUST use multi-stage builds to minimize image size and attack surface.

**Reference Blueprint (Next.js):**
```dockerfile
# Stage 1: Dependencies
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm i --frozen-lockfile

# Stage 2: Builder
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build # Must utilize 'output: standalone' in next.config.ts

# Stage 3: Runner (Production)
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

# Security: Non-root user
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
USER nextjs

# Copy essential standalone assets
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

### 2. Base Image Principles
*   **Runtime**: Use `node:20-alpine` or `debian-slim` for Node.js. Use `oven/bun:alpine` for Bun.
*   **Version Pinning**: NEVER use `:latest`. Always use specific major/minor versions (e.g., `:20.11-alpine`).

---

## 🏗️ Orchestration & Compose

### 1. Unified `docker-compose.yml`
*   **Context**: All builds MUST be relative to the monorepo root.
*   **Environment**: Use `${VAR:-default}` syntax for all sensitive variables.
*   **Isolation**: Define internal networks for cross-service communication (e.g., `app_net`, `infra_net`).

### 2. Swarm & Traefik Labels
Production services MUST include Traefik labels for automatic discovery and SSL.

```yaml
services:
  web:
    deploy:
      labels:
        - "traefik.enable=true"
        - "traefik.http.routers.${APP_NAME}.rule=Host(`${DOMAIN}`)"
        - "traefik.http.routers.${APP_NAME}.entrypoints=websecure"
        - "traefik.http.routers.${APP_NAME}.tls.certresolver=letsencrypt"
        - "traefik.http.services.${APP_NAME}.loadbalancer.server.port=3000"
```

---

## 🚦 Reliability & Health

### 1. Native Healthchecks
Every database or message broker MUST have a native healthcheck defined in the Compose file.

```yaml
healthcheck:
  test: ["CMD", "redis-cli", "ping"]
  interval: 10s
  timeout: 5s
  retries: 3
```

### 2. Standalone Health Probes
Backends MUST expose `/livez` and `/readyz` endpoints which Docker can use to verify service health before routing traffic.

---

## 🚀 Deployment Excellence (Coolify)

Nekotori projects are optimized for **Coolify** (Self-hosted PaaS).
*   **Automated CI/CD**: Hook Coolify to the repository for automatic deployments on push.
*   **Nixpacks / Dockerfile**: Favor the standard `Dockerfile` over automated Nixpacks to ensure the "Nekotori Gold" optimizations are applied.
*   **Persistent Storage**: Use Coolify volumes for database persistence (e.g., `/data`).

---

## 🔐 Security Hardening
*   **Read-Only Filesystem**: Configure containers with `read_only: true` where possible, using volumes for writeable paths.
*   **Secret Management**: NEVER hardcode secrets in Dockerfiles. Use Docker Secrets or environment variables injected at runtime.
*   **Privileged Containers**: Strictly forbidden.
