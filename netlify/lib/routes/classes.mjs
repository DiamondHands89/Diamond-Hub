// Classes, enrollment, contracts, the class calendar and joining a live session.
import { HttpError, v } from '../core.mjs';
import { termsHash, classMeetings } from '../rules.mjs';
import { db, dbAs, must, requireUser, requireTeacher, audit, video, notify, emailOf } from '../services.mjs';

const PUBLIC_TEACHER = 'id, display_name, headline, location, timezone, years_teaching, subjects, levels, tutoring_rate_cents';

function classFields(body, partial) {
  const out = {};
  const set = (key, fn) => { if (!partial || body[key] !== undefined) out[key] = fn(); };
  set('course_id', () => v.str(body.course_id, 'Course', { min: 1, max: 60 }));
  set('title', () => v.str(body.title, 'Title', { min: 1, max: 120 }));
  set('format', () => v.oneOf(body.format, 'Format', ['live', 'hybrid', 'selfpaced']));
  set('schedule_text', () => v.str(body.schedule_text ?? '', 'Schedule', { max: 120 }) ?? '');
  set('meeting_rule', () => {
    const r = body.meeting_rule || {};
    return {
      days: v.list(r.days, 'Meeting days', { max: 7, itemMax: 3 }).map(d => v.oneOf(d, 'Day', ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'])),
      start: r.start ? v.str(r.start, 'Start time', { min: 5, max: 5 }) : null,
      minutes: r.minutes ? v.int(r.minutes, 'Meeting length', { min: 15, max: 240 }) : null,
      tz: r.tz ? v.str(r.tz, 'Time zone', { max: 60 }) : null,
    };
  });
  set('starts_on', () => v.date(body.starts_on, 'Start date'));
  set('weeks', () => v.int(body.weeks ?? 18, 'Weeks', { min: 1, max: 52 }));
  set('size_limit', () => v.int(body.size_limit, 'Class size limit', { min: 1, max: 200 }));
  set('deadline_policy', () => {
    const d = body.deadline_policy || {};
    const policy = v.oneOf(d.policy, 'Deadline policy', ['strict', 'grace', 'flexible']);
    return policy === 'grace'
      ? { policy, days: v.int(d.days, 'Grace days', { min: 1, max: 14 }), penalty: v.int(d.penalty, 'Late penalty', { min: 0, max: 50 }) }
      : { policy };
  });
  set('parent_level', () => v.oneOf(body.parent_level, 'Parent involvement', ['none', 'updates', 'meetings', 'contract']));
  set('contract_terms', () => v.list(body.contract_terms, 'Contract terms', { max: 15, itemMax: 400 }));
  set('ai_policy', () => v.oneOf(body.ai_policy, 'AI tutor setting', ['on', 'hints', 'off']));
  return out;
}

export const routes = [
  // Public catalog of published classes, with seat counts.
  ['GET', '/classes', async ({ query }) => {
    let q = db().from('classes').select(`*, teacher:teachers!inner(${PUBLIC_TEACHER})`).in('status', ['published', 'closed']).eq('teacher.status', 'approved');
    if (query.get('course')) q = q.eq('course_id', query.get('course'));
    if (query.get('teacher')) q = q.eq('teacher_id', query.get('teacher'));
    if (query.get('parent')) q = q.eq('parent_level', query.get('parent'));
    const rows = must(await q.order('starts_on').limit(200), 'classes');
    const seats = await Promise.all(rows.map(async c => must(await db().rpc('class_seats', { p_class: c.id }), 'seats')?.[0] || {}));
    return rows.map((c, i) => ({ ...c, seats: seats[i] }));
  }],

  ['GET', '/classes/:id', async ({ params }) => {
    const c = must(await db().from('classes').select(`*, teacher:teachers(${PUBLIC_TEACHER})`).eq('id', v.uuid(params.id, 'Class')).in('status', ['published', 'closed']).single(), 'class');
    const seats = must(await db().rpc('class_seats', { p_class: c.id }), 'seats')?.[0];
    return { ...c, seats, contract_sha256: c.parent_level === 'contract' ? termsHash(c.contract_terms) : null };
  }],

  // Teachers create classes as drafts; publishing is a separate step the database allows only for approved teachers.
  ['POST', '/classes', async ({ user, body }) => {
    await requireTeacher(user);
    const row = { ...classFields(body, false), teacher_id: user.id, status: 'draft' };
    return must(await dbAs(user).from('classes').insert(row).select().single(), 'class');
  }],

  ['PATCH', '/classes/:id', async ({ user, params, body }) => {
    await requireTeacher(user);
    const before = must(await dbAs(user).from('classes').select('*').eq('id', params.id).single(), 'class');
    const patch = classFields(body, true);
    const updated = must(await dbAs(user).from('classes').update(patch).eq('id', params.id).select().single(), 'class');
    // A changed contract invalidates nothing already signed, but new families sign the new version.
    if (patch.contract_terms && termsHash(patch.contract_terms) !== termsHash(before.contract_terms)) await audit(user.id, 'contract_changed', 'class', params.id);
    return updated;
  }],

  ['POST', '/classes/:id/publish', async ({ user, params }) => {
    await requireTeacher(user, { approved: true });
    const c = must(await dbAs(user).from('classes').update({ status: 'published' }).eq('id', params.id).select().single(), 'class');
    await audit(user.id, 'publish_class', 'class', c.id);
    return c;
  }],

  // Builds the class calendar from its meeting rule. Video rooms are created when people join.
  ['POST', '/classes/:id/sessions', async ({ user, params }) => {
    await requireTeacher(user, { approved: true });
    const c = must(await dbAs(user).from('classes').select('*').eq('id', params.id).single(), 'class');
    const meetings = classMeetings(c.meeting_rule || {}, c.starts_on, c.weeks);
    if (!meetings.length) throw new HttpError(400, 'Set meeting days, a start time, a length and a time zone first', 'invalid');
    must(await db().from('class_sessions').upsert(meetings.map(m => ({ class_id: c.id, ...m })), { onConflict: 'class_id,starts_at', ignoreDuplicates: true }), 'sessions');
    return { created: meetings.length };
  }],

  // A one-time video pass, issued only to the teacher or an enrolled family, close to start time.
  ['POST', '/sessions/:id/join', async ({ user, params }) => {
    requireUser(user);
    const s = must(await dbAs(user).from('class_sessions').select('*, class:classes(teacher_id, title)').eq('id', params.id).single(), 'session'); // row-level security decides who can see it
    const now = Date.now();
    if (now < new Date(s.starts_at).getTime() - 15 * 60_000 || now > new Date(s.ends_at).getTime()) throw new HttpError(409, 'This session opens 15 minutes before it starts', 'not_open');
    let room = s.video_room;
    if (!room) {
      room = await video().createRoom({ name: `class-${s.id.slice(0, 8)}`, startsAt: s.starts_at, endsAt: s.ends_at });
      must(await db().from('class_sessions').update({ video_room: room, video_provider: 'daily' }).eq('id', s.id), 'session');
    }
    return video().joinToken({ room, userName: user.profile.full_name || 'Student', isOwner: s.class.teacher_id === user.id, endsAt: s.ends_at });
  }],

  // Enroll (or waitlist). The database function enforces subscription, seats and the parent contract.
  ['POST', '/enrollments', async ({ user, body, ip, req }) => {
    requireUser(user);
    const args = {
      p_class: v.uuid(body.classId, 'Class'),
      p_student: v.uuid(body.studentId, 'Student'),
      p_signer_name: body.signerName ? v.str(body.signerName, 'Signature', { min: 2, max: 120 }) : null,
      p_terms_sha256: body.termsSha256 ? v.str(body.termsSha256, 'Contract version', { min: 64, max: 64 }) : null,
      p_ip: ip || null,
      p_user_agent: (req.headers.get('user-agent') || '').slice(0, 300),
    };
    const e = must(await dbAs(user).rpc('enroll_student', args), 'enrollment');
    const c = must(await db().from('classes').select('title, teacher_id').eq('id', args.p_class).single(), 'class');
    const teacherEmail = await emailOf(c.teacher_id);
    if (teacherEmail) await notify(teacherEmail, `New ${e.status === 'enrolled' ? 'student' : 'waitlist entry'} in ${c.title}`, 'Open your Diamond Hub dashboard to see your class list.');
    return e;
  }],

  ['DELETE', '/enrollments/:id', async ({ user, params }) => {
    requireUser(user);
    return must(await dbAs(user).rpc('drop_enrollment', { p_enrollment: v.uuid(params.id, 'Enrollment') }), 'enrollment');
  }],

  // The class list for its teacher.
  ['GET', '/classes/:id/roster', async ({ user, params }) => {
    await requireTeacher(user);
    return must(await dbAs(user).from('enrollments').select('id, status, created_at, student:students(id, first_name, grade_level), signature:contract_signatures(signer_name, signed_at)').eq('class_id', params.id).neq('status', 'dropped').order('created_at'), 'roster');
  }],
];
