import { randomUUID } from "node:crypto";

import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { AccountAlreadyExistsError } from "../application/errors";
import { PostgresAccountRepository } from "./postgres-account-repository";
import { PostgresSessionRepository } from "./postgres-session-repository";
import type { Account, MemberProfile, Session } from "../domain/identity";

const databaseUrl = process.env.TEST_DATABASE_URL;

if (!databaseUrl) {
  throw new Error("TEST_DATABASE_URL is required for PostgreSQL integration tests.");
}

const db = postgres(databaseUrl, { max: 1, prepare: false });
const accounts = new PostgresAccountRepository(db);
const sessions = new PostgresSessionRepository(db);
const createdAccountIds: string[] = [];
const createdSessionIds: string[] = [];

beforeAll(async () => {
  await db`SELECT 1`;
});

afterAll(async () => {
  if (createdSessionIds.length > 0) {
    await db`DELETE FROM sessions WHERE id IN ${db(createdSessionIds)}`;
  }
  if (createdAccountIds.length > 0) {
    await db`DELETE FROM accounts WHERE id IN ${db(createdAccountIds)}`;
  }
  await db.end();
});

describe("PostgreSQL identity persistence", () => {
  it("persists an identity aggregate and its member role atomically", async () => {
    const identity = buildIdentity();
    createdAccountIds.push(identity.account.id);

    const created = await accounts.create(identity.account, identity.profile);
    const loadedById = await accounts.findById(identity.account.id);
    const loadedByEmail = await accounts.findByNormalizedEmail(identity.account.normalizedEmail);

    expect(created.roles).toEqual(["member"]);
    expect(loadedById).toMatchObject({
      account: identity.account,
      profile: identity.profile,
      roles: ["member"],
    });
    expect(loadedByEmail).toEqual(loadedById);
  });

  it("maps a database uniqueness conflict to the application error", async () => {
    const identity = buildIdentity();
    const duplicate = buildIdentity({
      normalizedEmail: identity.account.normalizedEmail,
    });
    createdAccountIds.push(identity.account.id, duplicate.account.id);

    await accounts.create(identity.account, identity.profile);

    await expect(accounts.create(duplicate.account, duplicate.profile)).rejects.toBeInstanceOf(
      AccountAlreadyExistsError,
    );
    expect(await accounts.findById(duplicate.account.id)).toBeNull();
  });

  it("only resolves active, unexpired sessions and supports revocation", async () => {
    const identity = buildIdentity();
    createdAccountIds.push(identity.account.id);
    await accounts.create(identity.account, identity.profile);

    const now = new Date();
    const session: Session = {
      id: randomUUID(),
      accountId: identity.account.id,
      tokenHash: `integration-${randomUUID()}`,
      expiresAt: new Date(now.getTime() + 60_000),
      revokedAt: null,
      createdAt: now,
      lastSeenAt: now,
    };
    createdSessionIds.push(session.id);

    await sessions.create(session);
    expect(await sessions.findActiveByTokenHash(session.tokenHash, now)).toEqual(session);

    const revokedAt = new Date(now.getTime() + 1_000);
    await sessions.revokeById(session.id, revokedAt);
    expect(await sessions.findActiveByTokenHash(session.tokenHash, revokedAt)).toBeNull();
  });
});

function buildIdentity(overrides: { normalizedEmail?: string } = {}) {
  const id = randomUUID();
  const now = new Date();
  const account: Account = {
    id,
    normalizedEmail: overrides.normalizedEmail ?? `${id}@example.test`,
    passwordHash: "scrypt$integration-test-hash",
    status: "active",
    emailVerifiedAt: null,
    createdAt: now,
    updatedAt: now,
  };
  const profile: MemberProfile = {
    accountId: id,
    displayName: "Integration Member",
    preferredLanguage: "en",
    homeCountry: null,
    residenceCountry: "Mexico",
    createdAt: now,
    updatedAt: now,
  };

  return { account, profile };
}
