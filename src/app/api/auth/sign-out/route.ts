import { NextResponse } from "next/server";

import { revokeSession } from "@/modules/identity";
import {
  clearSessionCookie,
  createIdentityHttpDependencies,
  readSessionToken,
} from "@/modules/identity/presentation/http";

export async function POST(request: Request) {
  const response = new NextResponse(null, { status: 204 });
  const rawToken = readSessionToken(request);

  if (!rawToken) {
    clearSessionCookie(response);
    return response;
  }

  let dependencies: ReturnType<typeof createIdentityHttpDependencies> | undefined;

  try {
    dependencies = createIdentityHttpDependencies();
    await revokeSession(rawToken, { sessions: dependencies.sessions });
  } catch {
    // Sign-out is intentionally idempotent. The browser cookie is cleared even when the session is gone.
  } finally {
    await dependencies?.db.end();
  }

  clearSessionCookie(response);
  return response;
}
