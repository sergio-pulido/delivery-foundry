import { createApp } from "@/lib/http";
import { registerHealthRoutes } from "@/modules/health/routes/health.routes";
import { registerAuthRoutes } from "@/modules/auth/routes/auth.routes";
import { registerMediaRoutes } from "@/modules/media/routes/media.routes";
import { registerGalleryRoutes } from "@/modules/gallery/routes/gallery.routes";
import { registerBookingRoutes } from "@/modules/booking/routes/booking.routes";
import { registerBillingRoutes } from "@/modules/billing/routes/billing.routes";
import { registerAiRoutes } from "@/modules/ai/routes/ai.routes";

export const app = createApp();

registerHealthRoutes(app);
registerAuthRoutes(app);
registerMediaRoutes(app);
registerGalleryRoutes(app);
registerBookingRoutes(app);
registerBillingRoutes(app);
registerAiRoutes(app);

app.get("/", (c) =>
  c.json({
    ok: true,
    name: "{{apiTitle}}",
    message: "Scaffolded API foundation is running",
  }),
);