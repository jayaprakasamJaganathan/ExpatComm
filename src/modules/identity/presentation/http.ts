import { NextResponse } from "next/server";

import { createDatabaseClient } from "@/lib/db/connection";
import { ScryptPasswordHasher } from "@/lib/security/password-hasher";
import { AccountAlreadyExistsError, IdentityApplicationError, InvalidCredentialsError, SessionUnavailableError } from "../application/errors";
import { PostgresAccountRepository } from "../infrastructure/postgres-account-repository";
import { PostgresSessionRepository } from "../infrastructure/postgres-session-repository";
import type { IdentityRecord } from "../domain/identity";

export const sessionCookieName = "expatcomm_session";
export const sessionMaxAgeSeconds = 30 * 24 * 60 * 60;

export function createIdentityHttpDependencies() {
  const db = createDatabaseClient();
  const accounts = new PostgresAccountRepository(db);
  const sessions = new PostgresSessionRepository(db);
  const passwords = new ScryptPasswordHasher();

  return { db, accounts, sessions, passwords };
}

export function publicIdentity(identity: IdentityRecord) {
  return {
    id: identity.account.id,
    email: identity.account.normalizedEmail,
    status: identity.account.status,
    profile: identity.profile,
    roles: identity.roles,
  };
}

export function readSessionToken(request: Request): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${sessionCookieName}=`));

  if (!cookie) return null;

  try {
    return decodeURIComponent(cookie.slice(sessionCookieName.length + 1));
  } catch {
    return null;
  }
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new IdentityApplicationError("Request body is invalid.", "INVALID_INPUT");
  }
}

export function setSessionCookie(response: NextResponse, rawToken: string): void {
  response.cookies.set(sessionCookieName, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionMaxAgeSeconds,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function applicationErrorResponse(error: unknown): NextResponse {
  if (error instanceof AccountAlreadyExistsError) {
    return NextResponse.json({ code: error.code, message: error.message }, { status: 409 });
  }

  if (error instanceof InvalidCredentialsError || error instanceof SessionUnavailableError) {
    return NextResponse.json({ code: "UNAUTHENTICATED", message: error.message }, { status: 401 });
  }

  if (error instanceof IdentityApplicationError && error.code === "INVALID_INPUT") {
    return NextResponse.json({ code: error.code, message: error.message }, { status: 400 });
  }

  return NextResponse.json(
    { code: "SERVICE_UNAVAILABLE", message: "The identity service is temporarily unavailable." },
    { status: 503 },
  );
}
