# ExpatComm

ExpatComm is a mobile-first community directory and local knowledge platform for people living abroad. The first pilot is Mexico City with English and Spanish support.

## Start here

- [Product requirements](./requirements.md)
- [Documentation index](./docs/README.md)
- [Implementation backlog](./docs/implementation-backlog.md)
- [Interactive Home V2 mockup](./docs/mockups/index.html)

## Local development

```bash
corepack pnpm install
corepack pnpm dev
```

For local database work, copy `.env.example` to `.env.local`, set `DATABASE_URL`, and apply migrations:

```bash
corepack pnpm db:migrate
```

For PostgreSQL integration tests, start the disposable local database and run the
separate integration suite:

```bash
docker compose up -d postgres
TEST_DATABASE_URL=postgres://expatcomm:change-me@localhost:5432/expatcomm corepack pnpm test:integration
```

The integration command requires `TEST_DATABASE_URL`; it fails clearly when no
database is configured rather than silently skipping database coverage. The
Compose database is disposable; remove it with `docker compose down` when the
test run is complete.

The application foundation uses Next.js App Router, React, and TypeScript. Authentication routes and the remaining domain modules are added in the R1 implementation sequence.
