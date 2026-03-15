#!/usr/bin/env bash
set -euo pipefail

ROOT="engineering-os-v1/scaffolds-next"

cat > "$ROOT/kits/frontend-core-kit/files/apps/web/tsconfig.json" <<'JSON'
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "preserve",
    "lib": ["dom", "dom.iterable", "es2022"],
    "allowJs": false,
    "incremental": true,
    "isolatedModules": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "src", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
JSON

echo "frontend-core-kit tsconfig alias fixed"
