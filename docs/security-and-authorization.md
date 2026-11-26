# ExpatComm Security and Authorization

**Status:** Draft security baseline  
**Pilot:** Mexico City  
**Related documents:** [System architecture](./system-architecture.md), [Domain and data model](./domain-and-data-model.md), [Product requirements](../requirements.md)

## 1. Security objective

ExpatComm handles user identities, provider contact details, reviews, recommendations, attachments, moderation information, and location preferences. The security design must prevent unauthorized access, accidental disclosure, abuse, and publication of untrusted content.

Security must be enforced on the server and data layers. Client-side hiding is only a usability behavior.

## 2. Security principles

- Deny access by default.
- Authenticate before exposing registered-only content.
- Authorize every read, write, search, attachment, notification, and future AI retrieval.
- Separate public, member, owner, moderator, and administrator information.
- Preserve audit records for material decisions.
- Minimize personal data in logs, notifications, previews, and analytics.
- Treat user-submitted contact information as sensitive until permission is confirmed.
- Keep pending and private content out of discovery surfaces.
- Revoke access consistently when content is hidden, suspended, deleted, or membership changes.

## 3. Roles and scope

| Role | Default capability |
| --- | --- |
| Anonymous visitor | View public marketing and sign-in pages only |
| Member | View eligible registered content, search, save, review, recommend, and report |
| Provider | Manage owned or claimed listings through review rules |
| Moderator | Review content and reports within assigned scope |
| Administrator | Manage platform configuration, users, roles, data, and operations |

Roles may be scoped to a community, locality, city, or country. A role must never grant access outside its assigned scope without an explicit policy.

## 4. Permission matrix

| Resource/action | Anonymous | Member | Provider | Moderator | Administrator |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sign up and sign in | Yes | Yes | Yes | Yes | Yes |
| Full business search | No | Yes | Yes | Yes | Yes |
| View approved listing | Restricted | Yes | Yes | Yes | Yes |
| View authorized contact | No | Policy-based | Owner/policy-based | Policy-based | Yes |
| Create review | No | Yes | Yes as member | Yes | Yes |
| Create recommendation | No | Yes | Yes | Yes | Yes |
| Create or claim listing | No | Optional | Yes | Yes | Yes |
| Approve listing or content | No | No | No | Scoped | Yes |
| View private moderator notes | No | No | No | Scoped | Yes |
| Report content | No | Yes | Yes | Yes | Yes |
| Manage own profile | No | Yes | Yes | Yes | Yes |
| Manage other accounts | No | No | No | Scoped | Yes |

The final matrix must be implemented as server-side policy checks and tested independently of the UI.

## 5. Authentication

The MVP must provide:

- Account registration.
- Sign in and sign out.
- Session expiry and revocation.
- Password recovery if password authentication is selected.
- Email verification if required by the selected provider.
- Protection against brute force and credential stuffing.
- Account suspension and deletion-request states.

The authentication provider is still an open infrastructure decision. Application code should depend on an identity adapter rather than provider-specific calls throughout the domain modules.

## 6. Authorization policy

Every protected request should evaluate:

1. Is there a valid authenticated session?
2. Is the account active and not suspended?
3. What roles and scopes does the account have?
4. Is the target content approved and eligible?
5. Does the target location fall within the user’s permitted scope?
6. Is the requested field, attachment, or action separately restricted?
7. Has the content been deleted, withdrawn, or superseded?

The policy result should be explicit: allow, deny, redact, or require additional authentication.

## 7. Content visibility

### Public

Marketing pages, sign-in pages, and content explicitly approved for public access. The current MVP directory and content are registered-only by default.

### Registered member

Approved listings, reviews, recommendations, and guides that are available to authenticated members and within the relevant location scope.

### Owner or provider

Provider-owned listing fields and claim status, subject to moderation and sensitive-field rules.

### Moderator

Pending content, report context, source declarations, and moderation history within assigned scope. Private notes remain unavailable to ordinary members and providers.

### Administrator

Operational and configuration data required for platform management. Administrator access must still be logged and limited to a business need.

## 8. Sensitive contact information

Contact fields should be separated from ordinary listing descriptions. Each field needs:

- Owner or source.
- Permission state.
- Intended audience.
- Created and updated timestamps.
- Revocation state.
- Audit reference for material changes.

Contact details must not appear in:

- Unauthorized search snippets.
- Notification previews.
- Social or WhatsApp share previews generated by the platform.
- Public page metadata.
- Logs or analytics payloads.
- Future AI context without authorization.

## 9. Provider self-service

Provider changes must follow field-specific review rules:

- Low-risk fields may be saved as pending changes.
- Sensitive contact, ownership, or verification fields require review.
- Approved content remains available until a change is approved, unless safety policy requires suspension.
- Every change records the actor, previous value or version, new state, and reviewer decision.

Providers may respond to reviews where the policy permits, but cannot remove an unfavorable review merely because it is unfavorable.

## 10. Moderation security

Moderators must:

- See only queues within their assigned scope.
- Receive the minimum content needed to make a decision.
- Have separate public reasons and private notes.
- Use audited actions.
- Avoid downloading or exporting unnecessary personal data.
- Be able to escalate suspicious or legally sensitive cases.

The application must prevent direct URL access to moderation records by unauthorized users.

## 11. Attachments

Attachments must use private object-storage keys and application-authorized download routes. The system must not expose permanent unrestricted storage URLs for protected files.

The attachment workflow should include:

- File type and size limits.
- Malware or virus scanning before publication.
- Content ownership and permission confirmation.
- Moderation status.
- Access checks on every download.
- Deletion and retention behavior.

## 12. Search and indexing security

Search must include the same authorization and publication rules as direct page reads. When content is hidden, suspended, deleted, or access scope changes:

- It must stop appearing in search results.
- Cached result pages must expire or be invalidated.
- Related notifications must be redacted or removed.
- Future embeddings or external indexes must be invalidated.

## 13. Abuse prevention

The MVP should include:

- Rate limits for sign in, registration, reports, reviews, recommendations, and contact actions.
- Duplicate report controls.
- Spam and suspicious submission detection.
- Account suspension tools.
- Provider claim review.
- Safe handling of links and uploaded files.
- Audit trails for high-impact actions.

Abuse controls must avoid blocking legitimate multilingual content solely because it contains unfamiliar names or locations.

## 14. Privacy lifecycle

The product must define before pilot launch:

- Data collection purpose.
- Consent language.
- Retention periods.
- Account deletion behavior.
- Content withdrawal behavior.
- Moderator and administrator access policy.
- Data export behavior.
- Third-party processor list.
- Mexico and future market legal requirements.

## 15. Security verification

Before pilot release, test:

- Anonymous access to every protected route.
- Cross-account access to profiles, drafts, listings, reviews, reports, and attachments.
- Provider access to another provider’s listing.
- Moderator access outside assigned scope.
- Search and notification behavior after suspension or deletion.
- Contact revocation.
- Private data in logs and error messages.
- Rate limiting and account suspension.
- Session expiry and revocation.
- Backup access and restoration permissions.

## 16. Security decisions still open

- Authentication and session provider.
- Password policy if passwords are used.
- Contact-field encryption approach.
- Object-storage and malware-scanning providers.
- Rate-limit storage and thresholds.
- Moderation role scope and escalation policy.
- Legal retention and deletion requirements.

## 17. Review conclusion

The security model treats visibility, publication, location scope, and contact permissions as separate controls. This is necessary for a content-rich community platform where a listing may be approved while one contact field remains restricted or a review is visible only to eligible members.
