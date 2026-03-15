#!/usr/bin/env bash
set -euo pipefail

ROOT="scaffolds-next/generator"

mkdir -p "$ROOT"

cat > "$ROOT/package.json" <<'JSON'
{
  "name": "scaffolds-next-generator",
  "private": true,
  "type": "module",
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "tsc --noEmit",
    "scaffold": "node --loader ts-node/esm scaffold.ts"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "ts-node": "^10.9.2",
    "typescript": "^5.8.0"
  }
}
JSON

cat > "$ROOT/tsconfig.json" <<'JSON'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "types": ["node"]
  },
  "include": ["*.ts"]
}
JSON

cat > "$ROOT/README.md" <<'MD'
# Scaffolds Next Generator

This generator resolves:
- blueprints
- kit catalog
- overlays
- variables
- output file graph

Current scope:
- load blueprint
- load kits
- load overlays
- merge file graph
- substitute variables
- write output to target directory

This is the executable foundation of the scaffold system.
MD

cat > "$ROOT/types.ts" <<'TS'
export type Blueprint = {
  version: number;
  type: string;
  kind: string;
  audience?: string;
  runtime?: string;
  framework?: string;
  package_manager?: string;
  database?: string;
  required_kits: string[];
  default_overlays?: string[];
  optional_kits?: string[];
  defaults?: Record<string, unknown>;
  verification?: {
    required?: string[];
  };
};

export type KitCatalogEntry = {
  id: string;
  kind: string;
  purpose: string;
  applies_to?: string[];
  required_for?: string[];
  optional_for?: string[];
  provides?: string[];
  rules?: string[];
};

export type Overlay = {
  id: string;
  kind: string;
  applies_to?: string[];
  effects?: string[];
};

export type ResolvedKit = {
  id: string;
  rootDir: string;
  manifestPath: string;
  filesDir: string;
};

export type ScaffoldInput = {
  type: string;
  name: string;
  targetPath?: string;
  packageScope?: string;
  appTitle?: string;
  appDescription?: string;
  defaultLocale?: string;
  packageManager?: string;
  defaultPortWeb?: string;
  defaultPortApi?: string;
  extraKits?: string[];
};

export type FileRecord = {
  sourcePath: string;
  relativePath: string;
  content: string;
};
TS

cat > "$ROOT/utils.ts" <<'TS'
import fs from "node:fs";
import path from "node:path";

export function readText(filePath: string): string {
  return fs.readFileSync(filePath, "utf-8");
}

export function ensureDir(dirPath: string) {
  fs.mkdirSync(dirPath, { recursive: true });
}

export function fileExists(filePath: string): boolean {
  return fs.existsSync(filePath);
}

export function listFilesRecursive(rootDir: string): string[] {
  if (!fs.existsSync(rootDir)) return [];

  const output: string[] = [];

  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      output.push(...listFilesRecursive(fullPath));
    } else {
      output.push(fullPath);
    }
  }

  return output;
}

export function relativeFrom(rootDir: string, filePath: string): string {
  return path.relative(rootDir, filePath);
}

export function parseSimpleYaml(text: string): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  const lines = text.split("\\n");

  let currentKey: string | null = null;
  let currentArray: string[] | null = null;

  for (const rawLine of lines) {
    const line = rawLine.replace(/\\t/g, "    ");
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) continue;

    if (/^[A-Za-z0-9_-]+:\\s*$/.test(trimmed)) {
      const key = trimmed.replace(":", "");
      currentKey = key;
      currentArray = [];
      result[key] = currentArray;
      continue;
    }

    if (trimmed.startsWith("- ") && currentKey && Array.isArray(result[currentKey])) {
      currentArray = result[currentKey] as string[];
      currentArray.push(trimmed.slice(2).trim());
      continue;
    }

    const match = trimmed.match(/^([A-Za-z0-9_-]+):\\s*(.+)$/);
    if (match) {
      const [, key, value] = match;
      currentKey = null;
      currentArray = null;

      if (value === "true") {
        result[key] = true;
      } else if (value === "false") {
        result[key] = false;
      } else if (!Number.isNaN(Number(value)) && value.trim() !== "") {
        result[key] = Number(value);
      } else {
        result[key] = value.replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
      }
    }
  }

  return result;
}

export function substituteTemplateVars(
  content: string,
  vars: Record<string, string>,
): string {
  let output = content;

  for (const [key, value] of Object.entries(vars)) {
    output = output.replaceAll(`{{${key}}}`, value);
  }

  return output;
}
TS

