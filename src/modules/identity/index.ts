export { authenticateAccount } from "./application/authenticate-account";
export { createSession, hashSessionToken, resolveSession, revokeSession } from "./application/sessions";
export { registerAccount } from "./application/register-account";
export type {
  RegisterAccountDependencies,
  RegisterAccountInput,
} from "./application/register-account";
export type { CreateSessionDependencies, CreatedSession } from "./application/sessions";
export type { AccountRepository, PasswordHasher, PasswordVerifier, SessionRepository } from "./application/ports";
export { AccountAlreadyExistsError, IdentityApplicationError, InvalidCredentialsError, SessionUnavailableError } from "./application/errors";
export type {
  Account,
  AccountStatus,
  IdentityRecord,
  IdentityRole,
  MemberProfile,
  Session,
  SupportedLanguage,
} from "./domain/identity";
