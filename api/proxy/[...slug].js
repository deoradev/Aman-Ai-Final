/**
 * Vercel serverless twin of server.ts /api/proxy (Phase 3).
 * Same rules: same-origin only, per-IP rate limit, path allowlist.
 * Set GEMINI_API_KEY in Vercel project env vars. Never expose it client-side.
 */
const ALLOWED_PROXY_PATH =
  /^\/v1(beta|alpha)\/models\/[A-Za-z0-9._-]+(:(generateContent|streamGenerateContent|countTokens|embedContent))?$/;

const RATE_LIMIT = 60;
const RATE_WINDOW_MS = 60_000;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10000) hits.clear();
  return recent.length > RATE_LIMIT;
}

export default async function handler(req, res) {
  const host = req.headers.host;
  const origin = req.headers.origin || req.headers.referer;
  if (origin) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ error: "Forbidden origin." });
      }
    } catch {
      return res.status(403).json({ error: "Forbidden origin." });
    }
  }
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return res
      .status(429)
      .json({ error: "Too many requests. Please slow down and try again in a minute." });
  }
  const slug = Array.isArray(req.query.slug) ? req.query.slug.join("/") : req.query.slug || "";
  const pathname = `/${slug}`;
  if (!ALLOWED_PROXY_PATH.test(pathname)) {
    return res
      .status(403)
      .json({ error: "This endpoint is not available through the Aman proxy." });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "AI is not configured on the server yet." });
  }
  const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  // Strip Vercel's slug param from the forwarded query string.
  const params = new URLSearchParams(query);
  params.delete("slug");
  const qs = params.toString();
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com${pathname}${qs ? `?${qs}` : ""}`,
      {
        method: req.method,
        headers: {
          "Content-Type": req.headers["content-type"] || "application/json",
          "x-goog-api-key": apiKey,
          "x-goog-api-client": req.headers["x-goog-api-client"] || "",
        },
        body:
          req.method !== "GET" && req.method !== "HEAD"
            ? JSON.stringify(req.body)
            : undefined,
      }
    );
    res.status(response.status);
    response.headers.forEach((value, key) => {
      const lower = key.toLowerCase();
      if (!["content-encoding", "content-length", "transfer-encoding"].includes(lower)) {
        res.setHeader(key, value);
      }
    });
    const text = await response.text();
    res.send(text);
  } catch {
    res.status(502).json({ error: "Aman could not reach the AI service. Please try again." });
  }
}
