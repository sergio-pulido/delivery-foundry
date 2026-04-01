# Frontend Engineering

## Purpose

Define the canonical frontend standard for Engineering OS web delivery.

This document applies most directly to:
- `marketing-site`
- `web-app`

Use it together with:
- `MASTER_STACK.md`
- `ENGINEERING_EXCELLENCE.md`
- `DEFINITION_OF_DONE.md`

## Default architecture

- Next.js App Router
- TypeScript strict mode
- Server Components by default
- Client Components only for interaction, browser APIs, or local stateful widgets
- feature-oriented modules over flat component sprawl
- Zod + React Hook Form for form boundaries
- TanStack Query only where client-side server-state coordination is truly needed

## Shell model

### Marketing site
- homepage
- solution / product pages
- pricing
- about
- blog or resources
- contact
- legal pages

### Product app
- public routes
- authenticated app routes
- account/settings routes
- admin/operations routes when needed

## Mandatory

- semantic HTML and keyboard accessibility
- responsive layouts from mobile upward
- explicit loading, empty, and error states
- route-level auth boundaries where auth exists
- metadata, sitemap, robots, and social preview hygiene for public pages
- design tokens or equivalent shared styling primitives
- business logic stays out of presentational components

## Recommended

- server-first data fetching
- progressive enhancement for forms and interactions
- feature flags for risky UI rollout
- visual regression checks for critical screens
- reusable patterns for tables, filters, pagination, and content cards

## Forbidden

- client-side fetch sprawl as a default pattern
- global state as the first tool for ordinary page concerns
- heavy animation without measurable UX value
- hidden business rules inside UI-only utilities or prompts
- mixing marketing navigation, product navigation, and account/admin semantics without explicit structure

## Notes

Marketing sites may remain simpler than full product apps, but they still inherit the same baseline expectations for accessibility, performance, and maintainability.
