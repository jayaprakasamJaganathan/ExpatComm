# ExpatComm System Architecture

**Status:** Draft architecture baseline  
**Product:** ExpatComm  
**Pilot:** Mexico City  
**Languages:** English and Spanish  
**Related documents:** [Project overview](./project-overview.md), [Product requirements](../requirements.md), [Product roadmap](./product-roadmap.md), [Personas and user journeys](./personas-and-user-journeys.md)

## 1. Architecture objective

ExpatComm needs a secure, location-aware, content-rich application that can begin as a focused Mexico City pilot and grow to additional cities and countries without rewriting its core data model.

The architecture should support the approved MVP journey:

```text
Register
  → Select location and language
  → Search for a local service
  → View approved listing and reviews
  → Contact provider through an authorized method
  → Submit review or recommendation
  → Moderator approves or rejects content
```

The initial architecture is a modular monolith. Domain boundaries are explicit inside one deployable application so the product remains simple to operate while preserving a path for later extraction if real scale requires it.

## 2. Architecture principles

- PostgreSQL is the primary system of record.
- Authorization is enforced before content is returned, indexed, attached, or shared.
- Geography is a first-class data concern, not a presentation-only filter.
- Original content is preserved when translations or derived content are created.
- Human moderation controls publication of businesses, reviews, and recommendations.
- Conventional search remains useful without AI.
- The MVP does not depend on AI, payments, direct messaging, or native applications.
- Background work is asynchronous and retryable.
- Every important state change is auditable.
- The web application is responsive and installable as a PWA.

## 3. High-level system

```mermaid
flowchart LR
  Member[Member browser / PWA]
  Provider[Provider browser / PWA]
  Moderator[Moderator browser]
  Web[Next.js web application]
  Auth[Authentication and session module]
  Domains[Domain modules]
  DB[(PostgreSQL + PostGIS)]
  Files[(Object storage)]
  Jobs[PostgreSQL-backed job processing]
  Email[Email delivery]
  Observability[Logs, metrics, traces]

  Member --> Web
  Provider --> Web
  Moderator --> Web
  Web --> Auth
  Web --> Domains
  Domains --> DB
  Domains --> Files
  Domains --> Jobs
  Auth --> Email
  Web --> Observability
  Jobs --> Observability
```

## 4. Logical application layers

### Presentation layer

Next.js App Router pages, layouts, server actions or route handlers, accessible components, responsive styling, and PWA behavior.

The presentation layer may format data and collect input, but it must not define authorization rules independently from the domain and policy layers.

### Application layer

Use-case services coordinate requests such as:

- Register member
- Set active location
- Search eligible content
- Submit business listing
- Claim listing
- Submit review or recommendation
- Moderate content
- Manage provider listing
- Save content
- Report content

Application services validate input, load authorization context, call domain rules, and commit changes.

### Domain layer

Domain modules own business rules, state transitions, and data access contracts. The initial modules are:

- Identity and profiles
- Geography
- Content and visibility
- Business directory
- Reviews and recommendations
- Search
- Translation
- Moderation
- Notifications
- Administration

Marketplace, groups, events, and AI will be added as bounded modules after the MVP without weakening the existing visibility model.

### Infrastructure layer

Infrastructure adapters handle PostgreSQL, PostGIS, object storage, email, background jobs, logging, metrics, and deployment concerns. Domain modules should not depend directly on provider-specific SDKs where an adapter is practical.

## 5. Deployment shape

The initial production deployment should use:

- One Next.js application deployment.
- One managed PostgreSQL instance with PostGIS enabled.
- Object storage for approved attachments and media.
- A separate worker process or scheduled worker for asynchronous jobs.
- Managed email delivery.
- Centralized logs and error monitoring.
- Automated database backups.

The application should be packaged as a standalone Docker build so hosting can change without changing product code.

## 6. Request and content flow

### Member read flow

1. The request reaches the Next.js route or page.
2. The session is resolved.
3. The active location and user roles are loaded.
4. The application service validates the request.
5. The policy layer determines visible content.
6. The repository performs a scoped query.
7. The response is shaped for the screen.
8. Audit or analytics events are recorded when required.

### Provider submission flow

1. The provider submits or edits a listing.
2. Input and contact permissions are validated.
3. The listing enters a pending state.
4. A moderation task is created.
5. A moderator approves, rejects, suspends, or requests changes.
6. Search eligibility and visibility are updated transactionally.
7. The provider receives an appropriate notification.

### Review or recommendation flow

1. A registered member submits content.
2. The system records the author, location, source, permission declaration, and original language.
3. The content remains pending until the configured workflow approves it.
4. The moderator decision is recorded in the audit log.
5. Approved content becomes eligible for feed, search, and detail pages.

## 7. Search architecture for the MVP

The MVP should use PostgreSQL search capabilities:

- Full-text search for titles and descriptions.
- `pg_trgm` for tolerant matching and names.
- PostGIS for distance and location filtering.
- Explicit visibility predicates for approval, deletion, suspension, and membership.

Search results must not rely on a separately indexed copy that can outlive authorization changes. If a separate search index is introduced later, every query must apply an authorization filter and deletion workflow.

Semantic search and AI retrieval are later phases. They must reuse the same content eligibility policy.

## 8. Background jobs

The initial job system should support:

- Email delivery.
- Translation requests when enabled.
- Search maintenance.
- Cache invalidation.
- Notification delivery.
- Data export or deletion processing.

Each job must have an idempotency key, retry policy, failure state, and operational visibility. A failed job must not publish unapproved content.

## 9. Security boundaries

The system must protect:

- Authentication credentials and sessions.
- Private profile data.
- Provider contact information.
- Pending moderation content.
- Private future group content.
- Uploaded files.
- Audit records.

Authorization must be applied to page loaders, API handlers, database queries, attachment downloads, search, notifications, and future AI retrieval. Hiding a link or component is not an authorization control.

## 10. Observability

The system should produce structured logs and metrics for:

- Authentication failures.
- Authorization denials.
- Search latency and zero-result queries.
- Listing and review submission outcomes.
- Moderation queue age.
- Background job retries and failures.
- Email delivery failures.
- Database health and migration status.
- API errors by route and status.

Logs must avoid unnecessary personal contact data, private content, credentials, and full submitted documents.

## 11. Scaling path

The architecture can scale in this order:

1. Add indexes, caching, pagination, and read query optimization.
2. Move background jobs to dedicated workers.
3. Add a search index only when PostgreSQL search is insufficient.
4. Separate media processing or notification workers.
5. Extract a domain service only when ownership, load, and deployment independence justify it.

Microservices are not an initial requirement.

## 12. Architecture review checklist

- Does every content read have an explicit visibility rule?
- Can a moderator action update all discovery surfaces consistently?
- Can a provider edit a listing without bypassing review?
- Can the system support a second city without changing the schema design?
- Can content be translated without losing the original?
- Can the application operate when AI is unavailable?
- Can deleted or suspended content disappear from search and notifications?
- Can database and object-storage data be restored?
- Are role-restricted screens protected server-side?

## 13. Decisions still open

- Authentication provider and session implementation.
- Hosting and managed PostgreSQL provider.
- Object-storage provider.
- Email delivery provider.
- Initial observability provider.
- Exact job runner implementation.
- Mexico City seed neighborhoods and location dataset source.
- Provider verification evidence and contact exposure policy.

## 14. Review conclusion

This architecture supports the approved mobile-first MVP without introducing AI or microservices as hidden dependencies. The next technical document should define the domain entities, state transitions, and visibility fields in detail before API endpoints are finalized.
