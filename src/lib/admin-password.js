import crypto from "node:crypto";
import { promisify } from "node:util";

const pbkdf2 = promisify(crypto.pbkdf2);
const HASH_ALGORITHM = "pbkdf2-sha256";
const HASH_ITERATIONS = 310_000;
const HASH_BYTES = 32;
const SALT_BYTES = 16;

export async function hashAdminPassword(password) {
  if (typeof password !== "string" || !password) {
    throw new Error(
      "An admin password is required to initialize the admin account."
    );
  }

  const salt = crypto.randomBytes(SALT_BYTES);
  const hash = await pbkdf2(
    password,
    salt,
    HASH_ITERATIONS,
    HASH_BYTES,
    "sha256"
  );

  return [
    HASH_ALGORITHM,
    HASH_ITERATIONS,
    salt.toString("base64"),
    hash.toString("base64"),
  ].join("$");
}

export async function verifyAdminPassword(password, storedHash) {
  if (typeof password !== "string" || typeof storedHash !== "string") {
    return false;
  }

  const [algorithm, iterationsValue, saltValue, hashValue, extra] =
    storedHash.split("$");
  if (
    algorithm !== HASH_ALGORITHM ||
    Number(iterationsValue) !== HASH_ITERATIONS ||
    !saltValue ||
    !hashValue ||
    extra !== undefined
  ) {
    return false;
  }

  const salt = Buffer.from(saltValue, "base64");
  const expectedHash = Buffer.from(hashValue, "base64");
  if (salt.length !== SALT_BYTES || expectedHash.length !== HASH_BYTES) {
    return false;
  }

  const actualHash = await pbkdf2(
    password,
    salt,
    HASH_ITERATIONS,
    HASH_BYTES,
    "sha256"
  );
  return crypto.timingSafeEqual(actualHash, expectedHash);
}
