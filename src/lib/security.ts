// Shared Security Utilities: Rate Limiting, Input Sanitization & XSS/NoSQL-Injection Protection

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Simple sliding-window in-memory rate limiter per client IP + route key.
 * Protects MongoDB and SMTP endpoints from spam floods and brute-force abuse.
 */
export function checkRateLimit(
  req: Request,
  routeKey: string,
  maxRequests = 12,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const ip = (forwarded?.split(",")[0] || realIp || "unknown").trim();
  const key = `${routeKey}:${ip}`;
  const now = Date.now();

  // Periodic cleanup to keep memory bounded
  if (rateLimitStore.size > 1000) {
    for (const [k, entry] of rateLimitStore.entries()) {
      if (entry.resetAt < now) rateLimitStore.delete(k);
    }
  }

  const existing = rateLimitStore.get(key);
  if (!existing || existing.resetAt < now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Coerces unknown input to a clean, bounded string (blocks NoSQL object injection like {$ne: null}).
 */
export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\0/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes HTML special characters before interpolating user input into email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates email format cleanly without ReDoS risk.
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
