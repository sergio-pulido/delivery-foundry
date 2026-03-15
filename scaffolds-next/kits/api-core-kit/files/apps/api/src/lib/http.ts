import { Hono } from "hono";
import { AppError } from "@/lib/errors";

export function createApp() {
  const app = new Hono();

  app.onError((error, c) => {
    if (error instanceof AppError) {
      return c.json(
        {
          ok: false,
          error: {
            code: error.code,
            message: error.message,
          },
        },
        error.statusCode,
      );
    }

    return c.json(
      {
        ok: false,
        error: {
          code: "UNEXPECTED_ERROR",
          message: "Unexpected server error",
        },
      },
      500,
    );
  });

  return app;
}
