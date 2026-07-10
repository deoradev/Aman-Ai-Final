import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Readable } from 'stream';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for the proxy
  app.use('/api/proxy', express.json({ limit: '50mb' }));

  app.use('/api/proxy', async (req, res) => {
    // In app.use('/api/proxy'), req.url is relative to /api/proxy
    // e.g., if requesting /api/proxy/v1alpha/..., req.url is /v1alpha/...
    const targetUrl = `https://generativelanguage.googleapis.com${req.url}`;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: 'Missing GEMINI_API_KEY environment variable on the server.' });
      return;
    }

    try {
      const response = await fetch(targetUrl, {
        method: req.method,
        headers: {
          'Content-Type': req.headers['content-type'] || 'application/json',
          'x-goog-api-key': apiKey,
          'x-goog-api-client': (req.headers['x-goog-api-client'] as string) || ''
        },
        body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined
      });

      res.status(response.status);
      response.headers.forEach((value, key) => {
        const lowerKey = key.toLowerCase();
        if (lowerKey !== 'content-encoding' && lowerKey !== 'content-length' && lowerKey !== 'transfer-encoding') {
           res.setHeader(key, value);
        }
      });

      if (response.body) {
        Readable.fromWeb(response.body as import('stream/web').ReadableStream).pipe(res);
      } else {
        res.end();
      }
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Important: Express v4 uses '*', but Express v5 uses '*all' or regex
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
