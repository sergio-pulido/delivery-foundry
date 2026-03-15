import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerMediaRoutes } from "@/modules/media/routes/media.routes";

describe("media routes", () => {
  const app = createApp();
  registerMediaRoutes(app);

  test("GET /media returns ok", async () => {
    const response = await app.request("/media");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /media creates record", async () => {
    const response = await app.request("/media", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        filename: "artwork.jpg",
        mimeType: "image/jpeg",
      }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.item.filename).toBe("artwork.jpg");
  });
});
