# ExpatComm Product Roadmap

**Status:** Draft for review  
**Related document:** [Product requirements](../requirements.md)  
**Planning principle:** Complete one valuable vertical journey before expanding the product surface.

## 1. Roadmap objective

This roadmap takes ExpatComm from a documented product concept to a controlled pilot in Mexico City. The work is organized around user value, trust, and operational readiness rather than around building every planned module at once.

The first release must prove that a registered expat can select a location, discover an approved local service, understand the listing in their preferred language, and contribute useful community information that a moderator can review.

## 2. Release strategy

| Release | Goal | Included outcome |
| --- | --- | --- |
| R0 — Product baseline | Remove ambiguity before implementation | Approved scope, pilot locations, personas, journeys, and open decisions |
| R1 — Foundation | Establish a secure application base | Repository, authentication, profiles, geography, responsive shell, database migrations |
| R2 — MVP vertical slice | Validate the core discovery journey | Directory, search, listing approval, recommendations, reporting, basic language support |
| R3 — Controlled pilot | Test with real communities | Seeded content, moderation operations, monitoring, backups, analytics, pilot release |
| R4 — Community expansion | Increase member value | Groups, events, richer feed, notifications, knowledge hub improvements |
| R5 — Intelligent platform | Add carefully governed automation | AI retrieval, AI-assisted extraction, semantic search, translation improvements |
| R6 — Marketplace and scale | Expand business and geographic reach | Marketplace workflows, provider tools, additional countries, scale improvements |

## 3. Phase 0 — Product baseline

### Objective

Turn the current product concept into a shared, reviewable baseline before code and infrastructure choices become difficult to change.

### Deliverables

- Approved [requirements](../requirements.md).
- Product roadmap.
- Personas and user journeys.
- MVP scope and release acceptance criteria.
- UX and screen specification.
- Product glossary.
- Open decisions register.
- Initial community and moderation principles.

### Exit criteria

- Mexico City is the first pilot location.
- English and Spanish are the first-release languages.
- The MVP journey is accepted by the product owner.
- Registered-only access and sharing rules are explicit.
- Recommendation, review, and business-owned content are distinguished.
- No unresolved decision blocks the foundation phase.

## 4. Phase 1 — Foundation

### Objective

Build the secure technical foundation required by every later feature.

### Scope

- TypeScript and Next.js application scaffold.
- Repository conventions and local development setup.
- PostgreSQL database and executable migrations.
- User identity, sessions, profiles, and roles.
- Geography model and pilot location seed data.
- Basic authorization policy.
- Responsive application shell and navigation.
- Form validation, error handling, logging, and health checks.
- Initial automated checks and CI workflow.

### Exit criteria

- A new developer can install, run, migrate, seed, test, and build the application.
- A user can register, sign in, sign out, and edit their profile.
- A user can select and change an active location.
- Protected routes reject unauthorized access.
- Database migrations can be applied to an empty database.
- The application works at mobile and desktop breakpoints.

## 5. Phase 2 — MVP vertical slice

### Objective

Deliver the first complete product journey from discovery to trusted local information.

### Scope

- Approved business and service listings.
- Business categories, service areas, languages, and contact permissions.
- Business submission and moderator approval workflow.
- Location-aware directory browsing.
- Keyword search and filters.
- Community recommendations attached to listings or locations.
- Basic post and comment behavior where needed by the journey.
- Reporting and moderation queue.
- Basic translation and original-content display.
- Bookmarks and permitted sharing.
- Account and privacy settings.

### Exit criteria

- A registered member can find an approved service in the selected area.
- An unapproved listing is excluded from member discovery.
- A member can submit a recommendation for review.
- A moderator can approve, reject, suspend, and audit a submission.
- Contact information respects permission settings.
- A Spanish query can retrieve an eligible English listing, subject to the selected search implementation.
- The critical acceptance scenarios in the requirements document pass.

## 6. Phase 3 — Controlled pilot

### Objective

Test the product with a limited number of communities and locations while measuring trust, usefulness, and operational effort.

### Scope

- Seeded directory and guide content.
- Community ambassador onboarding.
- Moderator training and operating procedures.
- Analytics for activation, search success, listing discovery, contribution, reports, and retention.
- Error monitoring and alerting.
- Backup and restoration rehearsal.
- Privacy, terms, and community policy review.
- Performance and accessibility verification.
- Support and incident procedures.

### Exit criteria

- Pilot users can complete the main journey without staff intervention.
- Moderators can process reports and listings within an agreed response target.
- Backup restoration has been tested.
- No critical authorization or private-content exposure issue remains open.
- Pilot metrics and feedback are documented.
- A decision is made to iterate, expand, or pause.

## 7. Phase 4 — Community expansion

### Objective

Improve repeat usage and community depth after the directory and recommendation journey is proven.

### Candidate scope

- Public communities and private groups.
- Events and event discovery.
- Richer personalized feed.
- Notifications.
- Knowledge hub authoring and review tools.
- Improved content sharing and bookmarks.
- More complete contributor profiles and reputation signals.

### Entry criteria

- The pilot demonstrates repeated member usage.
- Moderation workload is understood.
- Privacy and group access rules are implemented and tested.

## 8. Phase 5 — Intelligent platform

### Objective

Use AI to improve discovery and contribution while preserving authorization, review, and conventional search.

### Candidate scope

- AI-assisted business extraction from user-submitted content.
- AI category and location suggestions.
- Hybrid keyword and semantic search.
- Authorized AI answers over approved content.
- Cached translations.
- Language assistance and ready-to-send messages.
- AI usage ledger, budgets, provider adapters, and evaluation datasets.

### Entry criteria

- The content permission model is enforced end to end.
- Search indexing and deletion behavior are reliable.
- AI cost and quality budgets are defined.
- Human review is available for generated or extracted content.

## 9. Phase 6 — Marketplace and scale

### Objective

Expand the platform’s commercial and geographic reach after the core community loop is stable.

### Candidate scope

- Marketplace workflows.
- Business self-service tools.
- Additional countries and location datasets.
- Stronger provider verification.
- Advanced analytics and growth tooling.
- Optional payment or subscription capabilities after a separate business and compliance review.

## 10. Cross-phase quality gates

Every release must verify:

- Authorization and privacy behavior.
- Mobile and desktop usability.
- Keyboard and screen-reader accessibility for changed journeys.
- Search eligibility and deleted-content behavior.
- Auditability of moderation and administrative actions.
- Error handling and recoverability.
- Database migration and rollback or forward-fix strategy.
- Documentation updates for changed behavior.

## 11. Decisions required before Phase 1

The baseline decisions are recorded in the [product decision log](./product-decisions.md). The initial neighborhoods, authentication approach, contact visibility default, moderation target, pilot metrics, and pre-pilot legal review gate are accepted for Phase 1.

The exact verification evidence checklist, operational training procedure, production vendors, retention periods, consent language, and launch targets remain open. They do not block local foundation work when development uses synthetic data and provider-neutral interfaces.

## 12. Roadmap review notes

This roadmap deliberately keeps marketplace, private groups, advanced AI, payments, and expansion beyond Mexico City outside the first vertical slice. Reviews, recommendations, and provider self-service are included in the MVP. AI remains a later phase and must not block validation of the initial discovery and trust loop.

Dates and team-size estimates should be added only after pilot locations, language scope, authentication, hosting, and MVP decisions are confirmed.
