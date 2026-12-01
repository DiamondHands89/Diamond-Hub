// Connections to outside services. Each is created on first use and only when configured.
//
//   Supabase  database, sign-in, row-level security, file storage
//   Stripe    subscriptions (Billing), teacher payouts (Connect), tutoring payments, identity checks
//   Checkr    background checks for teachers
//   Daily     video rooms for classes and tutoring (swap by writing another VIDEO provider)
//   Email     notifications (swap by writing another EMAIL provider)

import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { env, requireFeature, HttpError, SETTINGS } from './core.mjs';

/* ───────── database ───────── */

let adminClient;
// Full access, bypasses row-level security. Only for actions the server has already authorized.
export function db() {
  requireFeature('database');
  adminClient ||= createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false, autoRefreshToken: false } });
  return adminClient;
}

// Acts as the signed-in user, so row-level security and auth.uid() apply.
export function dbAs(user) {
  requireFeature('database');
  return createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${user.token}` } },
  });
}

// Throws a clean error for Supabase failures; maps database rule violations to HTTP codes.
export function must({ data, error }, what = 'request') {
  if (!error) return data;
  const hint = error.hint || '';
  if (hint === 'subscription_required') throw new HttpError(402, error.message, hint);
  if (hint === 'contract_required' || hint === 'contract_changed') throw new HttpError(409, error.message, hint);
  if (error.code === '42501') throw new HttpError(403, error.message, 'forbidden');
  if (error.code === '23505') throw new HttpError(409, error.message, 'duplicate');
  if (error.code === '23514' || error.code === 'P0001') throw new HttpError(409, error.message, 'rule');
  if (error.code === 'PGRST116') throw new HttpError(404, `${what} not found`, 'not_found');
  console.error(`database error during ${what}`, error);
  throw new HttpError(500, `Couldn't complete the ${what}`, 'db_error');
}

export async function audit(actorId, action, entity, entityId, data = {}) {
  await db().from('audit_log').insert({ actor_id: actorId, action, entity, entity_id: String(entityId ?? ''), data });
}

/* ───────── sign-in ───────── */

// Reads the Supabase access token from "Authorization: Bearer …" and loads the profile.
export async function currentUser(req) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return null;
  const { data, error } = await db().auth.getUser(token);
  if (error || !data?.user) throw new HttpError(401, 'Please sign in again', 'unauthorized');
  const profile = must(await db().from('profiles').select('*').eq('id', data.user.id).single(), 'profile');
  return { id: data.user.id, email: data.user.email, profile, token };
}

export function requireUser(user) {
  if (!user) throw new HttpError(401, 'Please sign in', 'unauthorized');
  return user;
}

export function requireAdmin(user) {
  requireUser(user);
  if (user.profile.role !== 'admin') throw new HttpError(403, 'Admins only', 'forbidden');
  return user;
}

export async function requireTeacher(user, { approved = false } = {}) {
  requireUser(user);
  const t = must(await db().from('teachers').select('*').eq('id', user.id).maybeSingle(), 'teacher');
  if (!t) throw new HttpError(403, 'Apply to teach first', 'not_teacher');
  if (approved && t.status !== 'approved') throw new HttpError(403, 'Your teacher account is still being reviewed', 'not_approved');
  return t;
}

// The households this user is a parent of (most families have one).
export async function parentHouseholds(user) {
  const rows = must(await db().from('household_members').select('household_id').eq('profile_id', user.id).eq('role', 'parent'), 'household');
  return rows.map(r => r.household_id);
}

export async function studentForParent(user, studentId) {
  const s = must(await db().from('students').select('*').eq('id', studentId).maybeSingle(), 'student');
  if (!s || !(await parentHouseholds(user)).includes(s.household_id)) throw new HttpError(403, 'Not your student', 'forbidden');
  return s;
}

/* ───────── Stripe ───────── */

let stripeClient;
export function stripe() {
  requireFeature('payments');
  stripeClient ||= new Stripe(env('STRIPE_SECRET_KEY'), { appInfo: { name: 'Diamond Hub' } });
  return stripeClient;
}

