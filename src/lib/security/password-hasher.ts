import { randomBytes, scrypt as callbackScrypt, timingSafeEqual } from "node:crypto";

import type { PasswordHasher, PasswordVerifier } from "@/modules/identity";

const KEY_LENGTH = 64;
const SALT_LENGTH = 16;
const SCRYPT_OPTIONS = {
  N: 16_384,
  r: 8,
  p: 1,
  maxmem: 32 * 1024 * 1024,
};

function deriveKey(password: string, salt: Buffer, keyLength: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    callbackScrypt(password, salt, keyLength, SCRYPT_OPTIONS, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(derivedKey as Buffer);
    });
  });
}

export class ScryptPasswordHasher implements PasswordHasher, PasswordVerifier {
  async hash(password: string): Promise<string> {
    const salt = randomBytes(SALT_LENGTH);
    const derivedKey = await deriveKey(password, salt, KEY_LENGTH);
    return `scrypt$${salt.toString("base64url")}$${derivedKey.toString("base64url")}`;
  }

  async verify(password: string, encodedHash: string): Promise<boolean> {
    const [algorithm, encodedSalt, encodedKey] = encodedHash.split("$");

    if (algorithm !== "scrypt" || !encodedSalt || !encodedKey) {
      return false;
    }

    try {
      const salt = Buffer.from(encodedSalt, "base64url");
      const expectedKey = Buffer.from(encodedKey, "base64url");

      if (salt.length !== SALT_LENGTH || expectedKey.length !== KEY_LENGTH) {
        return false;
      }

      const actualKey = await deriveKey(password, salt, expectedKey.length);
      return actualKey.length === expectedKey.length && timingSafeEqual(actualKey, expectedKey);
    } catch {
      return false;
    }
  }
}
