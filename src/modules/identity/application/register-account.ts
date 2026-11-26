import { randomUUID } from "node:crypto";
import { z } from "zod";

import { AccountAlreadyExistsError, IdentityApplicationError } from "./errors";
import type { AccountRepository, PasswordHasher } from "./ports";
import type { IdentityRecord, SupportedLanguage } from "../domain/identity";

const registrationSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(12).max(128),
  displayName: z.string().trim().min(2).max(80),
  preferredLanguage: z.enum(["en", "es"]),
  homeCountry: z.string().trim().min(2).max(100).nullable().optional(),
  residenceCountry: z.string().trim().min(2).max(100).nullable().optional(),
});

export type RegisterAccountInput = z.input<typeof registrationSchema>;

export interface RegisterAccountDependencies {
  accounts: AccountRepository;
  passwords: PasswordHasher;
  clock?: () => Date;
  idFactory?: () => string;
}

export async function registerAccount(
  input: RegisterAccountInput,
  dependencies: RegisterAccountDependencies,
): Promise<IdentityRecord> {
  const parsed = registrationSchema.safeParse(input);

  if (!parsed.success) {
    throw new IdentityApplicationError("Registration details are invalid.", "INVALID_INPUT");
  }

  const email = parsed.data.email;
  const existing = await dependencies.accounts.findByNormalizedEmail(email);

  if (existing) {
    throw new AccountAlreadyExistsError();
  }

  const now = dependencies.clock?.() ?? new Date();
  const id = dependencies.idFactory?.() ?? randomUUID();
  const account = {
    id,
    normalizedEmail: email,
    passwordHash: await dependencies.passwords.hash(parsed.data.password),
    status: "active" as const,
    emailVerifiedAt: null,
    createdAt: now,
    updatedAt: now,
  };
  const profile = {
    accountId: id,
    displayName: parsed.data.displayName,
    preferredLanguage: parsed.data.preferredLanguage as SupportedLanguage,
    homeCountry: parsed.data.homeCountry ?? null,
    residenceCountry: parsed.data.residenceCountry ?? null,
    createdAt: now,
    updatedAt: now,
  };

  try {
    return await dependencies.accounts.create(account, profile);
  } catch (error) {
    if (error instanceof AccountAlreadyExistsError) {
      throw error;
    }

    throw new IdentityApplicationError("The account could not be created.", "ACCOUNT_UNAVAILABLE");
  }
}
