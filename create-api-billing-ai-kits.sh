#!/usr/bin/env bash
set -euo pipefail

API_BILLING_ROOT="scaffolds-next/api-billing-kit"
API_AI_ROOT="scaffolds-next/api-ai-assist-kit"

mkdir -p \
  "$API_BILLING_ROOT/files/apps/api/src/modules/billing/routes" \
  "$API_BILLING_ROOT/files/apps/api/src/modules/billing/service" \
  "$API_BILLING_ROOT/files/apps/api/src/modules/billing/repository" \
  "$API_BILLING_ROOT/files/apps/api/tests/integration" \
  "$API_AI_ROOT/files/apps/api/src/modules/ai/routes" \
  "$API_AI_ROOT/files/apps/api/src/modules/ai/service" \
  "$API_AI_ROOT/files/apps/api/src/modules/ai/repository" \
  "$API_AI_ROOT/files/apps/api/tests/integration"

############################
# api-billing-kit
############################

cat > "$API_BILLING_ROOT/manifest.yaml" <<'YAML'
id: api-billing-kit
kind: backend
purpose: billing, packs, credits, and purchase starter module
applies_to:
  - b2b-api-service
  - b2c-api-service
required_vars:
  - currency
  - defaultPackName
creates:
  - apps/api/src/modules/billing/routes/billing.routes.ts
  - apps/api/src/modules/billing/service/billing.service.ts
  - apps/api/src/modules/billing/repository/billing.repository.ts
  - apps/api/tests/integration/billing.test.ts
verification:
  - billing routes exist
  - billing service exists
  - billing repository exists
YAML

cat > "$API_BILLING_ROOT/vars.yaml" <<'YAML'
currency:
  type: string
  example: EUR

defaultPackName:
  type: string
  example: Starter Pack
YAML

cat > "$API_BILLING_ROOT/post-generate.md" <<'MD'
# Post-generate steps

1. Replace:
   - `{{currency}}`
   - `{{defaultPackName}}`

2. Register billing routes in `src/app.ts`.

3. Keep this module generic until real provider/payment wiring is implemented.

4. Run:
   - typecheck
   - test
   - build
MD

cat > "$API_BILLING_ROOT/files/apps/api/src/modules/billing/repository/billing.repository.ts" <<'TS'
export type PackRecord = {
  id: string;
  name: string;
  price: number;
  currency: string;
  credits: number;
};

const packStore: PackRecord[] = [
  {
    id: "pack-starter",
    name: "{{defaultPackName}}",
    price: 20,
    currency: "{{currency}}",
    credits: 5,
  },
];

export function listPacks() {
  return packStore;
}

export function getPackById(id: string) {
  return packStore.find((item) => item.id === id) ?? null;
}
TS

cat > "$API_BILLING_ROOT/files/apps/api/src/modules/billing/service/billing.service.ts" <<'TS'
import { getPackById, listPacks } from "@/modules/billing/repository/billing.repository";

export function getAvailablePacks() {
  return listPacks();
}

export function createPurchasePreview(packId: string) {
  const pack = getPackById(packId);

  if (!pack) return null;

  return {
    packId: pack.id,
    name: pack.name,
    total: pack.price,
    currency: pack.currency,
    credits: pack.credits,
    status: "preview",
  };
}
TS

cat > "$API_BILLING_ROOT/files/apps/api/src/modules/billing/routes/billing.routes.ts" <<'TS'
import type { Hono } from "hono";
import {
  createPurchasePreview,
  getAvailablePacks,
} from "@/modules/billing/service/billing.service";

export function registerBillingRoutes(app: Hono) {
  app.get("/billing/packs", (c) =>
    c.json({
      ok: true,
      items: getAvailablePacks(),
    }),
  );

  app.post("/billing/preview", async (c) => {
    const body = await c.req.json().catch(() => ({}));
    const preview = createPurchasePreview(body.packId ?? "pack-starter");

    if (!preview) {
      return c.json(
        {
          ok: false,
          error: {
            code: "PACK_NOT_FOUND",
            message: "Pack not found",
          },
        },
        404,
      );
    }

    return c.json({
      ok: true,
      preview,
    });
  });
}
TS

