// Course progress, kept in this browser only (no account, nothing sent anywhere).
// Shape: { [courseId]: { [itemId]: { done, score, total, at, response } } }

const KEY = 'diamondhub.learn.v1';

let state = load();
function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: progress lasts for this visit */
  }
}

export const Progress = {
  get(courseId, itemId) {
    return state[courseId]?.[itemId] || null;
  },
  course(courseId) {
    return state[courseId] || {};
  },
  set(courseId, itemId, patch) {
    state[courseId] = state[courseId] || {};
    const prev = state[courseId][itemId] || {};
    const next = { ...prev, ...patch, at: new Date().toISOString() };
    // keep the best score on a retake
    if (prev.score != null && patch.score != null && prev.total && patch.total && prev.score / prev.total > patch.score / patch.total) {
      next.score = prev.score;
      next.total = prev.total;
      next.last = `${patch.score}/${patch.total}`;
    }
    state[courseId][itemId] = next;
    save();
  },
  reset(courseId) {
    delete state[courseId];
    save();
  },
};

// Share of the course's items marked done (0–1).
export function courseCompletion(course, items) {
  const p = Progress.course(course.id);
  const done = items.filter(i => p[i.id]?.done).length;
  return items.length ? done / items.length : 0;
}

// Weighted grade from what has been attempted: quizzes 30%, assignments 30%, unit tests 20%, exams 20%.
export function courseGrade(course, items) {
  const p = Progress.course(course.id);
  const buckets = { quiz: [], assignment: [], test: [], exam: [] };
  items.forEach(i => {
    const r = p[i.id];
    if (!r) return;
    if (i.kind === 'lesson' && r.score != null && r.total) buckets.quiz.push(r.score / r.total);
    if (i.kind === 'lesson' && r.assignment) buckets.assignment.push(r.assignment.score ?? 1);
    if (i.kind === 'test' && r.total) buckets.test.push(r.score / r.total);
    if (i.kind === 'exam' && r.total) buckets.exam.push(r.score / r.total);
  });
  const weights = { quiz: 0.3, assignment: 0.3, test: 0.2, exam: 0.2 };
  let sum = 0, w = 0;
  for (const [k, list] of Object.entries(buckets)) {
    if (!list.length) continue;
    sum += (list.reduce((a, b) => a + b, 0) / list.length) * weights[k];
    w += weights[k];
  }
  if (!w) return null;
  const pct = Math.round((sum / w) * 100);
  return { pct, letter: letter(pct) };
}

export function letter(pct) {
  if (pct >= 93) return 'A';
  if (pct >= 90) return 'A-';
  if (pct >= 87) return 'B+';
  if (pct >= 83) return 'B';
  if (pct >= 80) return 'B-';
  if (pct >= 77) return 'C+';
  if (pct >= 73) return 'C';
  if (pct >= 70) return 'C-';
  if (pct >= 67) return 'D+';
  if (pct >= 60) return 'D';
  return 'F';
}
