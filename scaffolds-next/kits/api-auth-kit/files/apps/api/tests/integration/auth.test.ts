import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerAuthRoutes } from "@/modules/auth/routes/auth.routes";

describe("auth routes", () => {
  const app = createApp();
  registerAuthRoutes(app);

  test("GET /auth/info returns auth model", async () => {
    const response = await app.request("/auth/info");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /auth/sign-in returns placeholder response", async () => {
    const response = await app.request("/auth/sign-in", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "test@example.com" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });
});
