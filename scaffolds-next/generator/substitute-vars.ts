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
