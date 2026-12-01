// Messaging between teachers and families. Every thread is visible to the household's parents,
// contact details are refused, and worrying messages are flagged for a safety review.
import { HttpError, v } from '../core.mjs';
import { checkMessage } from '../rules.mjs';
import { db, dbAs, must, requireUser, studentForParent, audit, notify, emailOf } from '../services.mjs';

// A teacher may only start a conversation with a family they already teach or tutor.
async function teacherKnowsStudent(teacherId, studentId) {
  const [e, t] = await Promise.all([
    db().from('enrollments').select('id, class:classes!inner(teacher_id)').eq('student_id', studentId).eq('class.teacher_id', teacherId).neq('status', 'dropped').limit(1),
    db().from('tutoring_sessions').select('id').eq('student_id', studentId).eq('teacher_id', teacherId).limit(1),
  ]);
  return (e.data?.length || 0) + (t.data?.length || 0) > 0;
}

export const routes = [
  ['GET', '/threads', async ({ user }) => {
    requireUser(user);
    return must(await dbAs(user).from('threads').select('*, teacher:teachers(display_name), student:students(first_name)').order('created_at', { ascending: false }), 'threads');
  }],

  ['POST', '/threads', async ({ user, body }) => {
    requireUser(user);
    const teacherId = v.uuid(body.teacherId, 'Teacher');
    const studentId = v.uuid(body.studentId, 'Student');
    let householdId;
    if (user.id === teacherId) {
      if (!(await teacherKnowsStudent(teacherId, studentId))) throw new HttpError(403, 'You can message families of students you teach or tutor', 'forbidden');
      householdId = must(await db().from('students').select('household_id').eq('id', studentId).single(), 'student').household_id;
    } else {
      householdId = (await studentForParent(user, studentId)).household_id;
      must(await db().from('teachers').select('id').eq('id', teacherId).eq('status', 'approved').single(), 'teacher');
    }
    const existing = must(await db().from('threads').select('*').eq('teacher_id', teacherId).eq('household_id', householdId).eq('student_id', studentId).maybeSingle(), 'thread');
    return existing || must(await db().from('threads').insert({ teacher_id: teacherId, household_id: householdId, student_id: studentId }).select().single(), 'thread');
  }],

  ['GET', '/threads/:id/messages', async ({ user, params, query }) => {
    requireUser(user);
    let q = dbAs(user).from('messages').select('id, sender_id, body, created_at').eq('thread_id', v.uuid(params.id, 'Thread')).order('created_at', { ascending: false }).limit(50);
    if (query.get('before')) q = q.lt('created_at', query.get('before'));
    return must(await q, 'messages').reverse();
  }],

  ['POST', '/threads/:id/messages', async ({ user, params, body }) => {
    requireUser(user);
    // Row-level security: if the user can read the thread, they're part of it.
    const t = must(await dbAs(user).from('threads').select('*').eq('id', v.uuid(params.id, 'Thread')).single(), 'thread');
    const check = checkMessage(body.body);
    if (!check.ok) throw new HttpError(422, check.reason, 'message_blocked');
    const m = must(await db().from('messages').insert({ thread_id: t.id, sender_id: user.id, body: check.text, flagged: check.flagged }).select().single(), 'message');
    if (check.flagged) await audit(user.id, 'message_flagged', 'message', m.id, { thread: t.id });
    // Tell the other side (and always the parents) without copying the message into email.
    const parents = (await db().from('household_members').select('profile_id').eq('household_id', t.household_id).eq('role', 'parent')).data || [];
    const recipients = [t.teacher_id, ...parents.map(p => p.profile_id)].filter(id => id !== user.id);
    for (const id of recipients) {
      const to = await emailOf(id);
      if (to) await notify(to, 'New message on Diamond Hub', 'You have a new message. Sign in to read it.');
    }
    return m;
  }],
];
