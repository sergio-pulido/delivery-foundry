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
