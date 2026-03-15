import type { Hono } from "hono";
import { getHealthStatus } from "@/modules/health/service/health.service";

export function registerHealthRoutes(app: Hono) {
  app.get("/health", (c) => c.json(getHealthStatus()));
  app.get("/ready", (c) => c.json({ ok: true, ready: true }));
}
