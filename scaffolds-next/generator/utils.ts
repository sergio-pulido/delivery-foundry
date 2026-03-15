import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

export function readText(filePath: string): string {
  return fs.readFileSync(filePath, "utf-8");
}

export function readYaml<T = unknown>(filePath: string): T {
  const raw = readText(filePath);
  return YAML.parse(raw) as T;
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
