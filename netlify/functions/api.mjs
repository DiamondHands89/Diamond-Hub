// Diamond Classroom API: one Netlify Function serving /api/v1/*.
// Route handlers live in netlify/lib/routes/. Each receives { req, user, params, query, body, ip }
// and returns JSON-able data (or throws an HttpError).

import { router, readJson, json, toErrorResponse, FEATURES, HttpError } from '../lib/core.mjs';
import { currentUser } from '../lib/services.mjs';
import { routes as accounts } from '../lib/routes/accounts.mjs';
import { routes as teachers } from '../lib/routes/teachers.mjs';
import { routes as classes } from '../lib/routes/classes.mjs';
import { routes as money } from '../lib/routes/money.mjs';
import { routes as messages } from '../lib/routes/messages.mjs';
import { routes as admin } from '../lib/routes/admin.mjs';

export const config = { path: '/api/v1/*' };

const match = router([...accounts, ...teachers, ...classes, ...money, ...messages, ...admin]);

// Only the site itself may call the API from a browser.
function corsHeaders(req) {
  const origin = req.headers.get('origin');
  const allowed = (process.env.ALLOWED_ORIGINS || process.env.SITE_URL || '').split(',').map(s => s.trim()).filter(Boolean);
  return origin && allowed.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE', Vary: 'Origin' }
    : {};
}

export default async (req, context) => {
  const cors = corsHeaders(req);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  try {
    const url = new URL(req.url);
    const path = url.pathname.replace(/^\/api\/v1/, '') || '/';
    const { handler, params } = match(req.method, path);
    // /status works before anything is connected; everything else needs the database.
    if (path !== '/status' && !FEATURES.database()) throw new HttpError(503, 'Diamond Classroom accounts are not live yet', 'not_configured');
    const user = path === '/status' ? null : await currentUser(req);
    const body = ['POST', 'PATCH', 'PUT'].includes(req.method) ? await readJson(req) : {};
    const data = await handler({ req, user, params, query: url.searchParams, body, ip: context?.ip });
    return json(data ?? { ok: true }, 200, cors);
  } catch (err) {
    const res = toErrorResponse(err);
    for (const [k, val] of Object.entries(cors)) res.headers.set(k, val);
    return res;
  }
};
