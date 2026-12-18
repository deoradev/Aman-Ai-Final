/** Liveness probe (twin of server.ts /api/health). No secrets, no AI call. */
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    service: "aman-digital-care",
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
}
