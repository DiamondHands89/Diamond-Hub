// Unit tests for the server's business rules. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { tutoringPrice, refundFor, termsHash, checkMessage, zonedToUtc, classMeetings, allChecksPassed, REQUIRED_CHECKS } from '../../netlify/lib/rules.mjs';

test('tutoring price and the platform fee', () => {
  assert.deepEqual(tutoringPrice(6000, 60, 1000), { price: 6000, fee: 600, teacherEarns: 5400 });
  assert.deepEqual(tutoringPrice(8500, 90, 1000), { price: 12750, fee: 1275, teacherEarns: 11475 });
  assert.deepEqual(tutoringPrice(4000, 45, 1250), { price: 3000, fee: 375, teacherEarns: 2625 });
  assert.throws(() => tutoringPrice(0, 60, 1000));
});

test('refunds: teacher cancels = full; family early = full; family late = none', () => {
  const now = new Date('2027-01-10T12:00:00Z');
  assert.equal(refundFor({ priceCents: 5000, startsAt: '2027-01-10T14:00:00Z', cancelledBy: 'teacher', now }), 5000);
  assert.equal(refundFor({ priceCents: 5000, startsAt: '2027-01-12T12:00:00Z', cancelledBy: 'family', now }), 5000);
  assert.equal(refundFor({ priceCents: 5000, startsAt: '2027-01-10T20:00:00Z', cancelledBy: 'family', now }), 0);
});

test('contract hash matches the database (sha256 of terms joined by newlines)', () => {
  const terms = ['Supervise every home lab.', 'Sign the lab safety form.'];
  assert.equal(termsHash(terms), createHash('sha256').update('Supervise every home lab.\nSign the lab safety form.').digest('hex'));
  assert.notEqual(termsHash(terms), termsHash([...terms, 'New term']));
});

test('messages that share contact details are refused', () => {
  for (const bad of ['email me at sam.lee@gmail.com', 'call 555-123-4567', 'my number is (555) 123 4567', 'add me on snapchat', 'text me later', 'see https://example.com/notes', 'dm me']) {
    assert.equal(checkMessage(bad).ok, false, bad);
  }
  assert.equal(checkMessage('').ok, false);
  assert.equal(checkMessage('x'.repeat(4001)).ok, false);
});

test('ordinary messages pass; worrying ones are flagged for review', () => {
  const ok = checkMessage('Great work on the lab report! See you Tuesday.');
  assert.equal(ok.ok, true);
  assert.equal(ok.flagged, false);
  assert.equal(checkMessage('Page 12 of the reading, problems 3-17').ok, true);
  const flagged = checkMessage("Let's keep this our little secret");
  assert.equal(flagged.ok, true);
  assert.equal(flagged.flagged, true);
});

test('time zones, including daylight saving', () => {
  assert.equal(zonedToUtc('2027-01-12', '16:00', 'America/New_York').toISOString(), '2027-01-12T21:00:00.000Z'); // EST, UTC-5
  assert.equal(zonedToUtc('2027-07-13', '16:00', 'America/New_York').toISOString(), '2027-07-13T20:00:00.000Z'); // EDT, UTC-4
  assert.equal(zonedToUtc('2027-03-15', '09:00', 'America/Phoenix').toISOString(), '2027-03-15T16:00:00.000Z'); // no DST
});

test('class calendar from a meeting rule', () => {
  const m = classMeetings({ days: ['tue', 'thu'], start: '16:00', minutes: 50, tz: 'America/Chicago' }, '2027-01-11', 18);
  assert.equal(m.length, 36);
  assert.equal(m[0].starts_at, '2027-01-12T22:00:00.000Z'); // Tue Jan 12, 4:00 PM CST
  assert.equal(m[0].ends_at, '2027-01-12T22:50:00.000Z');
  // After the March DST change the UTC time shifts but the local time stays 4:00 PM.
  const april = m.find(x => x.starts_at.startsWith('2027-04-06'));
  assert.equal(april.starts_at, '2027-04-06T21:00:00.000Z');
  assert.deepEqual(classMeetings({ days: [] }, '2027-01-11', 18), []);
});

test('teacher approval needs every check', () => {
  const all = REQUIRED_CHECKS.map(kind => ({ kind, status: 'passed' }));
  assert.equal(allChecksPassed(all), true);
  assert.equal(allChecksPassed(all.map(c => (c.kind === 'background' ? { ...c, status: 'needs_review' } : c))), false);
  assert.equal(allChecksPassed(all.slice(1)), false);
});
