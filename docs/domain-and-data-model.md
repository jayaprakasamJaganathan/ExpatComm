# ExpatComm Domain and Data Model

**Status:** Draft data baseline  
**Pilot:** Mexico City  
**Related document:** [System architecture](./system-architecture.md)

## 1. Purpose

This document defines the domain objects required by the ExpatComm MVP and the relationships between them. It is intentionally implementation-oriented but does not yet prescribe exact SQL types, naming conventions, or a migration tool.

## 2. Domain boundaries

| Domain | Owns |
| --- | --- |
| Identity | Accounts, sessions, roles, consent, account lifecycle |
| Profile | Home country, residence country, language, interests, privacy settings |
| Geography | Countries, administrative areas, cities, localities, coordinates |
| Directory | Business listings, categories, service areas, claims, provider fields |
| Community content | Reviews, recommendations, posts, guides, comments, reactions |
| Discovery | Search documents, filters, bookmarks, feed context |
| Moderation | Reports, queues, decisions, audit records |
| Translation | Original language, translation records, review and invalidation state |
| Notification | In-app notifications and delivery state |
| Operations | Jobs, usage events, health and operational records |

## 3. Core entities

### Account

Represents authentication and account lifecycle.

Key fields:

- `id`
- Authentication provider identifier
- Email or provider identity, stored according to privacy policy
- Account status: active, suspended, deletion requested, deleted
- Created and updated timestamps
- Last authentication timestamp

### Member profile

Represents user-facing personal and location preferences.

Key fields:

- `account_id`
- Display name
- Home country
- Residence country
- Preferred language: English or Spanish for the pilot
- Active location
- Interest preferences
- Contact visibility settings
- Consent references

### Role assignment

Associates an account with a role and optional scope.

Roles:

- Member
- Provider
- Moderator
- Administrator

Role assignments should support future scope such as a specific community, city, or country without requiring a new authorization model.

### Location

Represents a geographic node.

Key fields:

- `id`
- Parent location
- Country code
- Name and localized names
- Administrative level
- Point or boundary geometry where available
- Active or deprecated state

The model must support Mexico City localities and future country-specific administrative hierarchies.

### Category

Represents a directory or content classification.

Key fields:

- `id`
- Parent category
- Name and localized names
- Content types allowed
- Active or deprecated state

### Business listing

Represents a provider or local service discoverable in the directory.

Key fields:

- `id`
- Name
- Description and original language
- Category
- Address or service area
- Location geometry
- Languages spoken
- Hours
- Authorized contact methods
- Owner or provider account when claimed
- Publication state
- Verification state
- Created, updated, reviewed, and suspended timestamps

Business publication states:

```text
draft → pending_review → approved → suspended → archived
                    ↘ rejected
```

### Business claim

Represents a provider request to manage a listing.

Key fields:

- Listing ID
- Requesting account ID
- Verification evidence reference
- Claim state
- Reviewer and decision reason
- Created and decided timestamps

### Review

Represents a member’s rating and experience of a business.

Key fields:

- Business listing ID
- Author account ID
- Rating
- Title and body
- Original language
- Location context
- Publication state
- Report and moderation references
- Created, updated, and published timestamps

Review states:

```text
draft → pending_review → published → hidden → deleted
                    ↘ rejected
```

### Recommendation

Represents community-supplied information about a business, service, or local resource.

Key fields:

- Author account ID
- Optional linked business listing
- Subject and description
- Category
- Location scope
- Original language
- Permission declaration for supplied contact information
- Publication state
- Source reference when imported from a user-submitted message
- Created, updated, and published timestamps

Recommendations and reviews remain separate entities because a recommendation may describe a provider without being a personal rating or service experience.

### Guide

Represents structured practical knowledge.

Key fields:

- Title
- Body or structured sections
- Topic and category
- Location scope
- Author or editorial owner
- Original language
- Publication state
- Publication and review dates
- Source references

### Community post and comment

Represents future or MVP-limited discussion content.

Key fields:

- Author account ID
- Location scope
- Category
- Body and original language
- Publication state
- Comment parent or post ID
- Report and moderation references

### Bookmark

Associates a member with an eligible business or content item.

The target should use an explicit typed relation or a common content reference with validation. Deleted or unauthorized targets must not be returned.

### Report

Represents a member report about content, a user, or a business.

Key fields:

- Reporter account ID
- Target type and target ID
- Reason code
- Optional explanation
- State: open, investigating, actioned, dismissed, duplicate
- Assigned moderator
- Decision reference
- Created and resolved timestamps

### Moderation decision

Represents an auditable action.

Key fields:

- Actor account ID
- Target type and target ID
- Action
- Public reason where appropriate
- Private moderator note
- Previous and new state
- Created timestamp

### Translation

