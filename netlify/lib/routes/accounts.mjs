// Accounts: the signed-in user, their household, and the students they manage.
import { FEATURES, HttpError, v } from '../core.mjs';
import { db, must, requireUser, parentHouseholds, studentForParent, audit, notify } from '../services.mjs';

const GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'adult'];

export const routes = [
  // Which services are connected (no secrets). Lets the site show "coming soon" instead of failing.
  ['GET', '/status', async () => ({ features: Object.fromEntries(Object.entries(FEATURES).map(([k, f]) => [k, f()])) })],

  ['GET', '/me', async ({ user }) => {
    requireUser(user);
    const households = await parentHouseholds(user);
    const [students, subs, teacher] = await Promise.all([
      households.length ? must(await db().from('students').select('id, household_id, first_name, grade_level, birth_year, login_profile_id').in('household_id', households), 'students') : [],
      households.length ? must(await db().from('subscriptions').select('*').in('household_id', households), 'subscription') : [],
      must(await db().from('teachers').select('*').eq('id', user.id).maybeSingle(), 'teacher'),
    ]);
    return { profile: user.profile, email: user.email, households, students, subscriptions: subs, teacher };
  }],

  // A parent adds a learner. Recording consent here is part of COPPA's verifiable parental consent;
  // the sign-up flow must also verify the adult (see docs/ARCHITECTURE.md).
  ['POST', '/students', async ({ user, body }) => {
    requireUser(user);
    const [household] = await parentHouseholds(user);
    if (!household) throw new HttpError(403, 'Only parents or guardians can add students', 'forbidden');
    if (body.consent !== true) throw new HttpError(400, 'A parent or guardian must give consent', 'consent_required');
    const row = {
      household_id: household,
      first_name: v.str(body.firstName, 'First name', { min: 1, max: 40 }),
      grade_level: v.oneOf(body.gradeLevel, 'Grade', GRADES),
      birth_year: v.int(body.birthYear, 'Birth year', { min: 1900, max: new Date().getFullYear(), optional: true }),
      parental_consent_at: new Date().toISOString(),
    };
    const s = must(await db().from('students').insert(row).select().single(), 'student');
    await audit(user.id, 'add_student', 'student', s.id, { consent: true });
    return s;
  }],

  ['PATCH', '/students/:id', async ({ user, params, body }) => {
    await studentForParent(requireUser(user), params.id);
    const patch = {};
    if (body.firstName != null) patch.first_name = v.str(body.firstName, 'First name', { min: 1, max: 40 });
    if (body.gradeLevel != null) patch.grade_level = v.oneOf(body.gradeLevel, 'Grade', GRADES);
    return must(await db().from('students').update(patch).eq('id', params.id).select().single(), 'student');
  }],

  // Gives a student 13 or older their own login. The account links through student_invites when
  // they accept the email invitation.
  ['POST', '/students/:id/login', async ({ user, params, body }) => {
    const s = await studentForParent(requireUser(user), params.id);
    const age = s.birth_year ? new Date().getFullYear() - s.birth_year : null;
    if (age == null || age < 13) throw new HttpError(400, 'Students under 13 are managed by their parent and can\'t have their own login', 'too_young');
    const email = v.str(body.email, 'Email', { min: 5, max: 200 }).toLowerCase();
    must(await db().from('student_invites').upsert({ email, student_id: s.id, invited_by: user.id }), 'invite');
    const { error } = await db().auth.admin.inviteUserByEmail(email, { data: { full_name: s.first_name } });
    if (error) throw new HttpError(400, error.message, 'invite_failed');
    await audit(user.id, 'invite_student_login', 'student', s.id);
    await notify(user.email, 'Student invitation sent', `We emailed ${s.first_name} an invitation to their own Diamond Hub login.`);
    return { invited: email };
  }],

  ['DELETE', '/students/:id', async ({ user, params }) => {
    await studentForParent(requireUser(user), params.id);
    must(await db().from('students').delete().eq('id', params.id), 'student');
    await audit(user.id, 'delete_student', 'student', params.id);
    return { deleted: true };
  }],
];
