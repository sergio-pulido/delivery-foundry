# Nekotori Master Backend Design Standards

This document defines the technical blueprint for building production-grade, secure, and scalable backends in the Nekotori workspace.

---

## 🏛️ Layered Hono Architecture

All backends MUST follow a strict layered approach within domain modules to ensure logic is decoupled from transporting layers.

### 1. Directory Structure
```
src/
├── app.ts              # Registry of middleware and module routes
├── server.ts           # Runtime entrypoint (Bun.serve / Listeners)
├── Makefile            # Standard ops: up, down, migrate, seed, logs
├── db/                 # Database Layer
│   ├── client.ts       # Drizzle client initialization
│   ├── schema.ts       # Central schema definitions
│   └── migrations/     # Generated SQL migrations
├── lib/                # Shared Infrastructure
│   ├── auth.ts         # Session & Permission middleware
│   ├── storage.ts      # S3 / File management helpers
│   ├── mail.ts         # Resend / SMTP integration
│   ├── security.ts     # Hashing & Encryption utilities
│   ├── health.ts       # Liveness/Readiness probes
│   └── errors.ts       # Centralized Error classes
└── modules/            # Domain Modules (e.g., users, projects)
    └── [feature]/      
        ├── routes/     # Hono route definitions (HTTP Layer)
        ├── service/    # Business logic (Pure logic, no HTTP context)
        ├── repository/ # Database operations (Drizzle queries)
        └── policy/     # Granular permission & ownership guards
```

---

## 🔐 Authentication & Session Management

We favor **Opaque sessions** over stateless JWTs for higher security and session control (revocation, device tracking).

### 1. The Session Pattern
*   **Storage**: Sessions MUST be stored in the database or Redis.
*   **Tokens**: Use high-entropy random strings (e.g., `nanoid` or `crypto.randomBytes`).
*   **Transport**: Sessions MUST be issued via `HttpOnly`, `Secure`, `SameSite=Lax` cookies.
*   **Functions**: `createSession`, `destroySession`, `issueSessionCookie`.

### 2. Authorization Flow
*   **Identity**: Load user context in a global `authContextMiddleware`.
*   **Guards**: Use specific middleware for requirements:
    *   `requireAuth`: Ensures a valid session exists.
    *   `requirePermission(key)`: RBAC check.
    *   `requireOwnership(resource, id)`: Ensures user owns the object.

---

## 🌐 Enterprise Auth & SSO

For enterprise-grade applications, we support advanced identity providers.

### 1. Microsoft Entra ID (MSAL)
*   **Flow**: Use the **Authorization Code Flow with PKCE** (`S256`).
*   **Provider**: Use `@azure/msal-node` within an `AuthProvider` service.
*   **Silent Acquisition**: Always attempt `acquireTokenSilent` before forcing a redirect.
*   **CSRF**: Secure the `state` parameter with a session-bound nonce.

### 2. Single Sign-On (SAML/Social)
*   **SAML**: Use `saml-login` for corporate XML-based identity providers.
*   **Social**: Implement Google/Apple Sign-in as secondary identifiers linked to the same primary User record.

### 3. Multi-Factor (MFA/2FA)
*   **TOTP**: Use `speakeasy` for Google Authenticator / Authy support.
*   **Recovery**: Always generate and encrypt one-time recovery codes during setup.

---

## ⚡ Scalable Real-time Systems (Websockets)

For chat, notifications, and live dashboards, we use **Socket.io** with horizontal scaling support.

### 1. Horizontal Scaling (Adapters)
To support multiple API replicas, we MUST use a synchronization layer:
*   **Primary**: `@socket.io/redis-adapter` (High performance).
*   **Secondary**: `@socket.io/mongo-adapter` (Consistency with DB).

### 2. Multi-Process Emission (Emitters)
Use `@socket.io/redis-emitter` or `@socket.io/mongo-emitter` to broadcast events from:
*   **Background Jobs**: "Job Completed" notifications.
*   **REST Controllers**: "Message Sent" events.

### 3. Presence & Tracking
*   Maintain a lightweight `OnlineUsers` map in **Redis** to support "Who is online" lists across tabs.
*   Use `socket.join(room)` sparingly to avoid memory leaks; always clean up on `disconnect`.

---

## 💳 Payments & Fiscal Engineering

### 1. Multi-Gateway Abstraction
Backends should implement a `PaymentProvider` interface to support:
*   **Stripe**: Primary global provider (Subscriptions, Elements).
*   **Redsys**: Mandatory for Spanish/European markets requiring lower fees/specific compliance.
*   **Paypal**: Secondary alternative.

