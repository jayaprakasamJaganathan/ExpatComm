# ExpatComm Architecture Decisions

**Status:** Baseline decisions  
**Related documents:** [System architecture](./system-architecture.md), [Domain and data model](./domain-and-data-model.md)

## ADR-001 — Use a modular monolith for the MVP

**Decision:** Build one deployable Next.js application with explicit domain modules.

**Reason:** The pilot needs clear boundaries and secure workflows without the operational cost of multiple services. A modular monolith is easier to develop, test, deploy, and recover with a small team.

**Consequence:** Modules must avoid direct access to one another’s internals. Extraction into a separate service remains possible later if scale and ownership justify it.

## ADR-002 — Use PostgreSQL as the primary system of record

**Decision:** Store identity references, geography, directory data, reviews, recommendations, moderation records, notifications, and operational state in PostgreSQL.

**Reason:** PostgreSQL can support relational data, transactions, full-text search, trigram matching, and geographic queries through PostGIS. It also keeps the initial operational footprint small.

**Consequence:** Schema design, indexes, migrations, backups, and query performance require careful ownership. A separate search engine is deferred until PostgreSQL is insufficient.

## ADR-003 — Use PostGIS for location intelligence

**Decision:** Represent locations and service areas with a country-flexible hierarchy and geographic data through PostGIS where appropriate.

**Reason:** ExpatComm is location-first. It needs Mexico City locality browsing, distance filtering, service areas, and a path to additional countries.

**Consequence:** Location data must be sourced, seeded, maintained, and tested. The model cannot assume that every country has the same administrative levels.

## ADR-004 — Use a responsive PWA before native applications

**Decision:** Build a responsive web application that can be installed as a PWA before creating native Android or iOS applications.

**Reason:** The initial product needs mobile usability and desktop access with one codebase. A PWA supports the pilot while reducing platform duplication.

**Consequence:** Offline behavior, install prompts, push notifications, and device-specific capabilities must be evaluated separately. Native apps remain a later decision based on pilot evidence.

## ADR-005 — Make registered-only content the default

**Decision:** Business details, reviews, recommendations, and guides are available to authenticated members by default. Public exposure requires an explicit policy.

**Reason:** The product handles community contributions and contact information. Registered access supports accountability and reduces accidental exposure.

**Consequence:** Search, direct links, previews, attachments, notifications, and sharing must all enforce the same authorization policy.

## ADR-006 — Require human moderation before publication

**Decision:** New businesses, reviews, recommendations, and other submitted content enter a review workflow before public member discovery.

**Reason:** Trust and data quality are core product requirements. Automated extraction or user submissions can contain incorrect, outdated, or unauthorized information.

**Consequence:** Moderation queues, review policies, audit records, and response targets are required for the pilot.

## ADR-007 — Keep AI outside the MVP critical path

**Decision:** The first release must work without AI. AI search, extraction, and assistant features are later phases.

**Reason:** Conventional search, moderation, permissions, and content quality must be proven before adding AI cost and retrieval risk.

**Consequence:** The content model must preserve original language, source, visibility, and version information so future AI can be added safely.

## ADR-008 — Preserve originals beside translations

**Decision:** Store original content and translated content as separate linked versions.

**Reason:** Members need to verify meaning, translations can be incorrect, and original content is required for correction and reprocessing.

**Consequence:** Source versions, translation states, invalidation, and language labels are part of the data and API design.

## ADR-009 — Keep reviews separate from recommendations

**Decision:** Model reviews and recommendations as separate content types.

**Reason:** A review expresses a member’s experience and rating. A recommendation may share useful contact or local knowledge without being a rating or completed transaction.

**Consequence:** The UI may display them together, but moderation, API behavior, and data retention can remain distinct.

## ADR-010 — Use PostgreSQL-backed background processing initially

**Decision:** Use a PostgreSQL-backed job mechanism for email, notifications, translation tasks, cache maintenance, and other asynchronous work.

**Reason:** It reduces infrastructure during the pilot and keeps job state close to the system of record.

**Consequence:** Jobs require idempotency, retries, dead-letter handling, monitoring, and a later migration path if volume justifies a dedicated queue.

## Review rule

An architecture decision may be changed when new evidence shows that it no longer supports product requirements, security, reliability, cost, or pilot learning. Changes must record the reason, impact, and affected documents.
