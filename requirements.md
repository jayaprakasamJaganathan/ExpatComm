# ExpatComm Product Requirements

**Status:** Draft requirements baseline  
**Version:** 1.0  
**Product name:** ExpatComm  
**Initial pilot location:** Mexico City, Mexico  
**Initial languages:** English and Spanish  
**Primary form factor:** Responsive web application and installable Progressive Web App (PWA)

## 1. Product summary

ExpatComm is a location-based platform for people living outside their country of origin. It combines a trusted local services directory, expat community discussions, practical country and city knowledge, language assistance, and community marketplace features.

The product addresses a common problem: useful recommendations and practical advice are scattered across WhatsApp groups and other private channels. ExpatComm should make that knowledge searchable, structured, reusable, multilingual, and governed by clear privacy and trust rules.

The platform must work for any nationality living in any destination country. The first pilot concentrates on Mexico City so that the geography, content, moderation, and community launch model can be validated before expanding to additional locations.

## 2. Product goals

1. Help an expat find relevant, trustworthy local information quickly.
2. Make community knowledge reusable instead of burying it in message histories.
3. Connect people with local businesses, service providers, groups, and events.
4. Support cross-language communication without removing the original content.
5. Protect member privacy and prevent unauthorized disclosure of private information.
6. Provide useful conventional search and browsing even when AI is unavailable or over budget.
7. Establish a production-quality foundation that can expand to additional countries and communities.

## 3. Target users

### 3.1 Expat member

A person living in a country other than their country of origin who needs local services, advice, community connection, or language help.

### 3.2 Community contributor

A member who shares recommendations, questions, guides, events, marketplace items, or other local knowledge.

### 3.3 Business or service provider

A local provider who wants to publish or claim a listing, describe services and languages, receive recommendations, and respond to appropriate feedback.

### 3.4 Moderator

A trusted operator who reviews reports, approves business listings, handles abuse, and protects community standards.

### 3.5 Platform administrator

An operator responsible for users, locations, categories, system configuration, AI usage controls, integrations, and operational reporting.

## 4. Product principles

- **Location first:** Content is scoped to global, country, state or province, city, locality, or nearby areas. A user may change their active location without changing their profile.
- **Trust before reach:** Business and community content must have visible status, provenance, reporting, and moderation controls.
- **Privacy by default:** Contact details and private group content are visible only to authorized users and for authorized purposes.
- **Original content preserved:** Translations and AI-derived content must retain a link to the original and must not silently replace it.
- **AI as an assistant:** AI improves discovery and language support but must not invent local contacts, expose inaccessible content, or replace normal search.
- **Mobile first, desktop capable:** Primary journeys must be comfortable on phones while remaining useful on larger screens.
- **Modular monolith:** The initial implementation should keep domain boundaries clear without introducing the operational cost of microservices.

## 5. Geographic model

The system must support a hierarchy whose levels can vary by country:

`Global → Country → State/Province → City/Municipality → Locality → Nearby radius`

The system must support:

- Manual location selection during onboarding and later in the application.
- Optional location detection, subject to user permission.
- A user profile containing home country, country of residence, current locality, preferred language, and community interests.
- Content visibility inherited from broader relevant scopes. For example, a user in a locality should receive applicable locality, city, state, country, and global content.
- Nearby searches based on geographic distance.
- Location changes that update feed and search context without changing the user’s permanent profile data.

## 6. Functional requirements

### FR-01 — Registration and user management

The system shall allow a visitor to register, authenticate, sign out, recover access, and manage their profile.

The system shall support:

- Email-based authentication at minimum.
- A user profile with display name, home country, residence country, active location, preferred language, interests, and privacy settings.
- Profile editing and account deletion requests.
- Consent capture for terms, privacy, and location-related permissions.
- A clear distinction between active browsing location and personal origin or residence information.

### FR-02 — Roles and access control

The system shall support at least member, business provider, moderator, and administrator roles.

The system shall enforce permissions for:

- Registered-only content access.
- Private group membership and content.
- Business listing creation, claiming, editing, and approval.
- Moderation actions and audit records.
- Administrative configuration and user management.

Authorization must be checked in the application and at the database access boundary where supported by the selected database and hosting design.

### FR-03 — Personalized home and community feed

