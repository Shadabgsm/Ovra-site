import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();

const FORMNX_PAGE_URL = 'https://fill.formnx.com/f/ovra-site-16sb21';
const FORMNX_ORIGIN = 'https://fill.formnx.com';
const FALLBACK_FORM_ID = 'a206e65a-bcbc-4a3b-9db8-a2488d763879';

const PROJECT_TYPE_MAP: Record<string, string> = {
  'Wedding Films': 'Wedding Film',
  'Commercial Films': 'Commerial Film',
  'Events & Celebrations': 'Event & celebration',
  'Color Grading & Post Production': 'Color Grading',
  'Wedding Film': 'Wedding Film',
  'Commerial Film': 'Commerial Film',
  'Event & celebration': 'Event & celebration',
  'Color Grading': 'Color Grading',
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 10;
const submissionHits = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  if (submissionHits.size > 1000) {
    for (const [key, times] of submissionHits.entries()) {
      const fresh = times.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        submissionHits.delete(key);
      } else {
        submissionHits.set(key, fresh);
      }
    }
  }
  const timestamps = (submissionHits.get(ipKey) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    submissionHits.set(ipKey, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionHits.set(ipKey, timestamps);
  return false;
}

function extractCookieHeader(headers: Headers): string {
  const setCookies =
    typeof headers.getSetCookie === 'function'
      ? headers.getSetCookie()
      : (headers.get('set-cookie') ?? '').split(/,(?=[^;]+?=)/g);

  return setCookies
    .map((entry) => entry.split(';')[0]?.trim() ?? '')
    .filter(Boolean)
    .join('; ');
}

async function forwardToFormNX(payload: {
  name: string;
  email: string;
  projectType: string;
  message: string;
}): Promise<{ ok: boolean; statusCode: number; detail?: string }> {
  const pageRes = await fetch(FORMNX_PAGE_URL, {
    method: 'GET',
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; ovracreatives/1.0)',
      Accept: 'text/html,application/xhtml+xml',
    },
  });

  if (!pageRes.ok) {
    return {
      ok: false,
      statusCode: 502,
      detail: 'Unable to reach FormNX form session.',
    };
  }

  const html = await pageRes.text();
  const cookieHeader = extractCookieHeader(pageRes.headers);

  const csrfMatch = html.match(/<meta\s+name="csrf-token"\s+content="([^"]+)"/i);
  const formIdMatch = html.match(/id="__form_id"[^>]*value="([a-f0-9-]{36})"/i);
  const visitorMatch = html.match(/visitor-key="([^"]+)"/i);

  const csrfToken = csrfMatch?.[1];
  const formId = formIdMatch?.[1] || FALLBACK_FORM_ID;
  const visitorKey = visitorMatch?.[1] || crypto.randomUUID();

  if (!csrfToken || !cookieHeader) {
    return {
      ok: false,
      statusCode: 502,
      detail: 'Could not initialize FormNX submission session.',
    };
  }

  const params = new URLSearchParams();
  params.set('name_field_1', payload.name);
  params.set('email_field_2', payload.email);
  params.set('field_3', payload.projectType);
  params.set('field_8', payload.message);
  params.set('visitor_key', visitorKey);
  params.set('__time_taken', '12');

  const submitUrl = `${FORMNX_ORIGIN}/form-data/${encodeURIComponent(
    formId
  )}?token=&form_data_id=`;

  const submitRes = await fetch(submitUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-CSRF-TOKEN': csrfToken,
      'X-Requested-With': 'XMLHttpRequest',
      Cookie: cookieHeader,
      Origin: FORMNX_ORIGIN,
      Referer: FORMNX_PAGE_URL,
      'User-Agent': 'Mozilla/5.0 (compatible; ovracreatives/1.0)',
    },
    body: JSON.stringify({ form_data: params.toString() }),
  });

  if (!submitRes.ok) {
    return {
      ok: false,
      statusCode: 502,
      detail: 'FormNX rejected the submission request.',
    };
  }

  const result = (await submitRes.json().catch(() => null)) as {
    success?: number | boolean;
    msg?: string;
  } | null;

  if (result && (result.success === 1 || result.success === true)) {
    return { ok: true, statusCode: 200 };
  }

  return {
    ok: false,
    statusCode: 502,
    detail: 'FormNX did not confirm submission.',
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const rawProjectType =
      typeof body.projectType === 'string' ? body.projectType.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
      return;
    }

    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const mappedProjectType = PROJECT_TYPE_MAP[rawProjectType];
    if (!mappedProjectType) {
      res.status(400).json({ ok: false, error: 'Please select a valid project type.' });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a project brief between 10 and 3000 characters.',
      });
      return;
    }

    try {
      const forwarded = await forwardToFormNX({
        name,
        email,
        projectType: mappedProjectType,
        message,
      });

      if (!forwarded.ok) {
        res.status(forwarded.statusCode).json({
          ok: false,
          error: forwarded.detail || 'Could not submit inquiry right now.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        message: 'Inquiry received. Our studio will respond within 24 hours.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Could not reach the submission service. Please try WhatsApp or FormNX directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ovracreatives server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