Represents a translation of eligible original content.

Key fields:

- Source content type and ID
- Source version
- Source language
- Target language
- Translated content
- Translation state
- Provider or method metadata
- Created, updated, and invalidated timestamps

When the original changes, the translation must be marked stale or invalidated.

### Notification

Represents a user-visible event.

Key fields:

- Recipient account ID
- Type
- Related entity reference
- Safe display text or template key
- Read state
- Created timestamp

Notifications must be generated from authorized events and must not leak private content in previews.

## 4. Shared content metadata

Content that can appear in feeds, search, bookmarks, or moderation should share these concepts:

- Author or owner
- Original language
- Location scope
- Category
- Publication state
- Visibility policy
- Created and updated timestamps
- Review date where applicable
- Search eligibility
- Report count or moderation state
- Version for translation and indexing

A shared metadata model should avoid duplicating authorization logic across reviews, recommendations, guides, and posts.

## 5. Visibility model

Every discoverable entity must have explicit visibility fields or a resolvable policy:

- Required authentication state
- Owner or author access
- Role requirements
- Group or community membership when applicable
- Geographic scope
- Publication state
- Contact field visibility
- Search eligibility
- Attachment eligibility

Visibility is evaluated at read time. Publication state alone is not sufficient to authorize a response.

## 6. Entity relationship diagram

```mermaid
erDiagram
  ACCOUNT ||--o| MEMBER_PROFILE : has
  ACCOUNT ||--o{ ROLE_ASSIGNMENT : receives
  LOCATION ||--o{ LOCATION : contains
  LOCATION ||--o{ BUSINESS_LISTING : scopes
  CATEGORY ||--o{ BUSINESS_LISTING : classifies
  ACCOUNT ||--o{ BUSINESS_LISTING : owns
  BUSINESS_LISTING ||--o{ BUSINESS_CLAIM : receives
  ACCOUNT ||--o{ BUSINESS_CLAIM : submits
  BUSINESS_LISTING ||--o{ REVIEW : receives
  ACCOUNT ||--o{ REVIEW : writes
  BUSINESS_LISTING ||--o{ RECOMMENDATION : references
  ACCOUNT ||--o{ RECOMMENDATION : submits
  ACCOUNT ||--o{ GUIDE : authors
  LOCATION ||--o{ GUIDE : scopes
  ACCOUNT ||--o{ REPORT : submits
  REPORT ||--o| MODERATION_DECISION : results_in
  ACCOUNT ||--o{ MODERATION_DECISION : performs
  ACCOUNT ||--o{ BOOKMARK : creates
  ACCOUNT ||--o{ NOTIFICATION : receives
```

## 7. Important constraints

- One account may have multiple role assignments.
- A provider may own multiple listings.
- A listing may have many reviews and recommendations.
- A review author may edit or withdraw their own content according to policy.
- A moderator may act only within assigned scope.
- A deleted or suspended target must disappear from normal search and notifications.
- Contact data must be stored separately from public description fields where possible.
- Original language and source version must be retained for every translated item.
- Location changes must not rewrite a member’s home or residence country.

## 8. Indexing and query needs

Initial indexes should support:

- Account identity lookup.
- Active location and parent location traversal.
- Business category and publication state.
- Business geography using PostGIS.
- Review and recommendation publication state.
- Content language and location scope.
- Reports by state and assignment.
- Notifications by recipient and read state.
- Search text fields using PostgreSQL full-text search and `pg_trgm`.

Indexes must not become an alternative path around authorization.

## 9. Deletion and retention

The implementation must distinguish:

- User-requested account deletion.
- Content withdrawal.
- Moderation hiding.
- Legal or operational retention.
- Permanent deletion.

Deletion must invalidate translations, search records, cached previews, notifications, and future embeddings where applicable.

Exact retention periods require legal and privacy decisions before production launch.

## 10. Data model review checklist

- Can every MVP screen obtain its data without joining through private fields?
- Can every search result be filtered by authorization and publication state?
- Can provider self-service changes enter review when required?
- Can reviews and recommendations remain distinct?
- Can Mexico City locations expand to other countries?
- Can translations be invalidated by source version?
- Can deleted content disappear from all discovery surfaces?
- Can moderation decisions be audited without exposing private notes?

## 11. Decisions still open

- Exact SQL naming and migration conventions.
- Whether shared content uses a common table or typed relations.
- Exact contact field storage and encryption approach.
- Location dataset source and update process.
- Review eligibility rules, including whether one member may submit multiple reviews.
- Attachment metadata and virus-scanning provider.

## 12. Review conclusion

The core model separates identity, geography, provider listings, reviews, recommendations, moderation, and translations. This supports the MVP while leaving room for guides, groups, events, marketplace items, and AI retrieval to use the same visibility and publication concepts later.
