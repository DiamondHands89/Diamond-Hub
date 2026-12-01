// Diamond Classroom pages: the student view (profile, classes, credits), the teacher view (classes,
// rosters, policies) and the link handlers for claiming rounds, joining a class and importing a report.
// The credit rules themselves live in classroom.js, shared with every learning game.

import {
  COURSES, GAME_SUBJECTS, LEARNING_GAMES, DEFAULT_POLICY, GRADES,
  creditCap, gradeLabel, gradeShort, gradeBand, fmtNum, fmtDay, dayKey, weekKey, periodKeyNow,
  Ledger, Students, Teacher, sessionsFor, dailyRows, applyPolicy, policySummary,
  encodeClass, decodeClass, encodeReport, decodeClaim, codeKind, extractCode,
} from './classroom.js';
import { CATALOG } from './data.js';
import { icon, logoMark } from './icons.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let ctx = { toast: () => {}, render: () => {} };
export function initClassroom(c) { ctx = c; }

const hubBase = () => location.origin + location.pathname;
const learningGames = () => CATALOG.gaming.filter(g => g.educational);
const gameTitle = id => LEARNING_GAMES[id]?.title || CATALOG.gaming.find(g => g.id === id)?.title || id;
const sum = (list, f = x => x.credits) => list.reduce((n, x) => n + f(x), 0);

// The play link for a learning game: it carries the hub's address and the active student, so the
// game can tag rounds with the student and send credits back here.
export function launchUrl(g) {
  if (!g.educational || !g.url) return g.url;
  const u = new URL(g.url);
  u.searchParams.set('dh', hubBase());
  const s = Students.active();
  if (s) { u.searchParams.set('sid', s.id); u.searchParams.set('sn', s.name); }
  return u.toString();
}

/* ───────────── shared bits ───────────── */

function head(sub, tab) {
  return `
    <header class="page-head page-head--classroom">
      <div class="container">
        <span class="page-head__icon">${icon('award', 28)}</span>
        <div>
          <h1 class="page-head__title">Diamond Classroom</h1>
          <p class="page-head__sub">${sub}</p>
        </div>
        ${tab ? `<div class="seg cr-tabs" role="group" aria-label="View">
          <a class="seg__btn" href="#/classroom" aria-pressed="${tab === 'student'}">${icon('award', 15)}Student</a>
          <a class="seg__btn" href="#/classroom?tab=teacher" aria-pressed="${tab === 'teacher'}">${icon('users', 15)}Teacher</a>
        </div>` : ''}
      </div>
    </header>`;
}

