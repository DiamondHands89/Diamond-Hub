// Diamond Classroom state for this browser: the family's subscription, class enrollments,
// signed parent contracts, tutoring requests, and a teacher's own classroom drafts.
//
// Everything here lives in localStorage so the marketplace can be tried end to end. A real launch
// needs accounts and a server for all of it (see README: Teachers).

import { CLASSROOM, setDraftTeachers } from './teachers.js';

const KEY = 'diamondhub.classroom.v1';
const blank = () => ({ plan: null, enrollments: [], requests: [], teacher: null });

let state = load();
function load() {
  try {
    return { ...blank(), ...(JSON.parse(localStorage.getItem(KEY) || 'null') || {}) };
  } catch {
    return blank();
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: lasts for this visit */
  }
  publishDraft();
  document.dispatchEvent(new CustomEvent('marketplacechange'));
}

// The teacher's own profile shows in the marketplace on this device only, marked as a draft.
function publishDraft() {
  const t = state.teacher;
  setDraftTeachers(t && t.name ? [{ ...t, id: 'my-classroom', draft: true }] : []);
}
publishDraft();

export const Classroom = {
  plan() {
    const p = state.plan;
    if (!p) return null;
    if (CLASSROOM.mode === 'live' && p.source === 'sandbox') return null;
    return CLASSROOM.plans.find(x => x.id === p.id) ? p : null;
  },
  active() {
    return !!this.plan();
  },
  subscribe(planId) {
    if (CLASSROOM.mode !== 'sandbox') return { ok: false, message: 'Subscriptions open soon.' };
    state.plan = { id: planId, source: 'sandbox', since: new Date().toISOString() };
    save();
    return { ok: true };
  },
  cancel() {
    state.plan = null;
    save();
  },

  enrollments: () => state.enrollments,
  enrolled: (teacherId, classId) => state.enrollments.find(e => e.teacherId === teacherId && e.classId === classId) || null,
  enroll(teacherId, classId, { student, contract, waitlist = false } = {}) {
    state.enrollments = state.enrollments.filter(e => !(e.teacherId === teacherId && e.classId === classId));
    state.enrollments.push({ teacherId, classId, student, contract, waitlist, at: new Date().toISOString() });
    save();
  },
  drop(teacherId, classId) {
    state.enrollments = state.enrollments.filter(e => !(e.teacherId === teacherId && e.classId === classId));
    save();
  },

  requests: () => state.requests,
  requestTutoring(req) {
    state.requests.push({ ...req, id: `r${Date.now()}`, status: 'pending', at: new Date().toISOString() });
    save();
  },
  cancelRequest(id) {
    state.requests = state.requests.filter(r => r.id !== id);
    save();
  },

  teacher: () => state.teacher,
  saveTeacher(profile) {
    state.teacher = profile;
    save();
  },
  deleteTeacher() {
    state.teacher = null;
    save();
  },
};

// The strictest Agent Diamond Hands rule set by a teacher of a class this student is enrolled in
// for this course: 'off', 'hints' or 'on' (null when not enrolled).
export function aiPolicyFor(courseId, findTeacher) {
  const rank = { off: 0, hints: 1, on: 2 };
  let policy = null;
  for (const e of state.enrollments) {
    if (e.waitlist) continue;
    const klass = findTeacher(e.teacherId)?.classes.find(k => k.id === e.classId);
    if (klass?.courseId === courseId && (policy === null || rank[klass.ai] < rank[policy])) policy = klass.ai;
  }
  return policy;
}
