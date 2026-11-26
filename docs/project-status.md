# ExpatComm Project Status and Handoff

**Last updated:** 2026-11-25  
**Repository:** [github.com/jayaprakasamJaganathan/ExpatComm](https://github.com/jayaprakasamJaganathan/ExpatComm)  
**Branch:** `main`  
**Working tree:** clean at the last update

## Read this first in a new session

ExpatComm is a production-grade, mobile-first community directory and local knowledge platform for expats. The pilot is Mexico City, starting with Roma Norte, Roma Sur, Condesa, Juárez, Coyoacán, and Polanco. English and Spanish are the first supported languages.

The current implementation is in the foundation phase. The product baseline and architecture are documented, the Next.js application shell exists, and the identity persistence and authentication boundary increments are complete. The next implementation increment is database-backed integration testing and the authenticated profile shell.

## Completed

### Product and architecture

- Product requirements and MVP boundaries documented.
- Roadmap and implementation backlog documented.
- Personas, user journeys, UX screen specification, and Home V2 mockup completed.
- Product decisions recorded for neighborhoods, authentication, provider verification, contact visibility, moderation target, pilot metrics, and legal review gate.
- Modular monolith boundaries and dependency rules documented.
- Security, API, data model, testing, and operations baselines documented.

### Application foundation

- Next.js App Router, React, TypeScript, Tailwind, ESLint, and pnpm workspace configured.
- Branded foundation page created.
- Zod boundary validation configured.
- Vitest unit/application test runner configured.
- PostgreSQL client and migration runner added.
- Identity schema migration added for accounts, profiles, roles, and sessions.
- PostgreSQL account repository added behind the `AccountRepository` interface.
- Registration use case added with email normalization, password validation, duplicate handling, and role assignment.
- Scrypt password hashing added with malformed-hash rejection.
- Session token generation, SHA-256 token hashing, expiry, resolution, and revocation added.
- Registration, sign-in, sign-out, and `/me` API routes added with HTTP-only cookies and public identity responses.

## Current limitations

- No local PostgreSQL database is configured yet; `DATABASE_URL` is still required.
- The migration has not been executed against a real database in this environment.
- Authentication routes are implemented, but they require a configured PostgreSQL database.
- PostgreSQL integration tests are implemented, but cannot run until Docker/PostgreSQL is installed and available.
- The foundation page is not the final product UI; the approved visual direction is represented by [Home V2](./mockups/index.html).
- Provider evidence checklist, production vendors, retention periods, consent wording, and operational escalation procedures remain open before the controlled pilot.

## Next implementation sequence

1. Install or provision a disposable PostgreSQL test environment and run migrations in CI.
2. Run the PostgreSQL integration tests for identity persistence and session lifecycle.
3. Add account recovery and email verification contracts.
4. Add server-side authentication context and protected-route helpers to the member route group.
5. Build the responsive authenticated shell and profile screens.
6. Start the Geography module with Mexico City and the six approved pilot neighborhoods.

## How to verify the repository

```bash
corepack pnpm install
corepack pnpm test
corepack pnpm lint
corepack pnpm build
```

For database work:

```bash
cp .env.example .env.local
# Set DATABASE_URL in .env.local
corepack pnpm db:migrate
```

For local integration testing, use [compose.yaml](../compose.yaml) and set
`TEST_DATABASE_URL`. The repository provides `corepack pnpm test:integration`,
which applies migrations before running the integration suite. This command was
not executed in the current environment because Docker and `psql` are not
installed.

Do not use an in-memory repository for production routes. In-memory adapters are permitted only in isolated unit tests.

## Testing status

The fast suite has 4 test files and 11 passing tests covering registration rules, authentication behavior, session lifecycle, and scrypt password hashing. The repository now also contains a separate PostgreSQL integration suite that requires an external database. Every increment must add tests with the implementation. The required test layers are:

- Unit tests for domain invariants and application use cases.
- PostgreSQL integration tests for migrations, repositories, transactions, and authorization boundaries.
- API tests for request validation, authentication, authorization, safe errors, and response shape.
- Browser tests for the critical member and moderator journeys.
- Accessibility and security checks before pilot release.

## Architecture rules to preserve

- Keep the application as a modular monolith with explicit module APIs.
- Keep Next.js route files thin; business rules belong in application and domain modules.
- Keep database access in infrastructure adapters.
- Do not import React, Next.js, or PostgreSQL clients into domain code.
- Enforce authorization on the server and at data retrieval boundaries.
- Keep listing approval separate from provider verification.
- Preserve original content beside translations.
- Keep reviews separate from recommendations.
- Keep AI, payments, direct messaging, groups, events, and additional cities outside the MVP critical path.
- Review code twice before committing: security/correctness first, architecture/testability second.
- Update this file and the affected documentation in the same change as implementation work.

## Recent commits

| Commit | Change |
| --- | --- |
| `32fc18b` | Add session lifecycle and authentication routes |
| `826a89e` | Add PostgreSQL identity persistence and migrations |
| `209ddb9` | Add tested identity registration core |
| `898d6b5` | Define modular application boundaries |
| `2833d94` | Scaffold Next.js application foundation |
| `6ee3397` | Record approved MVP decisions |

## Primary documents

- [Product requirements](../requirements.md)
- [Product roadmap](./product-roadmap.md)
- [Implementation backlog](./implementation-backlog.md)
- [Product decisions](./product-decisions.md)
- [Module structure](./module-structure.md)
- [Testing strategy](./testing-strategy.md)
- [System architecture](./system-architecture.md)
- [Home V2 mockup](./mockups/index.html)
