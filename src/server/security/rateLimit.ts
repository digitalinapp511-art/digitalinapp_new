interface RateEntry {
  timestamps: number[];
}

declare global {
  var __diaRateLimitStore: Map<string, RateEntry> | undefined;
}

const store = (globalThis.__diaRateLimitStore ??= new Map<string, RateEntry>());

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const entry = store.get(key) ?? { timestamps: [] };
  const valid = entry.timestamps.filter((t) => t > cutoff);

  if (valid.length >= maxRequests) {
    const oldest = valid[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, { timestamps: valid });
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  valid.push(now);
  store.set(key, { timestamps: valid });
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - valid.length),
    retryAfterSeconds: 0,
  };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headers.get("x-real-ip") || "127.0.0.1";
}
