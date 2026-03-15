# API Service Scaffold

## Suggested stack
- Bun
- Hono
- Drizzle ORM
- PostgreSQL
- Zod
- Vitest

## Structure
- `src/app.ts`
- `src/server.ts`
- `src/routes/`
- `src/modules/`
- `src/db/`
- `src/lib/`
- `src/policies/`
- `tests/`

## Core rules
- thin routes
- domain logic in modules/services
- explicit validation
- explicit authz
- integration-first testing
