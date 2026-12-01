// Admin tools: reviewing teachers, their checks, and flagged messages.
import { HttpError, v } from '../core.mjs';
import { allChecksPassed } from '../rules.mjs';
import { db, must, requireAdmin, audit, notify, emailOf } from '../services.mjs';

export const routes = [
  ['GET', '/admin/teachers', async ({ user, query }) => {
    requireAdmin(user);
    let q = db().from('teachers').select('*, checks:teacher_checks(kind, status, provider, provider_ref, notes, updated_at)');
    if (query.get('status')) q = q.eq('status', query.get('status'));
    return must(await q.order('created_at'), 'teachers');
  }],

  ['POST', '/admin/teachers/:id/checks/:kind', async ({ user, params, body }) => {
    requireAdmin(user);
    const status = v.oneOf(body.status, 'Status', ['passed', 'failed', 'needs_review', 'expired']);
    const row = must(await db().from('teacher_checks').update({ status, notes: v.str(body.notes, 'Notes', { max: 500, optional: true }), updated_at: new Date().toISOString() })
      .eq('teacher_id', params.id).eq('kind', params.kind).select().single(), 'check');
    await audit(user.id, 'review_check', 'teacher', params.id, { kind: params.kind, status });
    return row;
  }],

  // Approval requires every check to have passed.
  ['POST', '/admin/teachers/:id/approve', async ({ user, params }) => {
    requireAdmin(user);
    const checks = must(await db().from('teacher_checks').select('kind, status').eq('teacher_id', params.id), 'checks');
    if (!allChecksPassed(checks)) throw new HttpError(409, 'Every check must pass before approval', 'checks_incomplete', checks);
    const t = must(await db().from('teachers').update({ status: 'approved', approved_at: new Date().toISOString() }).eq('id', params.id).select().single(), 'teacher');
    await audit(user.id, 'approve_teacher', 'teacher', params.id);
    const to = await emailOf(params.id);
    if (to) await notify(to, 'You\'re approved to teach on Diamond Hub', 'Your profile is live. You can now publish classes and accept tutoring.');
    return t;
  }],

  ['POST', '/admin/teachers/:id/suspend', async ({ user, params, body }) => {
    requireAdmin(user);
    const t = must(await db().from('teachers').update({ status: 'suspended' }).eq('id', params.id).select().single(), 'teacher');
    await db().from('classes').update({ status: 'closed' }).eq('teacher_id', params.id).eq('status', 'published');
    await audit(user.id, 'suspend_teacher', 'teacher', params.id, { reason: v.str(body.reason, 'Reason', { max: 500, optional: true }) });
    return t;
  }],

  ['GET', '/admin/flagged-messages', async ({ user }) => {
    requireAdmin(user);
    return must(await db().from('messages').select('*, thread:threads(teacher_id, household_id, student_id)').eq('flagged', true).order('created_at', { ascending: false }).limit(100), 'messages');
  }],
];
