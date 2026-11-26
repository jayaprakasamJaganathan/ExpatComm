import type { Sql } from "postgres";

import type { Session } from "../domain/identity";
import type { SessionRepository } from "../application/ports";

type SessionRow = {
  id: string;
  account_id: string;
  token_hash: string;
  expires_at: Date;
  revoked_at: Date | null;
  created_at: Date;
  last_seen_at: Date;
};

function mapSessionRow(row: SessionRow): Session {
  return {
    id: row.id,
    accountId: row.account_id,
    tokenHash: row.token_hash,
    expiresAt: row.expires_at,
    revokedAt: row.revoked_at,
    createdAt: row.created_at,
    lastSeenAt: row.last_seen_at,
  };
}

export class PostgresSessionRepository implements SessionRepository {
  constructor(private readonly db: Sql) {}

  async create(session: Session): Promise<Session> {
    await this.db`
      INSERT INTO sessions (
        id, account_id, token_hash, expires_at, revoked_at, created_at, last_seen_at
      ) VALUES (
        ${session.id}, ${session.accountId}, ${session.tokenHash}, ${session.expiresAt},
        ${session.revokedAt}, ${session.createdAt}, ${session.lastSeenAt}
      )
    `;

    return session;
  }

  async findActiveByTokenHash(tokenHash: string, now: Date): Promise<Session | null> {
    const rows = await this.db<SessionRow[]>`
      SELECT id, account_id, token_hash, expires_at, revoked_at, created_at, last_seen_at
      FROM sessions
      WHERE token_hash = ${tokenHash}
        AND revoked_at IS NULL
        AND expires_at > ${now}
      LIMIT 1
    `;

    return rows[0] ? mapSessionRow(rows[0]) : null;
  }

  async revokeById(sessionId: string, revokedAt: Date): Promise<void> {
    await this.db`
      UPDATE sessions
      SET revoked_at = ${revokedAt}, last_seen_at = ${revokedAt}
      WHERE id = ${sessionId} AND revoked_at IS NULL
    `;
  }
}