cat > "$ROOT/resolve-blueprint.ts" <<'TS'
import path from "node:path";
import { readText, parseSimpleYaml } from "./utils.js";
import type { Blueprint } from "./types.js";

export function resolveBlueprint(workspaceRoot: string, type: string): Blueprint {
  const blueprintPath = path.join(workspaceRoot, "blueprints", `${type}.yaml`);
  const raw = readText(blueprintPath);
  const parsed = parseSimpleYaml(raw);

  return {
    version: Number(parsed.version ?? 1),
    type: String(parsed.type ?? type),
    kind: String(parsed.kind ?? "unknown"),
    audience: parsed.audience ? String(parsed.audience) : undefined,
    runtime: parsed.runtime ? String(parsed.runtime) : undefined,
    framework: parsed.framework ? String(parsed.framework) : undefined,
    package_manager: parsed.package_manager ? String(parsed.package_manager) : undefined,
    database: parsed.database ? String(parsed.database) : undefined,
    required_kits: (parsed.required_kits as string[]) ?? [],
    default_overlays: (parsed.default_overlays as string[]) ?? [],
    optional_kits: (parsed.optional_kits as string[]) ?? [],
    defaults: {},
    verification: {
      required: [],
    },
  };
}
TS

cat > "$ROOT/resolve-kits.ts" <<'TS'
import path from "node:path";
import { fileExists } from "./utils.js";
import type { ResolvedKit } from "./types.js";

export function resolveKits(
  workspaceRoot: string,
  kitIds: string[],
): ResolvedKit[] {
  return kitIds.map((kitId) => {
    const rootDir = path.join(workspaceRoot, "kits", kitId);
    const manifestPath = path.join(rootDir, "manifest.yaml");
    const filesDir = path.join(rootDir, "files");

    if (!fileExists(rootDir)) {
      throw new Error(`Kit directory not found: ${rootDir}`);
    }

    if (!fileExists(manifestPath)) {
      throw new Error(`Kit manifest not found: ${manifestPath}`);
    }

    return {
      id: kitId,
      rootDir,
      manifestPath,
      filesDir,
    };
  });
}
TS

cat > "$ROOT/apply-overlays.ts" <<'TS'
import path from "node:path";
import { fileExists, readText, parseSimpleYaml } from "./utils.js";
import type { Overlay } from "./types.js";

export function resolveOverlays(
  workspaceRoot: string,
  overlayIds: string[],
): Overlay[] {
  return overlayIds.map((overlayId) => {
    const overlayPath = path.join(workspaceRoot, "overlays", `${overlayId}.yaml`);

    if (!fileExists(overlayPath)) {
      throw new Error(`Overlay not found: ${overlayPath}`);
    }

    const parsed = parseSimpleYaml(readText(overlayPath));

    return {
      id: String(parsed.id ?? overlayId),
      kind: String(parsed.kind ?? "unknown"),
      applies_to: (parsed.applies_to as string[]) ?? [],
      effects: (parsed.effects as string[]) ?? [],
    };
  });
}
TS

cat > "$ROOT/merge-file-graph.ts" <<'TS'
import { readText, listFilesRecursive, relativeFrom } from "./utils.js";
import type { FileRecord, ResolvedKit } from "./types.js";

export function mergeFileGraph(kits: ResolvedKit[]): FileRecord[] {
  const merged = new Map<string, FileRecord>();

  for (const kit of kits) {
    const files = listFilesRecursive(kit.filesDir);

    for (const filePath of files) {
      const relativePath = relativeFrom(kit.filesDir, filePath);

      merged.set(relativePath, {
        sourcePath: filePath,
        relativePath,
        content: readText(filePath),
      });
    }
  }

  return [...merged.values()];
}
TS

cat > "$ROOT/substitute-vars.ts" <<'TS'
import type { FileRecord } from "./types.js";
import { substituteTemplateVars } from "./utils.js";

export function substituteVarsInFiles(
  files: FileRecord[],
  vars: Record<string, string>,
): FileRecord[] {
  return files.map((file) => ({
    ...file,
    content: substituteTemplateVars(file.content, vars),
  }));
}
TS

cat > "$ROOT/verify-output.ts" <<'TS'
import fs from "node:fs";
import path from "node:path";

export type VerificationResult = {
  passed: boolean;
  checks: Array<{ name: string; passed: boolean; detail: string }>;
};

