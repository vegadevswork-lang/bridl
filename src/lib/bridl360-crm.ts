import { trackLeadEvent } from './analytics';

function utmFromUrl(): Record<string, string> | undefined {
  if (typeof window === 'undefined') return undefined;
  const p = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const k of [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'fbclid',
  ]) {
    const v = p.get(k);
    if (v) utm[k] = v.slice(0, 200);
  }
  if (Object.keys(utm).length > 0) {
    sessionStorage.setItem('b360_utm', JSON.stringify(utm));
  }
  try {
    const saved = sessionStorage.getItem('b360_utm');
    return saved ? (JSON.parse(saved) as Record<string, string>) : undefined;
  } catch {
    return undefined;
  }
}

export interface CrmResult {
  ok: boolean;
  error?: string;
}

export async function sendLeadToCRM(
  fields: Record<string, unknown>,
): Promise<CrmResult> {
  if (typeof window === 'undefined') {
    return { ok: false, error: 'Cannot submit on server.' };
  }

  const body = {
    page: window.location.pathname,
    utm: utmFromUrl(),
    ...fields,
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        keepalive: true,
      });

      if (res.ok) {
        trackLeadEvent('form_submit', {
          form_type: String(fields.formType || 'enquiry'),
        });
        return { ok: true };
      }

      if (res.status < 500 && res.status !== 429) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        return { ok: false, error: j.error || `Request failed (${res.status})` };
      }
    } catch (e) {
      if (attempt === 2) return { ok: false, error: String(e) };
    }
    await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
  }

  return { ok: false, error: 'CRM did not answer' };
}

export function sendConsultation(params: {
  name: string;
  email: string;
  countryCode: string;
  mobile: string;
  location: string;
  budgetId: string;
  bhk: string;
  propertyType: string;
  consent: boolean;
  company_website?: string;
  formLoadedAt?: number;
}) {
  return sendLeadToCRM({
    formType: 'consultation',
    name: params.name,
    email: params.email,
    countryCode: params.countryCode,
    phone: params.mobile,
    location: params.location,
    budgetRange: params.budgetId || undefined,
    bhk: params.bhk,
    propertyType: params.propertyType,
    consent: params.consent === true,
    company_website: params.company_website || undefined,
    formLoadedAt: params.formLoadedAt,
  });
}

export function sendProjectEnquiry(params: {
  name: string;
  email: string;
  phone: string;
  project: { id: string; name: string; locality: string };
  consent: boolean;
  company_website?: string;
  formLoadedAt?: number;
}) {
  return sendLeadToCRM({
    formType: 'project_enquiry',
    name: params.name,
    email: params.email,
    phone: params.phone,
    projectId: params.project.id,
    projectName: params.project.name,
    location: params.project.locality,
    consent: params.consent === true,
    company_website: params.company_website || undefined,
    formLoadedAt: params.formLoadedAt,
  });
}

export function sendChatCallback(params: {
  name: string;
  phone: string;
  lastQuestion?: string;
  consent: boolean;
  company_website?: string;
  formLoadedAt?: number;
}) {
  return sendLeadToCRM({
    formType: 'callback',
    name: params.name,
    phone: params.phone,
    message: params.lastQuestion || undefined,
    consent: params.consent === true,
    company_website: params.company_website || undefined,
    formLoadedAt: params.formLoadedAt,
  });
}

export interface PropertySubmissionInput {
  name: string;
  locality: string;
  city?: string;
  propertyType: 'apartments' | 'villas' | 'commercial';
  bhkOptions: string[];
  specs: string;
  priceLakhs?: number;
  priceLabel?: string;
  status: 'New Launch' | 'Under Construction' | 'Ready to Move';
  builder: string;
  reraId?: string;
  possession?: string;
  landArea?: string;
  overview?: string;
  highlights?: string[];
  imageUrl?: string;
  submittedByName: string;
  submittedByPhone: string;
  submittedByRole: 'Builder' | 'Agent' | 'Owner';
  company_website?: string;
  formLoadedAt?: number;
}

export async function submitPropertyListing(
  input: PropertySubmissionInput,
): Promise<CrmResult> {
  if (typeof window === 'undefined') {
    return { ok: false, error: 'Cannot submit on server.' };
  }

  try {
    const res = await fetch('/api/property', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (res.ok) {
      return { ok: true };
    }
    const j = (await res.json().catch(() => ({}))) as { error?: string };
    return { ok: false, error: j.error || `Request failed (${res.status})` };
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}
