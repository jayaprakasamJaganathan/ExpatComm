import { describe, expect, it } from "vitest";

import { createSession, hashSessionToken, resolveSession, revokeSession, sessionDurationMs } from "./sessions";
import { SessionUnavailableError } from "./errors";
import type { Session } from "../domain/identity";
import type { SessionRepository } from "./ports";

class TestSessionRepository implements SessionRepository {
  readonly records = new Map<string, Session>();

  async create(session: Session): Promise<Session> {
    this.records.set(session.id, session);
    return session;
  }

  async findActiveByTokenHash(tokenHash: string, now: Date): Promise<Session | null> {
    return [...this.records.values()].find(
      (session) =>
        session.tokenHash === tokenHash &&
        session.revokedAt === null &&
        session.expiresAt > now,
    ) ?? null;
  }

  async revokeById(sessionId: string, revokedAt: Date): Promise<void> {
    const session = this.records.get(sessionId);
    if (session) this.records.set(sessionId, { ...session, revokedAt, lastSeenAt: revokedAt });
  }
}

describe("sessions", () => {
  it("stores only a hash and resolves a raw token", async () => {
    const sessions = new TestSessionRepository();
    const now = new Date("2026-11-25T12:00:00.000Z");
    const created = await createSession("account-1", {
      sessions,
      clock: () => now,
      idFactory: () => "session-1",
      tokenFactory: () => Buffer.from("a-secure-token"),
    });

    expect(created.rawToken).toBe("YS1zZWN1cmUtdG9rZW4");
    expect(created.session.tokenHash).toBe(hashSessionToken(created.rawToken));
    expect(created.session.tokenHash).not.toBe(created.rawToken);
    expect(created.session.expiresAt.getTime()).toBe(now.getTime() + sessionDurationMs);
    await expect(resolveSession(created.rawToken, { sessions, clock: () => now })).resolves.toEqual(created.session);
  });

  it("rejects expired and revoked sessions", async () => {
    const sessions = new TestSessionRepository();
    const now = new Date("2026-11-25T12:00:00.000Z");
    const created = await createSession("account-1", {
      sessions,
      clock: () => now,
      idFactory: () => "session-1",
      tokenFactory: () => Buffer.from("a-secure-token"),
    });

    await expect(
      resolveSession(created.rawToken, { sessions, clock: () => new Date(now.getTime() + sessionDurationMs) }),
    ).rejects.toBeInstanceOf(SessionUnavailableError);

    await revokeSession(created.rawToken, { sessions, clock: () => now });
    await expect(resolveSession(created.rawToken, { sessions, clock: () => now })).rejects.toBeInstanceOf(
      SessionUnavailableError,
    );
  });
});
