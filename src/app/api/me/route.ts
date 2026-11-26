import { NextResponse } from "next/server";

import { resolveSession } from "@/modules/identity";
import {
  applicationErrorResponse,
  clearSessionCookie,
  createIdentityHttpDependencies,
  publicIdentity,
  readSessionToken,
} from "@/modules/identity/presentation/http";

export async function GET(request: Request) {
  const rawToken = readSessionToken(request);

  if (!rawToken) {
    return NextResponse.json({ code: "UNAUTHENTICATED", message: "Authentication is required." }, { status: 401 });
  }

  let dependencies: ReturnType<typeof createIdentityHttpDependencies> | undefined;

  try {
    dependencies = createIdentityHttpDependencies();
    const session = await resolveSession(rawToken, { sessions: dependencies.sessions });
    const identity = await dependencies.accounts.findById(session.accountId);

    if (!identity || identity.account.status !== "active") {
      const response = NextResponse.json(
        { code: "UNAUTHENTICATED", message: "Authentication is required." },
        { status: 401 },
      );
      clearSessionCookie(response);
      return response;
    }

    return NextResponse.json({ account: publicIdentity(identity) });
  } catch (error) {
    return applicationErrorResponse(error);
  } finally {
    await dependencies?.db.end();
  }
}
