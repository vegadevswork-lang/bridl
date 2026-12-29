import crypto from 'node:crypto';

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

const ALLOWED_ORIGINS = [
  'https://www.bridl360.com',
  'https://bridl360.com',
  'https://bridl.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
];

const VALID_TYPES = new Set(['apartments', 'villas', 'commercial']);
const VALID_STATUSES = new Set(['New Launch', 'Under Construction', 'Ready to Move']);
const VALID_ROLES = new Set(['Builder', 'Agent', 'Owner']);
const FAKE_PHONE_SEQUENCES = new Set([
  '0123456789',
  '1234567890',
  '9876543210',
  '0987654321',
  '6789012345',
  '5432109876',
]);

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkIpRateLimit(ip: string, max = 6, windowMs = 60_000) {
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

function isAllowedOrigin(headers: Record<string, string | string[] | undefined>): boolean {
  const originHeader = headers.origin || headers.referer;
  const raw = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  if (!raw) return true;
  return ALLOWED_ORIGINS.some((allowed) => raw.startsWith(allowed));
}

function toSafeSlug(name: string, locality: string): string {
  const base = `${name}-${locality}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  const suffix = crypto.randomBytes(2).toString('hex');
  return `${base || 'property'}-${suffix}`;
}

function sanitizeImageUrl(raw: unknown): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    if (u.protocol === 'https:' || u.protocol === 'http:') return trimmed.slice(0, 500);
    return '';
  } catch {
    return '';
  }
}

function normalizeIndianOrIntlPhone(raw: string): { valid: boolean; display: string; error?: string } {
  const cleaned = raw.trim();
  let digits = cleaned.replace(/\D/g, '');

  if (cleaned.startsWith('+')) {
    if (digits.startsWith('91') && digits.length >= 12) {
      digits = digits.slice(2);
    } else if (digits.length >= 8 && digits.length <= 15 && !/^(\d)\1+$/.test(digits)) {
      return { valid: true, display: cleaned };
    } else {
      return { valid: false, display: cleaned, error: 'Please enter a valid international phone number.' };
    }
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  } else if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      display: cleaned,
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
    };
  }
  if (/^(\d)\1+$/.test(digits) || FAKE_PHONE_SEQUENCES.has(digits)) {
    return { valid: false, display: cleaned, error: 'Please enter a genuine mobile number.' };
  }
  return { valid: true, display: `+91 ${digits}` };
}

export default async function handler(req: ReqLike, res: ResLike) {
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  if (req.method === 'GET') {
    if (!supabaseUrl || !serviceKey) {
      return res.status(200).json({ properties: [] });
    }
    try {
      const upstream = await fetch(
        `${supabaseUrl}/rest/v1/properties?approval_status=eq.approved&order=created_at.desc&limit=200`,
        {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
        },
      );
      if (!upstream.ok) {
        return res.status(200).json({ properties: [] });
      }
      const rows = (await upstream.json()) as Record<string, unknown>[];
      const properties = (Array.isArray(rows) ? rows : []).map((row) => ({
        id: row.slug,
        name: row.name,
        locality: row.locality,
        city: row.city || 'Hyderabad',
        propertyType: row.property_type,
        bhkOptions: Array.isArray(row.bhk_options) ? row.bhk_options : [],
        specs: row.specs,
        priceLakhs: Number(row.price_lakhs) || 0,
        priceLabel: row.price_label || 'Price on Request',
        status: row.status,
        builder: row.builder,
        reraId: row.rera_id || 'On Request',
        possession: row.possession || 'On Request',
        landArea: row.land_area || '',
        overview: row.overview || '',
        highlights: Array.isArray(row.highlights) ? row.highlights : [],
        image: row.image_url || '/assets/projects/brigade-barcelona.webp',
        imageAlt: row.image_alt || `${row.name} in ${row.locality}, Hyderabad`,
      }));
      return res.status(200).json({ properties });
    } catch {
      return res.status(200).json({ properties: [] });
    }
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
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
    return res.status(429).json({ error: 'Too many submissions. Please try again shortly.' });
  }

  if (!supabaseUrl || !serviceKey) {
    return res.status(500).json({
      error: 'Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in bridl Vercel Environment Variables.',
    });
  }

  let body: Record<string, unknown>;
  try {
    body =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as Record<string, unknown>)
        : ((req.body as Record<string, unknown>) || {});
  } catch {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') {
    return res.status(202).json({ accepted: true });
  }
  if (typeof body.formLoadedAt === 'number' && Date.now() - body.formLoadedAt < 1500) {
    return res.status(202).json({ accepted: true });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const locality = String(body.locality || '').trim().slice(0, 80);
  const builder = String(body.builder || '').trim().slice(0, 100);
  const specs = String(body.specs || '').trim().slice(0, 140);
  const submitterName = String(body.submittedByName || '').trim().slice(0, 80);
  const submitterPhoneRaw = String(body.submittedByPhone || '').trim();

  if (name.length < 2 || locality.length < 2 || builder.length < 2 || specs.length < 2) {
    return res.status(400).json({ error: 'Property name, builder, locality, and specs are required.' });
  }
  if (submitterName.length < 2 || !submitterPhoneRaw) {
    return res.status(400).json({ error: 'Your name and mobile number are required for verification.' });
  }

  const phoneCheck = normalizeIndianOrIntlPhone(submitterPhoneRaw);
  if (!phoneCheck.valid) {
    return res.status(400).json({ error: phoneCheck.error || 'Invalid mobile number.' });
  }

  const propertyType = VALID_TYPES.has(String(body.propertyType)) ? String(body.propertyType) : 'apartments';
  const status = VALID_STATUSES.has(String(body.status)) ? String(body.status) : 'New Launch';
  const role = VALID_ROLES.has(String(body.submittedByRole)) ? String(body.submittedByRole) : 'Builder';
  const bhkOptions = Array.isArray(body.bhkOptions)
    ? body.bhkOptions.map((b) => String(b).trim().slice(0, 20)).filter(Boolean).slice(0, 6)
    : [];
  const highlights = Array.isArray(body.highlights)
    ? body.highlights.map((h) => String(h).trim().slice(0, 200)).filter(Boolean).slice(0, 10)
    : [];
  const priceLakhsRaw = Number(body.priceLakhs);
  const priceLakhs = Number.isFinite(priceLakhsRaw) && priceLakhsRaw >= 0 ? Math.round(priceLakhsRaw) : 0;

  try {
    const upstream = await fetch(`${supabaseUrl}/rest/v1/properties`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        slug: toSafeSlug(name, locality),
        name,
        locality,
        city: String(body.city || 'Hyderabad').trim().slice(0, 60) || 'Hyderabad',
        property_type: propertyType,
        bhk_options: bhkOptions,
        specs,
        price_lakhs: priceLakhs,
        price_label: String(body.priceLabel || 'Price on Request').trim().slice(0, 60) || 'Price on Request',
        status,
        builder,
        rera_id: String(body.reraId || 'On Request').trim().slice(0, 60) || 'On Request',
        possession: String(body.possession || 'On Request').trim().slice(0, 60) || 'On Request',
        land_area: String(body.landArea || '').trim().slice(0, 120),
        overview: String(body.overview || '').trim().slice(0, 1500),
        highlights,
        image_url: sanitizeImageUrl(body.imageUrl),
        image_alt: `${name} in ${locality}, Hyderabad`,
        submitted_by_name: submitterName,
        submitted_by_phone: phoneCheck.display,
        submitted_by_role: role,
        approval_status: 'pending',
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => '');
      return res.status(upstream.status).json({ error: errText || 'Could not save property.' });
    }

    const saved = await upstream.json().catch(() => []);
    return res.status(201).json({ accepted: true, property: Array.isArray(saved) ? saved[0] : saved });
  } catch {
    return res.status(502).json({ error: 'Could not reach database.' });
  }
}
