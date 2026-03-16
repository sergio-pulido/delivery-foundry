# scaffolds-next

> A composable project scaffolding system that generates production-ready monorepo applications from modular **blueprints**, **kits**, and **overlays**.

---

## Architecture

```
scaffolds-next/
├── blueprints/     # Product archetypes (what to build)
├── overlays/       # Cross-cutting modifiers (audience, capabilities)
├── kits/           # Composable file bundles (the actual code)
│   ├── repo-*      # Repository infrastructure kits
│   ├── frontend-*  # Frontend UI/page kits
│   ├── api-*       # Backend API kits
│   ├── shared-*    # Cross-stack shared packages
│   ├── catalog/    # Kit descriptors (index)
│   └── manifests/  # Example project manifests
├── generator/      # TypeScript scaffold engine
├── docs/           # System documentation
├── reports/        # Analysis and audit reports
├── scripts/        # Reusable operational scripts
├── examples/       # Reference generated outputs
└── tmp/            # Temporary generation output (gitignored)
```

## How It Works

```
Blueprint → resolve kits → merge file graph → substitute {{vars}} → verify → output
```

1. **Blueprint** defines the product type and selects required/optional kits + overlays
2. **Kits** provide the actual files (components, configs, routes, etc.)
3. **Overlays** add audience/capability modifiers
4. **Generator** merges all kit files, substitutes template variables, writes output

## Available Blueprints

| Blueprint | Kind | Audience |
|:----------|:-----|:---------|
| `b2b-platform-app` | Frontend App | Org admins, operators |
| `b2c-platform-app` | Frontend App | Consumers, community |
| `b2b-marketing-app` | Marketing Site | Buyers, teams |
| `b2c-marketing-app` | Marketing Site | Consumers |
| `b2b-api-service` | API Service | Internal operators |
| `b2c-api-service` | API Service | End users |

## Quick Start

```bash
# 1. Install generator dependencies
make install

# 2. Generate a B2C platform app
make generate-b2c NAME=my-app

# 3. Enter the generated project
cd tmp/my-app
pnpm install && pnpm dev
```

## Key Commands

```bash
make help              # Show all available commands
make generate          # Generate with custom TYPE= NAME= TARGET=
make typecheck         # Typecheck the generator
make verify            # Verify all kits have required structure
make list-kits         # List all available kits
make list-blueprints   # List all available blueprints
make clean             # Remove generated output
```

## Documentation

- [Kits Catalog](kits/README.md) — All 38 kits with descriptions
- [Gap Analysis](reports/gap_analysis_it_os_v3.md) — IT-OS v3 compliance gaps
- [System Analysis](reports/system_analysis.md) — Full system audit
- [Roadmap](PLAN.md) — Next steps and phased plan

## Tech Stack

- **Generator**: TypeScript + tsx (Node.js)
- **Frontend**: Next.js (App Router) + pnpm monorepo + Turbo
- **Backend**: Hono + Bun + Drizzle + PostgreSQL
- **Templating**: `{{mustache-style}}` variable substitution
