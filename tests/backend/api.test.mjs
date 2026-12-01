// API wiring tests. With no services configured, the API must answer clearly instead of crashing.
// Run: npm test   (needs `npm install` first for the Stripe and Supabase packages)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { router, v, HttpError } from '../../netlify/lib/core.mjs';

for (const k of ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'CHECKR_API_KEY']) delete process.env[k];
const api = (await import('../../netlify/functions/api.mjs')).default;
const stripeHook = (await import('../../netlify/functions/stripe-webhook.mjs')).default;
const checkrHook = (await import('../../netlify/functions/checkr-webhook.mjs')).default;

const call = (method, path, body) => api(new Request(`https://example.test/api/v1${path}`, { method, body: body ? JSON.stringify(body) : undefined }), { ip: '127.0.0.1' });

test('router matches params and methods', () => {
  const m = router([['GET', '/classes/:id', 'a'], ['POST', '/classes/:id/publish', 'b']]);
  assert.deepEqual(m('GET', '/classes/abc'), { handler: 'a', params: { id: 'abc' } });
  assert.deepEqual(m('POST', '/classes/abc/publish'), { handler: 'b', params: { id: 'abc' } });
  assert.throws(() => m('DELETE', '/classes/abc'), e => e.status === 405);
  assert.throws(() => m('GET', '/nope'), e => e.status === 404);
});

test('validators', () => {
  assert.equal(v.str('  hi  ', 'x', { min: 1 }), 'hi');
  assert.throws(() => v.str('', 'Name'), HttpError);
  assert.equal(v.int('12', 'n', { min: 1, max: 20 }), 12);
  assert.throws(() => v.int(2.5, 'n'), HttpError);
  assert.throws(() => v.oneOf('x', 'f', ['a']), HttpError);
  assert.throws(() => v.date('2027-13-45', 'd'), HttpError);
});

test('/status works before anything is connected', async () => {
  const res = await call('GET', '/status');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.features.database, false);
  assert.equal(body.features.payments, false);
});

test('every other endpoint says "not live yet" instead of failing', async () => {
  for (const [m, p] of [['GET', '/me'], ['GET', '/classes'], ['POST', '/enrollments'], ['POST', '/tutoring'], ['POST', '/billing/checkout']]) {
    const res = await call(m, p, m === 'POST' ? {} : null);
    assert.equal(res.status, 503, `${m} ${p}`);
    assert.equal((await res.json()).code, 'not_configured');
  }
});

test('unknown routes 404 and wrong methods 405', async () => {
  assert.equal((await call('GET', '/does-not-exist')).status, 404);
  assert.equal((await call('DELETE', '/status')).status, 405);
});

test('webhooks refuse to run until configured', async () => {
  assert.equal((await stripeHook(new Request('https://example.test/api/webhooks/stripe', { method: 'POST', body: '{}' }))).status, 503);
  assert.equal((await checkrHook(new Request('https://example.test/api/webhooks/checkr', { method: 'POST', body: '{}' }))).status, 503);
});
