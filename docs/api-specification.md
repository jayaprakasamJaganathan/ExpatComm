# ExpatComm API Specification

**Status:** Draft API baseline  
**Version:** v1  
**Related documents:** [System architecture](./system-architecture.md), [Domain and data model](./domain-and-data-model.md), [Security and authorization](./security-and-authorization.md)

## 1. API objective

The API provides stable, authorization-aware operations for the ExpatComm web and PWA clients. It should expose user journeys and domain actions rather than database tables.

The initial API is internal to the Next.js application, but its contracts should be versioned and documented as if another client could use them later.

## 2. API principles

- Use resource-oriented URLs with explicit action endpoints where a state transition is involved.
- Require authentication for registered-only content.
- Apply authorization before querying or serializing protected fields.
- Return only fields the caller may see.
- Validate all inputs at the boundary.
- Use cursor pagination for feeds and result lists where practical.
- Return stable error codes for client behavior.
- Record request identifiers for support and observability.
- Avoid exposing database implementation details.

## 3. Conventions

Base path:

```text
/api/v1
```

Every response should include or be traceable to a request ID. Dates use ISO 8601 UTC. Localized display values should include the language or locale used to produce them.

Pagination response shape:

```json
{
  "items": [],
  "nextCursor": "opaque-token-or-null"
}
```

## 4. Authentication and account endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| POST | `/auth/register` | Create an account | Anonymous |
| POST | `/auth/sign-in` | Create a session | Anonymous |
| POST | `/auth/sign-out` | Revoke current session | Member |
| POST | `/auth/recover` | Start account recovery | Anonymous |
| GET | `/me` | Return authorized current-user profile | Member |
| PATCH | `/me` | Update editable profile fields | Member |
| DELETE | `/me` | Request account deletion | Member |
| GET | `/me/notifications` | List authorized notifications | Member |
| POST | `/me/notifications/read` | Mark notifications read | Member |

## 5. Location endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/locations` | Search or browse supported locations | Member |
| GET | `/locations/{id}` | Read an eligible location | Member |
| GET | `/me/active-location` | Read current active location | Member |
| PUT | `/me/active-location` | Change active browsing location | Member |

Changing active location must not modify home country or residence country.

## 6. Directory endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/businesses` | Search eligible businesses | Member |
| GET | `/businesses/{id}` | Read an authorized listing | Member |
| POST | `/businesses` | Submit a new listing | Member or Provider |
| PATCH | `/businesses/{id}` | Submit an eligible listing change | Owner or Provider |
| POST | `/businesses/{id}/claim` | Request listing ownership | Provider |
| GET | `/businesses/{id}/contact` | Return authorized contact methods | Member, policy-based |
| POST | `/businesses/{id}/report` | Report a listing | Member |
| POST | `/businesses/{id}/save` | Save a listing | Member |
| DELETE | `/businesses/{id}/save` | Remove saved listing | Member |

Business responses must omit restricted contact fields rather than returning them with a hidden flag.

## 7. Review and recommendation endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/businesses/{id}/reviews` | List eligible reviews | Member |
| POST | `/businesses/{id}/reviews` | Submit a review | Member |
| PATCH | `/reviews/{id}` | Edit an owned review | Author |
| DELETE | `/reviews/{id}` | Withdraw an owned review | Author or moderator |
| POST | `/reviews/{id}/report` | Report a review | Member |
| GET | `/recommendations` | List eligible recommendations | Member |
| POST | `/recommendations` | Submit a recommendation | Member |
| PATCH | `/recommendations/{id}` | Edit an owned pending recommendation | Author |
| DELETE | `/recommendations/{id}` | Withdraw an owned recommendation | Author or moderator |
| POST | `/recommendations/{id}/report` | Report a recommendation | Member |

Reviews and recommendations remain separate in the API even when the UI presents them together on a business detail page.

