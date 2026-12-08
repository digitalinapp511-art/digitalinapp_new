import { NextResponse } from "next/server";
import {
  requireAdminSession,
  SESSION_COOKIE_NAME,
  signAdminToken,
} from "@/server/auth/session";
import {
  getAdminById,
  revokeAllAdminSessions,
  rotateAdminPassword,
  updateAdminTotpSettings,
} from "@/server/repositories/cmsRepository";
import { buildTotpUri } from "@/server/auth/totp";
import {
  assertSameOrigin,
  getSecurityAuditLogs,
  logSecurityEvent,
} from "@/server/security/adminSecurity";
import { getClientIp } from "@/server/security/rateLimit";
import { strongPasswordSchema } from "@/server/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await requireAdminSession();
    const admin = await getAdminById(session.id);
    if (!admin) {
      return NextResponse.json({ error: "Admin not found" }, { status: 404 });
    }

    return NextResponse.json({
      email: admin.email,
      totpEnabled: admin.totpEnabled,
      totpSecret: admin.totpSecret,
      otpauthUri: buildTotpUri(admin.email, admin.totpSecret),
      tokenVersion: admin.tokenVersion,
      auditLogs: getSecurityAuditLogs(),
    });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Security query failed" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!assertSameOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
    }

    const session = await requireAdminSession();
    const ip = getClientIp(req.headers);
    const ua = (req.headers.get("user-agent") || "unknown").slice(0, 120);
    const body = await req.json().catch(() => null);
    const action = body?.action;

    if (action === "change-password") {
      const parsed = strongPasswordSchema.safeParse(body?.newPassword);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Weak password" },
          { status: 400 }
        );
      }

      const result = await rotateAdminPassword(
        session.id,
        String(body?.currentPassword ?? ""),
        parsed.data
      );
      if (!result.ok || !result.tokenVersion) {
        return NextResponse.json(
          { error: result.error || "Password rotation failed" },
          { status: 400 }
        );
      }

      logSecurityEvent({
        event: "PASSWORD_CHANGED",
        email: session.email,
        ip,
        userAgent: ua,
        detail: "Admin password updated; previous tokens invalidated",
      });

      const nextToken = await signAdminToken({
        ...session,
        tokenVersion: result.tokenVersion,
      });

      const response = NextResponse.json({
        ok: true,
        message: "Password updated and all other sessions invalidated.",
      });
      response.cookies.set(SESSION_COOKIE_NAME, nextToken, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 12,
      });
      return response;
    }

    if (action === "enable-totp") {
      const res = await updateAdminTotpSettings(
        session.id,
        "enable",
        String(body?.code ?? "")
      );
      if (!res.ok) {
        return NextResponse.json({ error: res.error }, { status: 400 });
      }
      logSecurityEvent({
        event: "TOTP_ENABLED",
        email: session.email,
        ip,
        userAgent: ua,
        detail: "Google Authenticator 2FA enabled",
      });
      return NextResponse.json({ ok: true, totpEnabled: true });
    }

    if (action === "disable-totp") {
      await updateAdminTotpSettings(session.id, "disable");
      logSecurityEvent({
        event: "TOTP_DISABLED",
        email: session.email,
        ip,
        userAgent: ua,
        detail: "Reverted to Security PIN 2nd factor",
      });
      return NextResponse.json({ ok: true, totpEnabled: false });
    }

    if (action === "rotate-totp") {
      const res = await updateAdminTotpSettings(session.id, "rotate-secret");
      return NextResponse.json({
        ok: true,
        totpSecret: res.totpSecret,
        otpauthUri: buildTotpUri(session.email, res.totpSecret || ""),
        totpEnabled: false,
      });
    }

    if (action === "revoke-sessions") {
      await revokeAllAdminSessions(session.id);
      logSecurityEvent({
        event: "SESSIONS_REVOKED",
        email: session.email,
        ip,
        userAgent: ua,
        detail: "All admin sessions forcefully revoked",
      });
      const response = NextResponse.json({ ok: true, revoked: true });
      response.cookies.set(SESSION_COOKIE_NAME, "", {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
      });
      return response;
    }

    return NextResponse.json({ error: "Unsupported security action" }, { status: 400 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Security update failed" }, { status: 500 });
  }
}
