# ExpatComm UX and Screen Specification

**Status:** Draft for review  
**Product name:** ExpatComm  
**Pilot location:** Mexico City, Mexico  
**MVP languages:** English and Spanish  
**Related documents:** [Product requirements](../requirements.md), [Product roadmap](./product-roadmap.md), [Personas and user journeys](./personas-and-user-journeys.md)  
**Interactive mockup:** [MVP page mockups](./mockups/index.html)  
**MVP design target:** 14 core screens and approximately 30–40 design frames including responsive and state variations

## 1. UX objective

The first ExpatComm experience should help a registered member answer one practical question quickly:

> “What trusted local service or information is useful for me in this location?”

The design should feel welcoming and community-oriented rather than like an enterprise administration system. The primary experience is mobile first, with a responsive desktop layout and installable PWA behavior.

## 2. Experience principles

- **Show place clearly:** The active location must be visible wherever it affects results.
- **Make trust legible:** Approval, verification, source, review date, and recommendation status must be understandable.
- **Keep the next action obvious:** Search, contact, save, recommend, report, and change location should have clear affordances.
- **Preserve the original:** Translations and AI assistance must be visibly connected to the source content.
- **Protect people:** Private contact details, private groups, and moderation information must not appear through previews or accidental sharing.
- **Support interruption:** Forms, search, and reading should remain understandable after loading, connection, or translation failures.
- **Use progressive disclosure:** The interface should not expose all future platform modules on the first release.

## 3. Navigation model

### 3.1 Mobile navigation

The MVP mobile navigation should contain four primary destinations and one prominent action:

1. **Home** — location-aware feed and suggested discovery.
2. **Search** — businesses, recommendations, posts, and eligible guides.
3. **Saved** — bookmarked listings and content. This is a primary navigation destination.
4. **Profile** — account, active location, language, privacy, and settings.
5. **Create** — a prominent action for recommendations or permitted community content.

Notifications should be accessible from the top bar and may later receive a dedicated destination when the volume justifies it.

### 3.2 Desktop navigation

Desktop should use a left or top navigation area with the same destinations, plus:

- Visible active location selector.
- Search field available from the global header.
- Notification entry.
- Account menu.
- Moderator entry only for authorized moderators.

### 3.3 Navigation rules

- Do not show admin or moderator navigation to unauthorized users.
- Preserve the active location while navigating between screens.
- Keep the current search query and filters when returning from a detail screen where practical.
- Use a clear back path on mobile.

## 4. MVP screen inventory

### UX-01 — Welcome / landing

**Purpose:** Explain the service and invite the user to register or sign in.

**Required content:**

- Product value proposition.
- Initial location or market context.
- Sign up action.
- Sign in action.
- Privacy and terms links.

**States:** Default, loading, unavailable service.

### UX-02 — Sign up

**Purpose:** Create a member account and capture required consent.

**Required content:**

- Email and password or selected authentication provider.
- Display name where required.
- Terms and privacy consent.
- Validation and recovery guidance.

**States:** Empty, validation error, duplicate account, pending verification, service error.

### UX-03 — Sign in and recovery

**Purpose:** Authenticate an existing member and recover access.

**Required content:**

- Sign-in form.
- Password recovery.
- Link back to registration.
- Clear authentication error messages.

**States:** Empty, invalid credentials, recovery sent, expired recovery link, service error.

### UX-04 — Location and language onboarding

**Purpose:** Establish the user’s preferred language, home country, residence country, and initial active location.

**Required content:**

- Preferred language.
- Home country.
- Residence country.
- Active location selection.
- Optional location permission explanation.
- Skip-later behavior for optional fields.

**States:** Searching locations, no location match, permission denied, unsupported locality, validation error.

### UX-05 — Home feed

**Purpose:** Provide a useful location-aware starting point.

**Required content:**

- Active location.
- Search entry.
- Suggested categories.
- Approved nearby or relevant listings.
- Community recommendations or posts when available.
- Saved and report actions where appropriate.

**States:** First-use empty state, populated feed, loading, pagination, no local content, offline, error.

### UX-06 — Location selector

**Purpose:** Change active browsing location without changing the user’s profile origin or residence country.

**Required content:**

- Current active location.
- Search and browse hierarchy.
- Recent or saved locations if supported.
- Confirmation of changed context.

**States:** Current selection, search results, no match, permission denied, unsupported location.

### UX-07 — Unified search

**Purpose:** Start a search across eligible platform content.

**Required content:**

- Query field.
- Active location.
- Recent searches only if privacy policy permits.
- Suggested categories and common tasks.
- Optional language or content-type selection.

**States:** Empty, typing, recent search, invalid input, unavailable search service.

### UX-08 — Search results

**Purpose:** Help the user compare eligible results and refine the search.

**Required content:**

- Result type labels.
- Listing or content title.
- Location and distance where relevant.
- Approval or verification state.
- Language indicators.
- Filters for category, content type, language, distance, and status.
- Sort behavior.

**States:** Results, no results, broader-location suggestion, loading, partial result, error.

### UX-09 — Business detail

**Purpose:** Present an approved business or service with enough information for a safe decision.

**Required content:**

- Business name and category.
- Description and services.
- Location or service area.
- Languages spoken.
- Hours where available.
- Verification and approval state.
- Authorized contact actions.
- Community recommendations and reviews.
- Save, share, and report actions.
- Original and translated content controls.

**States:** Approved, pending preview for owner, suspended, not found, access required, contact unavailable, translation unavailable.

### UX-10 — Create recommendation

**Purpose:** Let a member submit useful local information for review.

**Required content:**

- Subject or business name.
- Category.
- Location or service area.
- Description.
- Optional contact details.
- Permission confirmation for shared contact information.
- Optional attachment subject to file policy.
- Submit and save-draft behavior if drafts are supported.

