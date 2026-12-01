// Money: the Diamond Classroom subscription and pay-per-session private tutoring.
import { HttpError, SETTINGS, requireFeature, v } from '../core.mjs';
import { tutoringPrice, refundFor } from '../rules.mjs';
import { db, must, requireUser, requireTeacher, parentHouseholds, studentForParent, stripe, customerFor, audit, notify, emailOf } from '../services.mjs';

export const routes = [
  /* ── subscription (Stripe Billing) ── */

  ['POST', '/billing/checkout', async ({ user, body }) => {
    requireUser(user);
    requireFeature('subscriptions');
    const plan = v.oneOf(body.plan, 'Plan', ['student', 'family']);
    const [household] = await parentHouseholds(user);
    if (!household) throw new HttpError(403, 'Only parents or guardians can subscribe', 'forbidden');
    const session = await stripe().checkout.sessions.create({
      mode: 'subscription',
      customer: await customerFor(household, user.email),
      line_items: [{ price: SETTINGS.plans()[plan].price, quantity: 1 }],
      client_reference_id: household,
      subscription_data: { metadata: { household_id: household, plan } },
      allow_promotion_codes: true,
      success_url: `${SETTINGS.siteUrl()}/#/my-learning?subscribed=1`,
      cancel_url: `${SETTINGS.siteUrl()}/#/classroom/plans`,
    });
    return { url: session.url };
  }],

  // Stripe's hosted page for changing plans, updating cards and cancelling.
  ['POST', '/billing/portal', async ({ user }) => {
    requireUser(user);
    const [household] = await parentHouseholds(user);
    const hh = must(await db().from('households').select('stripe_customer_id').eq('id', household).single(), 'household');
    if (!hh.stripe_customer_id) throw new HttpError(404, 'No subscription yet', 'not_found');
    const s = await stripe().billingPortal.sessions.create({ customer: hh.stripe_customer_id, return_url: `${SETTINGS.siteUrl()}/#/my-learning` });
    return { url: s.url };
  }],

  /* ── private tutoring (Stripe Connect: the teacher is paid directly, Diamond Hub keeps its fee) ── */

  // A family requests a time. Nothing is charged until the teacher accepts.
  ['POST', '/tutoring', async ({ user, body }) => {
    requireUser(user);
    const student = await studentForParent(user, v.uuid(body.studentId, 'Student'));
    const teacher = must(await db().from('teachers').select('*').eq('id', v.uuid(body.teacherId, 'Teacher')).eq('status', 'approved').single(), 'teacher');
    if (!teacher.tutoring_rate_cents) throw new HttpError(400, 'This teacher doesn\'t offer private tutoring', 'no_tutoring');
    const minutes = v.int(body.minutes, 'Session length', { min: 15, max: 180 });
    if (!teacher.tutoring_lengths.includes(minutes)) throw new HttpError(400, `Choose ${teacher.tutoring_lengths.join(' or ')} minutes`, 'invalid');
    const startsAt = v.time(body.startsAt, 'Start time');
    if (new Date(startsAt) < new Date(Date.now() + 2 * 3_600_000)) throw new HttpError(400, 'Request a time at least two hours from now', 'invalid');
    const { price, fee } = tutoringPrice(teacher.tutoring_rate_cents, minutes, SETTINGS.tutoringFeeBps());
    const row = must(await db().from('tutoring_sessions').insert({
      teacher_id: teacher.id, student_id: student.id, requested_by: user.id, starts_at: startsAt, minutes,
      rate_cents: teacher.tutoring_rate_cents, price_cents: price, fee_cents: fee,
      notes: v.str(body.notes, 'Notes', { max: 600, optional: true }),
    }).select().single(), 'request');
    const to = await emailOf(teacher.id);
    if (to) await notify(to, 'New tutoring request', `${student.first_name} requested a ${minutes}-minute session.`);
    return row;
  }],

  // The teacher accepts: a payment is prepared that sends the teacher their share automatically.
  ['POST', '/tutoring/:id/accept', async ({ user, params }) => {
    await requireTeacher(user, { approved: true });
    const s = must(await db().from('tutoring_sessions').select('*, student:students(household_id, first_name)').eq('id', params.id).eq('teacher_id', user.id).single(), 'session');
    if (s.status !== 'requested') throw new HttpError(409, `This session is already ${s.status}`, 'state');
    const payouts = must(await db().from('teacher_payouts').select('*').eq('teacher_id', user.id).single(), 'payouts');
    if (!payouts.stripe_account_id || !payouts.payouts_enabled) throw new HttpError(409, 'Finish setting up payouts before accepting paid sessions', 'payouts_required');
    const parentEmail = await emailOf(s.requested_by);
    const intent = await stripe().paymentIntents.create({
      amount: s.price_cents,
      currency: 'usd',
      customer: await customerFor(s.student.household_id, parentEmail),
      application_fee_amount: s.fee_cents,
      transfer_data: { destination: payouts.stripe_account_id },
      automatic_payment_methods: { enabled: true },
      description: `Diamond Hub tutoring, ${s.minutes} minutes`,
      metadata: { tutoring_session_id: s.id },
    }, { idempotencyKey: `tutoring-${s.id}` });
    const updated = must(await db().from('tutoring_sessions').update({ status: 'accepted', stripe_payment_intent_id: intent.id, updated_at: new Date().toISOString() }).eq('id', s.id).select().single(), 'session');
    if (parentEmail) await notify(parentEmail, 'Your tutoring session was accepted', `Pay to confirm ${s.student.first_name}'s session.`);
    return updated;
  }],

  // The family fetches the payment to complete it with Stripe's payment form.
  ['GET', '/tutoring/:id/payment', async ({ user, params }) => {
    requireUser(user);
    const s = must(await db().from('tutoring_sessions').select('*').eq('id', params.id).single(), 'session');
    await studentForParent(user, s.student_id);
    if (s.status !== 'accepted' || !s.stripe_payment_intent_id) throw new HttpError(409, 'This session isn\'t waiting for payment', 'state');
    const intent = await stripe().paymentIntents.retrieve(s.stripe_payment_intent_id);
    return { clientSecret: intent.client_secret, amount: s.price_cents };
  }],

  ['POST', '/tutoring/:id/decline', async ({ user, params }) => {
    await requireTeacher(user);
    return must(await db().from('tutoring_sessions').update({ status: 'declined', updated_at: new Date().toISOString() }).eq('id', params.id).eq('teacher_id', user.id).eq('status', 'requested').select().single(), 'session');
  }],

  // Either side can cancel. Paid sessions are refunded by the cancellation rule in rules.mjs.
  ['POST', '/tutoring/:id/cancel', async ({ user, params }) => {
    requireUser(user);
    const s = must(await db().from('tutoring_sessions').select('*').eq('id', params.id).single(), 'session');
    const byTeacher = s.teacher_id === user.id;
    if (!byTeacher) await studentForParent(user, s.student_id);
    if (!['requested', 'accepted', 'paid'].includes(s.status)) throw new HttpError(409, `This session is already ${s.status}`, 'state');
    let status = 'cancelled';
    if (s.status === 'paid') {
      const amount = refundFor({ priceCents: s.price_cents, startsAt: s.starts_at, cancelledBy: byTeacher ? 'teacher' : 'family', windowHours: SETTINGS.cancelWindowHours() });
      if (amount > 0) {
        await stripe().refunds.create({ payment_intent: s.stripe_payment_intent_id, amount, refund_application_fee: true, reverse_transfer: true });
        status = 'refunded';
      }
    } else if (s.stripe_payment_intent_id) {
      await stripe().paymentIntents.cancel(s.stripe_payment_intent_id).catch(() => {});
    }
    await audit(user.id, 'cancel_tutoring', 'tutoring_session', s.id, { by: byTeacher ? 'teacher' : 'family', status });
    return must(await db().from('tutoring_sessions').update({ status, updated_at: new Date().toISOString() }).eq('id', s.id).select().single(), 'session');
  }],

  ['POST', '/tutoring/:id/complete', async ({ user, params }) => {
    await requireTeacher(user);
    return must(await db().from('tutoring_sessions').update({ status: 'completed', updated_at: new Date().toISOString() }).eq('id', params.id).eq('teacher_id', user.id).eq('status', 'paid').select().single(), 'session');
  }],
];
