// Teachers: applying, the public profile, the five verification checks, and payouts.
import { HttpError, SETTINGS, v } from '../core.mjs';
import { REQUIRED_CHECKS } from '../rules.mjs';
import { db, dbAs, must, requireUser, requireTeacher, stripe, startBackgroundCheck, audit } from '../services.mjs';

const SUBJECTS = ['ela', 'math', 'science', 'social', 'coding', 'business', 'law', 'health', 'arts', 'test-prep'];
const LEVELS = ['elementary', 'middle', 'high', 'electives', 'test-prep'];

function profileFields(body, partial) {
  const out = {};
  const set = (key, fn) => { if (!partial || body[key] !== undefined) out[key] = fn(); };
  set('display_name', () => v.str(body.display_name, 'Name', { min: 1, max: 80 }));
  set('headline', () => v.str(body.headline ?? '', 'Headline', { max: 120 }) ?? '');
  set('bio', () => v.str(body.bio ?? '', 'About you', { max: 2000 }) ?? '');
  set('teaching_style', () => v.str(body.teaching_style ?? '', 'Teaching style', { max: 2000 }) ?? '');
  set('location', () => v.str(body.location ?? '', 'Location', { max: 80 }) ?? '');
  set('timezone', () => v.str(body.timezone ?? 'America/New_York', 'Time zone', { max: 60 }));
  set('years_teaching', () => v.int(body.years_teaching ?? 0, 'Years teaching', { min: 0, max: 70 }));
  set('languages', () => v.list(body.languages, 'Languages', { max: 10, itemMax: 40 }));
  set('subjects', () => v.list(body.subjects, 'Subjects', { max: 10 }).map(s => v.oneOf(s, 'Subject', SUBJECTS)));
  set('levels', () => v.list(body.levels, 'Levels', { max: 5 }).map(s => v.oneOf(s, 'Level', LEVELS)));
  set('credentials', () => v.list(body.credentials, 'Credentials', { max: 10, itemMax: 200 }));
  set('tutoring_rate_cents', () => (body.tutoring_rate_cents == null ? null : v.int(body.tutoring_rate_cents, 'Hourly rate', { min: 1000, max: 50000 })));
  set('tutoring_lengths', () => (body.tutoring_lengths || [30, 60]).map(n => v.int(n, 'Session length', { min: 15, max: 180 })));
  set('tutoring_availability', () => v.list(body.tutoring_availability, 'Availability', { max: 14, itemMax: 80 }));
  return out;
}

