// Browser side of the Diamond Classroom backend: sign-in (Supabase Auth) and calls to /api/v1.
//
// Off by default. While BACKEND.enabled is false the site keeps running in test mode
// (js/edu/classroom.js stores everything in the browser). To go live:
//   1. Set up Supabase, Stripe and the rest (docs/ARCHITECTURE.md → Launch checklist).
//   2. Fill in supabaseUrl and supabaseAnonKey below (the anon key is public by design;
//      row-level security protects the data).
//   3. Set enabled to true, and switch the Classroom methods to the API calls listed in
//      docs/ARCHITECTURE.md → "Connecting the site".

export const BACKEND = {
  enabled: false,
  apiBase: '/api/v1',
  supabaseUrl: '',
  supabaseAnonKey: '',
};

let supabase = null;
async function client() {
  if (!BACKEND.enabled) throw new Error('Diamond Classroom accounts are not live yet.');
  if (!supabase) {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
    supabase = createClient(BACKEND.supabaseUrl, BACKEND.supabaseAnonKey, { auth: { persistSession: true, detectSessionInUrl: true } });
  }
  return supabase;
}

export const auth = {
  // Email + password sign-up. Supabase sends a confirmation email before the account is usable.
  async signUp(email, password, fullName) {
    const { data, error } = await (await client()).auth.signUp({ email, password, options: { data: { full_name: fullName } } });
    if (error) throw error;
    return data;
  },
  async signIn(email, password) {
    const { data, error } = await (await client()).auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },
  async signOut() {
    await (await client()).auth.signOut();
  },
  async session() {
    if (!BACKEND.enabled) return null;
    return (await (await client()).auth.getSession()).data.session;
  },
  async onChange(fn) {
    if (!BACKEND.enabled) return () => {};
    const { data } = (await client()).auth.onAuthStateChange((_event, session) => fn(session));
    return () => data.subscription.unsubscribe();
  },
  // Direct, row-level-secured reads (for example, a live message feed).
  db: () => client(),
};

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error || `Request failed (${status})`);
    this.status = status;
    this.code = body?.code;
  }
}

export async function api(method, path, body) {
  const session = await auth.session();
  const res = await fetch(`${BACKEND.apiBase}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

// Convenience wrappers for every endpoint, grouped like the server's route files.
export const Api = {
  status: () => api('GET', '/status'),
  me: () => api('GET', '/me'),
  addStudent: s => api('POST', '/students', s),
  inviteStudentLogin: (id, email) => api('POST', `/students/${id}/login`, { email }),

  classes: (filters = {}) => api('GET', `/classes?${new URLSearchParams(filters)}`),
  class: id => api('GET', `/classes/${id}`),
  enroll: (classId, studentId, signature) => api('POST', '/enrollments', { classId, studentId, ...signature }),
  drop: enrollmentId => api('DELETE', `/enrollments/${enrollmentId}`),
  joinSession: sessionId => api('POST', `/sessions/${sessionId}/join`),

  checkout: plan => api('POST', '/billing/checkout', { plan }),
  billingPortal: () => api('POST', '/billing/portal'),

  requestTutoring: r => api('POST', '/tutoring', r),
  tutoringPayment: id => api('GET', `/tutoring/${id}/payment`),
  cancelTutoring: id => api('POST', `/tutoring/${id}/cancel`),

  threads: () => api('GET', '/threads'),
  openThread: (teacherId, studentId) => api('POST', '/threads', { teacherId, studentId }),
  messages: threadId => api('GET', `/threads/${threadId}/messages`),
  send: (threadId, body) => api('POST', `/threads/${threadId}/messages`, { body }),

  teacher: {
    apply: profile => api('POST', '/teacher/apply', profile),
    update: profile => api('PATCH', '/teacher/profile', profile),
    checks: () => api('GET', '/teacher/checks'),
    startIdentity: () => api('POST', '/teacher/checks/identity'),
    startBackground: state => api('POST', '/teacher/checks/background', { state }),
    submitDocument: (kind, filePath, note) => api('POST', `/teacher/checks/${kind}/submit`, { filePath, note }),
    payouts: () => api('POST', '/teacher/payouts/onboard'),
    dashboard: () => api('GET', '/teacher/dashboard'),
    createClass: c => api('POST', '/classes', c),
    updateClass: (id, c) => api('PATCH', `/classes/${id}`, c),
    publish: id => api('POST', `/classes/${id}/publish`),
    buildCalendar: id => api('POST', `/classes/${id}/sessions`),
    roster: id => api('GET', `/classes/${id}/roster`),
    acceptTutoring: id => api('POST', `/tutoring/${id}/accept`),
    declineTutoring: id => api('POST', `/tutoring/${id}/decline`),
    completeTutoring: id => api('POST', `/tutoring/${id}/complete`),
  },
};
