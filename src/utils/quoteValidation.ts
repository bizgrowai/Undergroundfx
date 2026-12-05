export const ALLOWED_SERVICES = [
  'music-video',
  'visual-effects',
  'release-visuals',
  'other',
] as const;

export const ALLOWED_BUDGETS = [
  'not-sure',
  'under-500',
  '500-1000',
  '1000-2500',
  '2500-plus',
] as const;

export type ValidService = (typeof ALLOWED_SERVICES)[number];
export type ValidBudget = (typeof ALLOWED_BUDGETS)[number];

export interface QuoteSubmissionInput {
  name?: unknown;
  email?: unknown;
  artist?: unknown;
  service?: unknown;
  budget?: unknown;
  vision?: unknown;
  link?: unknown;
  releaseDate?: unknown;
  website?: unknown;
  consent?: unknown;
  requestId?: unknown;
}

export interface SanitizedQuote {
  name: string;
  email: string;
  artist: string;
  service: ValidService;
  budget: ValidBudget;
  vision: string;
  link: string;
  releaseDate: string;
  consent: true;
  requestId: string;
}

export type QuoteValidationResult =
  | { ok: true; data: SanitizedQuote; honeypot?: false }
  | { ok: true; honeypot: true }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateQuoteInput(input: QuoteSubmissionInput): QuoteValidationResult {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Invalid quote request payload.' };
  }

  // Silently accept honeypot bot submissions without storing
  const honeypot = cleanString(input.website, 200);
  if (honeypot.length > 0) {
    return { ok: true, honeypot: true };
  }

  if (input.consent !== true) {
    return {
      ok: false,
      error: 'Please confirm that we can contact you about your project.',
    };
  }

  const name = cleanString(input.name, 100);
  if (name.length < 2) {
    return { ok: false, error: 'Please enter your name.' };
  }

  const email = cleanString(input.email, 254);
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const service = cleanString(input.service, 40) as ValidService;
  if (!ALLOWED_SERVICES.includes(service)) {
    return { ok: false, error: 'Please choose what we are creating.' };
  }

  const budgetRaw = cleanString(input.budget, 40);
  const budget: ValidBudget = ALLOWED_BUDGETS.includes(budgetRaw as ValidBudget)
    ? (budgetRaw as ValidBudget)
    : 'not-sure';

  const vision = cleanString(input.vision, 4000);
  if (vision.length < 15) {
    return {
      ok: false,
      error: 'Please share at least 15 characters about your vision.',
    };
  }

  const link = cleanString(input.link, 1000);
  if (link.length > 0 && !isValidHttpUrl(link)) {
    return {
      ok: false,
      error: 'Please enter a valid track or reference URL starting with http:// or https://.',
    };
  }

  const artist = cleanString(input.artist, 120);
  const releaseDate = cleanString(input.releaseDate, 32);
  const requestId = cleanString(input.requestId, 128);

  return {
    ok: true,
    data: {
      name,
      email,
      artist,
      service,
      budget,
      vision,
      link,
      releaseDate,
      consent: true,
      requestId,
    },
  };
}

export function generateQuoteReference(seed?: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const source =
    seed && seed.replace(/[^a-zA-Z0-9]/g, '').length >= 6
      ? seed.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X');
  return `UFX-${datePart}-${source}`;
}
