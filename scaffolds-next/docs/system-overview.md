# System Overview

> scaffolds-next is a composable project scaffolding system that generates production-ready TypeScript monorepo applications from modular **blueprints**, **kits**, and **overlays**.

---

## Core Concepts

### Blueprints

A **blueprint** defines a product archetype — the _type_ of project you want to generate. Each blueprint specifies:

- **Kind**: `frontend-app`, `marketing-app`, or `api-service`
- **Audience**: Who the product serves (B2B admins, B2C consumers, etc.)
- **Required kits**: Which kits are always included
- **Optional kits**: Which kits can be added on demand
- **Default overlays**: Cross-cutting modifiers applied by default
- **Defaults**: Default variable values (locales, themes, zones)
- **Verification**: What checks to run after generation

```
blueprints/
├── b2b-platform-app.yaml      # B2B authenticated app (admin/operator)
├── b2c-platform-app.yaml      # B2C consumer/community app
├── b2b-marketing-app.yaml     # B2B marketing/landing site
├── b2c-marketing-app.yaml     # B2C marketing/landing site
├── b2b-api-service.yaml       # B2B backend API (Hono + Drizzle)
└── b2c-api-service.yaml       # B2C backend API (Hono + Drizzle)
```

### Kits

A **kit** is a composable file bundle — a self-contained unit that contributes files to the generated project. Kits are the building blocks:

| Category | Prefix | Examples |
|:---------|:-------|:---------|
| Repository infrastructure | `repo-*` | `repo-core-kit`, `repo-ci-kit`, `repo-docker-kit` |
| Frontend UI & pages | `frontend-*` | `frontend-core-kit`, `frontend-auth-kit`, `frontend-admin-kit` |
| Backend API modules | `api-*` | `api-core-kit`, `api-auth-kit`, `api-billing-kit` |
| Shared cross-stack packages | `shared-*` | `shared-types-kit`, `shared-validation-kit` |

Each kit contains:
- `manifest.yaml` — Metadata: what it creates, what vars it needs
- `vars.yaml` — Variables this kit consumes
- `post-generate.md` — Instructions for post-generation steps
- `files/` — The actual file tree, merged into the output

See [kits/README.md](../kits/README.md) for the full catalog.

### Overlays

An **overlay** modifies the generation behavior based on cross-cutting concerns. Overlays are categorized by kind:

| Kind | Overlays | Effect |
|:-----|:---------|:-------|
| `audience` | `b2b-overlay`, `b2c-overlay` | Adjust tone, navigation patterns, and emphasis |
| `product-shape` | `platform-overlay`, `marketing-overlay` | Include/exclude app shell, dashboard, account areas |
| `capability` | `pwa-overlay`, `i18n-overlay`, `theme-overlay` | Add PWA, internationalization, or theming support |

---

## Generation Pipeline

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐    ┌──────────────────┐    ┌────────────┐
│  Blueprint   │───▶│  Resolve     │───▶│  Merge File     │───▶│  Substitute      │───▶│  Verify    │
│  (YAML)      │    │  Kits        │    │  Graph          │    │  {{Variables}}   │    │  Output    │
└─────────────┘    └──────────────┘    └─────────────────┘    └──────────────────┘    └────────────┘
       │                                        ▲
       │           ┌──────────────┐              │
       └──────────▶│  Resolve     │──────────────┘
                   │  Overlays    │   (metadata only, currently)
                   └──────────────┘
```

1. **Resolve Blueprint** — Parse the blueprint YAML, extract kit list and overlay list
2. **Resolve Kits** — Locate each kit directory, validate `manifest.yaml` and `files/` exist
3. **Resolve Overlays** — Load overlay YAML (currently metadata-only)
4. **Merge File Graph** — Walk all kit `files/` directories, merge into a single file map (last-kit-wins for conflicts; `package.json` gets deep-merged)
5. **Substitute Variables** — Replace all `{{variableName}}` placeholders with actual values
6. **Verify Output** — Check that required files exist in the generated output

See [generator-architecture.md](./generator-architecture.md) for implementation details.

---

## Directory Structure

```
scaffolds-next/
├── blueprints/          # Product archetypes (6 YAML files)
├── overlays/            # Cross-cutting modifiers (7 YAML files)
├── kits/                # 38 composable file bundles
│   ├── repo-*-kit/      # 11 infrastructure kits
│   ├── frontend-*-kit/  # 10 frontend kits
│   ├── api-*-kit/       # 12 API kits
│   ├── shared-*-kit/    # 5 shared package kits
│   ├── catalog/         # Kit descriptor index
│   └── manifests/       # Example project manifests
├── generator/           # TypeScript scaffold engine
│   ├── scaffold.ts      # Main entry point
│   ├── types.ts         # Shared types
│   ├── resolve-blueprint.ts
│   ├── resolve-kits.ts
│   ├── apply-overlays.ts
│   ├── merge-file-graph.ts
│   ├── substitute-vars.ts
│   ├── verify-output.ts
│   └── utils.ts
├── docs/                # This documentation
├── reports/             # Analysis and audit reports
├── examples/            # Reference generated outputs
├── scripts/             # Reusable operational scripts
├── Makefile             # Common commands
├── PLAN.md              # Roadmap and next steps
└── tmp/                 # Temporary generation output (gitignored)
```

---

## Generated Project Structure

A generated frontend app produces a pnpm monorepo:

```
<project-name>/
├── apps/
│   └── web/                 # Next.js App Router application
│       ├── src/
│       │   ├── app/         # Route groups: (public), (auth), (platform), (account), (admin), (legal)
│       │   ├── components/  # UI, layout, feature, and navigation components
│       │   ├── hooks/       # Custom React hooks
│       │   ├── lib/         # Utility libraries
│       │   ├── providers/   # Context providers (theme, auth, i18n)
│       │   ├── config/      # App configuration
│       │   └── styles/      # Global styles and design tokens
│       ├── public/          # Static assets, icons, manifest
│       ├── package.json
│       ├── next.config.ts
│       └── tsconfig.json
├── packages/                # Shared packages (types, validation, ui, config, auth)
├── docs/                    # Project documentation
├── scripts/                 # Project scripts
├── package.json             # Root workspace config
├── pnpm-workspace.yaml
├── turbo.json               # Turborepo config
├── tsconfig.base.json       # Shared TypeScript config
├── Makefile
├── .env.example
└── README.md
```

See [output-contract.md](./output-contract.md) for the full contract of what must exist.