// One Stripe customer per household.
export async function customerFor(householdId, email) {
  const hh = must(await db().from('households').select('*').eq('id', householdId).single(), 'household');
  if (hh.stripe_customer_id) return hh.stripe_customer_id;
  const c = await stripe().customers.create({ email, metadata: { household_id: householdId } });
  must(await db().from('households').update({ stripe_customer_id: c.id }).eq('id', householdId), 'household');
  return c.id;
}

/* ───────── Checkr (background checks) ───────── */

async function checkr(path, body) {
  requireFeature('background_checks');
  const res = await fetch(`https://api.checkr.com/v1${path}`, {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${env('CHECKR_API_KEY')}:`).toString('base64')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new HttpError(502, 'The background-check service returned an error', 'checkr_error', data?.error);
  return data;
}

// Creates a candidate and emails them Checkr's consent and information form (required by the FCRA).
export async function startBackgroundCheck({ teacherId, email, state }) {
  const candidate = await checkr('/candidates', { email, metadata: { teacher_id: teacherId } });
  const invitation = await checkr('/invitations', {
    candidate_id: candidate.id,
    package: env('CHECKR_PACKAGE'),
    work_locations: [{ country: 'US', state }],
  });
  return { candidateId: candidate.id, invitationUrl: invitation.invitation_url };
}

export function verifyCheckrSignature(rawBody, signature) {
  const expected = createHmac('sha256', env('CHECKR_API_KEY')).update(rawBody).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(String(signature || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ───────── video ───────── */

const VIDEO_PROVIDERS = {
  // https://docs.daily.co/reference/rest-api
  daily: {
    async createRoom({ name, startsAt, endsAt }) {
      const res = await fetch('https://api.daily.co/v1/rooms', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env('VIDEO_API_KEY')}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          privacy: 'private',
          properties: {
            nbf: Math.floor(new Date(startsAt).getTime() / 1000) - 15 * 60,
            exp: Math.floor(new Date(endsAt).getTime() / 1000) + 30 * 60,
            enable_chat: true,
            enable_knocking: true,
          },
        }),
      });
      const room = await res.json();
      if (!res.ok) throw new HttpError(502, 'Could not create the video room', 'video_error');
      return room.name;
    },
    async joinToken({ room, userName, isOwner, endsAt }) {
      const res = await fetch('https://api.daily.co/v1/meeting-tokens', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env('VIDEO_API_KEY')}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ properties: { room_name: room, user_name: userName, is_owner: isOwner, exp: Math.floor(new Date(endsAt).getTime() / 1000) + 30 * 60 } }),
      });
      const data = await res.json();
      if (!res.ok) throw new HttpError(502, 'Could not create a video pass', 'video_error');
      return { url: `https://${env('VIDEO_DOMAIN')}.daily.co/${room}?t=${data.token}` };
    },
  },
};

export function video() {
  requireFeature('video');
  const p = VIDEO_PROVIDERS[env('VIDEO_PROVIDER')];
  if (!p) throw new HttpError(503, `Unknown video provider "${env('VIDEO_PROVIDER')}"`, 'not_configured');
  return p;
}

/* ───────── notifications ───────── */

// Sends an email when a provider is configured; otherwise logs it. Never put a child's personal
// details in an email beyond their first name.
export async function notify(to, subject, text) {
  if (!env('EMAIL_PROVIDER')) {
    console.log(`[notify skipped: no email provider] ${subject} → ${to}`);
    return;
  }
  if (env('EMAIL_PROVIDER') === 'resend') {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env('EMAIL_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env('EMAIL_FROM') || 'Diamond Hub <no-reply@example.com>', to, subject, text: `${text}\n\n${SETTINGS.siteUrl()}` }),
    });
  }
}

export async function emailOf(profileId) {
  const { data } = await db().auth.admin.getUserById(profileId);
  return data?.user?.email || null;
}
