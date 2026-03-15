import path from "node:path";
import { fileExists, readYaml } from "./utils.js";
import type { Blueprint } from "./types.js";

export function resolveBlueprint(workspaceRoot: string, type: string): Blueprint {
  const blueprintPath = path.join(workspaceRoot, "blueprints", `${type}.yaml`);

  if (!fileExists(blueprintPath)) {
    throw new Error(`Blueprint not found: ${blueprintPath}`);
  }

  const parsed = readYaml<Blueprint>(blueprintPath);

  return {
    version: parsed.version ?? 1,
    type: parsed.type ?? type,
    kind: parsed.kind ?? "unknown",
    audience: parsed.audience,
    runtime: parsed.runtime,
    framework: parsed.framework,
    package_manager: parsed.package_manager,
    database: parsed.database,
    required_kits: parsed.required_kits ?? [],
    default_overlays: parsed.default_overlays ?? [],
    optional_kits: parsed.optional_kits ?? [],
    defaults: parsed.defaults ?? {},
    verification: parsed.verification ?? { required: [] },
  };
}