The home experience shall show a location-aware feed containing relevant community posts, recommendations, events, guides, and approved listings.

The feed shall support:

- Active location selection.
- Category and content-type filters.
- Relevance based on location, recency, interests, and trust signals.
- Pagination or incremental loading.
- Saving or bookmarking useful content.
- Reporting content.
- Sharing content through permitted channels, including WhatsApp sharing where appropriate.

### FR-04 — Community posts and discussions

Members shall be able to create, edit, view, react to, comment on, bookmark, report, and delete their own eligible posts.

Posts shall support:

- Location scope.
- Categories and tags.
- Text and permitted attachments.
- Comments and reactions.
- Moderation state and report status.
- Search indexing when the content is eligible for discovery.

Useful discussions may be promoted into reusable knowledge only through a controlled workflow that preserves source attribution and moderator or editorial review.

### FR-05 — Business directory

Registered members shall be able to search approved businesses and services. Anonymous visitors shall not receive full directory access.

Listings shall support, as applicable:

- Business name, description, category, address or service area, location, hours, languages spoken, contact method, website, and media.
- WhatsApp or other contact links when authorized by the business or member who submitted them.
- Verification, claim, approval, suspension, and removal states.
- Community recommendations and reviews.
- Reporting and moderation.
- Search by text, category, location, distance, language, and service availability.

Personal contact details shall be hidden unless the owner has authorized their display and the viewer has the required access.

### FR-06 — Public communities and private groups

The system shall support public communities discoverable by eligible members and private groups whose content is visible only to members.

Private group requirements:

- Membership approval or invitation rules.
- Access checks on every content retrieval path.
- No search, AI response, preview, or attachment URL may expose content to a non-member.
- Group reporting and moderation controls.

### FR-07 — Multilingual experience

The system shall separate interface language, user language preferences, original user-generated content, and translated content.

The system shall support:

- A multilingual interface architecture.
- On-demand translation with caching where practical.
- Display of the original alongside a translation.
- Translation correction or feedback.
- Language-aware search, including cases where the query and listing use different languages.
- Ready-to-use translated messages for common local interactions.

### FR-08 — Knowledge hub

The platform shall provide structured, searchable guides for topics such as immigration, taxation, banking, healthcare, schools, transport, housing, and local culture.

Each guide shall include:

- Geographic scope.
- Topic and author or source.
- Publication and review dates.
- Editorial or moderation status.
- Original language and available translations.
- A visible indication when information may be outdated or requires professional advice.

### FR-09 — Marketplace and events

The platform shall support community marketplace content such as homemade food, used goods, rentals, carpooling, moving-out sales, and community businesses.

The platform shall support events with location, time, organizer, description, visibility, and reporting controls.

Payment processing is outside the initial MVP.

### FR-10 — Unified search

The system shall provide one search experience across eligible businesses, posts, groups, guides, marketplace entries, and events.

Search shall support:

- Keyword search.
- Filters for location, category, language, content type, and verification or approval status.
- Geographic distance where relevant.
- Multilingual queries.
- Conventional search fallback when semantic or AI search is unavailable.

The initial technical direction is PostgreSQL full-text search and `pg_trgm`, combined with vector search through `pgvector` where appropriate.

### FR-11 — AI-assisted discovery and knowledge extraction

The system may use AI to:

- Extract candidate business information from user-submitted messages or content.
- Suggest categories, locations, and metadata.
- Translate eligible content.
- Retrieve and summarize authorized community knowledge.
- Generate practical language assistance and ready-to-send messages.

AI-generated data must remain reviewable before publication. AI must not:

- Invent businesses, phone numbers, reviews, or local recommendations.
- Retrieve private or unauthorized content.
- Bypass normal access controls.
- Present uncertain information as verified fact.

AI usage shall have request limits, usage accounting, budget guards, caching where suitable, and provider-independent adapters.

### FR-12 — Messaging and notifications

The initial product shall support in-app notifications for relevant moderation outcomes, group activity, comments, and important account events.

Direct messaging is a later capability unless required for a specific MVP journey. Any future messaging feature must define retention, reporting, blocking, privacy, and moderation requirements before implementation.

### FR-13 — Trust, reputation, and moderation

The platform shall provide:

