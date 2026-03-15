import path from "node:path";
import { fileExists } from "./utils.js";
import type { ResolvedKit } from "./types.js";

function resolveKitRoot(workspaceRoot: string, kitId: string): string {
  const candidates = [
    path.join(workspaceRoot, "kits", kitId),
    path.join(workspaceRoot, kitId),
  ];

  for (const candidate of candidates) {
    const manifestPath = path.join(candidate, "manifest.yaml");
    const filesDir = path.join(candidate, "files");

    if (fileExists(candidate) && fileExists(manifestPath) && fileExists(filesDir)) {
      return candidate;
    }
  }

  throw new Error(
    `Kit "${kitId}" not found in any supported location:\n` +
      candidates.map((item) => `- ${item}`).join("\n"),
  );
}

export function resolveKits(
  workspaceRoot: string,
  kitIds: string[],
): ResolvedKit[] {
  return kitIds.map((kitId) => {
    const rootDir = resolveKitRoot(workspaceRoot, kitId);
    const manifestPath = path.join(rootDir, "manifest.yaml");
    const filesDir = path.join(rootDir, "files");

    return {
      id: kitId,
      rootDir,
      manifestPath,
      filesDir,
    };
  });
}
