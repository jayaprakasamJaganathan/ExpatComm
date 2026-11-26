# ExpatComm Personas and User Journeys

**Status:** Draft for review  
**Related documents:** [Product requirements](../requirements.md), [Product roadmap](./product-roadmap.md)

## 1. Purpose

This document describes the people ExpatComm serves, the problems they are trying to solve, and the journeys the product must support. It turns broad functional requirements into observable user behavior that can guide screen design, APIs, permissions, and acceptance tests.

The MVP focuses on the expat member, community contributor, business provider, and moderator journeys required to discover and maintain trusted local services.

## 2. Shared user context

An ExpatComm user may have several relationships with place:

- **Home country:** The country the user identifies as home or origin.
- **Residence country:** The country where the user currently lives.
- **Active location:** The location currently used to personalize browsing and search.
- **Preferred language:** The language in which the user prefers the interface and assistance.
- **Community interests:** Topics, services, and communities the user wants to follow.

The active location is a browsing context. It must be changeable without changing the user’s home or residence country.

## 3. Personas

### P-01 — The newly arrived expat

**Profile:** A person who recently moved to a new country and does not yet know which local services or sources of advice are reliable.

**Needs:**

- Find local services near a specific area.
- Understand local terms and communicate with providers.
- Know whether a listing is approved or recommended.
- Avoid exposing personal information unnecessarily.

**Pain points:**

- Advice is fragmented across private groups.
- Search results may be outdated or difficult to trust.
- Language barriers make routine tasks harder.

**MVP success:** Finds an appropriate approved provider and understands how to contact them.

### P-02 — The established community member

**Profile:** Someone who has lived in the area long enough to have useful local knowledge and recommendations.

**Needs:**

- Share useful information once so others can find it later.
- Recommend or correct local listings.
- Follow relevant locations and topics.
- Control what personal information is visible.

**Pain points:**

- The same questions repeat in community chats.
- Useful recommendations disappear into old message histories.
- Sharing a phone number without context can create privacy problems.

**MVP success:** Contributes a recommendation that is reviewed and becomes useful to other members.

### P-03 — The local business or service provider

**Profile:** A provider serving local residents, possibly in multiple languages, who wants accurate information about their service to be discoverable.

**Needs:**

- Create or claim a listing.
- Describe services, languages, service area, hours, and contact methods.
- Understand verification and moderation status.
- Correct inaccurate information.

**Pain points:**

- Business information may be copied without permission.
- Unverified or outdated listings reduce trust.
- Negative feedback may be unfair or difficult to address.

**MVP success:** Maintains an accurate approved listing and receives permitted member contact.

### P-04 — The community moderator

**Profile:** A trusted person responsible for reviewing submissions and reports for one or more communities.

**Needs:**

- See pending listings, reports, and relevant evidence.
- Approve, reject, suspend, or request changes.
- Record reasons for decisions.
- Protect private content and respond consistently.

**Pain points:**

- Moderation decisions need context.
- Automated extraction may be incomplete or wrong.
- The volume of reports can grow quickly.

**MVP success:** Processes a submission safely and leaves an auditable decision.

### P-05 — The platform administrator

**Profile:** The person operating the product across communities and countries.

**Needs:**

- Manage users, roles, locations, categories, and system settings.
- Monitor service health, backups, and AI usage.
- Investigate incidents and audit administrative actions.
- Measure pilot health.

**Pain points:**

- Configuration changes can affect multiple locations.
- Privacy incidents may span application, database, search, and AI systems.

**MVP success:** Can operate the pilot and investigate material events without direct database editing.

## 4. Journey J-01 — Register and choose a location

**Primary persona:** Newly arrived expat  
**Priority:** MVP

### Trigger

The user wants local information for the area where they currently live or plan to live.

### Main flow

1. The user opens ExpatComm.
2. The user chooses to register.
3. The user submits the required identity and consent information.
4. The user selects a preferred language.
5. The user selects a home country and residence country.
6. The user selects an active country, state or province, city, and locality where available.
7. The system presents the location-aware home experience.