export function verifyOutput(targetPath: string): VerificationResult {
  const checks = [
    {
      name: "README",
      passed: fs.existsSync(path.join(targetPath, "README.md")),
      detail: "README.md must exist",
    },
    {
      name: "package.json",
      passed: fs.existsSync(path.join(targetPath, "package.json")),
      detail: "root package.json must exist",
    },
    {
      name: "docs",
      passed: fs.existsSync(path.join(targetPath, "docs")),
      detail: "docs folder must exist",
    },
  ];

  return {
    passed: checks.every((item) => item.passed),
    checks,
  };
}
TS

cat > "$ROOT/scaffold.ts" <<'TS'
import fs from "node:fs";
import path from "node:path";
import { ensureDir } from "./utils.js";
import { resolveBlueprint } from "./resolve-blueprint.js";
import { resolveKits } from "./resolve-kits.js";
import { resolveOverlays } from "./apply-overlays.js";
import { mergeFileGraph } from "./merge-file-graph.js";
import { substituteVarsInFiles } from "./substitute-vars.js";
import { verifyOutput } from "./verify-output.js";
import type { ScaffoldInput } from "./types.js";

function parseArgs(argv: string[]): ScaffoldInput {
  const input: ScaffoldInput = {
    type: "",
    name: "",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];

    if (arg === "--type") input.type = next;
    if (arg === "--name") input.name = next;
    if (arg === "--targetPath") input.targetPath = next;
    if (arg === "--packageScope") input.packageScope = next;
    if (arg === "--appTitle") input.appTitle = next;
    if (arg === "--appDescription") input.appDescription = next;
    if (arg === "--defaultLocale") input.defaultLocale = next;
    if (arg === "--packageManager") input.packageManager = next;
    if (arg === "--defaultPortWeb") input.defaultPortWeb = next;
    if (arg === "--defaultPortApi") input.defaultPortApi = next;
  }

  if (!input.type) throw new Error("Missing --type");
  if (!input.name) throw new Error("Missing --name");

  return input;
}

function main() {
  const workspaceRoot = path.resolve(process.cwd(), "..");
  const input = parseArgs(process.argv.slice(2));

  const blueprint = resolveBlueprint(workspaceRoot, input.type);
  const overlays = resolveOverlays(workspaceRoot, blueprint.default_overlays ?? []);
  const kits = resolveKits(workspaceRoot, blueprint.required_kits);

  const mergedFiles = mergeFileGraph(kits);

  const vars = {
    projectName: input.name,
    packageScope: input.packageScope ?? input.name.replace(/[^a-zA-Z0-9]/g, ""),
    appTitle: input.appTitle ?? input.name,
    appDescription: input.appDescription ?? `${input.name} generated from scaffolds-next`,
    defaultLocale: input.defaultLocale ?? "en",
    packageManager: input.packageManager ?? blueprint.package_manager ?? "pnpm",
    defaultPortWeb: input.defaultPortWeb ?? "3000",
    defaultPortApi: input.defaultPortApi ?? "3001",
    apiTitle: input.appTitle ?? `${input.name} API`,
    targetRepoPattern: input.targetPath ?? input.name,
    authModel: "session",
    sessionCookieName: `${input.name}_session`,
    mediaBucketName: `${input.name}-media`,
    galleryEntityName: "artwork",
    bookingEntityName: "session",
    currency: "EUR",
    defaultPackName: "Starter Pack",
    aiMode: "assistive",
    dashboardTitle: "Welcome back",
    workspaceLabel: "Workspace",
    pricingTitle: "Pricing & Packs",
    galleryTitle: "Gallery",
    defaultTheme: "system",
  };

  const outputFiles = substituteVarsInFiles(mergedFiles, vars);
  const targetPath = path.resolve(process.cwd(), input.targetPath ?? input.name);

  ensureDir(targetPath);

  for (const file of outputFiles) {
    const destination = path.join(targetPath, file.relativePath);
    ensureDir(path.dirname(destination));
    fs.writeFileSync(destination, file.content, "utf-8");
  }

  const verification = verifyOutput(targetPath);

  console.log("Blueprint:", blueprint.type);
  console.log("Resolved kits:", kits.map((kit) => kit.id));
  console.log("Resolved overlays:", overlays.map((overlay) => overlay.id));
  console.log("Target path:", targetPath);
  console.log("Verification:", verification);

  if (!verification.passed) {
    process.exitCode = 1;
  }
}

main();
TS

echo "Generator base created successfully"
