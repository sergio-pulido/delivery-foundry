import type { Hono } from "hono";
import { createMedia, getMediaList } from "@/modules/media/service/media.service";

export function registerMediaRoutes(app: Hono) {
  app.get("/media", (c) =>
    c.json({
      ok: true,
      items: getMediaList(),
    }),
  );

  app.post("/media", async (c) => {
    const body = await c.req.json().catch(() => ({}));

    const item = createMedia({
      filename: body.filename ?? "placeholder.png",
      mimeType: body.mimeType ?? "image/png",
    });

    return c.json({
      ok: true,
      item,
    });
  });
}