**States:** Empty, validation error, upload in progress, duplicate warning, pending submission, submission failure.

### UX-11 — Content detail

**Purpose:** Read a recommendation, post, guide, or eligible community item.

**Required content:**

- Content type and location scope.
- Original author or source status.
- Publication and review date where applicable.
- Translation action.
- Comments or reactions when enabled.
- Save, share, and report actions.

**States:** Approved, pending owner view, removed, access denied, attachment unavailable, translation unavailable.

### UX-12 — Profile and settings

**Purpose:** Manage account context, privacy, language, and location preferences.

**Required content:**

- Display name.
- Home country and residence country.
- Active location.
- Preferred language.
- Interest preferences.
- Contact visibility settings.
- Consent and account deletion actions.

**States:** Saved, unsaved changes, validation error, reauthentication required, deletion requested.

### UX-13 — Notifications

**Purpose:** Show relevant account, moderation, comment, and group notifications.

**Required content:**

- Notification type.
- Related item.
- Timestamp.
- Read and unread state.
- Link to the permitted destination.

**States:** Unread list, empty, loading, error, deleted related content.

### UX-14 — Moderator review queue

**Purpose:** Let authorized moderators review submitted listings, recommendations, and reports.

**Required content:**

- Queue filters and counts.
- Content preview limited to authorized review scope.
- Source, location, permissions, and history.
- Approve, reject, suspend, request changes, and escalate actions.
- Decision reason and internal note controls.
- Audit information.

**States:** Pending queue, empty queue, locked item, conflicting review, action failure, unauthorized access.

## 5. Later-phase screens

These screens should not be designed as MVP requirements unless a pilot decision promotes them:

- Community discovery.
- Public community detail.
- Private group detail and membership approval.
- Event creation and event detail.
- Marketplace listing creation and detail.
- Knowledge article authoring and detail.
- AI assistant conversation.
- AI answer with sources.
- Business claim and provider dashboard.
- Administration dashboard.
- Report management and analytics.

## 6. Core reusable components

The design system should define reusable components for:

- App shell and responsive navigation.
- Location selector.
- Search field and filter controls.
- Result card.
- Business card.
- Verification and moderation status badge.
- Language and translation control.
- Content scope indicator.
- Save, share, and report actions.
- User avatar and author metadata.
- Empty, loading, error, and access-denied states.
- Form fields, validation messages, dialogs, toasts, and confirmation actions.
- Pagination or infinite loading.

## 7. Responsive behavior

### Mobile

- Use one primary column for discovery and reading.
- Keep search and active location accessible near the top.
- Use bottom navigation for primary destinations.
- Use full-screen or bottom-sheet filters.
- Keep contact and report actions easy to reach without making them destructive by accident.

### Tablet

- Allow wider cards and two-column search results where appropriate.
- Preserve touch-friendly controls.

### Desktop

- Use a persistent navigation area.
- Display search results and filters side by side where space allows.
- Use a detail panel or two-column detail layout only when it improves comparison.
- Keep moderator workflows efficient with queue and detail views.

## 8. Accessibility requirements

Every MVP screen must provide:

- Keyboard access to navigation, forms, dialogs, filters, and actions.
- Visible focus states.
- Semantic headings and landmarks.
- Labels for icons and controls.
- Error messages associated with their fields.
- Sufficient contrast and non-color indicators for status.
- Screen-reader announcements for loading, filtering, submission, and moderation outcomes.
- Touch targets appropriate for mobile use.

## 9. Trust and privacy presentation

The interface must make these distinctions visible:

- Approved versus pending versus suspended content.
- Business-owned information versus community recommendation.
- Original content versus translation.
- Public versus members-only versus private group content.
- Public business contact method versus restricted personal contact detail.
- User-visible moderation status versus private moderator notes.

The UI must not show private contact information in a card preview, search snippet, notification, share preview, or AI response unless the viewer is authorized.

## 10. Mockup deliverables

The design phase should produce:

1. Information architecture diagram.
2. Mobile navigation wireframe.
3. Desktop navigation wireframe.
4. User flow diagrams for J-01 through J-08.
5. Low-fidelity wireframes for all MVP screens.
6. High-fidelity mobile designs for the core discovery journey.
7. Responsive desktop designs for the same journey.
8. Moderator queue and decision mockups.
9. Empty, loading, error, access-denied, and pending states.
10. Component and design-token reference.
11. Clickable prototype for registration, location selection, search, listing detail, recommendation submission, and moderation. The first working HTML mockup is available in [MVP page mockups](./mockups/index.html).

## 11. Screen acceptance checklist

Before a screen is considered ready for implementation, confirm:

- Its user and journey are identified.
- Its data requirements are known.
- Its authorization behavior is defined.
- Its loading, empty, error, and access-denied states are designed.
- Its mobile and desktop behavior is specified.
- Its accessibility behavior is specified.
- Its primary and destructive actions are distinguishable.
- Its analytics events are identified where measurement is required.
- It does not expose private content through previews or navigation.

## 12. Open UX questions

1. What visual identity, logo, and color direction should support the ExpatComm name?
2. Which accessibility-tested icon and illustration style should support the need-based categories?

The initial neighborhoods and authenticated-member contact visibility are recorded in the [product decision log](./product-decisions.md).

## 13. Review notes

This specification limits the initial design effort to the screens required for the first vertical journey and its operational controls. It includes both recommendations and reviews, provider self-service, English and Spanish presentation, and Saved as a primary navigation destination. AI is excluded from the MVP navigation. It includes state coverage because a screen that only describes the successful path is insufficient for implementation, testing, accessibility, or privacy review.
