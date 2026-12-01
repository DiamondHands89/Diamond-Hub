// Checkr webhook: background-check results for teachers.
// A "clear" report passes automatically. Anything else goes to an admin for review; declining a
// teacher because of a report must follow the FCRA adverse-action process (Checkr provides it).

import { json, FEATURES } from '../lib/core.mjs';
import { db, verifyCheckrSignature, audit } from '../lib/services.mjs';

export const config = { path: '/api/webhooks/checkr' };

export default async req => {
  if (!FEATURES.background_checks() || !FEATURES.database()) return json({ error: 'not configured' }, 503);
  const raw = await req.text();
  if (!verifyCheckrSignature(raw, req.headers.get('x-checkr-signature'))) return json({ error: 'bad signature' }, 400);
  const event = JSON.parse(raw);

  const { error: dup } = await db().from('webhook_events').insert({ id: `checkr:${event.id}`, provider: 'checkr' });
  if (dup) return json({ received: true, duplicate: true });

  if (event.type === 'report.completed') {
    const report = event.data?.object || {};
    const status = report.result === 'clear' ? 'passed' : 'needs_review';
    const { data: rows } = await db().from('teacher_checks')
      .update({ status, notes: `Checkr report ${report.id}: ${report.result}`, updated_at: new Date().toISOString() })
      .eq('kind', 'background').eq('provider_ref', report.candidate_id).select('teacher_id');
    for (const r of rows || []) await audit(null, 'background_check', 'teacher', r.teacher_id, { result: report.result });
  }
  return json({ received: true });
};