### Alternative flows

- The user skips optional profile fields and completes them later.
- The user searches for a location by name when automatic location is unavailable.
- The user denies location permission and continues with manual selection.
- The chosen locality is not available; the user selects the nearest supported broader area.

### Acceptance criteria

- The account is not created without required consent.
- The active location is stored separately from home and residence country.
- The user can change the active location later.
- The home experience does not show content outside the user’s authorization.

## 5. Journey J-02 — Find a trusted local service

**Primary persona:** Newly arrived expat  
**Priority:** MVP

### Trigger

The user needs a local provider, such as an electrician, doctor, food vendor, or immigration consultant.

### Main flow

1. The user enters a phrase in the search field.
2. The system uses the active location as the default search context.
3. The user applies category, distance, language, or verification filters.
4. The system displays eligible listings and relevant recommendations.
5. The user opens a listing.
6. The system displays approval or verification status, service details, languages, service area, and authorized contact options.
7. The user uses an available contact method or saves the listing.

### Alternative flows

- The query is in Spanish and the listing content is in English, or the reverse.
- No results are found; the system suggests a broader location or category.
- The user is anonymous; the system requests registration before showing restricted information.
- The listing is suspended after the result was indexed; the listing is no longer shown as available.

### Acceptance criteria

- Unapproved businesses are excluded from normal member discovery.
- Contact details follow listing and viewer permissions.
- Search results can be filtered by location and category.
- The user can distinguish business-owned information from community recommendations.

## 6. Journey J-03 — Submit a community recommendation

**Primary persona:** Established community member  
**Priority:** MVP

### Trigger

The user wants to share a useful local provider or piece of location-specific advice.

### Main flow

1. The user chooses to create a recommendation.
2. The system asks for the subject, category, location, description, and optional contact information.
3. The user confirms that they have permission to share submitted contact information.
4. The user submits the recommendation.
5. The system marks it as pending moderation.
6. The user sees the pending state and can edit or withdraw it when allowed.
7. A moderator reviews the recommendation.
8. If approved, the recommendation becomes eligible for the permitted directory, feed, or search surfaces.

### Alternative flows

- The user submits information without a business contact; the recommendation remains useful without personal contact details.
- The system detects possible duplicate information; the moderator compares it with an existing listing.
- The moderator requests changes.
- The submission is rejected with a reason that does not expose private moderation notes.

### Acceptance criteria

- No submission appears as approved before moderation.
- The submitter’s permission statement is recorded.
- Moderators can see the source and make an auditable decision.
- A rejected or withdrawn item is not returned by normal search or AI retrieval.

## 7. Journey J-04 — Claim and maintain a business listing

**Primary persona:** Business provider  
**Priority:** MVP

### Main flow

1. The provider finds an existing listing or starts a new listing.
2. The provider requests a claim or submits listing details.
3. The provider supplies the agreed verification evidence.
4. A moderator or administrator reviews the claim.
5. The provider receives an approval, rejection, or request-for-information result.
6. The provider edits permitted listing fields.
7. The system records changes and may require re-review for sensitive fields.

### Acceptance criteria

- A provider cannot claim a listing without an auditable claim record.
- Verification state is visible to authorized users.
- Sensitive contact changes follow the configured review policy.
- The provider cannot delete community reviews solely because they are unfavorable.

## 8. Journey J-05 — Review and moderate content

**Primary persona:** Community moderator  
**Priority:** MVP

### Main flow

1. The moderator opens the review queue.
2. The system shows pending submissions and reports allowed for that moderator.
3. The moderator reviews the content, source, location, permissions, and history.
4. The moderator chooses approve, reject, suspend, request changes, or escalate.
5. The moderator records a reason or note appropriate to the action.
6. The system changes visibility and search eligibility according to the decision.
7. The system records the actor, action, time, and affected content.

### Acceptance criteria

