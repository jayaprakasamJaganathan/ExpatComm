# ExpatComm Implementation Backlog

**Status:** Phase R0 working backlog  
**Product:** ExpatComm  
**Pilot:** Mexico City, Mexico  
**Languages:** English and Spanish  
**Related documents:** [Product requirements](../requirements.md), [Product roadmap](./product-roadmap.md), [System architecture](./system-architecture.md)

## 1. Purpose

This backlog converts the approved product baseline into an implementation sequence. It deliberately starts with one complete member journey instead of building every planned product area at the same time.

The first vertical slice is:

> Register → choose Mexico City and language → search for a service → open an approved listing → save it → submit a recommendation → moderator reviews it.

Every item below must preserve the product rules for authorization, moderation, original content, translation, and location-aware discovery.

## 2. Delivery order

| Order | Epic | Outcome | Depends on |
| --- | --- | --- | --- |
| R1-E1 | Application foundation | A developer can run, migrate, seed, test, and build the application | None |
| R1-E2 | Identity and profile | A member can register, sign in, and manage profile and language | R1-E1 |
| R1-E3 | Geography and responsive shell | A member can select Mexico City and use the mobile-first navigation | R1-E1, R1-E2 |
| R1-E4 | Directory and search | A member can find eligible approved services by query and location | R1-E1, R1-E3 |
| R1-E5 | Listing detail and saved items | A member can understand, contact, save, and report a listing | R1-E4 |
| R1-E6 | Contributions and moderation | A member can recommend a service and a moderator can decide its publication state | R1-E2, R1-E4, R1-E5 |
| R1-E7 | Quality and pilot readiness | The vertical slice is safe and observable enough for controlled testing | R1-E1 through R1-E6 |

## 3. Epics and acceptance criteria

### R1-E1 — Application foundation

**Goal:** Establish a repeatable, secure application base.

- **R1-001 — Repository and workspace setup**
  - Create the TypeScript and Next.js application structure.
  - Add pnpm workspace conventions, environment examples, formatting, linting, and type checking.
  - Acceptance: a new developer can install dependencies and run the documented local commands.
- **R1-002 — Database and migrations**
  - Create the PostgreSQL connection, migration runner, and initial migration layout.
  - Acceptance: migrations run against an empty database and fail safely when configuration is invalid.
- **R1-003 — Seed and test data**
  - Add deterministic Mexico City locations, categories, users, listings, and review examples for development.
  - Acceptance: seed data can be reset and contains no real personal contact information.
- **R1-004 — Application health and error boundary**
  - Add health endpoint, structured application errors, request correlation, and user-safe error screens.
  - Acceptance: dependency failure returns a controlled response and does not expose secrets or stack traces.

### R1-E2 — Identity and profile

**Goal:** Enforce registered-member access and establish user context.

- **R1-010 — Registration and sign-in**
  - Implement email registration, password policy, session creation, sign-in, sign-out, and protected routes.
  - Acceptance: invalid credentials do not reveal whether an account exists; protected content redirects unauthenticated users.
- **R1-011 — Roles and authorization**
  - Implement member, provider, moderator, and administrator role checks at the server boundary.
  - Acceptance: hiding a UI control never substitutes for server-side authorization.
- **R1-012 — Profile and language preference**
  - Store display name, home country, residence country, preferred language, and privacy settings.
  - Acceptance: a member can change language and privacy settings without changing historical authored content.

### R1-E3 — Geography and responsive shell

**Goal:** Make location and navigation reliable on mobile and desktop.

- **R1-020 — Location model and Mexico City seed**
  - Store country, city, neighborhood, coordinates, and service-area relationships using the agreed geography model.
  - Acceptance: Mexico City and the initial pilot neighborhoods can be selected without requiring device location permission.
- **R1-021 — Active location context**
  - Add the active location to authenticated requests, search, home content, and contribution forms.
  - Acceptance: changing location updates eligible results and does not silently alter authored content.
- **R1-022 — Responsive application shell**
  - Implement header, desktop navigation, mobile bottom navigation, loading states, empty states, and error states.
  - Acceptance: the primary journey works at mobile and desktop breakpoints with keyboard navigation.

### R1-E4 — Directory and search

**Goal:** Deliver the first useful discovery experience.

- **R1-030 — Business and service records**
  - Store approved listing identity, category, service area, languages, status, provider claim state, and contact permissions.
  - Acceptance: member discovery returns only approved and non-suspended listings.
- **R1-031 — Directory browsing**
  - Add need-based categories, location filtering, language filtering, and pagination.
  - Acceptance: results show the location, distance or area, languages, status, and freshness where available.
- **R1-032 — Keyword search**
  - Implement PostgreSQL full-text search and `pg_trgm` fallback as described in the architecture baseline.
  - Acceptance: relevant English and Spanish terms can find eligible listings; deleted or suspended records disappear from results.