const field = (label, control, hint = '') => `<label class="cr-field"><span class="cr-field__label">${label}</span>${control}${hint ? `<span class="cr-field__hint">${hint}</span>` : ''}</label>`;
const courseOptions = sel => Object.entries(COURSES).map(([k, c]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(c.label)}</option>`).join('');
const gradeOptions = sel => `<option value="0"${!sel ? ' selected' : ''}>Any grade level</option>` + GRADES.slice(1).map(g => `<option value="${g}"${g === sel ? ' selected' : ''}>${gradeLabel(g)} or higher</option>`).join('');

function policyFields(p = DEFAULT_POLICY) {
  return `
    <fieldset class="cr-field cr-field--seg">
      <legend class="cr-field__label">Give credits</legend>
      <div class="seg" role="radiogroup">
        <label class="seg__btn"><input type="radio" name="basis" value="daily"${p.basis === 'daily' ? ' checked' : ''}>Daily</label>
        <label class="seg__btn"><input type="radio" name="basis" value="weekly"${p.basis !== 'daily' ? ' checked' : ''}>Weekly</label>
      </div>
    </fieldset>
    ${field('Minimum play time (minutes)', `<input class="cr-input" type="number" name="minMinutes" min="0" max="600" step="5" value="${p.minMinutes}">`, 'Students must play aligned games at least this long in the day or week to earn anything. 0 counts every round.')}
    ${field('Credit cap', `<input class="cr-input" type="number" name="cap" min="0" max="100000" step="10" value="${p.cap}">`, 'Most credits a student can earn in one day or week. 0 means no cap.')}
    ${field('Minimum level', `<select class="cr-input" name="minGrade">${gradeOptions(p.minGrade)}</select>`, 'Only rounds played at this grade level or above count.')}`;
}
const readPolicy = form => ({
  basis: form.basis.value === 'daily' ? 'daily' : 'weekly',
  minMinutes: Math.max(0, Math.min(600, +form.minMinutes.value || 0)),
  cap: Math.max(0, Math.min(100000, +form.cap.value || 0)),
  minGrade: Math.max(0, Math.min(12, +form.minGrade.value || 0)),
});

async function copy(text, what = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
    ctx.toast(`${what} to the clipboard.`);
  } catch {
    ctx.toast('Select the text and copy it.');
  }
}

function codeBox(label, value, { rows = 3 } = {}) {
  return `
    <div class="cr-code">
      <span class="cr-field__label">${label}</span>
      <textarea class="cr-input cr-input--code" rows="${rows}" readonly data-select>${esc(value)}</textarea>
      <button type="button" class="btn btn--glass btn--sm" data-copy="${esc(value)}">${icon('copy', 16)}Copy</button>
    </div>`;
}

function wireCommon(root) {
  $$('[data-copy]', root).forEach(b => b.addEventListener('click', () => copy(b.dataset.copy, b.dataset.copyWhat || 'Copied')));
  $$('[data-select]', root).forEach(t => t.addEventListener('focus', () => t.select()));
}

// The exponential credit scale, as a bar chart: one bar per grade.
function creditScale() {
  const max = creditCap(12);
  return `
    <div class="cr-scale" role="table" aria-label="Most Classroom Credits per round, by grade">
      ${GRADES.map(g => `
        <div class="cr-scale__col" role="row" title="${gradeLabel(g)}: up to ${fmtNum(creditCap(g))} credits a round">
          <span class="cr-scale__n" role="cell">${fmtNum(creditCap(g))}</span>
          <span class="cr-scale__bar cr-scale__bar--${gradeBand(g).split(' ')[0].toLowerCase()}" style="--h:${Math.max(2, (Math.sqrt(creditCap(g)) / Math.sqrt(max)) * 100).toFixed(1)}%"></span>
          <span class="cr-scale__g" role="cell">${gradeShort(g)}</span>
        </div>`).join('')}
    </div>
    <p class="cr-fine">Most credits one round can earn at each grade level (bar heights on a square-root scale so Kindergarten still shows). Elementary rounds earn 1–10, middle school 18–54, high school 94–503. A round pays its full amount for a complete round with every answer right; accuracy counts more than speed.</p>`;
}

/* ───────────── student ───────────── */

function profileForm(cta = 'Create my profile', extra = '') {
  return `
    <form class="cr-card cr-start" data-create-student>
      <span class="cr-start__gem">${logoMark(44)}</span>
      <h2>Join Diamond Classroom</h2>
      <p>Earn Classroom Credits when you play Diamond Hands learning games, and send them to your teacher for class credit. Your profile stays in this browser; no account or email needed.</p>
      ${extra}
      ${field('Your name (as your teacher knows you)', '<input class="cr-input" name="name" required maxlength="40" autocomplete="name" placeholder="First name and last initial">')}
      <button class="btn btn--prism">${cta}</button>
    </form>`;
}

function wireCreateStudent(root, after) {
  $('[data-create-student]', root)?.addEventListener('submit', e => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    if (!name) return;
    Students.create(name);
    after ? after() : ctx.render();
  });
}

function classProgress(student, cls) {
  const rows = dailyRows(sessionsFor(student).filter(s => s.ts >= cls.joined - 7 * 864e5));
  const periods = applyPolicy(rows, cls.course, cls.policy);
  const nowKey = periodKeyNow(cls.policy.basis);
  const cur = periods.find(p => p.key === nowKey) || { minutes: 0, raw: 0, awarded: 0, qualifies: cls.policy.minMinutes === 0 };
  return { periods, cur, total: sum(periods, p => p.awarded) };
}

function classCard(student, cls) {
  const { cur, total } = classProgress(student, cls);
  const p = cls.policy;
  const per = p.basis === 'daily' ? 'Today' : 'This week';
  const pct = p.minMinutes > 0 ? Math.min(100, (cur.minutes / p.minMinutes) * 100) : 100;
  return `
    <article class="cr-card cr-class">
      <div class="cr-class__top">
        <div>
          <h3>${esc(cls.name)}</h3>
          <p class="cr-muted">${esc(COURSES[cls.course]?.label || '')}${cls.teacher ? ` · ${esc(cls.teacher)}` : ''}</p>
        </div>
        <span class="cr-badge">${icon('award', 14)}${fmtNum(total)} earned</span>
      </div>
      <p class="cr-policy">${esc(policySummary(p, cls.course))}</p>
      <div class="cr-meter">
        <div class="cr-meter__row"><span>${per}: ${Math.round(cur.minutes)}${p.minMinutes ? ` of ${p.minMinutes}` : ''} min</span><b>${fmtNum(cur.awarded)} credits</b></div>
        <div class="cr-meter__bar"><span style="width:${pct.toFixed(1)}%"></span></div>
        <p class="cr-fine">${cur.qualifies ? (p.cap && cur.raw > p.cap ? `You've hit this ${p.basis === 'daily' ? 'day' : 'week'}'s cap of ${fmtNum(p.cap)}.` : 'Credits are counting.') : `Play ${Math.max(0, Math.ceil(p.minMinutes - cur.minutes))} more minutes of ${esc(COURSES[cls.course]?.label || '')} games to earn this ${p.basis === 'daily' ? "day's" : "week's"} credits (${fmtNum(cur.raw)} waiting).`}</p>
      </div>
      <div class="cr-actions">
        <button type="button" class="btn btn--prism btn--sm" data-report="${cls.id}">${icon('send', 16)}Send progress to teacher</button>
        <button type="button" class="btn btn--glass btn--sm" data-leave="${cls.id}">Leave class</button>
      </div>
    </article>`;
}

function studentView() {
  const student = Students.active();
  if (!student) {
    return `
      <div class="container cr-body">
        ${profileForm()}
        <section class="section">
          <h2 class="section__title">How Classroom Credits work</h2>
          ${howItWorks()}
          ${creditScale()}
        </section>
      </div>`;
  }
  const mine = sessionsFor(student);
  const today = dayKey(Date.now()), week = weekKey(Date.now());
  const all = Students.get().list;
  const games = learningGames();
  const recent = mine.slice(-12).reverse();
  return `
    <div class="container cr-body">
      <section class="cr-card cr-profile">
        <span class="cr-avatar" aria-hidden="true">${esc(student.name.slice(0, 1).toUpperCase())}</span>
        <div class="cr-profile__who">
          <h2>${esc(student.name)}</h2>
          <p class="cr-muted">Student · ${student.classes.length ? `${student.classes.length} class${student.classes.length === 1 ? '' : 'es'}` : 'no classes yet'}</p>
        </div>
        <div class="cr-profile__switch">
          ${all.length > 1 ? `<label class="sr-only" for="cr-switch">Switch student</label><select class="cr-input cr-input--sm" id="cr-switch" data-switch>${all.map(s => `<option value="${s.id}"${s.id === student.id ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : ''}
          <button type="button" class="btn btn--glass btn--sm" data-add-student>${icon('plus', 16)}Add student</button>
        </div>
      </section>

      <div class="cr-stats">
        <div class="cr-stat"><b>${fmtNum(sum(mine.filter(s => dayKey(s.ts) === today)))}</b><span>credits today</span></div>
        <div class="cr-stat"><b>${fmtNum(sum(mine.filter(s => weekKey(s.ts) === week)))}</b><span>this week</span></div>
        <div class="cr-stat"><b>${fmtNum(sum(mine))}</b><span>all time</span></div>
        <div class="cr-stat"><b>${fmtNum(mine.length)}</b><span>rounds played</span></div>
      </div>

      <section class="section" aria-labelledby="cr-classes-h">
        <div class="section__head"><div>
          <h2 class="section__title" id="cr-classes-h">Your classes</h2>
          <p class="section__sub">Only games in a subject that matches the class count toward it.</p>
        </div></div>
        <div class="cr-grid">
          ${student.classes.map(c => classCard(student, c)).join('')}
          <form class="cr-card cr-join" data-join>
            <h3>${icon('plus', 18)}Join a class</h3>
            <p class="cr-muted">Paste the join link or code your teacher gave you.</p>
            <input class="cr-input" name="code" required placeholder="https://…#/classroom/join?c=class.… or class.…" autocomplete="off">
            <button class="btn btn--primary btn--sm">Join class</button>
          </form>
        </div>
      </section>

      <section class="section" aria-labelledby="cr-games-h">
        <div class="section__head"><div>
          <h2 class="section__title" id="cr-games-h">Learning games</h2>
          <p class="section__sub">Play from here so your rounds are tagged with your name.</p>
        </div></div>
        <div class="cr-games">
          ${games.map(g => {
            const credits = sum(mine.filter(s => s.game === g.id));
            return `
              <a class="cr-game" href="${esc(launchUrl(g))}" target="_blank" rel="noopener" style="--accent:${g.accent}">
                <span class="cr-game__subject">${esc(GAME_SUBJECTS[g.subject])}</span>
                <b class="cr-game__title">${esc(g.title)}</b>
                <span class="cr-game__credits">${icon('award', 14)}${fmtNum(credits)} credits</span>
                <span class="cr-game__play">${icon('play', 14)}Play</span>
              </a>`;
          }).join('')}
        </div>
      </section>

      <section class="section" aria-labelledby="cr-recent-h">
        <h2 class="section__title" id="cr-recent-h">Recent rounds</h2>
        ${recent.length ? `
          <div class="cr-table-wrap"><table class="cr-table">
            <thead><tr><th>Game</th><th>Level</th><th>Score</th><th>Time</th><th class="num">Credits</th><th>When</th></tr></thead>
            <tbody>${recent.map(s => `
              <tr><td>${esc(gameTitle(s.game))}</td><td>${gradeShort(s.grade)}</td><td>${s.correct}/${s.answered}</td><td>${Math.max(1, Math.round(s.seconds / 60))} min</td><td class="num"><b>${fmtNum(s.credits)}</b></td><td>${fmtDay(dayKey(s.ts))}</td></tr>`).join('')}
            </tbody></table></div>` : `<p class="cr-empty">No rounds yet. Play a learning game above; rounds played on another site appear here after you tap <b>Send to Diamond Hub</b> in the game.</p>`}
      </section>

      <section class="section" aria-labelledby="cr-how-h">
        <h2 class="section__title" id="cr-how-h">How Classroom Credits work</h2>
        ${howItWorks()}
        ${creditScale()}
      </section>

      <details class="cr-danger">
        <summary>Profile settings</summary>
        <p class="cr-muted">Removing this profile deletes its classes from this browser. Its rounds stay in the game history.</p>
        <button type="button" class="btn btn--danger btn--sm" data-remove-student>${icon('trash', 16)}Remove ${esc(student.name)} from this device</button>
      </details>
    </div>`;
}

function howItWorks() {
  return `
    <ol class="cr-steps">
      <li><b>Play.</b> Every finished round in a learning game earns Classroom Credits. Higher grade levels earn exponentially more.</li>
      <li><b>Join your class.</b> Your teacher shares a join link. Each class says which subjects count, and whether credits are given daily or weekly.</li>
      <li><b>Send your progress.</b> Tap <i>Send progress to teacher</i> and share the link or code. Your teacher sees your minutes and credits, and decides on class credit.</li>
    </ol>`;
}

function reportSheet(student, cls) {
  const code = encodeReport(student, cls, sessionsFor(student));
  const link = `${hubBase()}#/classroom/import?d=${code}`;
  const dlg = $('#sheet');
  dlg.innerHTML = `
    <form method="dialog" class="sheet cr-sheet">
      <button class="sheet__close" value="cancel" aria-label="Close">${icon('x', 20)}</button>
      <h2 class="sheet__title">Send progress to ${esc(cls.teacher || 'your teacher')}</h2>
      <p class="sheet__fine">Share this link the way your teacher asked (class page, email or chat). It holds your ${esc(COURSES[cls.course]?.label || '')} rounds for ${esc(cls.name)} and is checked when your teacher opens it.</p>
      ${codeBox('Progress link', link, { rows: 3 })}
      ${navigator.share ? `<button type="button" class="btn btn--prism btn--block" data-share>${icon('send', 18)}Share…</button>` : ''}
      <details class="cr-more"><summary>Teacher asked for a code instead?</summary>${codeBox('Progress code', code, { rows: 4 })}</details>
    </form>`;
  dlg.returnValue = '';
  dlg.showModal();
  wireCommon(dlg);
  $('[data-share]', dlg)?.addEventListener('click', () => navigator.share({ title: `${student.name}: ${cls.name} progress`, url: link }).catch(() => {}));
}

function wireStudent(root) {
  wireCreateStudent(root);
  const student = Students.active();
  if (!student) return;
  $('[data-switch]', root)?.addEventListener('change', e => { Students.switchTo(e.target.value); ctx.render(); });
  $('[data-add-student]', root)?.addEventListener('click', () => {
    const dlg = $('#sheet');
    dlg.innerHTML = `<div class="sheet">${profileForm('Add student', '<p class="sheet__fine">Sharing this device? Each student gets their own profile and credits. Switch between them at the top of this page.</p>')}</div>`;
    dlg.showModal();
    wireCreateStudent(dlg, () => { dlg.close(); ctx.render(); });
  });
  $('[data-join]', root)?.addEventListener('submit', e => {
    e.preventDefault();
    const code = extractCode(e.target.code.value);
    if (codeKind(code) !== 'class') return ctx.toast("That isn't a class join link or code.");
    location.hash = `#/classroom/join?c=${code}`;
  });
  $$('[data-report]', root).forEach(b => b.addEventListener('click', () => {
    const cls = student.classes.find(c => c.id === b.dataset.report);
    if (cls) reportSheet(student, cls);
  }));
  $$('[data-leave]', root).forEach(b => b.addEventListener('click', () => {
    const cls = student.classes.find(c => c.id === b.dataset.leave);
    if (!cls || !confirm(`Leave ${cls.name}? You can rejoin with the join link.`)) return;
    Students.patch(student.id, s => { s.classes = s.classes.filter(c => c.id !== cls.id); });
    ctx.toast(`You left ${cls.name}.`);
    ctx.render();
  }));
  $('[data-remove-student]', root)?.addEventListener('click', () => {
    if (!confirm(`Remove ${student.name} from this device?`)) return;
    Students.remove(student.id);
    ctx.render();
  });
}

/* ───────────── teacher ───────────── */

function teacherView() {
  const { classes } = Teacher.get();
  return `
    <div class="container cr-body">
      ${classes.length ? `
        <section class="section" aria-labelledby="cr-tclasses-h">
          <h2 class="section__title" id="cr-tclasses-h">Your classes</h2>
          <div class="cr-grid">
            ${classes.map(c => {
              const n = Object.keys(c.students).length;
              const rows = Object.values(c.students).flatMap(s => s.rows);
              const cur = applyPolicy(rows, c.course, c.policy).find(p => p.key === periodKeyNow(c.policy.basis));
              return `
                <a class="cr-card cr-tclass" href="#/classroom/class/${c.id}">
                  <h3>${esc(c.name)}</h3>
                  <p class="cr-muted">${esc(COURSES[c.course]?.label || '')}</p>
                  <p class="cr-policy">${esc(policySummary(c.policy, c.course))}</p>
                  <div class="cr-tclass__foot"><span>${icon('users', 15)}${n} student${n === 1 ? '' : 's'}</span><span>${icon('award', 15)}${fmtNum(cur ? cur.awarded : 0)} credits ${c.policy.basis === 'daily' ? 'today' : 'this week'} (reported)</span></div>
                </a>`;
            }).join('')}
          </div>
        </section>
        ${importBox()}` : ''}

      <section class="section" aria-labelledby="cr-new-h">
        <details class="cr-card cr-new"${classes.length ? '' : ' open'}>
          <summary><h2 class="section__title" id="cr-new-h">${icon('plus', 20)}Create a class</h2></summary>
          <form class="cr-form" data-create-class>
            ${field('Class name', '<input class="cr-input" name="name" required maxlength="80" placeholder="Period 3 Algebra 1">')}
            ${field('Your name (shown to students)', '<input class="cr-input" name="teacher" maxlength="80" placeholder="Ms. Rivera">')}
            ${field('Course subject', `<select class="cr-input" name="course">${courseOptions('math')}</select>`, 'Only learning games in a matching subject earn credit for this class: Math games for Math, Wordsmith for ELA and Reading, We the Players for Social Studies, Civics and U.S. History.')}
            ${policyFields()}
            <button class="btn btn--prism">Create class</button>
          </form>
        </details>
      </section>

      <section class="section" aria-labelledby="cr-thow-h">
        <h2 class="section__title" id="cr-thow-h">How it works for teachers</h2>
        <ol class="cr-steps">
          <li><b>Create a class</b> and pick its subject and credit rules: daily or weekly, minimum play time, an optional cap and a minimum grade level.</li>
          <li><b>Share the join link</b> with your students. They join from Diamond Classroom.</li>
          <li><b>Collect progress.</b> Students send a progress link or code; open it here (or paste it below) and their minutes and credits appear in your roster, with the class rules applied.</li>
          <li><b>Give class credit</b> as you see fit. Export the roster as a spreadsheet anytime.</li>
        </ol>
        <p class="cr-fine">Everything is kept in this browser, so use the same browser each time. Reports are checked against your class's private key, which catches mistyped or edited codes, but a determined student who has the join link could forge one. Treat Classroom Credits as an engagement reward, not a gradebook of record.</p>
        ${creditScale()}
      </section>
    </div>`;
}

function importBox() {
  return `
    <section class="section">
      <form class="cr-card cr-import" data-import>
        <h3>${icon('upload', 18)}Add a student's progress</h3>
        <p class="cr-muted">Paste a progress link or code a student sent you. Opening the link in this browser works too.</p>
        <textarea class="cr-input cr-input--code" name="code" rows="2" required placeholder="https://…#/classroom/import?d=report.… or report.…"></textarea>
        <button class="btn btn--primary btn--sm">Add progress</button>
      </form>
    </section>`;
}

function wireImport(root) {
  $('[data-import]', root)?.addEventListener('submit', e => {
    e.preventDefault();
    const code = extractCode(e.target.code.value);
    if (codeKind(code) !== 'report') return ctx.toast("That isn't a student progress link or code.");
    const res = Teacher.importReport(code);
    if (!res) return ctx.toast("That report doesn't match any of your classes in this browser, or it was changed.");
    ctx.toast(res.stale ? `You already have a newer report from ${res.student.name}.` : `Added ${res.student.name}'s progress.`);
    location.hash = `#/classroom/class/${res.classId}`;
    ctx.render();
  });
}

function wireTeacher(root) {
  $('[data-create-class]', root)?.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const c = Teacher.create({ name: f.name.value, teacher: f.teacher.value, course: f.course.value, policy: readPolicy(f) });
    location.hash = `#/classroom/class/${c.id}`;
  });
  wireImport(root);
}

