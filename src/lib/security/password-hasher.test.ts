import { describe, expect, it } from "vitest";

import { ScryptPasswordHasher } from "./password-hasher";

describe("ScryptPasswordHasher", () => {
  it("verifies a password without storing the original value", async () => {
    const hasher = new ScryptPasswordHasher();
    const encoded = await hasher.hash("a-secure-password");

    expect(encoded).toMatch(/^scrypt\$/);
    expect(encoded).not.toContain("a-secure-password");
    await expect(hasher.verify("a-secure-password", encoded)).resolves.toBe(true);
    await expect(hasher.verify("wrong-password", encoded)).resolves.toBe(false);
  });

  it("rejects malformed hashes safely", async () => {
    const hasher = new ScryptPasswordHasher();

    await expect(hasher.verify("a-secure-password", "not-a-password-hash")).resolves.toBe(false);
    await expect(hasher.verify("a-secure-password", "scrypt$c2FsdA$YWJj")).resolves.toBe(false);
  });
});
