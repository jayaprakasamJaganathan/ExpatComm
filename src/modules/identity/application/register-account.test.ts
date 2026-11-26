import { describe, expect, it } from "vitest";

import type { AccountRepository, PasswordHasher } from "./ports";
import { AccountAlreadyExistsError } from "./errors";
import type { Account, IdentityRecord, MemberProfile } from "../domain/identity";
import { registerAccount } from "./register-account";

class TestAccountRepository implements AccountRepository {
  private readonly records = new Map<string, IdentityRecord>();

  async findByNormalizedEmail(normalizedEmail: string): Promise<IdentityRecord | null> {
    return this.records.get(normalizedEmail) ?? null;
  }

  async findById(accountId: string): Promise<IdentityRecord | null> {
    return [...this.records.values()].find((record) => record.account.id === accountId) ?? null;
  }

  async create(account: Account, profile: MemberProfile): Promise<IdentityRecord> {
    if (this.records.has(account.normalizedEmail)) {
      throw new AccountAlreadyExistsError();
    }

    const record = { account, profile, roles: ["member" as const] };
    this.records.set(account.normalizedEmail, record);
    return record;
  }
}

const passwords: PasswordHasher = {
  async hash(password) {
    return `hashed:${password}`;
  },
};

describe("registerAccount", () => {
  it("normalizes the email and creates an active member", async () => {
    const accounts = new TestAccountRepository();
    const now = new Date("2026-11-25T12:00:00.000Z");

    const result = await registerAccount(
      {
        email: "  MAYA@example.com ",
        password: "a-secure-password",
        displayName: "Maya Sharma",
        preferredLanguage: "en",
        homeCountry: "India",
        residenceCountry: "Mexico",
      },
      { accounts, passwords, clock: () => now, idFactory: () => "account-1" },
    );

    expect(result.account.normalizedEmail).toBe("maya@example.com");
    expect(result.account.passwordHash).toBe("hashed:a-secure-password");
    expect(result.account.status).toBe("active");
    expect(result.profile.displayName).toBe("Maya Sharma");
    expect(result.roles).toEqual(["member"]);
    expect(result.account.createdAt).toBe(now);
  });

  it("rejects duplicate email addresses", async () => {
    const accounts = new TestAccountRepository();
    const input = {
      email: "maya@example.com",
      password: "a-secure-password",
      displayName: "Maya Sharma",
      preferredLanguage: "en" as const,
    };

    await registerAccount(input, { accounts, passwords });

    await expect(registerAccount(input, { accounts, passwords })).rejects.toBeInstanceOf(
      AccountAlreadyExistsError,
    );
  });

  it("rejects invalid registration input before hashing or persistence", async () => {
    let hashCalled = false;
    let createCalled = false;
    const accounts: AccountRepository = {
      findByNormalizedEmail: async () => null,
      findById: async () => null,
      create: async () => {
        createCalled = true;
        throw new Error("should not be called");
      },
    };
    const invalidPasswords: PasswordHasher = {
      hash: async () => {
        hashCalled = true;
        return "unreachable";
      },
    };

    await expect(
      registerAccount(
        {
          email: "not-an-email",
          password: "short",
          displayName: "M",
          preferredLanguage: "fr" as "en",
        },
        { accounts, passwords: invalidPasswords },
      ),
    ).rejects.toMatchObject({ code: "INVALID_INPUT" });

    expect(hashCalled).toBe(false);
    expect(createCalled).toBe(false);
  });
});
