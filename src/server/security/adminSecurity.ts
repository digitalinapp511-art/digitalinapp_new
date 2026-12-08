import crypto from "node:crypto";

interface LockRecord {
  failures: number;
  firstFailureAt: number;
  lockedUntil: number;
}

export interface SecurityAuditEntry {
  id: string;
  timestamp: string;
  event:
    | "LOGIN_SUCCESS"
    | "LOGIN_FAILED"
    | "LOCKED_OUT"
    | "INVALID_ORIGIN"
    | "PASSWORD_CHANGED"
    | "TOTP_ENABLED"
    | "TOTP_DISABLED"
    | "SESSIONS_REVOKED";
  email: string;
  ip: string;
  userAgent: string;
  detail: string;
}

const MAX_FAILURES = 5;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;
const LOCKOUT_DURATION_MS = 30 * 60 * 1000;

declare global {
  var __diaAdminLocks: Map<string, LockRecord> | undefined;
  var __diaSecurityAudit: SecurityAuditEntry[] | undefined;
}

const locks = (globalThis.__diaAdminLocks ??= new Map<string, LockRecord>());
const audit = (globalThis.__diaSecurityAudit ??= []);

export function checkLoginLockout(keys: string[]): {
  locked: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  for (const key of keys) {
    const rec = locks.get(key);
    if (rec && rec.lockedUntil > now) {
      return {
        locked: true,
        retryAfterSeconds: Math.max(1, Math.ceil((rec.lockedUntil - now) / 1000)),
      };
    }
  }
  return { locked: false, retryAfterSeconds: 0 };
}

export function recordFailedLogin(keys: string[]): {
  justLocked: boolean;
  attemptsRemaining: number;
} {
  const now = Date.now();
  let justLocked = false;
  let minRemaining = MAX_FAILURES;

  for (const key of keys) {
    const existing = locks.get(key);
    if (!existing || now - existing.firstFailureAt > FAILURE_WINDOW_MS) {
      locks.set(key, {
        failures: 1,
        firstFailureAt: now,
        lockedUntil: 0,
      });
      minRemaining = Math.min(minRemaining, MAX_FAILURES - 1);
      continue;
    }

    const nextFailures = existing.failures + 1;
    const lockedUntil =
      nextFailures >= MAX_FAILURES ? now + LOCKOUT_DURATION_MS : 0;
    if (lockedUntil > 0) justLocked = true;

    locks.set(key, {
      failures: nextFailures,
      firstFailureAt: existing.firstFailureAt,
      lockedUntil,
    });
    minRemaining = Math.min(minRemaining, Math.max(0, MAX_FAILURES - nextFailures));
  }

  return { justLocked, attemptsRemaining: minRemaining };
}

export function clearLoginLockout(keys: string[]): void {
  for (const key of keys) {
    locks.delete(key);
  }
}

export function logSecurityEvent(
  entry: Omit<SecurityAuditEntry, "id" | "timestamp">
): void {
  audit.unshift({
    id: crypto.randomUUID().slice(0, 8),
    timestamp: new Date().toISOString(),
    ...entry,
  });
  if (audit.length > 50) {
    audit.length = 50;
  }
}

export function getSecurityAuditLogs(): SecurityAuditEntry[] {
  return [...audit];
}

export function assertSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin) return true; // Non-browser API/same-origin without Origin header
  try {
    const parsedOrigin = new URL(origin);
    if (!host) return false;
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export async function constantAuthDelay(ms = 320): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
