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