cat > "$API_BILLING_ROOT/files/apps/api/tests/integration/billing.test.ts" <<'TS'
import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerBillingRoutes } from "@/modules/billing/routes/billing.routes";

describe("billing routes", () => {
  const app = createApp();
  registerBillingRoutes(app);

  test("GET /billing/packs returns packs", async () => {
    const response = await app.request("/billing/packs");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(Array.isArray(json.items)).toBe(true);
  });

  test("POST /billing/preview returns preview", async () => {
    const response = await app.request("/billing/preview", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ packId: "pack-starter" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.preview.packId).toBe("pack-starter");
  });
});
TS

############################
# api-ai-assist-kit
############################

cat > "$API_AI_ROOT/manifest.yaml" <<'YAML'
id: api-ai-assist-kit
kind: backend
purpose: narrow assistive AI boundaries with provider abstraction and analysis placeholders
applies_to:
  - b2b-api-service
  - b2c-api-service
required_vars:
  - aiMode
creates:
  - apps/api/src/modules/ai/routes/ai.routes.ts
  - apps/api/src/modules/ai/service/ai.service.ts
  - apps/api/src/modules/ai/repository/ai.repository.ts
  - apps/api/tests/integration/ai.test.ts
verification:
  - ai routes exist
  - ai service exists
  - ai repository exists
YAML

cat > "$API_AI_ROOT/vars.yaml" <<'YAML'
aiMode:
  type: string
  example: assistive
YAML

cat > "$API_AI_ROOT/post-generate.md" <<'MD'
# Post-generate steps

1. Replace:
   - `{{aiMode}}`

2. Register AI routes in `src/app.ts`.

3. Keep the module honest:
   - no fake automation
   - no fake critique
   - narrow assistive boundaries only

4. Run:
   - typecheck
   - test
   - build
MD

cat > "$API_AI_ROOT/files/apps/api/src/modules/ai/repository/ai.repository.ts" <<'TS'
export type AiProviderInfo = {
  mode: string;
  provider: string;
  capabilities: string[];
};

export function getAiProviderInfo(): AiProviderInfo {
  return {
    mode: "{{aiMode}}",
    provider: "scaffold-placeholder",
    capabilities: ["classification-placeholder", "analysis-boundary"],
  };
}
TS

cat > "$API_AI_ROOT/files/apps/api/src/modules/ai/service/ai.service.ts" <<'TS'
import { getAiProviderInfo } from "@/modules/ai/repository/ai.repository";

export function getAiInfo() {
  return getAiProviderInfo();
}

export function createAnalysisPreview(input: {
  entityId?: string;
  kind?: string;
}) {
  return {
    mode: "{{aiMode}}",
    entityId: input.entityId ?? "placeholder-entity",
    kind: input.kind ?? "generic",
    status: "preview",
    note: "Scaffolded AI assist placeholder. Replace with real provider integration later.",
  };
}
TS

cat > "$API_AI_ROOT/files/apps/api/src/modules/ai/routes/ai.routes.ts" <<'TS'
import type { Hono } from "hono";
import { createAnalysisPreview, getAiInfo } from "@/modules/ai/service/ai.service";

export function registerAiRoutes(app: Hono) {
  app.get("/ai/info", (c) =>
    c.json({
      ok: true,
      ai: getAiInfo(),
    }),
  );

  app.post("/ai/analyze", async (c) => {
    const body = await c.req.json().catch(() => ({}));

    return c.json({
      ok: true,
      preview: createAnalysisPreview({
        entityId: body.entityId,
        kind: body.kind,
      }),
    });
  });
}
TS

cat > "$API_AI_ROOT/files/apps/api/tests/integration/ai.test.ts" <<'TS'
import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerAiRoutes } from "@/modules/ai/routes/ai.routes";

describe("ai routes", () => {
  const app = createApp();
  registerAiRoutes(app);

  test("GET /ai/info returns ai info", async () => {
    const response = await app.request("/ai/info");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.ai.mode).toBeDefined();
  });

  test("POST /ai/analyze returns preview", async () => {
    const response = await app.request("/ai/analyze", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ entityId: "artwork-1", kind: "artwork" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.preview.entityId).toBe("artwork-1");
  });
});
TS

echo "api-billing-kit and api-ai-assist-kit created successfully"
