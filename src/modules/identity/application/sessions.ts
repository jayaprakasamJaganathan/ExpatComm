import { createHash, randomBytes, randomUUID } from "node:crypto";

import { SessionUnavailableError } from "./errors";
import type { Session } from "../domain/identity";
import type { SessionRepository } from "./ports";

const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export interface CreateSessionDependencies {
  sessions: SessionRepository;
  clock?: () => Date;
  idFactory?: () => string;
  tokenFactory?: () => Buffer;
}

export interface CreatedSession {
  session: Session;
  rawToken: string;
}

export async function createSession(
  accountId: string,
  dependencies: CreateSessionDependencies,
): Promise<CreatedSession> {
  const now = dependencies.clock?.() ?? new Date();
  const rawToken = (dependencies.tokenFactory?.() ?? randomBytes(32)).toString("base64url");
  const session: Session = {
    id: dependencies.idFactory?.() ?? randomUUID(),
    accountId,
    tokenHash: hashSessionToken(rawToken),
    expiresAt: new Date(now.getTime() + SESSION_DURATION_MS),
    revokedAt: null,
    createdAt: now,
    lastSeenAt: now,
  };

  return { session: await dependencies.sessions.create(session), rawToken };
}

export async function resolveSession(
  rawToken: string,
  dependencies: { sessions: SessionRepository; clock?: () => Date },
): Promise<Session> {
  const now = dependencies.clock?.() ?? new Date();
  const session = await dependencies.sessions.findActiveByTokenHash(hashSessionToken(rawToken), now);

  if (!session) {
    throw new SessionUnavailableError();
  }

  return session;
}

export async function revokeSession(
  rawToken: string,
  dependencies: { sessions: SessionRepository; clock?: () => Date },
): Promise<void> {
  const session = await resolveSession(rawToken, dependencies);
  await dependencies.sessions.revokeById(session.id, dependencies.clock?.() ?? new Date());
}

export function hashSessionToken(rawToken: string): string {
  return createHash("sha256").update(rawToken, "utf8").digest("hex");
}

export const sessionDurationMs = SESSION_DURATION_MS;
