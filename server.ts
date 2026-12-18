import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Readable } from "stream";

/**
 * Aman server — hardened Gemini proxy (Phase 3).
 * The API key never leaves the server. The proxy is NOT open:
 *  - same-origin requests only (Origin/Referer host must match)
 *  - per-IP rate limit
 *  - path allowlist: only model generation endpoints, nothing else
 *  - request-size cap
 * Keep api/proxy.js + api/live-token.js (Vercel) in sync with these rules.
 * Live voice is a WebSocket to Google: it uses a single-use ephemeral token
 * minted here (/api/live-token), never the real key, never the HTTP proxy.
 */

const LIVE_MODEL = "gemini-2.5-flash-native-audio-preview-12-2025";

const ALLOWED_PROXY_PATH =
  /^\/v1(beta|alpha)\/models\/[A-Za-z0-9._-]+(:(generateContent|streamGenerateContent|countTokens|embedContent))?$/;

const RATE_LIMIT = 60; // requests
const RATE_WINDOW_MS = 60_000; // per minute, per IP
const hits = new Map<string, number[]>();

function rateLimited(key: string, limit: number = RATE_LIMIT): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) hits.clear(); // crude memory guard
  return recent.length > limit;
}

function sameOrigin(req: express.Request): boolean {
  const host = req.headers.host;
  const origin = req.headers.origin || req.headers.referer;
  if (!origin) return true; // non-browser clients: rate limit + allowlist still apply
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "aman-digital-care",
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post("/api/live-token", express.json({ limit: "16kb" }), async (req, res) => {
    if (!sameOrigin(req)) {
      res.status(403).json({ error: "Forbidden origin." });
      return;
    }
    if (rateLimited(`live-token:${req.ip || "unknown"}`, 10)) {
      res.status(429).json({ error: "Too many voice sessions. Please wait a minute and try again." });
      return;
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: "AI is not configured on the server yet." });
      return;
    }
    const now = Date.now();
    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1alpha/auth_tokens",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({
            uses: 1,
            expireTime: new Date(now + 30 * 60_000).toISOString(),
            newSessionExpireTime: new Date(now + 2 * 60_000).toISOString(),
            bidiGenerateContentSetup: { setup: { model: `models/${LIVE_MODEL}` } },
            fieldMask: [],
          }),
        }
      );
      const data: any = await response.json().catch(() => ({}));
      if (!response.ok || !data.name) {
        res.status(502).json({ error: "Aman could not start a voice session. Please try again." });
        return;
      }
      res.setHeader("Cache-Control", "no-store");
      res.json({ token: data.name, model: LIVE_MODEL });
    } catch {
      res.status(502).json({ error: "Aman could not reach the AI service. Please try again." });
    }
  });

  app.use("/api/proxy", express.json({ limit: "4mb" }));

  app.use("/api/proxy", async (req, res) => {
    if (!sameOrigin(req)) {
      res.status(403).json({ error: "Forbidden origin." });
      return;
    }
    if (rateLimited(req.ip || "unknown")) {
      res.status(429).json({ error: "Too many requests. Please slow down and try again in a minute." });
      return;
    }
    // req.url is relative to /api/proxy, e.g. /v1beta/models/...:generateContent?alt=sse
    const [pathname, query] = req.url.split("?");
    if (!ALLOWED_PROXY_PATH.test(pathname)) {
      res.status(403).json({ error: "This endpoint is not available through the Aman proxy." });
      return;
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: "AI is not configured on the server yet." });
      return;
    }
    const targetUrl = `https://generativelanguage.googleapis.com${pathname}${query ? `?${query}` : ""}`;
    try {
      const response = await fetch(targetUrl, {
        method: req.method,
        headers: {
          "Content-Type": req.headers["content-type"] || "application/json",
          "x-goog-api-key": apiKey,
          "x-goog-api-client": (req.headers["x-goog-api-client"] as string) || "",
        },
        body:
          req.method !== "GET" && req.method !== "HEAD"
            ? JSON.stringify(req.body)
            : undefined,
      });
      res.status(response.status);
      response.headers.forEach((value, key) => {
        const lowerKey = key.toLowerCase();
        if (!["content-encoding", "content-length", "transfer-encoding"].includes(lowerKey)) {
          res.setHeader(key, value);
        }
      });
      if (response.body) {
        Readable.fromWeb(response.body as import("stream/web").ReadableStream).pipe(res);
      } else {
        res.end();
      }
    } catch (e: any) {
      res.status(502).json({ error: "Aman could not reach the AI service. Please try again." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { maxAge: "1d", index: false }));
    app.get("*all", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aman server running on http://localhost:${PORT}`);
  });
}

startServer();
