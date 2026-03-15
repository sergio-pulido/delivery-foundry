import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerBookingRoutes } from "@/modules/booking/routes/booking.routes";

describe("booking routes", () => {
  const app = createApp();
  registerBookingRoutes(app);

  test("GET /bookings returns ok", async () => {
    const response = await app.request("/bookings");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /bookings creates booking", async () => {
    const response = await app.request("/bookings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ entityId: "session-1" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.booking.entityId).toBe("session-1");
  });
});
