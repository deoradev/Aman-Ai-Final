# Aman Digital Care — The friend who stays

Private, judgment-free AI companion for addiction recovery and mental
wellness. 24/7, in Hindi and English, on any phone. Free.

Aman is a companion, not a replacement for professional care. Crisis
help (SOS, counsellor contact, helplines) is always one tap away.

## Experience principles
- **One promise, everywhere:** "The friend who stays."
- **Voice-orb first:** open, tap the light, speak. Typing is the alternative.
- **Guest-first:** no signup or language wall before the first conversation.
- **Four calm spaces:** Talk · Today · Journey · Support.
- **No pressure design:** no streak guilt, no scores.
- **Your words stay yours:** local-first data, memory only with consent.

## Stack
React 19 + TypeScript + Vite, Express server proxying Gemini
(`GEMINI_API_KEY` stays server-side), Capacitor for mobile, PWA-ready.
Locales: English, Hindi, Spanish.

## Run locally
```bash
npm install
# set GEMINI_API_KEY in .env.local
npm run dev        # Express + Vite on http://localhost:3000
npm run build      # production build (client + server bundle)
npm start          # serve production build
```

## Known blockers before public push
- `/api/proxy` needs auth + rate-limiting (quota abuse risk).
- Static-only deploys (e.g. Vercel rewrites) have no `/api/proxy`;
  deploy the Express server or add a serverless function.
- App code lives in `Aman-Ai--main/` (legacy nesting) — flattening planned.
- HashRouter URLs undercut SEO — BrowserRouter planned.
