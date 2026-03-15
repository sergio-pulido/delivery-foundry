import { Hono } from "hono";

export const app = new Hono();

app.get("/health", (c) => c.json({ ok: true, service: "api-service" }));

app.get("/", (c) =>
  c.json({
    message: "Engineering OS API scaffold",
  }),
);
