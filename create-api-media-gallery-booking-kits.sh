#!/usr/bin/env bash
set -euo pipefail

API_MEDIA_ROOT="scaffolds-next/api-media-kit"
API_GALLERY_ROOT="scaffolds-next/api-gallery-kit"
API_BOOKING_ROOT="scaffolds-next/api-booking-kit"

mkdir -p \
  "$API_MEDIA_ROOT/files/apps/api/src/modules/media/routes" \
  "$API_MEDIA_ROOT/files/apps/api/src/modules/media/service" \
  "$API_MEDIA_ROOT/files/apps/api/src/modules/media/repository" \
  "$API_MEDIA_ROOT/files/apps/api/tests/integration" \
  "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/routes" \
  "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/service" \
  "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/repository" \
  "$API_GALLERY_ROOT/files/apps/api/tests/integration" \
  "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/routes" \
  "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/service" \
  "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/repository" \
  "$API_BOOKING_ROOT/files/apps/api/tests/integration"

############################
# api-media-kit
############################

cat > "$API_MEDIA_ROOT/manifest.yaml" <<'YAML'
id: api-media-kit
kind: backend
purpose: media/file handling starter module with upload metadata boundaries
applies_to:
  - b2b-api-service
  - b2c-api-service
required_vars:
  - mediaBucketName
creates:
  - apps/api/src/modules/media/routes/media.routes.ts
  - apps/api/src/modules/media/service/media.service.ts
  - apps/api/src/modules/media/repository/media.repository.ts
  - apps/api/tests/integration/media.test.ts
verification:
  - media routes exist
  - media service exists
  - media repository exists
YAML

cat > "$API_MEDIA_ROOT/vars.yaml" <<'YAML'
mediaBucketName:
  type: string
  example: app-media
YAML

cat > "$API_MEDIA_ROOT/post-generate.md" <<'MD'
# Post-generate steps

1. Replace:
   - `{{mediaBucketName}}`

2. Register media routes in `src/app.ts`.

3. Keep this module metadata-first until real storage integration is added.

4. Run:
   - typecheck
   - test
   - build
MD

cat > "$API_MEDIA_ROOT/files/apps/api/src/modules/media/repository/media.repository.ts" <<'TS'
export type MediaRecord = {
  id: string;
  filename: string;
  mimeType: string;
  bucket: string;
};

const mediaStore: MediaRecord[] = [];

export function listMedia() {
  return mediaStore;
}

export function createMediaRecord(input: Omit<MediaRecord, "id">) {
  const record: MediaRecord = {
    id: crypto.randomUUID(),
    ...input,
  };

  mediaStore.push(record);
  return record;
}
TS

cat > "$API_MEDIA_ROOT/files/apps/api/src/modules/media/service/media.service.ts" <<'TS'
import { createMediaRecord, listMedia } from "@/modules/media/repository/media.repository";

export function getMediaList() {
  return listMedia();
}

export function createMedia(input: { filename: string; mimeType: string }) {
  return createMediaRecord({
    ...input,
    bucket: "{{mediaBucketName}}",
  });
}
TS

cat > "$API_MEDIA_ROOT/files/apps/api/src/modules/media/routes/media.routes.ts" <<'TS'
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
TS

cat > "$API_MEDIA_ROOT/files/apps/api/tests/integration/media.test.ts" <<'TS'
import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerMediaRoutes } from "@/modules/media/routes/media.routes";

describe("media routes", () => {
  const app = createApp();
  registerMediaRoutes(app);

  test("GET /media returns ok", async () => {
    const response = await app.request("/media");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /media creates record", async () => {
    const response = await app.request("/media", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        filename: "artwork.jpg",
        mimeType: "image/jpeg",
      }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.item.filename).toBe("artwork.jpg");
  });
});
TS

############################
# api-gallery-kit
############################

cat > "$API_GALLERY_ROOT/manifest.yaml" <<'YAML'
id: api-gallery-kit
kind: backend
purpose: gallery/artwork relational backend starter module
applies_to:
  - b2c-api-service
optional_for:
  - b2b-api-service
required_vars:
  - galleryEntityName
creates:
  - apps/api/src/modules/gallery/routes/gallery.routes.ts
  - apps/api/src/modules/gallery/service/gallery.service.ts
  - apps/api/src/modules/gallery/repository/gallery.repository.ts
  - apps/api/tests/integration/gallery.test.ts
verification:
  - gallery routes exist
  - gallery service exists
  - gallery repository exists
YAML

cat > "$API_GALLERY_ROOT/vars.yaml" <<'YAML'
galleryEntityName:
  type: string
  example: artwork
YAML

cat > "$API_GALLERY_ROOT/post-generate.md" <<'MD'
# Post-generate steps

1. Replace:
   - `{{galleryEntityName}}`

2. Register gallery routes in `src/app.ts`.

