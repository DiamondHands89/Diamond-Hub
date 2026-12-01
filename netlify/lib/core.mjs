// Shared server plumbing: configuration, feature switches, errors, JSON responses and routing.
// Everything is off until its environment variables are set (see .env.example), so the API can be
// deployed now and return a clear "not set up yet" until each service is connected.

export const env = name => process.env[name] || '';

export const FEATURES = {
  database: () => !!(env('SUPABASE_URL') && env('SUPABASE_ANON_KEY') && env('SUPABASE_SERVICE_ROLE_KEY')),
  payments: () => !!env('STRIPE_SECRET_KEY'),
  subscriptions: () => !!(env('STRIPE_SECRET_KEY') && env('STRIPE_PRICE_STUDENT') && env('STRIPE_PRICE_FAMILY')),
  identity: () => !!env('STRIPE_SECRET_KEY'),
  background_checks: () => !!(env('CHECKR_API_KEY') && env('CHECKR_PACKAGE')),
  video: () => !!(env('VIDEO_PROVIDER') && env('VIDEO_API_KEY')),
  email: () => !!(env('EMAIL_PROVIDER') && env('EMAIL_API_KEY')),
};

export const SETTINGS = {
  siteUrl: () => (env('SITE_URL') || 'http://localhost:8888').replace(/\/$/, ''),
  tutoringFeeBps: () => Number(env('TUTORING_FEE_BPS') || 1000), // 1000 basis points = 10%
  cancelWindowHours: () => Number(env('TUTORING_CANCEL_WINDOW_HOURS') || 24),
  plans: () => ({
    student: { price: env('STRIPE_PRICE_STUDENT'), seats: 1 },
    family: { price: env('STRIPE_PRICE_FAMILY'), seats: 4 },
  }),
};

export class HttpError extends Error {
  constructor(status, message, code = 'error', details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function requireFeature(name) {
  if (!FEATURES[name]?.()) throw new HttpError(503, `${name.replace('_', ' ')} isn't set up yet`, 'not_configured');
}

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });

export async function readJson(req, maxBytes = 32_000) {
  const text = await req.text();
  if (text.length > maxBytes) throw new HttpError(413, 'Request too large', 'too_large');
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Invalid JSON', 'bad_json');
  }
}

// Validation helpers: each returns the clean value or throws a 400.
export const v = {
  str(val, name, { min = 0, max = 500, optional = false } = {}) {
    if (val == null || val === '') {
      if (optional) return null;
      throw new HttpError(400, `${name} is required`, 'invalid');
    }
    if (typeof val !== 'string') throw new HttpError(400, `${name} must be text`, 'invalid');
    const s = val.trim();
    if (s.length < min || s.length > max) throw new HttpError(400, `${name} must be ${min}–${max} characters`, 'invalid');
    return s;
  },
  int(val, name, { min = -Infinity, max = Infinity, optional = false } = {}) {
    if (val == null || val === '') {
      if (optional) return null;
      throw new HttpError(400, `${name} is required`, 'invalid');
    }
    const n = Number(val);
    if (!Number.isInteger(n) || n < min || n > max) throw new HttpError(400, `${name} must be a whole number from ${min} to ${max}`, 'invalid');
    return n;
  },
  oneOf(val, name, options) {
    if (!options.includes(val)) throw new HttpError(400, `${name} must be one of: ${options.join(', ')}`, 'invalid');
    return val;
  },
  uuid(val, name) {
    if (typeof val !== 'string' || !/^[0-9a-f-]{36}$/i.test(val)) throw new HttpError(400, `${name} must be an id`, 'invalid');
    return val;
  },
  list(val, name, { max = 20, itemMax = 300 } = {}) {
    if (val == null) return [];
    if (!Array.isArray(val) || val.length > max) throw new HttpError(400, `${name} must be a list of up to ${max}`, 'invalid');
    return val.map((x, i) => v.str(x, `${name}[${i}]`, { min: 1, max: itemMax }));
  },
  date(val, name) {
    if (typeof val !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(val) || Number.isNaN(Date.parse(val))) throw new HttpError(400, `${name} must be a date (YYYY-MM-DD)`, 'invalid');
    return val;
  },
  time(val, name) {
    if (typeof val !== 'string' || Number.isNaN(Date.parse(val))) throw new HttpError(400, `${name} must be a date and time`, 'invalid');
    return new Date(val).toISOString();
  },
};

// A small router: routes are [method, '/path/:param', handler].
export function router(routes) {
  const compiled = routes.map(([method, pattern, handler]) => {
    const keys = [];
    const re = new RegExp(`^${pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; })}/?$`);
    return { method, re, keys, handler };
  });
  return (method, path) => {
    let pathMatched = false;
    for (const r of compiled) {
      const m = path.match(r.re);
      if (!m) continue;
      pathMatched = true;
      if (r.method !== method) continue;
      return { handler: r.handler, params: Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
    }
    if (pathMatched) throw new HttpError(405, 'Method not allowed', 'method');
    throw new HttpError(404, 'Not found', 'not_found');
  };
}

// Turns thrown errors into JSON responses without leaking internals.
export function toErrorResponse(err) {
  if (err instanceof HttpError) return json({ error: err.message, code: err.code, ...(err.details ? { details: err.details } : {}) }, err.status);
  console.error('unhandled', err);
  return json({ error: 'Something went wrong. Please try again.', code: 'server_error' }, 500);
}
