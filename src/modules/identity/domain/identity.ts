export const accountStatuses = ["active", "suspended", "deletion_requested", "deleted"] as const;
export type AccountStatus = (typeof accountStatuses)[number];

export const supportedLanguages = ["en", "es"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export type IdentityRole = "member" | "provider" | "moderator" | "administrator";

export interface Account {
  id: string;
  normalizedEmail: string;
  passwordHash: string;
  status: AccountStatus;
  emailVerifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface MemberProfile {
  accountId: string;
  displayName: string;
  preferredLanguage: SupportedLanguage;
  homeCountry: string | null;
  residenceCountry: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface IdentityRecord {
  account: Account;
  profile: MemberProfile;
  roles: IdentityRole[];
}

export interface Session {
  id: string;
  accountId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  createdAt: Date;
  lastSeenAt: Date;
}
