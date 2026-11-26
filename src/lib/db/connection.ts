import postgres from "postgres";
import { z } from "zod";

const databaseEnvironment = z.object({
  DATABASE_URL: z.string().min(1),
});

export function createDatabaseClient(databaseUrl = process.env.DATABASE_URL) {
  const config = databaseEnvironment.parse({ DATABASE_URL: databaseUrl });

  return postgres(config.DATABASE_URL, {
    max: 10,
    connect_timeout: 10,
    idle_timeout: 20,
    prepare: false,
  });
}