export const routes = [
  ['POST', '/teacher/apply', async ({ user, body }) => {
    requireUser(user);
    const existing = must(await db().from('teachers').select('id').eq('id', user.id).maybeSingle(), 'teacher');
    if (existing) throw new HttpError(409, 'You have already applied', 'duplicate');
    const t = must(await db().from('teachers').insert({ id: user.id, status: 'applied', ...profileFields(body, false) }).select().single(), 'application');
    must(await db().from('teacher_checks').insert(REQUIRED_CHECKS.map(kind => ({ teacher_id: user.id, kind }))), 'checks');
    must(await db().from('teacher_payouts').insert({ teacher_id: user.id }), 'payouts');
    await audit(user.id, 'teacher_apply', 'teacher', user.id);
    return t;
  }],

  // Edits go through the user's own permissions, so the database's guard stops status changes.
  ['PATCH', '/teacher/profile', async ({ user, body }) => {
    await requireTeacher(user);
    return must(await dbAs(user).from('teachers').update(profileFields(body, true)).eq('id', user.id).select().single(), 'profile');
  }],

  ['GET', '/teacher/checks', async ({ user }) => {
    await requireTeacher(user);
    return must(await db().from('teacher_checks').select('kind, status, provider, notes, updated_at').eq('teacher_id', user.id), 'checks');
  }],

  // Identity: a Stripe Identity session (photo ID + selfie). The webhook records the result.
  ['POST', '/teacher/checks/identity', async ({ user }) => {
    await requireTeacher(user);
    const session = await stripe().identity.verificationSessions.create({
      type: 'document',
      options: { document: { require_matching_selfie: true, require_live_capture: true } },
      metadata: { teacher_id: user.id },
      return_url: `${SETTINGS.siteUrl()}/#/teach?step=identity`,
    });
    must(await db().from('teacher_checks').update({ status: 'in_progress', provider: 'stripe_identity', provider_ref: session.id, updated_at: new Date().toISOString() })
      .eq('teacher_id', user.id).eq('kind', 'identity'), 'check');
    return { url: session.url };
  }],

  // Background: Checkr emails the teacher a consent and disclosure form; the webhook records the result.
  ['POST', '/teacher/checks/background', async ({ user, body }) => {
    await requireTeacher(user);
    const state = v.str(body.state, 'State', { min: 2, max: 2 }).toUpperCase();
    const { candidateId, invitationUrl } = await startBackgroundCheck({ teacherId: user.id, email: user.email, state });
    must(await db().from('teacher_checks').update({ status: 'in_progress', provider: 'checkr', provider_ref: candidateId, updated_at: new Date().toISOString() })
      .eq('teacher_id', user.id).eq('kind', 'background'), 'check');
    return { url: invitationUrl };
  }],

  // Credentials, child-safety training certificate and sample lesson: the teacher uploads to the
  // private "teacher-documents" storage bucket, then submits the file path for admin review.
  ['POST', '/teacher/checks/:kind/submit', async ({ user, params, body }) => {
    await requireTeacher(user);
    const kind = v.oneOf(params.kind, 'Check', ['credential', 'child_safety_training', 'sample_lesson']);
    const path = v.str(body.filePath, 'File', { min: 3, max: 300 });
    if (!path.startsWith(`${user.id}/`)) throw new HttpError(400, 'Upload the file to your own folder first', 'invalid');
    must(await db().from('teacher_checks').update({ status: 'needs_review', provider: 'manual', provider_ref: path, notes: v.str(body.note, 'Note', { max: 500, optional: true }), updated_at: new Date().toISOString() })
      .eq('teacher_id', user.id).eq('kind', kind), 'check');
    await db().from('teachers').update({ status: 'verifying' }).eq('id', user.id).eq('status', 'applied');
    return { submitted: kind };
  }],

  // Payouts: a Stripe Connect Express account, so tutoring and class pay go straight to the teacher.
  ['POST', '/teacher/payouts/onboard', async ({ user }) => {
    await requireTeacher(user);
    const p = must(await db().from('teacher_payouts').select('*').eq('teacher_id', user.id).single(), 'payouts');
    let account = p.stripe_account_id;
    if (!account) {
      const a = await stripe().accounts.create({
        type: 'express',
        country: 'US',
        email: user.email,
        capabilities: { transfers: { requested: true } },
        business_type: 'individual',
        metadata: { teacher_id: user.id },
      });
      account = a.id;
      must(await db().from('teacher_payouts').update({ stripe_account_id: account, updated_at: new Date().toISOString() }).eq('teacher_id', user.id), 'payouts');
    }
    const link = await stripe().accountLinks.create({
      account,
      type: 'account_onboarding',
      refresh_url: `${SETTINGS.siteUrl()}/#/teach?step=payouts`,
      return_url: `${SETTINGS.siteUrl()}/#/teach?step=payouts-done`,
    });
    return { url: link.url };
  }],

  ['GET', '/teacher/dashboard', async ({ user }) => {
    await requireTeacher(user);
    const classes = must(await db().from('classes').select('*').eq('teacher_id', user.id).order('starts_on'), 'classes');
    const seats = await Promise.all(classes.map(async c => ({ id: c.id, ...must(await db().rpc('class_seats', { p_class: c.id }), 'seats')?.[0] })));
    const tutoring = must(await db().from('tutoring_sessions').select('*').eq('teacher_id', user.id).in('status', ['requested', 'accepted', 'paid']).order('starts_at'), 'tutoring');
    return { classes, seats, tutoring };
  }],
];