### 2. The Webhook Security Pattern
*   **Verification**: Every webhook endpoint MUST verify the provider's signature (e.g., `stripe-signature` header).
*   **Idempotency**: Store the `event_id` to prevent double-processing of the same payment event.
*   **State Machine**: Use a clear status flow: `pending` -> `processing` -> `completed` | `failed`.

---

## 🛡️ Cybersecurity & Hardening

Every backend MUST implement these security primitives by default.

### 1. Request Protection
*   **CORS**: Strict origin validation based on the `FRONTEND_URL` environment variable.
*   **Rate Limiting**: Use `hono-rate-limit` (memory) or `Upstash` (distributed) for sensitive routes (Login, Signup, File Uploads).
*   **Headers**: Use `helmet` or manual headers for `X-Frame-Options`, `X-Content-Type-Options`.

### 2. Data Integrity & Sanitization
*   **Validation**: Every request body MUST be validated with **Zod** schemas.
*   **Sanitization**: User-provided HTML or rich text MUST be sanitized using `xss` or `sanitize-html` before being stored.
*   **Parameterization**: NEVER use string interpolation for SQL. Use Drizzle's query builder.

---

## 📦 Infrastructure Services

### 1. Database Management
*   **Migrations**: Use `drizzle-kit` for all schema changes. Direct SQL manual edits are forbidden.
*   **Seeding**: Every project MUST have a `seed.ts` to populate development environments with consistent data.
*   **Connection Pooling**: Use a pooler (like `PgBouncer`) for Serverless or high-concurrency environments.

### 2. Storage & Files
*   **Strategy**: Use S3-compatible storage (Backblaze B2, MinIO).
*   **Flow**: NEVER proxy large file uploads through the API. Use **Presigned URLs** for direct client-to-storage transfers.
*   **Cleanup**: Implement background jobs (BullMQ) to delete orphaned files when records are deleted.

### 3. Mailing & Notifications
*   **Transporter**: Use **Resend** for production emails.
*   **Templates**: Use **React Email** or simple HTML templates for consistency.
*   **Push Notifications**: Use **Web-Push** (VAPID) for browser-based alerts.
*   **In-App**: Store notifications in the DB and deliver via a standard `/api/notifications` endpoint (and Websockets if real-time is required).


---

## 🏛️ The Architecture of Excellence

### 1. Event-Driven Architecture (EDA)
*   **Decoupled Logic**: Business logic MUST emit events (e.g., `user.signup_completed`) instead of calling secondary services directly.
*   **Asynchronous Backgrounding**: Use **BullMQ** or **Hono Event Emitter** to handle side effects (mailing, analytics, provisioning) without blocking the HTTP response.
*   **Middleware Chains**: Use an "Onion Model" for cross-cutting concerns (logging, auth, validation).

### 2. Data Safety & Integrity
*   **Mandatory Idempotency**: ALL mutation endpoints (POST/PATCH/DELETE) MUST support `idempotency-key` headers to prevent duplicate operations during retries.
*   **CQRS-Lite**: Separate Read (Queries) from Write (Commands) logic within your Service layer to optimize for complex read performance (e.g., specialized Drizzle queries for dashboards).
*   **Transaction Guarding**: Every multi-table mutation MUST be wrapped in a database transaction with explicit rollback points.

### 3. Distributed Observability
*   **Distributed Tracing**: Implement **OpenTelemetry (Otole)** or **Sentry Tracing** to track requests across multiple services.
*   **Structured Logging**: Log in JSON format with `trace_id` and `request_id` context.
*   **Health & Readiness**: Every service MUST expose `/healthz` and `/readyz` endpoints for infrastructure orchestration.

---

## 🔄 Standard CRUD Pattern

Standardize the module flow to ensure consistency.

1.  **Route**: Validates input (`Zod`) -> Calls Service.
2.  **Service**: Orchestrates logic (Checks Policy -> Calls Repository -> Sends Notification).
3.  **Policy**: Validates ownership or specialized permissions.
4.  **Repository**: Pure database interaction.

---

## 🔄 API Evolution & Lifecycle

*   **Semantic Versioning**: Prefix all routes with versioning (e.g., `/api/v1`).
*   **Graceful Deprecation**: Never break an API. Use the `Deprecation` and `Sunset` HTTP headers to inform clients before removing features.
*   **Contract-First**: Define API contracts using **Zod-to-OpenAPI** before implementation to ensure a single source of truth for frontend types (Zodios/TanStack).

---

## 🚦 Operational Excellence

*   **Health Probes**: `/livez` (minimal) and `/readyz` (db check).
*   **Error Handling**: Centralized `AppError` class that maps logic failures to HTTP status codes.
*   **Observability**: Trace critical paths using **OpenTelemetry** spans.
*   **Versioning**: `/v1/...` prefix for all stable API routes.
