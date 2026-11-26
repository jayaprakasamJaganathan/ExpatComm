import type { Account, IdentityRecord, MemberProfile } from "../domain/identity";

export interface AccountRepository {
  findByNormalizedEmail(normalizedEmail: string): Promise<IdentityRecord | null>;
  create(account: Account, profile: MemberProfile): Promise<IdentityRecord>;
}

export interface PasswordHasher {
  hash(password: string): Promise<string>;
}
