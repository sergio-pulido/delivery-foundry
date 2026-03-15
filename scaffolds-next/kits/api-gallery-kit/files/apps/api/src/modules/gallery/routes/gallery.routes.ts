import type { Hono } from "hono";
import {
  createGalleryEntry,
  getGalleryItem,
  getGalleryItems,
} from "@/modules/gallery/service/gallery.service";

export function registerGalleryRoutes(app: Hono) {
  app.get("/gallery", (c) =>
    c.json({
      ok: true,
      items: getGalleryItems(),
    }),
  );

  app.get("/gallery/:id", (c) => {
    const item = getGalleryItem(c.req.param("id"));

    if (!item) {
      return c.json(
        {
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: "Gallery item not found",
          },
        },
        404,
      );
    }

    return c.json({
      ok: true,
      item,
    });
  });

  app.post("/gallery", async (c) => {
    const body = await c.req.json().catch(() => ({}));

    const item = createGalleryEntry({
      title: body.title ?? "Untitled {{galleryEntityName}}",
      linkedMediaId: body.linkedMediaId ?? null,
    });

    return c.json({
      ok: true,
      item,
    });
  });
}
