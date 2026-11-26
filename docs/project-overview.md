# ExpatComm Project Overview

**Pilot:** Mexico City  
**Languages:** English and Spanish  
**Product form:** Mobile-first responsive web application and installable PWA

## Project

ExpatComm is a location-based platform for people living abroad. It brings together trusted local business listings, community reviews and recommendations, practical guides, local discussions, events, and later marketplace features.

The first release helps a registered member in Mexico City find a local service, understand the listing in English or Spanish, contact the provider through an authorized method, and contribute a review or recommendation that passes moderation.

The product is designed for mobile use first. Desktop provides more space for search, content comparison, provider management, moderation, and administration.

## Delivery phases

1. **Product and UX baseline** — requirements, personas, journeys, navigation, mockups, content rules, and open decisions.
2. **Technical foundation** — repository, application shell, authentication, profiles, locations, roles, database migrations, seed data, and authorization.
3. **MVP vertical slice** — directory, business self-service, reviews, recommendations, search, filters, contact permissions, translation basics, and moderation.
4. **Mexico City pilot** — real seed content, community ambassadors, moderation operations, analytics, monitoring, backups, accessibility, and legal review.
5. **Community expansion** — groups, events, notifications, richer feed, and knowledge hub workflows.
6. **Advanced platform** — AI search and extraction, semantic retrieval, cached translation, marketplace workflows, and expansion beyond Mexico City.

AI, payments, direct messaging, native mobile applications, and additional-country expansion are excluded from the MVP.

## Technology baseline

| Area | Technology or approach |
| --- | --- |
| Application | Next.js App Router and React |
| Language | TypeScript |
| Workspace | pnpm monorepo |
| Forms and validation | React Hook Form and Zod |
| Client data | TanStack Query where needed |
| Backend | Next.js Route Handlers in a modular monolith |
| Database | PostgreSQL |
| Geographic data | PostGIS |
| Keyword search | PostgreSQL full-text search and `pg_trgm` |
| Semantic search | PostgreSQL `pgvector`, later phase |
| Background work | PostgreSQL-backed job processing |
| Deployment | Self-hostable standalone Docker build |
| Mobile strategy | Responsive PWA before native apps |

## Architecture principles

- Keep one modular application with clear domain boundaries.
- Treat PostgreSQL as the primary system of record.
- Enforce authorization for every protected content path.
- Keep private content out of search indexes, previews, attachments, and future AI context.
- Preserve original content alongside translations.
- Require human review for business publication and submitted content.
- Keep conventional search useful without AI.
- Design for English and Spanish without hard-coding country-specific assumptions.

## Initial product modules

- Identity and profiles
- Geography and active location
- Home feed
- Business directory
- Reviews and recommendations
- Unified search
- Translation basics
- Saved content
- Notifications
- Moderation
- Provider self-service
- Administration

## First success measure

The MVP is successful when a registered Mexico City member can discover a relevant approved service, understand its trust and language information, contact it through an authorized method, and contribute useful content that moderators can safely review and publish.

## Related documents

- [Product requirements](../requirements.md)
- [Documentation index](./README.md)
- [Product roadmap](./product-roadmap.md)
- [Personas and user journeys](./personas-and-user-journeys.md)
- [UX and screen specification](./ux-and-screen-specification.md)
- [System architecture](./system-architecture.md)
- [Domain and data model](./domain-and-data-model.md)
- [Security and authorization](./security-and-authorization.md)
- [API specification](./api-specification.md)
- [Testing strategy](./testing-strategy.md)
- [Deployment and operations](./deployment-and-operations.md)
- [MVP page mockups](./mockups/index.html)
