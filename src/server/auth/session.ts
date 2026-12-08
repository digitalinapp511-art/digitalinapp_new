import crypto from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import type { AdminSessionUser } from "@/types/cms";
import { getAdminById } from "@/server/repositories/cmsRepository";

export const SESSION_COOKIE_NAME = "dia_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 12; // Strict 12-hour session

declare global {
  var __diaEphemeralJwtSecret: string | undefined;
}

function getJwtSecret(): Uint8Array {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 32) {
    return new TextEncoder().encode(envSecret);
  }
  // Cryptographically random per-process fallback if JWT_SECRET is missing/weak
  const fallback = (globalThis.__diaEphemeralJwtSecret ??=
    crypto.randomBytes(48).toString("hex"));
  return new TextEncoder().encode(fallback);
}

export async function signAdminToken(user: AdminSessionUser): Promise<string> {
  return new SignJWT({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    tv: user.tokenVersion,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminSessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      typeof payload.tv !== "number"
    ) {
      return null;
    }

    const dbUser = await getAdminById(payload.sub);
    if (!dbUser || dbUser.tokenVersion !== payload.tv) {
      return null;
    }

    return {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      role: dbUser.role,
      tokenVersion: dbUser.tokenVersion,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export async function requireAdminSession(): Promise<AdminSessionUser> {
  const user = await getAdminSession();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
