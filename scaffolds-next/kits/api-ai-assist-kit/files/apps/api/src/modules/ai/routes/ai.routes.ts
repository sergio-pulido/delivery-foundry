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
