/**
 * Vercel serverless Gemini proxy.
 *
 * Why not api/proxy/[...slug].js? In production the catch-all only matched a
 * single path segment, so every real SDK call
 * (/api/proxy/v1beta/models/<model>:generateContent) returned 404 and all AI
 * (chat, insights, translation, TTS) was broken. Instead vercel.json rewrites
 *   /api/proxy/:path*  ->  /api/proxy?slug=:path*
 * and this single handler reconstructs the upstream pathname from `slug`.
 *
 * Rules (twin: server.ts): same-origin only, per-IP rate limit, model-endpoint
 * allowlist, body-size cap. GEMINI_API_KEY never leaves the server.
 */
import { ALLOWED_PROXY_PATH, rateLimited, clientIp, sameOrigin } from "./_aman.js";

export const config = { maxDuration: 60 };

const MAX_BODY_BYTES = 4 * 1024 * 1024; // under Vercel's 4.5MB function limit

function slugToPathname(req) {
  let slug = req.query?.slug;
  if (Array.isArray(slug)) slug = slug.join("/");
  if (!slug) {
    // Direct hit without the rewrite: derive from the URL path.
    const path = (req.url || "").split("?")[0];
    slug = path.replace(/^\/api\/proxy\/?/, "");
  }
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* keep raw slug; allowlist below will judge it */
  }
  return `/${String(slug).replace(/^\/+/, "")}`;
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!sameOrigin(req)) {
    return res.status(403).json({ error: "Forbidden origin." });
  }
  if (rateLimited(`proxy:${clientIp(req)}`, 60)) {
    return res
      .status(429)
      .json({ error: "Too many requests. Please slow down and try again in a minute." });
  }

  const pathname = slugToPathname(req);
  if (!ALLOWED_PROXY_PATH.test(pathname)) {
    return res
      .status(403)
      .json({ error: "This endpoint is not available through the Aman proxy." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "AI is not configured on the server yet." });
  }

  let body;
  if (req.method === "POST") {
    body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) {
      return res.status(413).json({ error: "Request too large." });
    }
  }

  // Forward query string (e.g. alt=sse for streaming) minus our slug param.
  const params = new URLSearchParams((req.url || "").split("?")[1] || "");
  params.delete("slug");
  params.delete("path");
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
        body,
      }
    );
    res.status(response.status);
    const contentType = response.headers.get("content-type");
    if (contentType) res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "no-store");
    if (!response.body) return res.end();
    // Stream through so streamGenerateContent reaches the browser live.
    const reader = response.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    return res.end();
  } catch {
    if (!res.headersSent) {
      return res
        .status(502)
        .json({ error: "Aman could not reach the AI service. Please try again." });
    }
    return res.end();
  }
}
