import { app } from "@/app";
import { env } from "@/config/env";

console.log(`API service listening on :${env.PORT}`);

export default {
  port: env.PORT,
  fetch: app.fetch,
};