export function viewClassroom(params) {
  const tab = params.get('tab') === 'teacher' ? 'teacher' : 'student';
  return {
    title: 'Diamond Classroom · Diamond Hub',
    nav: 'classroom',
    html: head('Play learning games, earn Classroom Credits, and turn them into class credit with your teacher.', tab) + (tab === 'teacher' ? teacherView() : studentView()),
    mount: root => {
      wireCommon(root);
      tab === 'teacher' ? wireTeacher(root) : wireStudent(root);
    },
  };
}

/* ───────────── teacher: one class ───────────── */

function rosterFor(cls, periodKey) {
  return Object.entries(cls.students).map(([id, s]) => {
    const periods = applyPolicy(s.rows, cls.course, cls.policy);
    const cur = periods.find(p => p.key === periodKey) || { minutes: 0, raw: 0, awarded: 0, count: 0, qualifies: false, games: {} };
    return { id, name: s.name, at: s.at, cur, total: sum(periods, p => p.awarded) };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

function periodKeys(cls) {
  const keys = new Set([periodKeyNow(cls.policy.basis)]);
  Object.values(cls.students).forEach(s => applyPolicy(s.rows, cls.course, cls.policy).forEach(p => keys.add(p.key)));
  return [...keys].sort().reverse();
}
const periodLabel = (basis, key) => (basis === 'daily' ? fmtDay(key, { weekday: 'short', month: 'short', day: 'numeric' }) : `Week of ${fmtDay(key)}`);

function csvFor(cls) {
  const lines = [['Student', cls.policy.basis === 'daily' ? 'Day' : 'Week of', 'Minutes', 'Rounds', 'Game credits', 'Classroom credits', 'Met minimum']];
  Object.values(cls.students).forEach(s => applyPolicy(s.rows, cls.course, cls.policy).forEach(p => {
    lines.push([s.name, p.key, Math.round(p.minutes), p.count, p.raw, p.awarded, p.qualifies ? 'yes' : 'no']);
  }));
  return lines.map(l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
}

export function viewClass(id, params) {
  const cls = Teacher.find(id);
  if (!cls) {
    return {
      title: 'Class not found · Diamond Hub', nav: 'classroom',
      html: head('This class isn\'t in this browser.', null) + `<div class="container cr-body"><p class="cr-empty">Classes are saved in the browser that created them. <a class="cr-a" href="#/classroom?tab=teacher">See your classes</a>.</p></div>`,
    };
  }
  const keys = periodKeys(cls);
  const sel = keys.includes(params.get('p')) ? params.get('p') : keys[0];
  const roster = rosterFor(cls, sel);
  const join = `${hubBase()}#/classroom/join?c=${encodeClass(cls)}`;
  const totals = roster.reduce((t, r) => ({ minutes: t.minutes + r.cur.minutes, raw: t.raw + r.cur.raw, awarded: t.awarded + r.cur.awarded, met: t.met + (r.cur.qualifies ? 1 : 0) }), { minutes: 0, raw: 0, awarded: 0, met: 0 });
  return {
    title: `${cls.name} · Diamond Classroom`,
    nav: 'classroom',
    html: `
      ${head(`${esc(COURSES[cls.course]?.label || '')}${cls.teacher ? ` · ${esc(cls.teacher)}` : ''}`, null)}
      <div class="container cr-body">
        <a class="back cr-back" href="#/classroom?tab=teacher">${icon('arrow-left', 18)}All classes</a>
        <h2 class="cr-classname">${esc(cls.name)}</h2>
        <p class="cr-policy">${esc(policySummary(cls.policy, cls.course))}</p>

        <section class="cr-card cr-invite">
          <h3>${icon('users', 18)}Invite students</h3>
          <p class="cr-muted">Share this link. Students open it to join, then send you their progress from Diamond Classroom.</p>
          ${codeBox('Join link', join, { rows: 2 })}
        </section>

        <section class="section" aria-labelledby="cr-roster-h">
          <div class="section__head cr-roster-head">
            <div>
              <h2 class="section__title" id="cr-roster-h">Roster</h2>
              <p class="section__sub">${roster.length ? `${totals.met} of ${roster.length} met the minimum · ${fmtNum(totals.awarded)} Classroom Credits` : 'No students have sent progress yet.'}</p>
            </div>
            <div class="cr-roster-tools">
              <label class="sr-only" for="cr-period">Period</label>
              <select class="cr-input cr-input--sm" id="cr-period" data-period>${keys.map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${periodLabel(cls.policy.basis, k)}${k === periodKeyNow(cls.policy.basis) ? (cls.policy.basis === 'daily' ? ' (today)' : ' (this week)') : ''}</option>`).join('')}</select>
              ${roster.length ? `<button type="button" class="btn btn--glass btn--sm" data-csv>${icon('download', 16)}Export CSV</button>` : ''}
            </div>
          </div>
          ${roster.length ? `
            <div class="cr-table-wrap"><table class="cr-table">
              <thead><tr><th>Student</th><th class="num">Minutes</th><th class="num">Rounds</th><th class="num">Game credits</th><th class="num">Classroom credits</th><th>Status</th><th>Last report</th><th><span class="sr-only">Remove</span></th></tr></thead>
              <tbody>${roster.map(r => `
                <tr>
                  <td><b>${esc(r.name)}</b><span class="cr-games-mini">${Object.entries(r.cur.games).map(([g, c]) => `${esc(gameTitle(g))} ${fmtNum(c)}`).join(' · ')}</span></td>
                  <td class="num">${Math.round(r.cur.minutes)}</td>
                  <td class="num">${r.cur.count}</td>
                  <td class="num">${fmtNum(r.cur.raw)}</td>
                  <td class="num"><b class="cr-gem">${fmtNum(r.cur.awarded)}</b></td>
                  <td>${r.cur.qualifies ? `<span class="pill pill--ok">${icon('check', 13)}Earned</span>` : r.cur.minutes > 0 ? `<span class="pill pill--warn">${icon('clock', 13)}${Math.ceil(cls.policy.minMinutes - r.cur.minutes)} min short</span>` : '<span class="cr-muted">No play</span>'}</td>
                  <td>${r.at ? fmtDay(dayKey(r.at)) : ''}</td>
                  <td><button type="button" class="cr-x" data-remove="${r.id}" aria-label="Remove ${esc(r.name)}">${icon('x', 16)}</button></td>
                </tr>`).join('')}
              </tbody>
              <tfoot><tr><td>Class total</td><td class="num">${Math.round(totals.minutes)}</td><td></td><td class="num">${fmtNum(totals.raw)}</td><td class="num"><b>${fmtNum(totals.awarded)}</b></td><td colspan="3"></td></tr></tfoot>
            </table></div>` : '<p class="cr-empty">When students send progress, they appear here with their minutes, game credits and the Classroom Credits your rules give them.</p>'}
        </section>

        ${importBox()}

        <section class="section">
          <details class="cr-card cr-new">
            <summary><h2 class="section__title">Credit rules</h2></summary>
            <form class="cr-form" data-policy>
              ${field('Class name', `<input class="cr-input" name="name" required maxlength="80" value="${esc(cls.name)}">`)}
              ${field('Your name', `<input class="cr-input" name="teacher" maxlength="80" value="${esc(cls.teacher)}">`)}
              ${field('Course subject', `<select class="cr-input" name="course">${courseOptions(cls.course)}</select>`)}
              ${policyFields(cls.policy)}
              <button class="btn btn--primary">Save rules</button>
              <p class="cr-fine">Rules apply to all reports, past and future. Students see the rules from when they joined; share the join link again after a change so their page matches.</p>
            </form>
          </details>
        </section>

        <details class="cr-danger">
          <summary>Delete class</summary>
          <p class="cr-muted">Deletes the class and every report in it from this browser. Students' own credits are not affected.</p>
          <button type="button" class="btn btn--danger btn--sm" data-delete>${icon('trash', 16)}Delete ${esc(cls.name)}</button>
        </details>
      </div>`,
    mount: root => {
      wireCommon(root);
      wireImport(root);
      $('[data-period]', root)?.addEventListener('change', e => { location.hash = `#/classroom/class/${cls.id}?p=${e.target.value}`; });
      $('[data-csv]', root)?.addEventListener('click', () => {
        const blob = new Blob([csvFor(cls)], { type: 'text/csv' });
        const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${cls.name.replace(/[^\w-]+/g, '-')}-classroom-credits.csv` });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
      $$('[data-remove]', root).forEach(b => b.addEventListener('click', () => {
        const s = cls.students[b.dataset.remove];
        if (!s || !confirm(`Remove ${s.name} from ${cls.name}?`)) return;
        Teacher.patch(cls.id, c => { delete c.students[b.dataset.remove]; });
        ctx.render();
      }));
      $('[data-policy]', root)?.addEventListener('submit', e => {
        e.preventDefault();
        const f = e.target;
        Teacher.patch(cls.id, c => { c.name = f.name.value.trim() || c.name; c.teacher = f.teacher.value.trim(); c.course = f.course.value; c.policy = readPolicy(f); });
        ctx.toast('Rules saved.');
        ctx.render();
      });
      $('[data-delete]', root)?.addEventListener('click', () => {
        if (!confirm(`Delete ${cls.name}? This can't be undone.`)) return;
        Teacher.remove(cls.id);
        location.hash = '#/classroom?tab=teacher';
      });
    },
  };
}

/* ───────────── link handlers ───────────── */

const PENDING = 'dhd.classroom.v1.pending';

function resultPage(title, body, { ok = true } = {}) {
  return head('', null).replace('<p class="page-head__sub"></p>', '') + `
    <div class="container cr-body">
      <section class="cr-card cr-result${ok ? '' : ' cr-result--bad'}">
        <span class="cr-result__icon">${icon(ok ? 'check' : 'x', 30)}</span>
        <h2>${title}</h2>
        ${body}
      </section>
    </div>`;
}

// #/classroom/claim?d=claim.… : rounds sent from a game on another site.
export function viewClaim(params) {
  const code = params.get('d') || sessionStorage.getItem(PENDING) || '';
  if (!code) return viewClassroom(params); // e.g. reloading after the credits were added
  const sessions = decodeClaim(code);
  if (!sessions) {
    return { title: 'Diamond Classroom · Diamond Hub', nav: 'classroom', html: resultPage("That link didn't work", '<p class="cr-muted">The credits link is incomplete or was changed. Go back to the game and tap <b>Send to Diamond Hub</b> again.</p><a class="btn btn--primary" href="#/classroom">Open Diamond Classroom</a>', { ok: false }) };
  }
  const student = Students.active();
  if (!student) {
    sessionStorage.setItem(PENDING, code);
    return {
      title: 'Diamond Classroom · Diamond Hub', nav: 'classroom',
      html: head('One step first: create your student profile, then your credits are added.', null) + `<div class="container cr-body">${profileForm('Create profile and add credits')}</div>`,
      mount: root => wireCreateStudent(root, () => {
        if (location.hash !== '#/classroom/claim') location.hash = '#/classroom/claim';
        else ctx.render();
      }),
    };
  }
  sessionStorage.removeItem(PENDING);
  const fresh = Ledger.add(sessions.map(s => ({ ...s, sid: s.sid || student.id })));
  history.replaceState(null, '', '#/classroom/claim');
  const credits = sum(fresh);
  const games = [...new Set(fresh.map(s => gameTitle(s.game)))].join(', ');
  return {
    title: 'Credits added · Diamond Classroom', nav: 'classroom',
    html: resultPage(fresh.length ? `${fmtNum(credits)} Classroom Credits added` : 'Already added',
      `<p class="cr-muted">${fresh.length ? `${fresh.length} round${fresh.length === 1 ? '' : 's'} from ${esc(games)} ${fresh.length === 1 ? 'is' : 'are'} now in Diamond Classroom.` : 'These rounds were already in Diamond Classroom.'}</p>
       <a class="btn btn--prism" href="#/classroom">See my credits</a>`),
  };
}

// #/classroom/join?c=class.… : a teacher's join link.
export function viewJoin(params) {
  const code = params.get('c') || '';
  if (!code) return viewClassroom(params);
  const cls = decodeClass(code);
  if (!cls) {
    return { title: 'Join a class · Diamond Hub', nav: 'classroom', html: resultPage("That join link didn't work", '<p class="cr-muted">Ask your teacher to send the join link again, and copy all of it.</p><a class="btn btn--primary" href="#/classroom">Open Diamond Classroom</a>', { ok: false }) };
  }
  const student = Students.active();
  const info = `
    <div class="cr-joininfo">
      <h3>${esc(cls.name)}</h3>
      <p class="cr-muted">${esc(COURSES[cls.course].label)}${cls.teacher ? ` · ${esc(cls.teacher)}` : ''}</p>
      <p class="cr-policy">${esc(policySummary(cls.policy, cls.course))}</p>
    </div>`;
  if (!student) {
    return {
      title: 'Join a class · Diamond Hub', nav: 'classroom',
      html: head('Create your student profile to join this class.', null) + `<div class="container cr-body"><div class="cr-card">${info}</div>${profileForm('Create profile and join')}</div>`,
      mount: root => wireCreateStudent(root, () => ctx.render()),
    };
  }
  const already = student.classes.some(c => c.id === cls.id);
  Students.patch(student.id, s => {
    const prev = s.classes.find(c => c.id === cls.id);
    if (prev) Object.assign(prev, cls); // refresh name and rules
    else s.classes.push({ ...cls, joined: Date.now() });
  });
  history.replaceState(null, '', '#/classroom/join');
  return {
    title: `Joined ${cls.name} · Diamond Classroom`, nav: 'classroom',
    html: resultPage(already ? `You're in ${esc(cls.name)}` : `Welcome to ${esc(cls.name)}`,
      `${info}<p class="cr-muted">${already ? 'Class details updated.' : `Joined as <b>${esc(student.name)}</b>. Play matching learning games, then send your progress from Diamond Classroom.`}</p>
       <a class="btn btn--prism" href="#/classroom">Go to my classes</a>`),
  };
}

// #/classroom/import?d=report.… : a student's progress report, opened by the teacher.
export function viewImport(params) {
  const code = params.get('d') || '';
  if (!code) return viewClassroom(new URLSearchParams('tab=teacher'));
  if (codeKind(code) !== 'report') {
    return { title: 'Diamond Classroom · Diamond Hub', nav: 'classroom', html: resultPage("That progress link didn't work", '<p class="cr-muted">Ask the student to send it again, and copy all of it.</p>', { ok: false }) };
  }
  const res = Teacher.importReport(code);
  if (!res) {
    return {
      title: 'Diamond Classroom · Diamond Hub', nav: 'classroom',
      html: resultPage('This is a student progress link', `<p class="cr-muted">It's for a teacher's class, and that class isn't in this browser. If you're the teacher, open the link in the browser where you created the class. If you're a student, send this link to your teacher.</p><a class="btn btn--primary" href="#/classroom">Open Diamond Classroom</a>`, { ok: false }),
    };
  }
  history.replaceState(null, '', '#/classroom/import');
  const cls = Teacher.find(res.classId);
  const periods = applyPolicy(res.rows, cls.course, cls.policy);
  const cur = periods.find(p => p.key === periodKeyNow(cls.policy.basis));
  return {
    title: 'Progress added · Diamond Classroom', nav: 'classroom',
    html: resultPage(res.stale ? `You already have a newer report from ${esc(res.student.name)}` : `${esc(res.student.name)}'s progress is in`,
      `<p class="cr-muted">${esc(cls.name)} · ${cur ? `${Math.round(cur.minutes)} min and ${fmtNum(cur.awarded)} Classroom Credits ${cls.policy.basis === 'daily' ? 'today' : 'this week'}` : `nothing yet ${cls.policy.basis === 'daily' ? 'today' : 'this week'}`} · ${fmtNum(sum(periods, p => p.awarded))} in total.</p>
       <a class="btn btn--prism" href="#/classroom/class/${cls.id}">Open the roster</a>`),
  };
}

/* ───────────── bits other pages use ───────────── */

// Classroom Credits panel on a learning game's detail page.
export function gameCreditsPanel(g) {
  const sample = [0, 3, 5, 8, 10, 12];
  return `
    <h2 class="detail__h">Classroom Credits</h2>
    <p class="detail__desc">${esc(g.title)} is a learning game for <b>${esc(GAME_SUBJECTS[g.subject])}</b>. Every finished round earns Classroom Credits, and teachers can count them toward ${esc(Object.values(COURSES).filter(c => c.counts.includes(g.subject) && c.counts.length === 1).map(c => c.label).join(', '))} classes in Diamond Classroom. Higher grade levels earn exponentially more.</p>
    <div class="cr-mini-scale">${sample.map(gr => `<div><b>${fmtNum(creditCap(gr))}</b><span>${gr === 0 ? 'K' : `Grade ${gr}`}</span></div>`).join('')}</div>
    <p class="detail__note">${icon('award', 16)}Most credits per round at each grade. <a class="cr-a" href="#/classroom">Open Diamond Classroom</a></p>`;
}

export function learningBanner() {
  const student = Students.active();
  return `
    <div class="promo promo--learning">
      <div class="promo__glow" aria-hidden="true"></div>
      <div class="promo__copy">
        <span class="promo__kicker">${icon('award', 16)} Diamond Classroom</span>
        <h2>Play to learn. Earn Classroom Credits.</h2>
        <p>Every round in these games earns credits, and higher grade levels earn exponentially more: 1–10 in elementary, hundreds in high school. Join your teacher's class to turn them into class credit.</p>
      </div>
      <a class="btn btn--prism" href="#/classroom">${student ? `${esc(student.name)}'s credits` : 'Get started'} ${icon('chevron-right', 18)}</a>
    </div>`;
}
