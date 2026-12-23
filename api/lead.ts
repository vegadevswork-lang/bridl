interface ReqLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkIpRateLimit(ip: string, max = 12, windowMs = 60_000) {
  const now = Date.now();
  const entry = ipBuckets.get(ip);
  if (!entry || now >= entry.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    if (ipBuckets.size > 500) {
      for (const [k, v] of ipBuckets) {
        if (now >= v.resetAt) ipBuckets.delete(k);
      }
    }
    return { allowed: true, retryAfter: 0 };
  }
  if (entry.count >= max) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true, retryAfter: 0 };
}

const ALLOWED_ORIGINS = [
  'https://www.bridl360.com',
  'https://bridl360.com',
  'https://bridl.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
];

function isAllowedOrigin(headers: Record<string, string | string[] | undefined>): boolean {
  const originHeader = headers.origin || headers.referer;
  const raw = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  if (!raw) return true; // Same-origin fetch without Origin header
  return ALLOWED_ORIGINS.some((allowed) => raw.startsWith(allowed));
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isAllowedOrigin(req.headers)) {
    return res.status(403).json({ error: 'Forbidden origin' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() ||
    'unknown';

  const rl = checkIpRateLimit(ip);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfter));
    return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
  }

  const crmUrl = (process.env.CRM_URL || 'https://bridl-crm.vercel.app').replace(/\/$/, '');
  const siteKey = process.env.CRM_SITE_KEY || '';

  if (!siteKey) {
    return res.status(500).json({ error: 'CRM proxy is not configured on server.' });
  }

  let payload: Record<string, unknown>;
  try {
    payload =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as Record<string, unknown>)
        : ((req.body as Record<string, unknown>) || {});
  } catch {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  if (typeof payload.company_website === 'string' && payload.company_website.trim() !== '') {
    return res.status(202).json({ accepted: true });
  }

  try {
    const upstream = await fetch(`${crmUrl}/api/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Site-Key': siteKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: 'Could not reach CRM service.' });
  }
}
