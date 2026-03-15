import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerGalleryRoutes } from "@/modules/gallery/routes/gallery.routes";

describe("gallery routes", () => {
  const app = createApp();
  registerGalleryRoutes(app);

  test("GET /gallery returns ok", async () => {
    const response = await app.request("/gallery");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /gallery creates item", async () => {
    const response = await app.request("/gallery", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "Figure study" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.item.title).toBe("Figure study");
  });
});
