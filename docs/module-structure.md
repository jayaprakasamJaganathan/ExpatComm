# ExpatComm Module Structure

**Status:** R1 foundation standard  
**Architecture:** Modular monolith  
**Related documents:** [System architecture](./system-architecture.md), [Architecture decisions](./architecture-decisions.md), [Implementation backlog](./implementation-backlog.md)

## 1. Principle

ExpatComm is a modular monolith. It has one deployable application, but each business capability owns its domain types, application services, data access contracts, authorization rules, and tests.

The application must remain easy to split later without requiring that it be split now.

## 2. Target source layout

```text
src/
├── app/                         # Next.js routes and route-level composition only
│   ├── (auth)/                  # Sign in, registration, password recovery
│   ├── (member)/                # Authenticated member experience
│   ├── (moderation)/            # Moderator workspace and protected actions
│   ├── api/                     # Transport adapters; no business rules
│   ├── layout.tsx
│   └── page.tsx
├── modules/
│   ├── identity/                # Users, sessions, roles, profile preferences
│   ├── geography/               # Countries, cities, neighborhoods, locations
│   ├── directory/               # Businesses, services, categories, search
│   ├── content/                 # Guides, reviews, recommendations, translations
│   ├── saved-items/             # Private bookmarks and saved content
│   ├── moderation/              # Queues, decisions, reports, audit records
│   └── notifications/           # Notification preferences and delivery jobs
├── components/
│   ├── ui/                      # Generic accessible design-system components
│   ├── layout/                  # Header, navigation, responsive shell
│   └── content/                 # Cross-feature display components
├── lib/
│   ├── auth/                    # Session adapter and request context
│   ├── db/                      # Database client, migrations, transaction helpers
│   ├── i18n/                    # Locale detection and translation utilities
│   ├── observability/           # Logging, metrics, tracing, error reporting
│   ├── validation/              # Shared schema and input helpers
│   └── config.ts                # Validated environment configuration
└── styles/
```

The exact directory names may evolve as implementation clarifies the domain, but the ownership rules must remain stable.

## 3. Module contract

Each business module should use this internal shape when it has enough complexity to justify it:

```text
modules/<module>/
├── domain/                      # Entities, value objects, invariants
├── application/                 # Use cases and input/output contracts
├── infrastructure/              # PostgreSQL repositories and external adapters
├── presentation/                # Feature-specific view models and components
└── index.ts                     # Deliberate public module API
```

Small modules may begin with fewer folders, but their public API must still be explicit.

## 4. Dependency rules

1. `app/` composes use cases and renders screens. It does not contain domain rules.
2. `api/` validates transport input, creates request context, calls application services, and maps results to HTTP responses.
3. `presentation/` may call application contracts, but it must not query the database directly.
4. `domain/` must not import Next.js, React, PostgreSQL clients, or browser APIs.
5. `application/` may depend on domain types and repository interfaces, but not on concrete database clients.
6. `infrastructure/` implements interfaces defined by the module or shared infrastructure layer.
7. A module may consume another module only through its exported public API.
8. Shared code belongs in `components/` or `lib/` only when it has at least two legitimate consumers and no business ownership.
9. Server-only code must be marked and kept out of client bundles.
10. Cross-module writes must go through an application service or domain event, never through another module’s tables directly.

## 5. Production requirements for every module

Each production module must define:

- Input validation and authorization behavior.
- Its public application contracts.
- Persistence interfaces and transaction boundaries.
- Loading, empty, error, and access-denied states where it has UI.
- Unit tests for domain invariants and application use cases.
- Integration tests for persistence and authorization boundaries.
- Structured audit events for sensitive actions.
- Translation behavior where user content is displayed.
- Data retention and deletion behavior.

## 6. First implementation boundaries

The first implementation slice will create these modules in order:

1. `identity` — registration, sessions, roles, and profile preferences.
2. `geography` — Mexico City, pilot neighborhoods, and active location.
3. `directory` — approved services, categories, service areas, and search contracts.
4. `content` — recommendations and reviews with original-language preservation.
5. `saved-items` — private bookmarks.
6. `moderation` — approval, verification, reports, and audit records.

AI, marketplace, messaging, events, and groups remain separate future modules. They must not introduce dependencies into the first vertical slice before their product decisions are accepted.

## 7. Review gate

Before a module is considered ready for production use, review its imports, public API, authorization tests, transaction behavior, error states, accessibility behavior, observability, and documentation. A feature is not modular merely because its files are in a separate folder; its dependencies and ownership must also be explicit.
