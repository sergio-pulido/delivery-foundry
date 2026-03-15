import { describe, expect, test } from "bun:test";
import { app } from "@/app";

describe("health routes", () => {
  test("GET /health returns ok", async () => {
    const response = await app.request("/health");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("GET /ready returns ready", async () => {
    const response = await app.request("/ready");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ready).toBe(true);
  });
});
