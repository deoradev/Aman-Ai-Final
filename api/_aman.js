/**
 * Shared guards for Aman serverless endpoints (Vercel).
 * Underscore-prefixed: not a route. Keep rules in sync with server.ts.
 */

export const ALLOWED_PROXY_PATH =
  /^\/v1(beta|alpha)\/models\/[A-Za-z0-9._-]+(:(generateContent|streamGenerateContent|countTokens|embedContent))?$/;

export const LIVE_MODEL = "gemini-2.5-flash-native-audio-preview-12-2025";

const buckets = new Map();

export function rateLimited(key, limit, windowMs = 60_000) {
  const now = Date.now();
  const recent = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 10000) buckets.clear(); // crude memory guard
  return recent.length > limit;
}

export function clientIp(req) {
  return (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
}

/** Same-origin only when the browser tells us where it came from. */
export function sameOrigin(req) {
  const host = req.headers.host;
  const origin = req.headers.origin || req.headers.referer;
  if (!origin) return true; // non-browser clients: rate limit + allowlist still apply
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