- Business verification and claim workflows.
- Community reporting for posts, listings, reviews, users, groups, and marketplace content.
- Moderator queues and decisions.
- Content states such as pending, approved, rejected, suspended, archived, and deleted where applicable.
- Audit history for material moderation and administrative actions.
- Community reputation signals that cannot be used to expose private information.
- Review protections that prevent a vendor from deleting an unfavorable review solely because it is unfavorable.

### FR-14 — Administration

Administrators shall be able to manage:

- Users, roles, locations, categories, languages, and content.
- Business approval and verification states.
- Reports, moderation queues, and audit logs.
- AI provider configuration, limits, budgets, and usage records.
- Operational health, backups, and recovery procedures.

## 7. MVP scope

The first release should validate one complete vertical journey:

1. A user registers and selects a location.
2. The user sees a location-aware home experience.
3. The user searches for a local service or business.
4. The user opens an approved listing and sees only authorized contact information.
5. The user reads or submits a community recommendation.
6. A moderator can review and approve or reject submitted business content.
7. The user can use basic multilingual assistance.

The MVP must include the foundations needed for this journey:

- Authentication and profiles.
- Geography and location selection.
- Business directory with approval workflow.
- Basic community posts and reporting.
- Search and filters.
- Core moderation and authorization.
- Responsive application shell and PWA behavior.
- Seed data for the initial pilot locations.

The following are later phases unless required to complete the vertical journey:

- Full marketplace workflows.
- Private groups.
- Events and advanced notifications.
- AI extraction and conversational retrieval. AI is excluded from the MVP.
- Direct messaging.
- Payments.
- Native mobile applications.
- Expansion beyond the Mexico City pilot.

## 8. Non-functional requirements

### NFR-01 — Security and privacy

- Enforce authorization on every protected read and write path.
- Keep private group content and restricted contact details out of unauthorized search indexes, embeddings, previews, logs, and AI context.
- Protect uploaded files with authorization checks on download.
- Store secrets outside source control.
- Record material administrative and moderation actions.
- Provide account deletion and content deletion behavior consistent with applicable legal requirements.
- Obtain appropriate legal review for USA and Mexico privacy and compliance obligations before launch.

### NFR-02 — Reliability and recovery

- Use managed database backups or an equivalent documented backup process.
- Document database and object-storage restoration.
- Provide health checks and actionable operational logs.
- Ensure asynchronous jobs can be retried safely and do not duplicate published content.

### NFR-03 — Performance

- Prioritize fast initial rendering on mobile networks.
- Paginate feeds, search results, comments, and directory listings.
- Use caching for stable translations and suitable search results.
- Keep AI calls off the critical path when a conventional result is available.
- Define measured performance targets before production launch.

### NFR-04 — Accessibility

- Support keyboard navigation on desktop.
- Provide semantic labels and usable focus states.
- Maintain sufficient color contrast.
- Support screen readers for navigation, forms, search, filters, dialogs, and content actions.

### NFR-05 — Internationalization

- Store Unicode content safely.
- Avoid assumptions that geography, address formats, names, phone numbers, dates, or administrative levels match one country.
- Make language and locale behavior testable independently from content.

### NFR-06 — Maintainability

- Use a modular monolith with explicit domain modules.
- Keep migrations executable and versioned.
- Use typed API contracts and consistent error responses.
- Add automated checks for authorization, critical workflows, and release test cases.

## 9. Technical baseline

The requirements conversation proposes:

- TypeScript monorepo using pnpm workspaces.
- Next.js App Router and React.
- Next.js Route Handlers for the initial backend.
- React Hook Form and Zod for forms and validation.
- TanStack Query where client-side data management is needed.
- PostgreSQL as the primary system of record.
- PostGIS for geographic intelligence.
- `pgvector` for vector search.
- PostgreSQL full-text search and `pg_trgm` for keyword search.
- PostgreSQL-backed asynchronous jobs for the initial workload.
- Self-hostable standalone Docker deployment.

These are implementation decisions recorded by the system design conversation. They should be confirmed during technical setup before dependencies and infrastructure are committed.

## 10. Critical acceptance scenarios

The release is not acceptable unless these behaviors are verified:

