import { readText, listFilesRecursive, relativeFrom } from "./utils.js";
import type { FileRecord, ResolvedKit } from "./types.js";

export function mergeFileGraph(kits: ResolvedKit[]): FileRecord[] {
  const merged = new Map<string, FileRecord>();

  for (const kit of kits) {
    const files = listFilesRecursive(kit.filesDir);

    for (const filePath of files) {
      const relativePath = relativeFrom(kit.filesDir, filePath);

      // Special handling for package.json merging could be added here
      if (relativePath.endsWith("package.json") && merged.has(relativePath)) {
        const existing = merged.get(relativePath)!;
        try {
          const existingJson = JSON.parse(existing.content);
          const newJson = JSON.parse(readText(filePath));
          const mergedJson = {
            ...existingJson,
            ...newJson,
            scripts: { ...(existingJson.scripts || {}), ...(newJson.scripts || {}) },
            dependencies: { ...(existingJson.dependencies || {}), ...(newJson.dependencies || {}) },
            devDependencies: { ...(existingJson.devDependencies || {}), ...(newJson.devDependencies || {}) },
          };
          merged.set(relativePath, {
            sourcePath: filePath,
            relativePath,
            content: JSON.stringify(mergedJson, null, 2),
          });
          continue;
        } catch (e) {
          // Fallback to overwrite if not valid JSON
        }
      }

      merged.set(relativePath, {
        sourcePath: filePath,
        relativePath,
        content: readText(filePath),
      });
    }
  }

  return [...merged.values()];
}
