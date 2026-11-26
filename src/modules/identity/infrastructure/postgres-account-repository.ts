import { randomUUID } from "node:crypto";
import type { Sql } from "postgres";

import { AccountAlreadyExistsError } from "../application/errors";
import type { AccountRepository } from "../application/ports";
import type {
  Account,
  IdentityRecord,
  IdentityRole,
  MemberProfile,
} from "../domain/identity";

type IdentityRow = {
  account_id: string;
  normalized_email: string;
  password_hash: string;
  status: Account["status"];
  email_verified_at: Date | null;
  account_created_at: Date;
  account_updated_at: Date;
  display_name: string;
  preferred_language: MemberProfile["preferredLanguage"];
  home_country: string | null;
  residence_country: string | null;
  profile_created_at: Date;
  profile_updated_at: Date;
  roles: string[];
};

const roles = new Set<IdentityRole>(["member", "provider", "moderator", "administrator"]);

function isIdentityRole(value: string): value is IdentityRole {
  return roles.has(value as IdentityRole);
}

function mapIdentityRow(row: IdentityRow): IdentityRecord {
  return {
    account: {
      id: row.account_id,
      normalizedEmail: row.normalized_email,
      passwordHash: row.password_hash,
      status: row.status,
      emailVerifiedAt: row.email_verified_at,
      createdAt: row.account_created_at,
      updatedAt: row.account_updated_at,
    },
    profile: {
      accountId: row.account_id,
      displayName: row.display_name,
      preferredLanguage: row.preferred_language,
      homeCountry: row.home_country,
      residenceCountry: row.residence_country,
      createdAt: row.profile_created_at,
      updatedAt: row.profile_updated_at,
    },
    roles: row.roles.filter(isIdentityRole),
  };
}

export class PostgresAccountRepository implements AccountRepository {
  constructor(private readonly db: Sql) {}

  async findById(accountId: string): Promise<IdentityRecord | null> {
    const rows = await this.db<IdentityRow[]>`
      SELECT
        a.id AS account_id,
        a.normalized_email,
        a.password_hash,
        a.status,
        a.email_verified_at,
        a.created_at AS account_created_at,
        a.updated_at AS account_updated_at,
        p.display_name,
        p.preferred_language,
        p.home_country,
        p.residence_country,
        p.created_at AS profile_created_at,
        p.updated_at AS profile_updated_at,
        COALESCE(array_agg(ra.role) FILTER (WHERE ra.role IS NOT NULL), ARRAY[]::text[]) AS roles
      FROM accounts a
      INNER JOIN member_profiles p ON p.account_id = a.id
      LEFT JOIN role_assignments ra ON ra.account_id = a.id
      WHERE a.id = ${accountId}
      GROUP BY a.id, p.account_id
      LIMIT 1
    `;

    return rows[0] ? mapIdentityRow(rows[0]) : null;
  }

  async findByNormalizedEmail(normalizedEmail: string): Promise<IdentityRecord | null> {
    const rows = await this.db<IdentityRow[]>`
      SELECT
        a.id AS account_id,
        a.normalized_email,
        a.password_hash,
        a.status,
        a.email_verified_at,
        a.created_at AS account_created_at,
        a.updated_at AS account_updated_at,
        p.display_name,
        p.preferred_language,
        p.home_country,
        p.residence_country,
        p.created_at AS profile_created_at,
        p.updated_at AS profile_updated_at,
        COALESCE(array_agg(ra.role) FILTER (WHERE ra.role IS NOT NULL), ARRAY[]::text[]) AS roles
      FROM accounts a
      INNER JOIN member_profiles p ON p.account_id = a.id
      LEFT JOIN role_assignments ra ON ra.account_id = a.id
      WHERE a.normalized_email = ${normalizedEmail}
      GROUP BY a.id, p.account_id
      LIMIT 1
    `;

    return rows[0] ? mapIdentityRow(rows[0]) : null;
  }

  async create(account: Account, profile: MemberProfile): Promise<IdentityRecord> {
    try {
      await this.db.begin(async (transaction) => {
        await transaction`
          INSERT INTO accounts (
            id, normalized_email, password_hash, status, email_verified_at, created_at, updated_at
          ) VALUES (
            ${account.id}, ${account.normalizedEmail}, ${account.passwordHash}, ${account.status},
            ${account.emailVerifiedAt}, ${account.createdAt}, ${account.updatedAt}
          )
        `;
        await transaction`
          INSERT INTO member_profiles (
            account_id, display_name, preferred_language, home_country, residence_country, created_at, updated_at
          ) VALUES (
            ${profile.accountId}, ${profile.displayName}, ${profile.preferredLanguage},
            ${profile.homeCountry}, ${profile.residenceCountry}, ${profile.createdAt}, ${profile.updatedAt}
          )
        `;
        await transaction`
          INSERT INTO role_assignments (id, account_id, role, created_at)
          VALUES (${randomUUID()}, ${account.id}, 'member', ${account.createdAt})
        `;
      });
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new AccountAlreadyExistsError();
      }

      throw error;
    }

    return { account, profile, roles: ["member"] };
  }
}

function isUniqueViolation(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}
