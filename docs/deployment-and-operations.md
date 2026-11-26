# ExpatComm Deployment and Operations

**Status:** Draft operations baseline  
**Pilot:** Mexico City  
**Related documents:** [System architecture](./system-architecture.md), [Security and authorization](./security-and-authorization.md), [Testing strategy](./testing-strategy.md)

## 1. Operations objective

ExpatComm must be deployable, observable, recoverable, and safe to operate with a small team during the Mexico City pilot.

## 2. Environments

### Local

Used for development with local or containerized PostgreSQL, seed data, and test services.

### CI

Runs formatting, linting, type checking, migrations, tests, and build verification on every change.

### Staging

Production-like application and database configuration with non-production data, email sandboxing, monitoring, and release-candidate testing.

### Production pilot

Mexico City pilot environment with real policies, backups, monitoring, restricted administrator access, and documented incident response.

## 3. Deployment baseline

- Standalone Docker build for the Next.js application.
- Managed PostgreSQL with PostGIS.
- Private object storage for approved attachments.
- Separate worker process for asynchronous jobs.
- Managed email provider.
- TLS for all external traffic.
- Secret storage through the hosting platform or a dedicated secret manager.
- Automated database backups.

The exact providers remain open until cost, region, legal, and operational requirements are confirmed.

## 4. Release flow

```text
Pull request
  → CI checks
  → Review and merge
  → Build immutable image
  → Deploy staging
  → Smoke and acceptance tests
  → Approve release
  → Deploy pilot production
  → Monitor and record outcome
```

Database migrations must run as an explicit release step and must be backward-compatible with the application version during rolling deployment where the platform requires it.

## 5. Configuration and secrets

Configuration should be environment-specific and documented. Secrets must never be committed to source control or included in browser bundles.

Expected configuration groups:

- Database connection.
- Session and authentication provider.
- Email delivery.
- Object storage.
- Application origin and cookie settings.
- Logging and monitoring.
- Rate limits.
- Feature flags.
- Translation provider when enabled.

## 6. Database operations

- Apply versioned migrations only through the release process.
- Back up before risky structural changes.
- Monitor connection count, storage, locks, query latency, and failed migrations.
- Use a separate read-only operational account for diagnostics where possible.
- Rehearse restoration before pilot launch.

## 7. Object storage operations

- Store private files under non-guessable keys.
- Serve protected files through authorized application routes or short-lived signed access.
- Scan files before publication.
- Track ownership, content state, and deletion state.
- Apply retention and deletion rules consistently with the database.

## 8. Observability

Monitor:

- Application availability.
- Error rate and slow requests.
- Authentication failures.
- Authorization denials.
- Search latency and zero-result rate.
- Moderation queue age.
- Job backlog and retry rate.
- Email failures.
- Database health.
- Storage usage.

Alerts should be actionable and assigned to an owner. Do not alert on ordinary member mistakes as if they were infrastructure failures.

## 9. Backup and recovery

The pilot must define:

- Recovery point objective.
- Recovery time objective.
- Backup frequency.
- Backup retention.
- Storage location and encryption.
- Restoration owner.
- Restoration test schedule.

Recovery must include database, object storage, configuration, and deployment instructions. A backup that cannot restore attachments or secrets is incomplete.

## 10. Incident response

For a suspected privacy or authorization incident:

1. Restrict or disable the affected path.
2. Preserve logs and relevant audit records.
3. Identify affected accounts and content.
4. Revoke exposed links or sessions where possible.
5. Correct the authorization or data-handling issue.
6. Test the fix.
7. Document impact, actions, and follow-up controls.
8. Complete required legal or user notification review.

## 11. Operational runbooks

Create runbooks for:

- Failed deployment.
- Failed migration.
- Database restoration.
- Object-storage restoration.
- Stuck moderation queue.
- Failed notification jobs.
- Suspicious account activity.
- Search outage.
- Unauthorized content exposure.
- Account deletion request.

## 12. Pilot metrics

Track:

- Registration completion.
- Location selection completion.
- Search success rate.
- Listing detail views.
- Authorized contact actions.
- Review and recommendation submissions.
- Moderation queue age.
- Report resolution time.
- Repeat member usage.
- Error and availability rate.

Analytics must avoid collecting unnecessary message bodies, contact details, or private content.

## 13. Operational decisions still open

- Hosting provider and deployment region.
- Database provider and backup policy.
- Object-storage provider.
- Email provider.
- Monitoring and error-tracking provider.
- Recovery objectives.
- Pilot support ownership and escalation contacts.

## 14. Review conclusion

The operations design keeps the first deployment simple but treats recovery, privacy incidents, migrations, moderation operations, and observability as part of the product rather than post-launch tasks.
