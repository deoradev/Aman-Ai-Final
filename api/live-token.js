/**
 * Ephemeral token for Gemini Live (voice) sessions.
 *
 * Live voice is a WebSocket straight to Google — it cannot ride the HTTP
 * proxy, and the real GEMINI_API_KEY must never ship to the browser. So the
 * server mints a single-use, short-lived auth token (v1alpha auth_tokens)
 * locked to the Live model; the client connects with that token only.
 *
 * Body shape verified against @google/genai SDK serialization
 * (createAuthTokenConfigToMldev): uses / expireTime / newSessionExpireTime /
 * bidiGenerateContentSetup.setup.model / fieldMask.
 */
import { LIVE_MODEL, rateLimited, clientIp, sameOrigin } from "./_aman.js";

export const config = { maxDuration: 30 };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!sameOrigin(req)) {
    return res.status(403).json({ error: "Forbidden origin." });
  }
  if (rateLimited(`live-token:${clientIp(req)}`, 10)) {
    return res
      .status(429)
      .json({ error: "Too many voice sessions. Please wait a minute and try again." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "AI is not configured on the server yet." });
  }

  const now = Date.now();
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1alpha/auth_tokens",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          uses: 1,
          // Session may run up to 30 min; it must START within 2 minutes.
          expireTime: new Date(now + 30 * 60_000).toISOString(),
          newSessionExpireTime: new Date(now + 2 * 60_000).toISOString(),
          bidiGenerateContentSetup: {
            setup: { model: `models/${LIVE_MODEL}` },
          },
          // Lock only the model (set above); voice, system instruction,
          // tools and transcription stay client-configurable per session.
          fieldMask: [],
        }),
      }
    );
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.name) {
      return res.status(502).json({
        error: "Aman could not start a voice session. Please try again.",
        upstreamStatus: response.status,
        upstreamError: data?.error?.message || null,
      });
    }
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ token: data.name, model: LIVE_MODEL });
  } catch {
    return res
      .status(502)
      .json({ error: "Aman could not reach the AI service. Please try again." });
  }
}
