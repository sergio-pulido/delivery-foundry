# FRONTEND DESIGN v3

## Scope
This document defines the **core frontend standard** for web applications.
Advanced cinematic / 3D / immersive experiences are explicitly out of scope unless approved by ADR.

## Default architecture
- Next.js App Router
- Server Components by default
- Client Components only for interaction, browser APIs, or stateful widgets
- Route groups for public, auth, app, account, admin
- Shared UI system and feature modules
- Zod + RHF for forms
- TanStack Query for server state where needed
- Accessibility and performance are product requirements, not polish

## UX shell model
### Public
Marketing, docs, legal, pricing, support.

### Auth
Sign in, sign up, recovery, invitation accept, MFA / passkey setup.

### App
Main product workflows.

### Account
Profile, security, notifications, sessions, billing access if relevant.

### Admin
Organization, users, roles, settings, audit, integrations.

## Mandatory
- Semantic HTML and keyboard support
- Design tokens
- Consistent empty/loading/error states
- Mobile-safe layouts
- Feature flags for risky UI rollouts
- Route-level boundaries and auth guards

## Recommended
- Table patterns with filters, saved views, bulk actions
- Optimistic UI only when rollback is clear
- Progressive enhancement
- Visual regression for critical screens

## Forbidden
- Global state as default
- Random client-side fetch sprawl
- Mixing product navigation with account/admin semantics
- Heavy animation without measurable UX value