3. Keep this module generic until domain-specific entity linking is implemented.

4. Run:
   - typecheck
   - test
   - build
MD

cat > "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/repository/gallery.repository.ts" <<'TS'
export type GalleryItem = {
  id: string;
  title: string;
  kind: string;
  linkedMediaId?: string | null;
};

const galleryStore: GalleryItem[] = [];

export function listGalleryItems() {
  return galleryStore;
}

export function createGalleryItem(input: Omit<GalleryItem, "id">) {
  const item: GalleryItem = {
    id: crypto.randomUUID(),
    ...input,
  };

  galleryStore.push(item);
  return item;
}

export function getGalleryItemById(id: string) {
  return galleryStore.find((item) => item.id === id) ?? null;
}
TS

cat > "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/service/gallery.service.ts" <<'TS'
import {
  createGalleryItem,
  getGalleryItemById,
  listGalleryItems,
} from "@/modules/gallery/repository/gallery.repository";

export function getGalleryItems() {
  return listGalleryItems();
}

export function getGalleryItem(id: string) {
  return getGalleryItemById(id);
}

export function createGalleryEntry(input: {
  title: string;
  linkedMediaId?: string | null;
}) {
  return createGalleryItem({
    title: input.title,
    linkedMediaId: input.linkedMediaId ?? null,
    kind: "{{galleryEntityName}}",
  });
}
TS

cat > "$API_GALLERY_ROOT/files/apps/api/src/modules/gallery/routes/gallery.routes.ts" <<'TS'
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
TS

cat > "$API_GALLERY_ROOT/files/apps/api/tests/integration/gallery.test.ts" <<'TS'
import { describe, expect, test } from "bun:test";
import { createApp } from "@/lib/http";
import { registerGalleryRoutes } from "@/modules/gallery/routes/gallery.routes";

describe("gallery routes", () => {
  const app = createApp();
  registerGalleryRoutes(app);

  test("GET /gallery returns ok", async () => {
    const response = await app.request("/gallery");
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
  });

  test("POST /gallery creates item", async () => {
    const response = await app.request("/gallery", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "Figure study" }),
    });
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.item.title).toBe("Figure study");
  });
});
TS

############################
# api-booking-kit
############################

cat > "$API_BOOKING_ROOT/manifest.yaml" <<'YAML'
id: api-booking-kit
kind: backend
purpose: bookings, reservation, and check-in starter module
applies_to:
  - b2b-api-service
  - b2c-api-service
required_vars:
  - bookingEntityName
creates:
  - apps/api/src/modules/booking/routes/booking.routes.ts
  - apps/api/src/modules/booking/service/booking.service.ts
  - apps/api/src/modules/booking/repository/booking.repository.ts
  - apps/api/tests/integration/booking.test.ts
verification:
  - booking routes exist
  - booking service exists
  - booking repository exists
YAML

cat > "$API_BOOKING_ROOT/vars.yaml" <<'YAML'
bookingEntityName:
  type: string
  example: session
YAML

cat > "$API_BOOKING_ROOT/post-generate.md" <<'MD'
# Post-generate steps

1. Replace:
   - `{{bookingEntityName}}`

2. Register booking routes in `src/app.ts`.

3. Keep this module generic until domain-specific reservation rules are implemented.

4. Run:
   - typecheck
   - test
   - build
MD

cat > "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/repository/booking.repository.ts" <<'TS'
export type BookingRecord = {
  id: string;
  entityName: string;
  entityId: string;
  status: "reserved" | "checked_in";
};

const bookingStore: BookingRecord[] = [];

export function listBookings() {
  return bookingStore;
}

export function createBooking(input: Omit<BookingRecord, "id">) {
  const record: BookingRecord = {
    id: crypto.randomUUID(),
    ...input,
  };

  bookingStore.push(record);
  return record;
}

export function checkInBooking(id: string) {
  const booking = bookingStore.find((item) => item.id === id);

  if (!booking) return null;

  booking.status = "checked_in";
  return booking;
}
TS

cat > "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/service/booking.service.ts" <<'TS'
import {
  checkInBooking,
  createBooking,
  listBookings,
} from "@/modules/booking/repository/booking.repository";

export function getBookings() {
  return listBookings();
}

export function createReservation(input: { entityId: string }) {
  return createBooking({
    entityId: input.entityId,
    entityName: "{{bookingEntityName}}",
    status: "reserved",
  });
}

export function markBookingCheckedIn(id: string) {
  return checkInBooking(id);
}
TS

cat > "$API_BOOKING_ROOT/files/apps/api/src/modules/booking/routes/booking.routes.ts" <<'TS'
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
TS

cat > "$API_BOOKING_ROOT/files/apps/api/tests/integration/booking.test.ts" <<'TS'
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
TS

echo "api-media-kit, api-gallery-kit, and api-booking-kit created successfully"
