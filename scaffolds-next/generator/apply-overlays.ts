import path from "node:path";
import { fileExists, readYaml } from "./utils.js";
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

    const parsed = readYaml<Overlay>(overlayPath);

    return {
      id: parsed.id ?? overlayId,
      kind: parsed.kind ?? "unknown",
      applies_to: parsed.applies_to ?? [],
      effects: parsed.effects ?? [],
    };
  });
}
