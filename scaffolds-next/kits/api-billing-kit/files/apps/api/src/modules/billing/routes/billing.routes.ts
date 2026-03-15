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
