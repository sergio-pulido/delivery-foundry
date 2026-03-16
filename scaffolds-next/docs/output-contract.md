# Output Contract

> Defines the structural guarantees of a generated project. Any output that fails these checks is considered an invalid generation.

---

## Universal Requirements (All Blueprint Types)

Every generated project **must** contain:

| File/Directory | Purpose |
|:---------------|:--------|
| `README.md` | Project documentation with setup instructions |
| `package.json` | Root workspace package with scripts, dependencies, and package manager field |
| `docs/` | Documentation directory with specs, decisions, and walkthroughs |
| `.gitignore` | Standard gitignore for the tech stack |
| `.editorconfig` | Editor configuration for consistent formatting |

---

## Frontend App Requirements (`frontend-app`, `marketing-app`)

In addition to universal requirements:

| File/Directory | Purpose |
|:---------------|:--------|
| `pnpm-workspace.yaml` | pnpm workspace configuration |
| `turbo.json` | Turborepo pipeline configuration |
| `tsconfig.base.json` | Shared TypeScript compiler options |
| `.npmrc` | npm registry configuration |
| `.env.example` | Environment variable template |
| `Makefile` | Common project commands |
| `apps/web/package.json` | Next.js app package |
| `apps/web/tsconfig.json` | App-level TypeScript config extending base |
| `apps/web/next.config.ts` | Next.js configuration |
| `apps/web/src/app/layout.tsx` | Root layout with providers |
| `apps/web/src/app/page.tsx` | Root page |
| `apps/web/src/app/globals.css` | Global styles and design tokens |
| `apps/web/public/` | Static assets directory |
| `packages/` | Shared packages directory |

### Route Groups (Platform Apps)

Platform apps (`b2b-platform-app`, `b2c-platform-app`) must include these route groups:

| Route Group | Path | Purpose |
|:------------|:-----|:--------|
| `(public)` | `/` | Public landing/home |
| `(auth)` | `/login`, `/register`, `/forgot-password`, `/reset-password` | Authentication |
| `(platform)` | `/dashboard`, `/gallery`, etc. | Main authenticated app |
| `(account)` | `/account`, `/account/settings` | User account management |
| `(admin)` | `/admin`, `/admin/users` | Admin panel |
| `(legal)` | `/privacy`, `/terms`, `/cookies` | Legal pages |

### Route Groups (Marketing Apps)

Marketing apps (`b2b-marketing-app`, `b2c-marketing-app`) must include:

| Route Group | Path | Purpose |
|:------------|:-----|:--------|
| `(public)` | `/`, `/about`, `/pricing`, `/contact` | Marketing pages |
| `(legal)` | `/privacy`, `/terms`, `/cookies` | Legal pages |

---

## API Service Requirements (`api-service`)

In addition to universal requirements:

| File/Directory | Purpose |
|:---------------|:--------|
| `apps/api/package.json` | Hono server package |
| `apps/api/src/index.ts` | Server entry point |
| `apps/api/src/routes/` | Route handlers directory |
| `apps/api/src/middleware/` | Middleware directory |
| `packages/` | Shared packages directory |

### Required API Endpoints

| Endpoint | Purpose |
|:---------|:--------|
| `GET /health` | Health check |
| `POST /auth/login` | Authentication |
| `POST /auth/register` | Registration |
| `POST /auth/logout` | Session termination |

---

## Shared Packages Contract

When shared kits are included, these packages must exist:

| Package | Directory | Provides |
|:--------|:----------|:---------|
| `types` | `packages/types/` | Shared TypeScript types |
| `validation` | `packages/validation/` | Zod schemas for cross-stack validation |
| `ui` | `packages/ui/` | Shared UI primitives |
| `config` | `packages/config/` | Shared configuration |
| `auth` | `packages/auth/` | Shared auth utilities |

Each package must have:
- `package.json` with correct name (`@<scope>/<package>`)
- `tsconfig.json` extending root `tsconfig.base.json`
- `src/index.ts` entry point

---

## Variable Substitution Contract

All `{{variableName}}` placeholders **must** be resolved. No `{{...}}` tokens should remain in the output. The generator should fail verification if unreplaced tokens are detected.

---

## Verification Matrix

| Check | Blueprint Types | Method |
|:------|:----------------|:-------|
| `README.md` exists | All | File existence |
| `package.json` exists | All | File existence |
| `docs/` exists | All | Directory existence |
| `pnpm-workspace.yaml` exists | Frontend | File existence |
| `apps/web/package.json` exists | Frontend | File existence |
| `apps/web/src/app/layout.tsx` exists | Frontend | File existence |
| `apps/web/src/app/page.tsx` exists | Frontend | File existence |
| `packages/` exists | All | Directory existence |
| No unreplaced `{{variables}}` | All | Content scan |
| `pnpm install` succeeds | All | Command execution |
| `pnpm typecheck` passes | All | Command execution |
| `pnpm build` succeeds | All | Command execution |
