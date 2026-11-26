import type { Account, IdentityRecord, MemberProfile, Session } from "../domain/identity";

export interface AccountRepository {
  findByNormalizedEmail(normalizedEmail: string): Promise<IdentityRecord | null>;
  findById(accountId: string): Promise<IdentityRecord | null>;
  create(account: Account, profile: MemberProfile): Promise<IdentityRecord>;
}

export interface PasswordHasher {
  hash(password: string): Promise<string>;
}

export interface PasswordVerifier {
  verify(password: string, encodedHash: string): Promise<boolean>;
}

export interface SessionRepository {
  create(session: Session): Promise<Session>;
  findActiveByTokenHash(tokenHash: string, now: Date): Promise<Session | null>;
  revokeById(sessionId: string, revokedAt: Date): Promise<void>;
}
