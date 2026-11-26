# ExpatComm Project Status and Handoff

**Last updated:** 2026-11-25  
**Repository:** [github.com/jayaprakasamJaganathan/ExpatComm](https://github.com/jayaprakasamJaganathan/ExpatComm)  
**Branch:** `main`  
**Working tree:** clean at the last update

## Read this first in a new session

ExpatComm is a production-grade, mobile-first community directory and local knowledge platform for expats. The pilot is Mexico City, starting with Roma Norte, Roma Sur, Condesa, Juárez, Coyoacán, and Polanco. English and Spanish are the first supported languages.

The current implementation is in the foundation phase. The product baseline and architecture are documented, the Next.js application shell exists, identity persistence and authentication are implemented, and the PostgreSQL integration harness has been executed successfully. The next implementation increment is the authenticated profile shell.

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
- Disposable PostgreSQL Compose environment added and migration executed successfully.
- PostgreSQL integration tests added and executed successfully for identity persistence and session lifecycle.

## Current limitations

- The application still requires `DATABASE_URL` for local route execution.
- The disposable PostgreSQL test container is available through [compose.yaml](../compose.yaml); stop it with `docker compose down` when finished.
- Authentication routes are implemented, but they require a configured PostgreSQL database.
- The foundation page is not the final product UI; the approved visual direction is represented by [Home V2](./mockups/index.html).
- Provider evidence checklist, production vendors, retention periods, consent wording, and operational escalation procedures remain open before the controlled pilot.

## Next implementation sequence

1. Add account recovery and email verification contracts.
2. Add server-side authentication context and protected-route helpers to the member route group.
3. Build the responsive authenticated shell and profile screens.
4. Start the Geography module with Mexico City and the six approved pilot neighborhoods.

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
which applies migrations before running the integration suite.

Do not use an in-memory repository for production routes. In-memory adapters are permitted only in isolated unit tests.

## Testing status

The fast suite has 4 test files and 11 passing tests covering registration rules, authentication behavior, session lifecycle, and scrypt password hashing. The PostgreSQL integration suite has 1 test file and 3 passing tests covering identity persistence, duplicate handling, and session lifecycle. Every increment must add tests with the implementation. The required test layers are:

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
