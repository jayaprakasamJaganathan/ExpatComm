import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const migrationsDirectory = join(root, "src/lib/db/migrations");
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run migrations.");
}

const sql = postgres(databaseUrl, { max: 1, prepare: false });

try {
  await sql.begin(async (transaction) => {
    await transaction`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version text PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `;

    const files = (await readdir(migrationsDirectory))
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const version = file.replace(/\.sql$/, "");
      const applied = await transaction`
        SELECT version FROM schema_migrations WHERE version = ${version}
      `;

      if (applied.length > 0) {
        continue;
      }

      const migration = await readFile(join(migrationsDirectory, file), "utf8");
      await transaction.unsafe(migration);
      await transaction`INSERT INTO schema_migrations (version) VALUES (${version})`;
      console.log(`Applied migration ${version}`);
    }
  });
} finally {
  await sql.end();
}
