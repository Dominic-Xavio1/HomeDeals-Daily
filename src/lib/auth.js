import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SignJWT, jwtVerify } from "jose";
import { verifyAdminPassword } from "@/lib/admin-password";
import { query } from "@/lib/db";

export const ADMIN_COOKIE_NAME = "hdd_admin_token";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "JWT_SECRET environment variable is missing or too short (minimum 16 characters)."
    );
  }
  return new TextEncoder().encode(secret);
}

function verifyAdminMasterKey(password) {
  const masterKey = process.env.ADMIN_MASTER_KEY;
  if (!masterKey) return false;
  if (masterKey.length < 16) {
    throw new Error("ADMIN_MASTER_KEY must be at least 16 characters long.");
  }

  const passwordHash = crypto.createHash("sha256").update(password).digest();
  const masterKeyHash = crypto.createHash("sha256").update(masterKey).digest();
  return crypto.timingSafeEqual(passwordHash, masterKeyHash);
}

export async function authenticateAdmin(username, password) {
  if (
    typeof username !== "string" ||
    !username.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return null;
  }

  const { rows } = await query(
    "SELECT password_hash FROM admin_users WHERE username = LOWER($1) LIMIT 1",
    [username.trim()]
  );
  if (!rows[0]) return null;

  const isMasterKeyValid = verifyAdminMasterKey(password);
  const isAdminPasswordValid = await verifyAdminPassword(
    password,
    rows[0].password_hash
  );
  if (isMasterKeyValid) return "master-key";
  if (isAdminPasswordValid) return "password";
  return null;
}

export async function signAdminToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyAdminToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (payload.role !== "admin") return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export async function requireAdmin() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return {
        errorResponse: NextResponse.json(
          { error: "Authentication required." },
          { status: 401 }
        ),
      };
    }
    return { session };
  } catch (err) {
    return {
      errorResponse: NextResponse.json(
        { error: err.message || "Authentication configuration error." },
        { status: 500 }
      ),
    };
  }
}

export function getAdminCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
