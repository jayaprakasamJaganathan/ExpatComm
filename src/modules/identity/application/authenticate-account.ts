import { z } from "zod";

import type { IdentityRecord } from "../domain/identity";
import { InvalidCredentialsError } from "./errors";
import type { AccountRepository, PasswordVerifier } from "./ports";

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});

export interface AuthenticateAccountDependencies {
  accounts: AccountRepository;
  passwords: PasswordVerifier;
}

export async function authenticateAccount(
  input: unknown,
  dependencies: AuthenticateAccountDependencies,
): Promise<IdentityRecord> {
  const parsed = signInSchema.safeParse(input);

  if (!parsed.success) {
    throw new InvalidCredentialsError();
  }

  const normalizedEmail = parsed.data.email;
  const identity = await dependencies.accounts.findByNormalizedEmail(normalizedEmail);

  if (!identity || identity.account.status !== "active") {
    throw new InvalidCredentialsError();
  }

  const validPassword = await dependencies.passwords.verify(parsed.data.password, identity.account.passwordHash);

  if (!validPassword) {
    throw new InvalidCredentialsError();
  }

  return identity;
}
