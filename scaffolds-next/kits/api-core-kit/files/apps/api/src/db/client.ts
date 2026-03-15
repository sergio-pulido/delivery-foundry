import { env } from "@/config/env";

export type DatabaseClient = {
  connectionString: string;
};

export function createDbClient(): DatabaseClient {
  return {
    connectionString: env.DATABASE_URL,
  };
}

export const db = createDbClient();
