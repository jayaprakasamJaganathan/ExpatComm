import { spawn } from "node:child_process";

const databaseUrl = process.env.TEST_DATABASE_URL;

if (!databaseUrl) {
  console.error(
    "TEST_DATABASE_URL is required. Start PostgreSQL and set TEST_DATABASE_URL before running integration tests.",
  );
  process.exit(1);
}

await run("node", ["scripts/migrate.mjs"], { DATABASE_URL: databaseUrl });
await run("corepack", ["pnpm", "exec", "vitest", "run", "--config", "vitest.integration.config.mts"], {
  TEST_DATABASE_URL: databaseUrl,
});

function run(command, args, environment) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      env: { ...process.env, ...environment },
    });

    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} exited with ${signal ?? `code ${code}`}`));
    });
  });
}
