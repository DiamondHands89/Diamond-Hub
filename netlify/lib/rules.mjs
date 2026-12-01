// Pure business rules, kept free of I/O so they can be unit-tested (tests/backend/*.test.mjs).

import { createHash } from 'node:crypto';

export const REQUIRED_CHECKS = ['identity', 'background', 'credential', 'child_safety_training', 'sample_lesson'];

// Tutoring price for a session, in cents, and the platform's share of it.
export function tutoringPrice(rateCents, minutes, feeBps) {
  if (!Number.isInteger(rateCents) || rateCents <= 0) throw new Error('rate must be positive cents');
  if (!Number.isInteger(minutes) || minutes <= 0) throw new Error('minutes must be positive');
  const price = Math.round((rateCents * minutes) / 60);
  const fee = Math.round((price * feeBps) / 10_000);
  return { price, fee, teacherEarns: price - fee };
}

// Refund rule for a cancelled, already-paid tutoring session.
export function refundFor({ priceCents, startsAt, cancelledBy, now = new Date(), windowHours = 24 }) {
  const hoursLeft = (new Date(startsAt) - now) / 3_600_000;
  if (cancelledBy === 'teacher') return priceCents; // teacher cancels: always a full refund
  if (hoursLeft >= windowHours) return priceCents; // family cancels early enough: full refund
  return 0; // family cancels late: no refund (the teacher keeps the slot's pay)
}

// Must match the SQL in enroll_student(): sha256 of the terms joined with newlines.
export const termsHash = terms => createHash('sha256').update((terms || []).join('\n')).digest('hex');

export const allChecksPassed = checks => REQUIRED_CHECKS.every(k => checks.find(c => c.kind === k)?.status === 'passed');

/* ───────── message safety ───────── */
// Keeps teacher-family communication on Diamond Hub (where parents can see it) by refusing
// messages that share contact details or move the conversation elsewhere.

const CONTACT_PATTERNS = [
  [/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i, 'an email address'],
  [/(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/, 'a phone number'],
  [/\b(?:https?:\/\/|www\.)(?![^\s]*diamondhub)[^\s]+/i, 'a link to another site'],
  [/\b(?:snap(?:chat)?|insta(?:gram)?|tiktok|discord|whatsapp|telegram|kik|facebook|messenger)\b/i, 'another app or social network'],
  [/\b(?:text|call|dm|message|add|follow)\s+me\b/i, 'a request to talk somewhere else'],
];
const REVIEW_PATTERNS = [/\b(?:secret|don'?t tell|our little|delete (?:this|these)|meet (?:up|in person)|alone)\b/i];

export function checkMessage(body) {
  const text = String(body || '').trim();
  if (!text) return { ok: false, reason: 'Message is empty.' };
  if (text.length > 4000) return { ok: false, reason: 'Message is too long (4,000 characters max).' };
  for (const [re, what] of CONTACT_PATTERNS) {
    if (re.test(text)) return { ok: false, reason: `For everyone's safety, messages can't include ${what}. Please keep conversations on Diamond Hub.` };
  }
  return { ok: true, text, flagged: REVIEW_PATTERNS.some(re => re.test(text)) };
}

/* ───────── scheduling ───────── */

const DAY = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

// Converts a wall-clock date and time in an IANA time zone to a UTC Date.
export function zonedToUtc(dateStr, timeStr, timeZone) {
  const [y, mo, d] = dateStr.split('-').map(Number);
  const [h, mi] = timeStr.split(':').map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const offsetAt = t => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }).formatToParts(new Date(t)).map(p => [p.type, p.value]));
    const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
    return asUtc - t;
  };
  let t = guess - offsetAt(guess);
  t = guess - offsetAt(t); // second pass settles daylight-saving transitions
  return new Date(t);
}

// Every meeting of a class: rule = { days: ['tue','thu'], start: '16:00', minutes: 50, tz: 'America/New_York' }.
export function classMeetings(rule, startsOn, weeks) {
  const days = (rule.days || []).map(d => DAY[String(d).slice(0, 3).toLowerCase()]).filter(d => d != null);
  if (!days.length || !/^\d{2}:\d{2}$/.test(rule.start || '') || !rule.minutes || !rule.tz) return [];
  const out = [];
  const first = new Date(`${startsOn}T12:00:00Z`);
  for (let i = 0; i < weeks * 7; i++) {
    const day = new Date(first.getTime() + i * 86_400_000);
    if (!days.includes(day.getUTCDay())) continue;
    const date = day.toISOString().slice(0, 10);
    const startsAt = zonedToUtc(date, rule.start, rule.tz);
    out.push({ starts_at: startsAt.toISOString(), ends_at: new Date(startsAt.getTime() + rule.minutes * 60_000).toISOString() });
  }
  return out;
}
