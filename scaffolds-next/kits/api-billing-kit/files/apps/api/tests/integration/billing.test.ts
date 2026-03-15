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