- Moderators cannot access unrelated private content merely to review a report.
- A decision changes content visibility consistently across feed, search, direct URL, attachments, and AI retrieval.
- Administrative and moderation actions are auditable.
- A user receives an appropriate status notification when required.

## 9. Journey J-06 — Use language assistance

**Primary persona:** Newly arrived expat  
**Priority:** MVP at a basic level

### Main flow

1. The user chooses to translate a listing, recommendation, or practical phrase.
2. The system identifies the source and target language.
3. The system displays the translation alongside the original.
4. The user can copy a ready-to-send message.
5. The user can report a translation issue.

### Acceptance criteria

- The original content remains available.
- Translations are clearly labeled as translated content.
- Translation failures do not prevent the user from viewing the original.
- Cached translations can be invalidated when the original changes.

## 10. Journey J-07 — Report content or a user

**Primary persona:** Any registered member  
**Priority:** MVP

### Main flow

1. The user chooses Report on an eligible item.
2. The system presents a short set of report reasons and an optional explanation.
3. The user submits the report.
4. The system confirms receipt without exposing moderator information.
5. The report enters the appropriate moderation queue.
6. The moderator makes a decision.

### Acceptance criteria

- The reporting user cannot see private moderator notes.
- Duplicate or abusive reports can be controlled.
- The reported item remains subject to authorization rules while under review.
- The report status and outcome are auditable.

## 11. Journey J-08 — Change active location

**Primary persona:** Any registered member  
**Priority:** MVP

### Main flow

1. The user opens the location selector.
2. The system shows the current active location.
3. The user searches or browses to another supported location.
4. The system updates feed and search context.
5. The user can return to the previous location later.

### Acceptance criteria

- Changing active location does not rewrite home country or residence country.
- Results use the new location context consistently.
- Bookmarks and account data remain available.

## 12. Journey J-09 — Ask the AI assistant

**Primary persona:** Established community member or expat member  
**Priority:** Later phase unless explicitly included in MVP

### Main flow

1. The user submits a natural-language question.
2. The system authenticates the request and determines the user’s content permissions.
3. The system retrieves only eligible approved content.
4. The system generates an answer with citations or links to source content where available.
5. The system labels uncertainty and provides conventional search when confidence or budget is insufficient.

### Acceptance criteria

- Private or unauthorized content is never used as context.
- Deleted or suspended content is not returned.
- The assistant does not invent local providers or contact details.
- Usage limits and budget rules are enforced.

## 13. Journey-to-requirement mapping

| Journey | Primary requirements |
| --- | --- |
| J-01 Register and location | FR-01, FR-02, FR-03, FR-07 |
| J-02 Find a service | FR-03, FR-05, FR-07, FR-10 |
| J-03 Submit recommendation | FR-04, FR-05, FR-13, FR-14 |
| J-04 Claim listing | FR-02, FR-05, FR-13, FR-14 |
| J-05 Moderate content | FR-02, FR-13, FR-14, NFR-01 |
| J-06 Language assistance | FR-07, FR-11, NFR-05 |
| J-07 Report content | FR-04, FR-05, FR-06, FR-13 |
| J-08 Change location | FR-01, FR-03, NFR-05 |
| J-09 Ask AI | FR-10, FR-11, NFR-01 |

## 14. Open questions

The initial neighborhoods, authenticated-member contact visibility, and 48-business-hour moderation target are recorded in the [product decision log](./product-decisions.md). Remaining journey-level questions are operational details for the foundation and pilot phases:

1. What exact provider evidence should moderators request for each business category?
2. What escalation path should apply when the 48-business-hour moderation target is at risk?

## 15. Review notes

These journeys preserve the requirements document’s registered-only access, location-first behavior, human moderation, multilingual content, and AI safety rules. The pilot is fixed to Mexico City, supports English and Spanish, includes both recommendations and reviews, and includes provider self-service. The AI journey is intentionally marked as later phase work so it does not become a hidden MVP dependency.
