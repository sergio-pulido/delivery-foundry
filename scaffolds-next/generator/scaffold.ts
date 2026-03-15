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
    packageManager === "pnpm" ? "10.4.1" :
    packageManager === "bun" ? "1.2.4" :
    packageManager === "npm" ? "10.9.2" :
    "10.4.1";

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
    audience: blueprint.audience ?? "General",
    framework: blueprint.framework ?? "Unknown",
  };


  const outputFiles = substituteVarsInFiles(mergedFiles, vars);
  
  // Resolve target path relative to current working directory if it's not absolute
  const targetPath = path.isAbsolute(input.targetPath ?? input.name)
    ? (input.targetPath ?? input.name)
    : path.resolve(process.cwd(), input.targetPath ?? input.name);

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
  console.log("Verification checks:", verification.checks.length);
  console.log("Passed:", verification.passed);

  if (!verification.passed) {
    console.error("Verification failed:");
    for (const check of verification.checks) {
      if (!check.passed) {
        console.error(`- [FAIL] ${check.name}: ${check.detail}`);
      }
    }
    process.exitCode = 1;
  }
}

main();
