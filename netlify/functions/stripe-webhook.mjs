// Stripe webhook: subscriptions, tutoring payments, teacher payouts and identity checks.
// In Stripe: Developers → Webhooks → add https://<site>/api/webhooks/stripe, include Connect
// events, and put the signing secret in STRIPE_WEBHOOK_SECRET.

import { env, json, FEATURES } from '../lib/core.mjs';
import { db, stripe, audit, video, notify, emailOf } from '../lib/services.mjs';

export const config = { path: '/api/webhooks/stripe' };

const periodEnd = sub => {
  const t = sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end; // field moved to items in newer API versions
  return t ? new Date(t * 1000).toISOString() : null;
};

const handlers = {
  async 'customer.subscription.created'(sub) { await saveSubscription(sub); },
  async 'customer.subscription.updated'(sub) { await saveSubscription(sub); },
  async 'customer.subscription.deleted'(sub) { await saveSubscription(sub); },

  async 'payment_intent.succeeded'(pi) {
    const id = pi.metadata?.tutoring_session_id;
    if (!id) return;
    const { data: s } = await db().from('tutoring_sessions').update({ status: 'paid', updated_at: new Date().toISOString() })
      .eq('id', id).eq('status', 'accepted').select('*, student:students(first_name)').single();
    if (!s) return;
    if (FEATURES.video()) {
      const ends = new Date(new Date(s.starts_at).getTime() + s.minutes * 60_000).toISOString();
      const room = await video().createRoom({ name: `tutor-${s.id.slice(0, 8)}`, startsAt: s.starts_at, endsAt: ends });
      await db().from('tutoring_sessions').update({ video_room: room, video_provider: env('VIDEO_PROVIDER') }).eq('id', s.id);
    }
    const to = await emailOf(s.teacher_id);
    if (to) await notify(to, 'Tutoring session confirmed', `${s.student.first_name}'s session is paid and on your calendar.`);
  },

  async 'payment_intent.payment_failed'(pi) {
    const id = pi.metadata?.tutoring_session_id;
    if (id) await audit(null, 'payment_failed', 'tutoring_session', id, { reason: pi.last_payment_error?.code });
  },

  // A teacher finished (or lost) Stripe Connect onboarding.
  async 'account.updated'(acct) {
    await db().from('teacher_payouts').update({ payouts_enabled: !!acct.payouts_enabled, updated_at: new Date().toISOString() }).eq('stripe_account_id', acct.id);
  },

  async 'identity.verification_session.verified'(vs) { await identityResult(vs, 'passed'); },
  async 'identity.verification_session.requires_input'(vs) { await identityResult(vs, 'needs_review'); },
};

async function saveSubscription(sub) {
  const household = sub.metadata?.household_id;
  if (!household) return;
  await db().from('subscriptions').upsert({
    household_id: household,
    plan: sub.metadata?.plan || 'student',
    seats: sub.metadata?.plan === 'family' ? 4 : 1,
    status: sub.status,
    stripe_subscription_id: sub.id,
    current_period_end: periodEnd(sub),
    updated_at: new Date().toISOString(),
  });
}

async function identityResult(vs, status) {
  const teacher = vs.metadata?.teacher_id;
  if (!teacher) return;
  await db().from('teacher_checks').update({ status, notes: vs.last_error?.reason || null, updated_at: new Date().toISOString() })
    .eq('teacher_id', teacher).eq('kind', 'identity');
  await audit(null, 'identity_check', 'teacher', teacher, { status });
}

export default async req => {
  if (!FEATURES.payments() || !env('STRIPE_WEBHOOK_SECRET') || !FEATURES.database()) return json({ error: 'not configured' }, 503);
  const raw = await req.text();
  let event;
  try {
    event = await stripe().webhooks.constructEventAsync(raw, req.headers.get('stripe-signature'), env('STRIPE_WEBHOOK_SECRET'));
  } catch {
    return json({ error: 'bad signature' }, 400);
  }
  // Handle each event once, even when Stripe retries.
  const { error: dup } = await db().from('webhook_events').insert({ id: event.id, provider: 'stripe' });
  if (dup) return json({ received: true, duplicate: true });
  try {
    await handlers[event.type]?.(event.data.object);
  } catch (err) {
    await db().from('webhook_events').delete().eq('id', event.id); // let Stripe retry
    console.error('stripe webhook failed', event.type, err);
    return json({ error: 'failed' }, 500);
  }
  return json({ received: true });
};
