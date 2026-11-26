import { describe, expect, it } from "vitest";

import { authenticateAccount } from "./authenticate-account";
import { InvalidCredentialsError } from "./errors";
import type { AccountRepository, PasswordVerifier } from "./ports";
import type { IdentityRecord } from "../domain/identity";

const activeIdentity: IdentityRecord = {
  account: {
    id: "account-1",
    normalizedEmail: "maya@example.com",
    passwordHash: "encoded-password",
    status: "active",
    emailVerifiedAt: null,
    createdAt: new Date("2026-11-25T12:00:00.000Z"),
    updatedAt: new Date("2026-11-25T12:00:00.000Z"),
  },
  profile: {
    accountId: "account-1",
    displayName: "Maya Sharma",
    preferredLanguage: "en",
    homeCountry: "India",
    residenceCountry: "Mexico",
    createdAt: new Date("2026-11-25T12:00:00.000Z"),
    updatedAt: new Date("2026-11-25T12:00:00.000Z"),
  },
  roles: ["member"],
};

function repository(identity: IdentityRecord | null): AccountRepository {
  return {
    findByNormalizedEmail: async () => identity,
    findById: async () => identity,
    create: async () => {
      throw new Error("not used");
    },
  };
}

describe("authenticateAccount", () => {
  it("normalizes email and returns an active identity for a valid password", async () => {
    const passwords: PasswordVerifier = { verify: async () => true };

    await expect(
      authenticateAccount({ email: " MAYA@EXAMPLE.COM ", password: "password" }, {
        accounts: repository(activeIdentity),
        passwords,
      }),
    ).resolves.toBe(activeIdentity);
  });

  it("uses the same failure for unknown accounts and invalid passwords", async () => {
    const passwords: PasswordVerifier = { verify: async () => false };

    await expect(
      authenticateAccount({ email: "unknown@example.com", password: "password" }, {
        accounts: repository(null),
        passwords,
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);

    await expect(
      authenticateAccount({ email: "maya@example.com", password: "wrong" }, {
        accounts: repository(activeIdentity),
        passwords,
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
  });

  it("rejects suspended accounts", async () => {
    const suspended = { ...activeIdentity, account: { ...activeIdentity.account, status: "suspended" as const } };

    await expect(
      authenticateAccount({ email: "maya@example.com", password: "password" }, {
        accounts: repository(suspended),
        passwords: { verify: async () => true },
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
  });

  it("rejects malformed input without calling the account repository", async () => {
    let lookupCalled = false;
    const accounts = repository(null);
    accounts.findByNormalizedEmail = async () => {
      lookupCalled = true;
      return null;
    };

    await expect(
      authenticateAccount({ email: null, password: 123 }, {
        accounts,
        passwords: { verify: async () => true },
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
    expect(lookupCalled).toBe(false);
  });
});
