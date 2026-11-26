export class IdentityApplicationError extends Error {
  constructor(
    message: string,
    public readonly code: "INVALID_INPUT" | "ACCOUNT_EXISTS" | "ACCOUNT_UNAVAILABLE",
  ) {
    super(message);
    this.name = "IdentityApplicationError";
  }
}

export class AccountAlreadyExistsError extends IdentityApplicationError {
  constructor() {
    super("An account with these credentials already exists.", "ACCOUNT_EXISTS");
  }
}

export class InvalidCredentialsError extends IdentityApplicationError {
  constructor() {
    super("The email or password is incorrect.", "INVALID_INPUT");
  }
}

export class SessionUnavailableError extends IdentityApplicationError {
  constructor() {
    super("The session is invalid or has expired.", "ACCOUNT_UNAVAILABLE");
  }
}
