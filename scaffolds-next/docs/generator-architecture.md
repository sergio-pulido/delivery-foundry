# Generator Architecture

> Technical deep-dive into the scaffold generator: modules, pipeline stages, data flow, and extension points.

---

## Entry Point

The generator is a TypeScript CLI invoked via `tsx`:

```bash
cd generator
pnpm scaffold --type <blueprint-type> --name <project-name> [options]
```

**Entry**: `scaffold.ts` → `main()` → sequential pipeline

---

## Module Map

```
scaffold.ts               # CLI entry — arg parsing, pipeline orchestration, file writing
├── resolve-blueprint.ts   # Load and validate blueprint YAML
├── resolve-kits.ts        # Locate kit directories, validate structure
├── apply-overlays.ts      # Load overlay YAML metadata
├── merge-file-graph.ts    # Merge all kit files into a single file map
├── substitute-vars.ts     # Replace {{var}} placeholders in file contents
├── verify-output.ts       # Post-write structural verification
├── types.ts               # Shared TypeScript interfaces
└── utils.ts               # File I/O, YAML parsing, template substitution
```

---

## Pipeline Stages

### Stage 1: Parse CLI Arguments

`parseArgs()` extracts options from `process.argv`:

| Flag | Required | Description |
|:-----|:---------|:------------|
| `--type` | ✅ | Blueprint type (e.g. `b2c-platform-app`) |
| `--name` | ✅ | Project name |
| `--targetPath` | | Output directory (default: `<name>`) |
| `--packageScope` | | npm scope (default: derived from name) |
| `--appTitle` | | Human-readable title |
| `--appDescription` | | Project description |
| `--defaultLocale` | | Default locale (default: `en`) |
| `--packageManager` | | `pnpm`, `bun`, or `npm` (default: from blueprint) |
| `--defaultPortWeb` | | Dev server port (default: `3000`) |
| `--defaultPortApi` | | API server port (default: `3001`) |
| `--extraKit` | | Additional kit (repeatable) |

### Stage 2: Resolve Blueprint

**Module**: `resolve-blueprint.ts`

Loads `blueprints/<type>.yaml` and returns a typed `Blueprint` object:

```typescript
type Blueprint = {
  version: number;
  type: string;
  kind: string;               // "frontend-app" | "marketing-app" | "api-service"
  audience?: string;
  runtime?: string;            // "bun" | "node"
  framework?: string;          // "nextjs-app-router" | "hono"
  package_manager?: string;
  database?: string;           // "postgresql+drizzle"
  required_kits: string[];
  default_overlays?: string[];
  optional_kits?: string[];
  defaults?: Record<string, unknown>;
  verification?: { required?: string[] };
};
```

### Stage 3: Resolve Kits

**Module**: `resolve-kits.ts`

For each kit ID, searches two candidate paths:
1. `kits/<kitId>/` (primary)
2. `<kitId>/` (fallback at workspace root)

Validates that both `manifest.yaml` and `files/` exist. Returns `ResolvedKit[]`:

```typescript
type ResolvedKit = {
  id: string;
  rootDir: string;
  manifestPath: string;
  filesDir: string;
};
```

### Stage 4: Resolve Overlays

**Module**: `apply-overlays.ts`

Loads `overlays/<overlayId>.yaml` for each overlay ID. Returns `Overlay[]`:

```typescript
type Overlay = {
  id: string;
  kind: string;          // "audience" | "product-shape" | "capability"
  applies_to?: string[];
  effects?: string[];    // Human-readable effect descriptions
};
```

> **Note**: Currently metadata-only. Overlays do not modify the file graph. This is a planned enhancement (see PLAN.md Phase 1).

### Stage 5: Merge File Graph

**Module**: `merge-file-graph.ts`

Walks all kit `files/` directories and builds a `Map<relativePath, FileRecord>`:

```typescript
type FileRecord = {
  sourcePath: string;    // Absolute path in kit
  relativePath: string;  // Path relative to files/ root
  content: string;       // File content as string
};
```

**Conflict resolution**:
- **Default**: Last kit wins (later kit overwrites earlier kit's file at same path)
- **`package.json`**: Deep-merged — `scripts`, `dependencies`, and `devDependencies` are union-merged

### Stage 6: Substitute Variables

**Module**: `substitute-vars.ts`

Replaces all `{{variableName}}` placeholders in every file's content with values from the vars object.

**Available variables** (constructed in `scaffold.ts`):

| Variable | Source | Example |
|:---------|:-------|:--------|
| `projectName` | `--name` | `my-app` |
| `packageScope` | `--packageScope` or derived | `myapp` |
| `appTitle` | `--appTitle` or `--name` | `My App` |
| `appDescription` | `--appDescription` or generated | `my-app generated from scaffolds-next` |
| `defaultLocale` | `--defaultLocale` or `en` | `en` |
| `packageManager` | `--packageManager` or blueprint | `pnpm` |
| `packageManagerVersion` | Derived from packageManager | `10.4.1` |
| `defaultPortWeb` | `--defaultPortWeb` or `3000` | `3000` |
| `defaultPortApi` | `--defaultPortApi` or `3001` | `3001` |
| `apiTitle` | Derived from appTitle | `My App API` |
| `targetRepoPattern` | `--targetPath` or name | `my-app` |
| `authModel` | Hardcoded | `session` |
| `sessionCookieName` | Derived from name | `my-app_session` |
| `mediaBucketName` | Derived from name | `my-app-media` |
| `galleryEntityName` | Hardcoded | `artwork` |
| `bookingEntityName` | Hardcoded | `session` |
| `currency` | Hardcoded | `EUR` |
| `defaultPackName` | Hardcoded | `Starter Pack` |
| `aiMode` | Hardcoded | `assistive` |
| `dashboardTitle` | Hardcoded | `Welcome back` |
| `workspaceLabel` | Hardcoded | `Workspace` |
| `pricingTitle` | Hardcoded | `Pricing & Packs` |
| `galleryTitle` | Hardcoded | `Gallery` |
| `defaultTheme` | Hardcoded | `system` |
| `audience` | From blueprint | `consumers/community members` |
| `framework` | From blueprint | `nextjs-app-router` |

### Stage 7: Write Output

Iterates `outputFiles`, creates parent directories, writes each file to `<targetPath>/<relativePath>`.

### Stage 8: Verify Output

**Module**: `verify-output.ts`

Checks that required structural files exist in the output:

| Check | File/Dir |
|:------|:---------|
| README | `README.md` |
| Root package | `package.json` |
| Docs | `docs/` |
| pnpm workspace | `pnpm-workspace.yaml` |
| Web app package | `apps/web/package.json` |
| Web app layout | `apps/web/src/app/layout.tsx` |
| Web app page | `apps/web/src/app/page.tsx` |
| Packages dir | `packages/` |

---

## Extension Points

| Extension | How | Status |
|:----------|:----|:-------|
| New blueprint | Add YAML to `blueprints/` | ✅ Ready |
| New kit | Add directory to `kits/` with `manifest.yaml`, `vars.yaml`, `post-generate.md`, `files/` | ✅ Ready |
| New overlay | Add YAML to `overlays/` | ⚠️ Metadata only |
| New variable | Add to vars object in `scaffold.ts` and use `{{varName}}` in kit files | ✅ Ready |
| New verification | Add check to `verify-output.ts` | ✅ Ready |

---

## Dependencies

```json
{
  "@types/node": "^22.0.0",
  "tsx": "^4.19.2",
  "typescript": "^5.8.0",
  "yaml": "^2.6.0"
}
```

Zero runtime dependencies. TypeScript executed directly via `tsx`.
