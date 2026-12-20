import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'contact-messages.json');

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
  deliveryMode: 'email' | 'stored';
}

// Simple per-IP sliding window rate limiter (5 requests per 10 minutes)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT) {
    rateBuckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return false;
}

function safeReadMessages(): StoredMessage[] {
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredMessage[]) : [];
  } catch {
    return [];
  }
}

function safeSaveMessage(record: StoredMessage): void {
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const existing = safeReadMessages();
  existing.push(record);
  const tmpFile = path.resolve(DATA_DIR, `.messages-${crypto.randomUUID()}.tmp`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp path configuration.');
  }
  fs.writeFileSync(tmpFile, JSON.stringify(existing, null, 2), 'utf-8');
  fs.renameSync(tmpFile, MESSAGES_FILE);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

async function trySendResendEmail(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  id: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'onboarding@resend.dev';

  if (!apiKey || !toEmail) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `[Portfolio Inquiry] ${payload.subject}`,
      text: [
        `Inquiry ID: ${payload.id}`,
        `From: ${payload.name} <${payload.email}>`,
        `Subject: ${payload.subject}`,
        '',
        payload.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    throw new Error(`Email service returned status ${response.status}`);
  }
  return true;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check to deter automated spam
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Submission could not be processed.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter your full name (2–100 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 3 || subject.length > 150) {
      res.status(400).json({ error: 'Please include a short subject (3–150 characters).' });
      return;
    }
    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ error: 'Message must be between 10 and 4,000 characters.' });
      return;
    }

    const id = `INQ-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    let deliveryMode: 'email' | 'stored' = 'stored';
    try {
      const sentByEmail = await trySendResendEmail({ name, email, subject, message, id });
      if (sentByEmail) {
        deliveryMode = 'email';
      }
    } catch {
      // Email relay failed — explicitly fall back to durable server inbox storage
      deliveryMode = 'stored';
    }

    try {
      safeSaveMessage({
        id,
        name,
        email,
        subject,
        message,
        receivedAt,
        deliveryMode,
      });

      res.status(201).json({
        ok: true,
        id,
        receivedAt,
        deliveryMode,
        message:
          deliveryMode === 'email'
            ? 'Your message has been delivered directly to Niranjan.'
            : 'Your message has been securely saved to the portfolio inbox. You can also reach out directly via email or LinkedIn.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your message right now. Please email niranjan2007shanmugaselvan@gmail.com directly.',
      });
    }
  });

  if (!isProd) {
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
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
