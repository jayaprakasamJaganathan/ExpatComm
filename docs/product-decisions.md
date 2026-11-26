# ExpatComm Product Decisions

**Status:** Approved MVP baseline  
**Last reviewed:** 2026-11-25  
**Related documents:** [Product requirements](../requirements.md), [Product roadmap](./product-roadmap.md), [Implementation backlog](./implementation-backlog.md)

This log records product decisions that affect implementation sequencing. A decision may be revisited when pilot evidence changes the product need, but changes must include the reason and affected documents.

## PD-001 — Initial Mexico City neighborhoods

**Decision:** Seed the first pilot with Roma Norte, Roma Sur, Condesa, Juárez, Coyoacán, and Polanco.

**Reason:** These neighborhoods provide a manageable initial geography with different residential, professional, cultural, and service patterns. The location model remains city-wide so the pilot can expand without a schema change.

**Implementation effect:** Seed these neighborhoods first. Do not imply that an unseeded neighborhood has complete directory coverage.

## PD-002 — Pilot authentication

**Decision:** Use email and password authentication for the first pilot. Social login and phone authentication are deferred.

**Reason:** It is sufficient for accountable contributions and keeps the foundation small while the trust workflow is validated.

**Implementation effect:** Build verified email support, password reset, session invalidation, rate limiting, and account deletion boundaries. Keep the identity module extensible for later providers.

## PD-003 — Provider verification

**Decision:** Separate listing approval from provider verification. A moderator may approve a listing for discovery while provider verification remains a distinct status based on reviewed evidence.

**Initial evidence policy:** Provider contact details, business identity, service description, service area, and submitted supporting evidence may be reviewed. The exact evidence checklist is an operational policy that must be documented before pilot invitations.

**Implementation effect:** Use separate `approved` and `verified` states and show them with different labels. Never present approval as proof of identity.

## PD-004 — Contact visibility

**Decision:** Contact details are visible only to authenticated members when the provider has explicitly enabled that contact method for the listing. Each method is controlled independently.

**Initial policy:** Provider phone, WhatsApp, email, or website details are never exposed in API responses when disabled. A member’s personal contact details are not exposed to providers by the MVP contact action.

**Implementation effect:** Enforce visibility in server-side authorization and audit access to contact details. The interface may offer a contact-intent action without creating direct messaging.

## PD-005 — Moderation response target

**Decision:** Target moderation review within 48 business hours during the controlled pilot.

**Reason:** This is achievable for a small moderated pilot and gives the operations team a measurable service level.

**Implementation effect:** Store submission timestamps, decision timestamps, queue age, and escalation state. Report overdue items to moderators.

## PD-006 — Pilot success metrics

**Decision:** Evaluate the pilot using activation, successful search, listing contact intent, contribution rate, report rate, and 30-day retention.

**Initial definitions:**

- **Activation:** a new member selects a location and completes one meaningful discovery action within seven days.
- **Successful search:** a search that leads to a listing detail view or a saved item.
- **Listing contact intent:** an authenticated member activates an approved contact method.
- **Contribution rate:** the percentage of active members submitting a recommendation or review.
- **Report rate:** reports per published listing or contribution, reviewed with outcome and severity.
- **30-day retention:** an activated member returning and completing a meaningful action during days 30–37.

**Implementation effect:** Instrument these events with privacy-conscious, documented analytics. Do not use raw contact details or message content as analytics payloads.

## PD-007 — Pre-pilot review gate

**Decision:** Complete Mexico and USA legal/privacy review of terms, consent, contact sharing, moderation, retention, and community policies before inviting pilot users.

**Implementation effect:** Treat policy documents and review evidence as a Phase R3 launch gate. Development may use synthetic seed data before that gate.

## Remaining decisions

These items remain open but do not block the initial local foundation:

- Production hosting, database, object storage, and observability providers.
- Exact verification evidence checklist and moderator training procedure.
- Final retention periods and consent wording after legal review.
- Additional cities after the Mexico City pilot.
- Monetization, payments, direct messaging, AI, and native applications.
