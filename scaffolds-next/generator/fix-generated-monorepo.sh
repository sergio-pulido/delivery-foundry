#!/usr/bin/env bash
set -euo pipefail

SCAFFOLDS_ROOT="$(cd .. && pwd)"

########################################
# 1) Fix repo-core-kit root package files
########################################

cat > "$SCAFFOLDS_ROOT/kits/repo-core-kit/files/package.json" <<'JSON'
{
  "name": "{{projectName}}",
  "private": true,
  "version": "0.1.0",
  "packageManager": "{{packageManager}}@{{packageManagerVersion}}",
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev --parallel",
    "build": "turbo run build",
    "test": "turbo run test",
    "typecheck": "turbo run typecheck",
    "lint": "turbo run lint",
    "check": "turbo run lint typecheck test",
    "verify": "{{packageManager}} run check && {{packageManager}} run build"
  },
  "devDependencies": {
    "turbo": "^2.8.17",
    "typescript": "^5.9.3"
  }
}
JSON

cat > "$SCAFFOLDS_ROOT/kits/repo-core-kit/files/pnpm-workspace.yaml" <<'YAML'
packages:
  - "apps/*"
  - "packages/*"
YAML

mkdir -p "$SCAFFOLDS_ROOT/kits/repo-core-kit/files/packages"
cat > "$SCAFFOLDS_ROOT/kits/repo-core-kit/files/packages/README.md" <<'MD'
# Packages

Shared packages live here.

Typical packages:
- ui
- types
- validation
- config
- auth
MD

########################################
# 2) Strengthen verify-output.ts
########################################

cat > verify-output.ts <<'TS'
import fs from "node:fs";
import path from "node:path";

export type VerificationResult = {
  passed: boolean;
  checks: Array<{ name: string; passed: boolean; detail: string }>;
};

function exists(targetPath: string, relativePath: string) {
  return fs.existsSync(path.join(targetPath, relativePath));
}

export function verifyOutput(targetPath: string): VerificationResult {
  const checks = [
    {
      name: "README",
      passed: exists(targetPath, "README.md"),
      detail: "README.md must exist",
    },
    {
      name: "root package.json",
      passed: exists(targetPath, "package.json"),
      detail: "root package.json must exist",
    },
    {
      name: "docs",
      passed: exists(targetPath, "docs"),
      detail: "docs folder must exist",
    },
    {
      name: "pnpm workspace",
      passed: exists(targetPath, "pnpm-workspace.yaml"),
      detail: "pnpm-workspace.yaml must exist",
    },
    {
      name: "apps/web package",
      passed: exists(targetPath, "apps/web/package.json"),
      detail: "apps/web/package.json must exist",
    },
    {
      name: "apps/web layout",
      passed: exists(targetPath, "apps/web/src/app/layout.tsx"),
      detail: "apps/web/src/app/layout.tsx must exist",
    },
    {
      name: "apps/web page",
      passed: exists(targetPath, "apps/web/src/app/page.tsx"),
      detail: "apps/web/src/app/page.tsx must exist",
    },
    {
      name: "packages folder",
      passed: exists(targetPath, "packages"),
      detail: "packages folder must exist",
    }
  ];

  return {
    passed: checks.every((item) => item.passed),
    checks,
  };
}
TS

########################################
# 3) Fix scaffold.ts vars
########################################

cat > scaffold.ts <<'TS'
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
    extraKits: [],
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
    if (arg === "--extraKit" && next) input.extraKits?.push(next);
  }

  if (!input.type) throw new Error("Missing --type");
  if (!input.name) throw new Error("Missing --name");

  return input;
}

function dedupe(values: string[]): string[] {
  return [...new Set(values)];
}

function main() {
  const generatorRoot = process.cwd();
  const workspaceRoot = path.resolve(generatorRoot, "..");
  const input = parseArgs(process.argv.slice(2));

  const blueprint = resolveBlueprint(workspaceRoot, input.type);

  const kitIds = dedupe([
    ...(blueprint.required_kits ?? []),
    ...(input.extraKits ?? []),
  ]);

  const overlayIds = dedupe(blueprint.default_overlays ?? []);

  const overlays = resolveOverlays(workspaceRoot, overlayIds);
  const kits = resolveKits(workspaceRoot, kitIds);
  const mergedFiles = mergeFileGraph(kits);

  const packageManager = input.packageManager ?? blueprint.package_manager ?? "pnpm";
  const packageManagerVersion =
    packageManager === "pnpm" ? "10.30.0" :
    packageManager === "bun" ? "1.2.21" :
    packageManager === "npm" ? "10.9.2" :
    "10.30.0";

  const vars = {
    projectName: input.name,
    packageScope: input.packageScope ?? input.name.replace(/[^a-zA-Z0-9]/g, ""),
    appTitle: input.appTitle ?? input.name,
    appDescription: input.appDescription ?? `${input.name} generated from scaffolds-next`,
    defaultLocale: input.defaultLocale ?? "en",
    packageManager,
    packageManagerVersion,
    defaultPortWeb: input.defaultPortWeb ?? "3000",
    defaultPortApi: input.defaultPortApi ?? "3001",
    apiTitle: input.appTitle ? `${input.appTitle} API` : `${input.name} API`,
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
  const targetPath = path.resolve(generatorRoot, input.targetPath ?? input.name);

  ensureDir(targetPath);

  for (const file of outputFiles) {
    const destination = path.join(targetPath, file.relativePath);
    ensureDir(path.dirname(destination));
    fs.writeFileSync(destination, file.content, "utf-8");
  }

  const verification = verifyOutput(targetPath);

  console.log("Blueprint:", blueprint.type);
  console.log("Kind:", blueprint.kind);
  console.log("Resolved kits:", kits.map((kit) => kit.id));
  console.log("Resolved overlays:", overlays.map((overlay) => overlay.id));
  console.log("Target path:", targetPath);
  console.log("Verification:", JSON.stringify(verification, null, 2));

  if (!verification.passed) {
    process.exitCode = 1;
  }
}

main();
TS

echo "Monorepo scaffold fixes applied successfully"