## 8. Search and content endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/search` | Search eligible content types | Member |
| GET | `/feed` | Return location-aware feed modules | Member |
| GET | `/content/{type}/{id}` | Read an eligible content item | Member |
| POST | `/content/{type}/{id}/translate` | Request eligible translation | Member |
| POST | `/content/{type}/{id}/save` | Save content | Member |
| DELETE | `/content/{type}/{id}/save` | Remove saved content | Member |
| POST | `/content/{type}/{id}/report` | Report content | Member |

Search parameters should include query, active location, category, content type, language, distance, approval state where permitted, cursor, and page size.

## 9. Provider endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/provider/listings` | List owned or claimed listings | Provider |
| GET | `/provider/claims` | List provider claims | Provider |
| GET | `/provider/listings/{id}/changes` | Read own listing change history | Provider |
| POST | `/provider/listings/{id}/respond` | Respond to eligible review or recommendation | Provider |

Provider responses must be moderated or rate-limited according to policy before becoming visible.

## 10. Moderation endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | `/moderation/queue` | List assigned pending work | Moderator |
| GET | `/moderation/items/{id}` | Read authorized review context | Moderator |
| POST | `/moderation/items/{id}/approve` | Approve content or claim | Moderator |
| POST | `/moderation/items/{id}/reject` | Reject content or claim | Moderator |
| POST | `/moderation/items/{id}/request-changes` | Request changes | Moderator |
| POST | `/moderation/items/{id}/suspend` | Suspend eligible content | Moderator |
| POST | `/moderation/reports/{id}/resolve` | Resolve a report | Moderator |
| GET | `/moderation/audit` | Read scoped audit records | Moderator or Administrator |

Every state transition must validate the current state to prevent conflicting decisions.

## 11. Query examples

Business search:

```text
GET /api/v1/businesses?q=electrician&locationId=...&language=en&distanceKm=5&cursor=...
```

Unified search:

```text
GET /api/v1/search?q=doctor&types=business,review,guide&locationId=...&language=es
```

Feed:

```text
GET /api/v1/feed?locationId=...&modules=businesses,recommendations,guides&cursor=...
```

## 12. Error format

```json
{
  "error": {
    "code": "AUTHORIZATION_REQUIRED",
    "message": "Sign in is required to view this content.",
    "requestId": "request-id"
  }
}
```

Initial error codes:

- `AUTHENTICATION_REQUIRED`
- `AUTHORIZATION_REQUIRED`
- `FORBIDDEN`
- `NOT_FOUND`
- `VALIDATION_FAILED`
- `CONFLICTING_STATE`
- `RATE_LIMITED`
- `CONTENT_PENDING_REVIEW`
- `CONTENT_SUSPENDED`
- `SERVICE_UNAVAILABLE`

Messages must not reveal whether a private or unauthorized resource exists when that information itself is sensitive.

## 13. Validation and state rules

- Validate IDs, language codes, location scope, category, rating, text length, contact permissions, and attachment metadata.
- Reject provider changes that bypass required review.
- Reject moderation actions that do not match the current state.
- Reject content creation for suspended accounts.
- Prevent duplicate review behavior according to the final review policy.
- Enforce cursor and page-size limits.

## 14. API review checklist

- Does every protected endpoint have a server-side policy?
- Does every endpoint return only visible fields?
- Can a suspended or deleted item still be reached through a direct URL?
- Are search, feed, notifications, and attachments consistent with detail-page authorization?
- Are provider changes and moderation transitions auditable?
- Are errors safe for unauthorized callers?
- Can the frontend implement every MVP screen without database-specific calls?

## 15. Decisions still open

- Session mechanism and CSRF strategy.
- Whether mutations use REST route handlers, server actions, or both.
- Exact pagination strategy for each resource.
- API validation and schema conventions beyond the current Zod boundary-validation standard.
- Rate-limit thresholds.
- Review uniqueness policy.
- Public versus registered route policy for landing and shared links.

## 16. Review conclusion

The API is organized around the approved journeys and state transitions. It keeps reviews, recommendations, provider self-service, and moderation explicit, while leaving future groups, events, marketplace, and AI endpoints outside the MVP contract.
