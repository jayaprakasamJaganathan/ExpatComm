import { NextResponse } from "next/server";

import { createSession, registerAccount } from "@/modules/identity";
import {
  applicationErrorResponse,
  createIdentityHttpDependencies,
  publicIdentity,
  readJson,
  setSessionCookie,
} from "@/modules/identity/presentation/http";

export async function POST(request: Request) {
  let dependencies: ReturnType<typeof createIdentityHttpDependencies> | undefined;

  try {
    const body = await readJson(request);
    dependencies = createIdentityHttpDependencies();
    const identity = await registerAccount(body, {
      accounts: dependencies.accounts,
      passwords: dependencies.passwords,
    });
    const createdSession = await createSession(identity.account.id, {
      sessions: dependencies.sessions,
    });
    const response = NextResponse.json({ account: publicIdentity(identity) }, { status: 201 });
    setSessionCookie(response, createdSession.rawToken);
    return response;
  } catch (error) {
    return applicationErrorResponse(error);
  } finally {
    await dependencies?.db.end();
  }
}
