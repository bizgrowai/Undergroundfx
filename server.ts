import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateQuoteReference,
  validateQuoteInput,
  type SanitizedQuote,
} from './src/utils/quoteValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredQuote extends SanitizedQuote {
  reference: string;
  createdAt: string;
}

const quotesByRequestId = new Map<string, StoredQuote>();
const submittedQuotes: StoredQuote[] = [];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/quote', (req, res) => {
    const result = validateQuoteInput(req.body);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    if (result.honeypot) {
      res.status(200).json({ reference: generateQuoteReference() });
      return;
    }

    const data = result.data;
    if (data.requestId && quotesByRequestId.has(data.requestId)) {
      const existing = quotesByRequestId.get(data.requestId)!;
      res.status(200).json({ reference: existing.reference });
      return;
    }

    const reference = generateQuoteReference(data.requestId);
    const record: StoredQuote = {
      ...data,
      reference,
      createdAt: new Date().toISOString(),
    };

    if (data.requestId) {
      quotesByRequestId.set(data.requestId, record);
    }
    submittedQuotes.push(record);

    res.status(201).json({ reference });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Underground FX server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