- **R1-033 — Search states**
  - Add loading, no-results, invalid-query, and unavailable-location states.
  - Acceptance: every state gives the user a useful next action.

### R1-E5 — Listing detail and saved items

**Goal:** Help a member make a confident decision about a local service.

- **R1-040 — Listing detail**
  - Show approved status, service area, languages, reviews, recommendations, contact options, updated time, translation state, save, and report actions.
  - Acceptance: the page never presents unapproved provider content as approved information.
- **R1-041 — Permission-aware contact**
  - Expose phone, WhatsApp, email, or website only when the listing’s contact policy permits it for the requesting member.
  - Acceptance: unauthorized contact data is absent from the server response, not merely hidden in the browser.
- **R1-042 — Saved items**
  - Add save, unsave, list, and empty-state behavior for listings and approved guides.
  - Acceptance: saved items are private to the member unless an explicit sharing feature is later approved.
- **R1-043 — Reports**
  - Allow members to report inaccurate, unsafe, or inappropriate listing content.
  - Acceptance: reports enter the moderator queue with an audit record and do not immediately publish or delete content.

### R1-E6 — Contributions and moderation

**Goal:** Create a trusted contribution loop.

- **R1-050 — Recommendation submission**
  - Accept a listing or service name, category, location, rating, narrative, language, and contact-permission confirmation.
  - Acceptance: a submission is private and pending until moderation decides its state.
- **R1-051 — Review and recommendation separation**
  - Keep member reviews and recommendations as separate domain records and presentation labels.
  - Acceptance: the system never merges them only because they refer to the same provider.
- **R1-052 — Moderator queue**
  - Show pending submissions and reports to authorized moderators with approve, reject, request changes, suspend, and audit actions.
  - Acceptance: every decision records actor, timestamp, reason, previous state, and new state.
- **R1-053 — Original content and translation display**
  - Preserve the original submission and show translated content with clear language labels.
  - Acceptance: translation failure leaves the original readable and never replaces it with invented text.

### R1-E7 — Quality and pilot readiness

**Goal:** Prove that the slice is safe to test with real pilot users.

- **R1-060 — Critical acceptance tests**
  - Automate registration, location selection, approved search, blocked unapproved search, detail, save, recommendation, and moderation scenarios.
  - Acceptance: tests run in CI against a disposable database.
- **R1-061 — Security and privacy verification**
  - Verify authorization, private contact fields, session invalidation, rate limits, input validation, and audit behavior.
  - Acceptance: no critical unauthorized access path remains open.
- **R1-062 — Accessibility and responsive review**
  - Test keyboard flow, focus order, labels, contrast, reduced motion, mobile layout, and desktop layout.
  - Acceptance: the critical journey can be completed without a pointer device.
- **R1-063 — Operational readiness**
  - Add logs, error monitoring, database backup procedure, migration procedure, and a small seeded pilot dataset.
  - Acceptance: the team can diagnose a failed request and restore a test database from backup instructions.

## 4. Requirements traceability

The first slice directly validates these requirement areas:

| Requirement area | Backlog coverage |
| --- | --- |
| Registration and user management | R1-010, R1-012 |
| Roles and access control | R1-011, R1-052, R1-061 |
| Business directory | R1-030, R1-031, R1-040 |
| Multilingual experience | R1-012, R1-032, R1-053 |
| Unified search | R1-031, R1-032, R1-033 |
| Trust, reputation, and moderation | R1-043, R1-050 through R1-053 |
| Administration and operations | R1-061 through R1-063 |

The following remain outside the first implementation slice: advanced AI, marketplace payments, direct messaging, private groups, events, and geographic expansion beyond Mexico City.

## 5. Definition of done

An item is complete only when:

1. The behavior is implemented at the server and interface boundaries.
2. Authorization and privacy behavior are tested.
3. Mobile and desktop states are reviewed.
4. Error, empty, loading, and unavailable states exist where relevant.
5. The appropriate automated test is present.
6. The related documentation is updated.
7. The change is committed with a focused message and the branch is clean.

## 6. Decision status

The product baseline decisions are recorded in the [product decision log](./product-decisions.md):

- The initial Mexico City neighborhoods are selected.
- Email and password authentication is selected for the pilot.
- Listing approval and provider verification are separate states.
- Contact methods are provider-controlled and member-authenticated.
- The pilot moderation target is 48 business hours.
- Initial pilot success metrics are defined.
- Legal, privacy, and community-policy review is a pre-pilot gate.

The exact provider evidence checklist, production vendors, retention periods, consent wording, and final operational procedures remain open. They should be resolved before the controlled pilot, while the technical foundation can proceed with synthetic data and provider-neutral adapters.
