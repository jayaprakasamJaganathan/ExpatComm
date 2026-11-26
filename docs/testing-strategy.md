# ExpatComm Testing Strategy

**Status:** Active testing baseline
**Pilot:** Mexico City  
**Related documents:** [Product requirements](../requirements.md), [System architecture](./system-architecture.md), [Security and authorization](./security-and-authorization.md), [API specification](./api-specification.md)

## 1. Testing objective

Testing must prove that ExpatComm is useful, accessible, multilingual, location-aware, and secure. The highest priority is preventing unauthorized content exposure while validating the complete MVP journey.

The current unit and application test runner is **Vitest**. Tests run with `corepack pnpm test`. The suite currently covers identity registration rules and password hashing; each new module must add tests at the same layer before its production boundary is exposed. Database integration tests run separately with `corepack pnpm test:integration` against a disposable PostgreSQL instance and must not silently fall back to in-memory behavior. The integration command requires `TEST_DATABASE_URL`, applies migrations first, and fails when the database is unavailable.

## 2. Test layers

### Unit tests

Test pure rules and transformations:

- Publication state transitions.
- Visibility and authorization policies.
- Location scope matching.
- Rating and review validation.
- Contact permission decisions.
- Translation invalidation.
- Pagination and filtering.
- Error mapping.

### Integration tests

Test domain services with a real or test PostgreSQL database:

- Migrations and seed data.
- Account and role behavior.
- Business submission and provider claims.
- Review and recommendation workflows.
- Moderation decisions.
- Search filters and publication state.
- Location queries.
- Notification creation.
- Attachment authorization.

### API tests

Test every API contract for:

- Valid request and response shape.
- Authentication requirement.
- Role and scope authorization.
- Validation errors.
- Safe not-found behavior.
- Conflicting state transitions.
- Pagination.
- Rate limits.

### Browser and end-to-end tests

Test the journeys a user performs in the application:

- Register and select location.
- Search for a service.
- Open an approved listing.
- View reviews and recommendations.
- Contact through an authorized method.
- Submit a review or recommendation.
- Provider claims and edits a listing.
- Moderator approves or rejects content.
- Member saves and reports content.
- Member changes active location.

### Accessibility tests

Test keyboard navigation, focus management, labels, error association, contrast, responsive layouts, and screen-reader announcements for every MVP screen.

### Security tests

Test cross-account access, role escalation, private URLs, contact exposure, search leakage, notification leakage, attachment access, session expiry, rate limits, and moderation scope.

## 3. Critical release scenarios

| Scenario | Expected result |
| --- | --- |
| Anonymous user opens a protected business URL | Authentication is required and protected fields are not returned. |
| Member accesses another member’s draft | Access is denied. |
| Provider edits another provider’s listing | Access is denied. |
| Provider changes a sensitive contact field | Change enters the required review state. |
| Unapproved listing is searched | Listing is excluded. |
| Suspended listing is opened from an old link | Content is unavailable and restricted fields are not returned. |
| Member submits a review | Review is pending until the configured workflow approves it. |
| Moderator approves content | Content becomes visible consistently across detail, search, feed, and notifications. |
| Moderator outside scope opens a queue item | Access is denied. |
| Contact permission is revoked | Contact is removed from future authorized responses. |
| Deleted content is searched | Content is not returned. |
| Unauthorized attachment URL is opened | Access is denied. |
| English query searches Spanish content | Eligible relevant result can be returned. |
| Spanish query searches English content | Eligible relevant result can be returned. |
| Database migration runs on an empty database | Schema and seed setup complete successfully. |

## 4. Test data

Create deterministic test data for:

- Mexico City and selected pilot neighborhoods.
- English and Spanish listings and content.
- Member, provider, moderator, and administrator accounts.
- Approved, pending, rejected, suspended, archived, and deleted content.
- Public, registered-only, owner-only, and moderator-only fields.
- Reviews, recommendations, reports, claims, and attachments.

Test data must not contain real personal contact information.

## 5. Test environments

- Local: fast unit, integration, and browser tests.
- CI: clean database, migrations, linting, type checks, unit, integration, and focused end-to-end tests.
- Staging: production-like services, seed data, external email sandbox, and accessibility verification.
- Pilot: monitoring enabled, real operational policies, and controlled test accounts.

The local database schema is applied with `corepack pnpm db:migrate` after `DATABASE_URL` is configured. The migration runner records applied versions and executes each migration in a transaction.

For local integration tests, start the database from [compose.yaml](../compose.yaml), set `TEST_DATABASE_URL`, and run `corepack pnpm test:integration`. Remove the disposable database with `docker compose down` after the run.

## 6. Quality gates

Before merging:

- Formatting and lint checks pass.
- Type checks pass.
- Relevant unit and integration tests pass.
- Changed API contracts are reviewed.
- Authorization tests cover new protected operations.

Before pilot release:

- Critical browser journeys pass on mobile and desktop.
- Security scenarios pass.
- Accessibility review is complete for changed screens.
- Migrations and restoration are tested.
- No unresolved critical or high-risk defects remain.

## 7. Test reporting

Record:

- Test command and environment.
- Commit or build identifier.
- Passed, failed, skipped, and flaky tests.
- Coverage for critical policy and domain rules.
- Known limitations.
- Release decision and approver.

Coverage percentage alone is not a release criterion. Authorization, state transitions, and critical user journeys require direct tests even when overall coverage is high.

## 8. Testing decisions still open

- Browser automation framework.
- Accessibility automation tooling.
- CI provider.
- Staging data refresh policy.
- Performance target values.
- Security testing provider or review process.

## 9. Review conclusion

The testing strategy treats authorization and state transitions as first-class behavior. It covers the MVP journey, provider self-service, reviews, recommendations, moderation, English and Spanish content, and the failure paths that could expose private information.
