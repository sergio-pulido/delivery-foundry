import type { Hono } from "hono";
import { getAuthInfo } from "@/modules/auth/service/auth.service";

export function registerAuthRoutes(app: Hono) {
  app.get("/auth/info", (c) => c.json({ ok: true, auth: getAuthInfo() }));

  app.post("/auth/sign-in", async (c) => {
    const body = await c.req.json().catch(() => ({}));

    return c.json({
      ok: true,
      message: "Scaffold sign-in placeholder",
      input: body,
    });
  });

  app.post("/auth/sign-out", (c) =>
    c.json({
      ok: true,
      message: "Scaffold sign-out placeholder",
    }),
  );
}
