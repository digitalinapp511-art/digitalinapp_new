import { NextResponse } from "next/server";
import { loginSchema } from "@/server/validation/schemas";
import { authenticateAdmin } from "@/server/repositories/cmsRepository";
import { SESSION_COOKIE_NAME, signAdminToken } from "@/server/auth/session";
import { getClientIp } from "@/server/security/rateLimit";
import {
  assertSameOrigin,
  checkLoginLockout,
  clearLoginLockout,
  constantAuthDelay,
  logSecurityEvent,
  recordFailedLogin,
} from "@/server/security/adminSecurity";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const ua = (req.headers.get("user-agent") || "unknown").slice(0, 120);

  if (!assertSameOrigin(req)) {
    logSecurityEvent({
      event: "INVALID_ORIGIN",
      email: "unknown",
      ip,
      userAgent: ua,
      detail: "Blocked cross-origin login request",
    });
    return NextResponse.json({ error: "Forbidden request origin." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    await constantAuthDelay();
    return NextResponse.json(
      { error: "Valid email, password, and 6-digit security code are required." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();
  const lockKeys = [`ip:${ip}`, `email:${normalizedEmail}`];
  const lockStatus = checkLoginLockout(lockKeys);

  if (lockStatus.locked) {
    logSecurityEvent({
      event: "LOCKED_OUT",
      email: normalizedEmail,
      ip,
      userAgent: ua,
      detail: `Blocked during 30m lockout (${lockStatus.retryAfterSeconds}s left)`,
    });
    return NextResponse.json(
      {
        error: `Account temporarily locked after repeated failures. Retry in ${Math.ceil(lockStatus.retryAfterSeconds / 60)} minutes.`,
      },
      { status: 429 }
    );
  }

  const user = await authenticateAdmin(
    normalizedEmail,
    parsed.data.password,
    parsed.data.securityCode
  );

  if (!user) {
    const res = recordFailedLogin(lockKeys);
    logSecurityEvent({
      event: "LOGIN_FAILED",
      email: normalizedEmail,
      ip,
      userAgent: ua,
      detail: res.justLocked
        ? "5th consecutive failure — locked for 30 minutes"
        : `Failed login (${res.attemptsRemaining} attempts remaining before lockout)`,
    });
    await constantAuthDelay(380);
    return NextResponse.json(
      {
        error:
          "Authentication failed. Verify your email, password, and 6-digit security code.",
      },
      { status: 401 }
    );
  }

  clearLoginLockout(lockKeys);
  logSecurityEvent({
    event: "LOGIN_SUCCESS",
    email: user.email,
    ip,
    userAgent: ua,
    detail: user.totpEnabled
      ? "Authenticated with Password + TOTP 2FA"
      : "Authenticated with Password + Security PIN",
  });

  const token = await signAdminToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    tokenVersion: user.tokenVersion,
  });

  const response = NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return response;
}