| Scenario | Expected behavior |
| --- | --- |
| Anonymous user opens a business URL | Authentication is required before restricted content is shown. |
| Member opens a private group without membership | Access is denied. |
| AI is asked about inaccessible private content | No unauthorized information is disclosed. |
| Business is submitted but not approved | It is excluded from member search and public discovery. |
| Business contact permission is revoked | The contact is removed from accessible content. |
| Member changes active location | Feed and search context update. |
| Spanish query searches an English listing | Relevant eligible results can be retrieved. |
| Original content is edited | Stale translations and embeddings are invalidated or reprocessed. |
| AI budget or quota is exceeded | Conventional search remains available. |
| Deleted content is requested through AI | Deleted information is not returned. |
| Unauthorized member opens an attachment URL | Access is denied. |
| Vendor attempts to delete a negative review | The action is rejected unless it meets an independent moderation rule. |

## 11. Pilot launch

The initial community launch should prioritize Mexico City rather than attempting worldwide coverage immediately.

The pilot should:

- Recruit community ambassadors.
- Seed authorized and useful local directory listings.
- Establish moderation ownership and response expectations.
- Measure member activation, search success, useful listing discovery, contribution rate, content quality, report resolution, and repeat usage.
- Validate whether members prefer location-based feeds, directory search, community recommendations, or AI-assisted discovery.

## 12. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Low initial adoption | Launch with established local community ambassadors. |
| Empty directory | Seed useful authorized listings before launch. |
| AI cost growth | Use caching, request limits, usage ledger, and budget guards. |
| Incorrect translations | Preserve originals and support correction feedback. |
| Fake listings | Use moderation, claims, verification, and community reporting. |
| Private information exposure | Apply database authorization, secure storage, and retrieval controls. |
| Outdated information | Show review dates and provide reconfirmation and reporting workflows. |
| Multilingual moderation burden | Use translation assistance with human oversight. |
| Infrastructure failure | Use managed backups and documented redeployment and restoration. |
| Scope creep | Enforce the MVP boundaries in this document. |
| Legal and privacy non-compliance | Obtain USA and Mexico legal review before launch. |

## 13. Decisions still required

The following baseline decisions are now recorded in the [product decision log](docs/product-decisions.md):

- ExpatComm is the selected product name.
- Mexico City is the first pilot city, with Roma Norte, Roma Sur, Condesa, Juárez, Coyoacán, and Polanco as the initial neighborhoods.
- Email and password authentication is sufficient for the pilot.
- English and Spanish are the supported interface languages for the first release.
- Reviews and recommendations are both included in the first public release.
- Provider self-service is included in the pilot through a reviewed workflow.
- Listing approval and provider verification are separate states.
- Contact methods are provider-controlled and visible only to authenticated members when enabled.
- The moderation target is 48 business hours during the controlled pilot.
- Initial pilot metrics are activation, successful search, listing contact intent, contribution rate, report rate, and 30-day retention.
- Legal, privacy, and community-policy review is required before pilot invitations.

The following remain open and must be resolved before the controlled pilot or production launch:

- Exact provider verification evidence checklist and moderator training procedure.
- Authentication email delivery provider.
- Production hosting, database, object storage, and observability providers.
- Exact legal basis, retention periods, consent language, and privacy policy wording.
- Concrete performance, availability, backup, and recovery targets.
- Additional pilot cities after Mexico City.
- AI provider, model policy, data handling policy, and monthly budget; AI is excluded from the MVP.
- Direct messaging remains excluded from the MVP.
- Final monetization approach; payment processing is excluded from the MVP.

## 14. Traceability and review notes

This document consolidates the “Expat Platform Concept” project conversation into an implementation-oriented requirements baseline. It intentionally separates confirmed product intent from proposed technology choices and open decisions.

Before implementation begins, this document should be reviewed for:

1. Contradictions between registered-only visibility and any public sharing behavior.
2. Privacy implications of business contacts, user submissions, AI extraction, embeddings, logs, and WhatsApp sharing.
3. The exact boundary between community recommendations, reviews, and business-owned content.
4. Country-specific location and legal requirements.
5. A testable MVP that can be delivered without implementing every planned module.

The first implementation deliverables should be the repository scaffold, executable database migrations, seed data, authentication framework, authorization model, and responsive application shell for the MVP vertical journey.
