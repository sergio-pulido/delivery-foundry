import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default({{defaultPortApi}}),
  DATABASE_URL: z.string().min(1).default("postgresql://postgres:postgres@localhost:5432/{{projectName}}"),
  SESSION_COOKIE_NAME: z.string().min(1).default("{{projectName}}_session")
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  SESSION_COOKIE_NAME: process.env.SESSION_COOKIE_NAME
});
