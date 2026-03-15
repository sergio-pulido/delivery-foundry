import type { Hono } from "hono";
import {
  createReservation,
  getBookings,
  markBookingCheckedIn,
} from "@/modules/booking/service/booking.service";

export function registerBookingRoutes(app: Hono) {
  app.get("/bookings", (c) =>
    c.json({
      ok: true,
      items: getBookings(),
    }),
  );

  app.post("/bookings", async (c) => {
    const body = await c.req.json().catch(() => ({}));

    const booking = createReservation({
      entityId: body.entityId ?? "placeholder-id",
    });

    return c.json({
      ok: true,
      booking,
    });
  });

  app.post("/bookings/:id/check-in", (c) => {
    const booking = markBookingCheckedIn(c.req.param("id"));

    if (!booking) {
      return c.json(
        {
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: "Booking not found",
          },
        },
        404,
      );
    }

    return c.json({
      ok: true,
      booking,
    });
  });
}
