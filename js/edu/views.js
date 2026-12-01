// Diamond Hub Education pages: catalog, requirements, course, lesson and test.
// Each view returns { title, nav, html, mount } like the rest of the app.

import { LEVELS, SUBJECTS, COURSES, REQUIREMENTS, findCourse, courseItems, gradeLabel, isElective } from './catalog.js';
import { Progress, courseCompletion, courseGrade, letter } from './progress.js';
import { narratorBar, mountNarrator } from './voice.js';
import { setTutorContext, openTutor, lockTutor, TUTOR } from './tutor.js';
import { icon } from '../icons.js';
import { adSlot } from '../ads.js';
import { teachersIntro, courseTeachersSection } from './market.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Authored text: escape, then `code` spans.
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*([A-Za-z][^*<]*?)\*/g, '<em>$1</em>');
const BRAND = 'Diamond Hub';

/* ───────── content loading ───────── */

const loaders = {
  webdev: () => import('./content/webdev.js'),
  sat: () => import('./content/sat.js'),
  act: () => import('./content/act.js'),
  economics: () => import('./content/economics.js'),
  uslaw: () => import('./content/uslaw.js'),
  anatomy: () => import('./content/anatomy.js'),
};
async function loadContent(course) {
  if (!course.content || !loaders[course.content]) return null;
  return (await loaders[course.content]()).default;
}

const written = (course, item) =>
  course.depth === 'full' || (course.depth === 'started' && item.unit === 0 && item.kind !== 'exam');

const subjectOf = c => SUBJECTS[c.subject] || SUBJECTS.ela;

const DEPTH = {
  full: ['Full course', 'full'],
  started: ['Unit 1 ready', 'started'],
  outline: ['Syllabus ready', 'outline'],
};
const depthBadge = c => `<span class="depth depth--${DEPTH[c.depth][1]}">${DEPTH[c.depth][0]}</span>`;

/* ───────── course card (also used on the home page) ───────── */

export function courseCard(c) {
  const s = subjectOf(c);
  const items = courseItems(c);
  const pct = Math.round(courseCompletion(c, items) * 100);
  return `
    <a class="ccard" href="#/learn/${c.id}" style="--c:${s.color}">
      <span class="ccard__top">
        <span class="ccard__icon">${icon(s.icon, 22)}</span>
        <span class="ccard__grade">${esc(gradeLabel(c))}</span>
      </span>
      <h3 class="ccard__title">${esc(c.title)}</h3>
      <p class="ccard__blurb">${esc(c.blurb)}</p>
      <span class="ccard__meta">${depthBadge(c)}<span>18 weeks</span></span>
      ${pct ? `<span class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${pct}% complete"><i style="width:${pct}%"></i></span>` : ''}
    </a>`;
}

/* ───────── catalog ───────── */

export function viewEducation(params) {
  const level = LEVELS.find(l => l.id === params.get('level'))?.id || '';
  const subject = SUBJECTS[params.get('subject')] ? params.get('subject') : '';
  setTutorContext({});

  const inLevel = c => !level || c.level === level || (level === 'electives' && isElective(c));
  const subjectsHere = Object.keys(SUBJECTS).filter(k => COURSES.some(c => inLevel(c) && c.subject === k));

  const chipsLevel = [
    `<a class="chip" href="#/education${subject ? `?subject=${subject}` : ''}" aria-current="${!level}">All<span class="chip__n">${COURSES.length}</span></a>`,
    ...LEVELS.map(l => {
      const n = COURSES.filter(c => c.level === l.id || (l.id === 'electives' && isElective(c))).length;
      return `<a class="chip" href="#/education?level=${l.id}" aria-current="${level === l.id}">${l.label}<span class="chip__n">${n}</span></a>`;
    }),
  ].join('');
  const chipsSubject = subjectsHere.length > 1
    ? `<div class="chips chips--sub" role="group" aria-label="Subjects">${[
      `<a class="chip chip--sm" href="#/education${level ? `?level=${level}` : ''}" aria-current="${!subject}">All subjects</a>`,
      ...subjectsHere.map(k => `<a class="chip chip--sm" href="#/education?${level ? `level=${level}&` : ''}subject=${k}" aria-current="${subject === k}"><i class="dot" style="--c:${SUBJECTS[k].color}"></i>${SUBJECTS[k].label}</a>`),
    ].join('')}</div>`
    : '';

  const groups = LEVELS.filter(l => !level || l.id === level).map(l => {
    const list = COURSES.filter(c => (level ? inLevel(c) : c.level === l.id) && (!subject || c.subject === subject));
    if (!list.length) return '';
    return `
      <section class="edu-group" aria-labelledby="lv-${l.id}">
        <h2 class="edu-group__title" id="lv-${l.id}">${l.label}<span>${l.sub}</span></h2>
        <div class="grid grid--courses">${list.map(courseCard).join('')}</div>
      </section>`;
  }).join('');

  return {
    title: `Education · ${BRAND}`,
    nav: 'education',
    html: `
      ${teachersIntro()}
      <header class="page-head page-head--education page-head--library" id="library">
        <div class="container">
          <span class="page-head__icon">${icon('book', 28)}</span>
          <div>
            <h2 class="page-head__title">Course library</h2>
            <p class="page-head__sub">The curriculum our teachers teach from: a complete K–12 curriculum, electives and SAT &amp; ACT prep. Free to work through on your own, with lessons, quizzes, assignments and tests.</p>
          </div>
          <span class="page-head__count">${COURSES.length} courses</span>
        </div>
      </header>
      <div class="container">
        <ul class="edu-features">
          <li>${icon('book', 20)}<span><b>18-week courses</b>16 lessons, unit tests, midterm and final</span></li>
          <li>${icon('pencil', 20)}<span><b>Practice that counts</b>Quizzes, assignments and a running grade</span></li>
          <li>${icon('volume', 20)}<span><b>Read-aloud instructor</b>Every lesson can be read to you</span></li>
          <li>${icon('chat', 20)}<span><b>Ask ${TUTOR.name}</b>An AI tutor on every lesson, with Diamond Pass</span></li>
        </ul>
        <a class="req-banner" href="#/education/requirements">
          ${icon('award', 26)}
          <span><b>Graduation requirements</b>See how Diamond Hub courses map to a U.S. high school diploma.</span>
          ${icon('chevron-right', 20)}
        </a>
        <div class="filters filters--edu">
          <div class="chips" role="group" aria-label="Level">${chipsLevel}</div>
          ${chipsSubject}
        </div>
        ${groups || `<div class="empty empty--small"><h3 class="empty__title">No courses match</h3><p class="empty__text">Try another subject.</p></div>`}
        <div class="ad-row">${adSlot('leaderboard')}</div>
      </div>`,
    // Keep the chosen chip visible in its row without scrolling the page.
    mount: root => $$('.chips', root).forEach(row => {
      const on = $('.chip[aria-current="true"]', row);
      if (on) row.scrollLeft = on.offsetLeft - row.clientWidth / 2 + on.offsetWidth / 2;
    }),
  };
}

/* ───────── graduation requirements ───────── */

export function viewRequirements() {
  setTutorContext({});
  const rows = REQUIREMENTS.map(r => `
    <tr>
      <th scope="row">${esc(r.area)}</th>
      <td>${esc(r.typical)}</td>
      <td><ul class="req-courses">${r.courses.map(id => { const c = findCourse(id); return c ? `<li><a href="#/learn/${c.id}">${esc(c.title)}</a></li>` : ''; }).join('')}</ul></td>
    </tr>`).join('');
  return {
    title: `Graduation requirements · ${BRAND}`,
    nav: 'education',
    html: `
      <div class="container narrow">
        <a class="back back--inline" href="#/education">${icon('arrow-left', 18)}Education</a>
        <h1 class="doc-title">Graduation requirements</h1>
        <p class="doc-lede">Every state sets its own diploma requirements, but they share the same core. This table shows the typical requirement in each area and the Diamond Hub courses that cover it.</p>
        <div class="table-wrap">
          <table class="req-table">
            <thead><tr><th scope="col">Area</th><th scope="col">Typical requirement</th><th scope="col">Diamond Hub courses</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="callout callout--info">
          <p><b>Good to know.</b> Each Diamond Hub course is one semester (usually 0.5 credit). Many states add specific requirements, such as a civics exam, CPR training or a personal finance course, and districts can require more than the state minimum. For a course to count toward a diploma, it has to be approved by the student's state or school district.</p>
        </div>
      </div>`,
  };
}

/* ───────── course page ───────── */

export function viewCourse(id) {
  const c = findCourse(id);
  if (!c) return null;
  const s = subjectOf(c);
  const items = courseItems(c);
  const prog = Progress.course(c.id);
  const pct = Math.round(courseCompletion(c, items) * 100);
  const grade = courseGrade(c, items);
  const next = items.find(i => !prog[i.id]?.done) || items[0];
  setTutorContext({ course: c });

  const row = item => {
    const r = prog[item.id];
    const ready = written(c, item);
    const kindIcon = item.kind === 'lesson' ? 'book' : item.kind === 'exam' ? 'award' : 'list';
    const status = r?.done
      ? `<span class="row__status is-done">${icon('check', 16)}${r.total ? `${Math.round((r.score / r.total) * 100)}%` : 'Done'}</span>`
      : `<span class="row__status">${ready ? (item.kind === 'lesson' ? 'Lesson' : 'Test') : item.kind === 'lesson' ? 'Tutor-led' : 'Opens soon'}</span>`;
    return `
      <li>
        <a class="row${item.kind !== 'lesson' ? ' row--test' : ''}" href="#/learn/${c.id}/${item.id}">
          <span class="row__icon">${icon(kindIcon, 18)}</span>
          <span class="row__main"><span class="row__week">${item.kind === 'lesson' ? `Week ${item.week}` : item.kind === 'exam' ? `Week ${item.week}` : 'Unit test'}</span><span class="row__title">${esc(item.kind === 'test' ? item.title.replace(/^Unit \d+ test: /, '') + ' test' : item.title)}</span></span>
          ${status}
        </a>
      </li>`;
  };

  const units = c.units.map((u, ui) => {
    const list = items.filter(i => i.unit === ui);
    return `
      <section class="unit">
        <h3 class="unit__title"><span>Unit ${ui + 1}</span>${esc(u.title)}</h3>
        <ol class="rows">${list.map(row).join('')}</ol>
      </section>`;
  }).join('');

  const depthNote = {
    full: 'Every lesson in this course is fully written, with a reading, a quiz and an assignment.',
    started: `Unit 1 is fully written. Later lessons follow the syllabus and are taught by ${TUTOR.name}, the AI tutor, until they are written.`,
    outline: `This course's syllabus is set. Lessons are taught by ${TUTOR.name}, the AI tutor, until the full lessons are written.`,
  }[c.depth];

  return {
    title: `${c.title} · ${BRAND}`,
    nav: 'education',
    html: `
      <header class="course-head" style="--c:${s.color}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="#/education">Education</a>${icon('chevron-right', 14)}<a href="#/education?level=${c.level}">${esc(LEVELS.find(l => l.id === c.level)?.label)}</a></nav>
          <div class="course-head__row">
            <span class="course-head__icon">${icon(s.icon, 30)}</span>
            <div>
              <h1 class="course-head__title">${esc(c.title)}</h1>
              <p class="course-head__meta">${esc(gradeLabel(c))} · ${esc(s.label)} · 18 weeks${c.credit ? ` · ${esc(c.credit)} credit` : ''} ${depthBadge(c)}</p>
            </div>
          </div>
          <p class="course-head__blurb">${esc(c.blurb)}</p>
          <div class="course-head__stats">
            <div class="stat"><span class="stat__label">Progress</span><span class="stat__value">${pct}%</span><span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span></div>
            <div class="stat"><span class="stat__label">Current grade</span><span class="stat__value">${grade ? `${grade.letter} <small>${grade.pct}%</small>` : '—'}</span></div>
            <a class="btn btn--primary" href="#/learn/${c.id}/${next.id}">${icon('play', 18)}${pct ? 'Continue' : 'Start course'}</a>
          </div>
        </div>
      </header>
      <div class="container course-body">
        <div class="course-main">
          ${courseTeachersSection(c)}
          <h2 class="section__title">Syllabus</h2>
          ${units}
        </div>
        <aside class="course-side">
          <div class="side-card">
            <h2>How this course works</h2>
            <p>${depthNote}</p>
            <ul class="side-list">
              <li>${icon('volume', 18)}Press <b>Listen</b> on any lesson to have it read aloud.</li>
              <li>${icon('chat', 18)}<b>Ask ${TUTOR.name}</b> for help (Diamond Pass), except during quizzes and tests.</li>
              <li>${icon('pencil', 18)}Quizzes 30%, assignments 30%, unit tests 20%, exams 20%.</li>
            </ul>
            ${pct ? '<button type="button" class="btn btn--glass btn--sm" data-reset>Reset my progress</button>' : ''}
          </div>
          ${adSlot('rectangle')}
        </aside>
      </div>`,
    mount: root => {
      $('[data-reset]', root)?.addEventListener('click', () => {
        if (confirm(`Reset all progress in ${c.title}?`)) { Progress.reset(c.id); location.reload(); }
      });
    },
  };
}

/* ───────── lesson / test page ───────── */

export async function viewItem(courseId, itemId) {
  const c = findCourse(courseId);
  if (!c) return null;
  const items = courseItems(c);
  const idx = items.findIndex(i => i.id === itemId);
  if (idx < 0) return null;
  const item = items[idx];
  const content = await loadContent(c);
  const prev = items[idx - 1], next = items[idx + 1];
  const s = subjectOf(c);
  const unitTitle = c.units[item.unit].title;

  const pager = `
    <nav class="pager" aria-label="Lesson navigation">
      ${prev ? `<a class="pager__link" href="#/learn/${c.id}/${prev.id}">${icon('chevron-left', 18)}<span><small>Previous</small>${esc(prev.title)}</span></a>` : '<span></span>'}
      ${next ? `<a class="pager__link pager__link--next" href="#/learn/${c.id}/${next.id}"><span><small>Next</small>${esc(next.title)}</span>${icon('chevron-right', 18)}</a>` : `<a class="pager__link pager__link--next" href="#/learn/${c.id}"><span><small>Finished</small>Back to course</span>${icon('chevron-right', 18)}</a>`}
    </nav>`;

  const head = (kicker, title, extra = '') => `
    <header class="learn-head" style="--c:${s.color}">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/education">Education</a>${icon('chevron-right', 14)}<a href="#/learn/${c.id}">${esc(c.title)}</a></nav>
        <p class="learn-head__kicker">${kicker}</p>
        <h1 class="learn-head__title">${esc(title)}</h1>
        ${extra}
      </div>
    </header>`;

  const base = { title: `${item.title} · ${c.title}`, nav: 'education' };

  if (item.kind === 'lesson') {
    const lesson = content?.lessons?.[item.id];
    if (lesson) return lessonView(c, item, lesson, { head, pager, unitTitle, base });
    return outlineLessonView(c, item, { head, pager, unitTitle, base });
  }
  return testView(c, item, content, { head, pager, unitTitle, base, items });
}

function lessonView(c, item, lesson, { head, pager, unitTitle, base }) {
  const r = Progress.get(c.id, item.id);
  const quiz = (lesson.quiz || []).map(shuffleChoices);
  const vocab = lesson.vocab?.length
    ? `<section class="vocab"><h2>Key terms</h2><dl>${lesson.vocab.map(([t, d]) => `<div><dt>${rich(t)}</dt><dd>${rich(d)}</dd></div>`).join('')}</dl></section>`
    : '';
  return {
    ...base,
    html: `
      ${head(`Unit ${item.unit + 1} · Week ${item.week}${lesson.minutes ? ` · about ${lesson.minutes} min` : ''}`, item.title, narratorBar())}
      <div class="container learn-body">
        <article class="lesson" data-lesson>
          ${lesson.objectives?.length ? `<div class="objectives"><h2>By the end of this lesson you can</h2><ul>${lesson.objectives.map(o => `<li>${rich(o)}</li>`).join('')}</ul></div>` : ''}
          <div class="lesson__body">${lesson.body}</div>
          ${vocab}
        </article>
        ${lesson.tryIt ? `<section class="block"><h2 class="block__title">${icon('code', 20)}Try it</h2><p class="block__sub">Edit the code and watch the preview update.</p>${editorHtml('try', lesson.tryIt)}</section>` : ''}
        ${quiz.length ? `<section class="block" id="quiz"><h2 class="block__title">${icon('list', 20)}Lesson quiz</h2><p class="block__sub">${quiz.length} questions${r?.total ? ` · best score ${r.score}/${r.total}` : ''}</p><div class="quiz-intro" data-quiz-intro>${rulesHtml()}<button type="button" class="btn btn--primary" data-quiz-start>${icon('play', 18)}Start quiz</button></div><div class="quiz-run" data-quiz-run hidden>${quizHtml(quiz, 'lesson', { retry: false })}<div data-quiz-after></div></div></section>` : ''}
        ${lesson.assignment ? assignmentHtml(lesson.assignment, r?.assignment) : ''}
        ${!lesson.quiz?.length ? `<button type="button" class="btn btn--primary" data-complete>${icon('check', 18)}Mark lesson complete</button>` : ''}
        ${pager}
      </div>`,
    mount: root => {
      const body = $('[data-lesson]', root);
      const cleanups = [mountNarrator(root, body)];
      setTutorContext({
        course: c,
        lesson: { id: item.id, title: item.title, unitTitle },
        text: textOf(body),
        quiz: lesson.quiz || [],
      });
      if (lesson.tryIt) { const ed = mountEditor($('[data-editor="try"]', root), lesson.tryIt); cleanups.push(ed.stop); }
      if (lesson.quiz?.length) {
        const run = $('[data-quiz-run]', root);
        let stopExam = null, leftReason = null;
        const grade = mountQuiz($('[data-quiz="lesson"]', root), quiz, (score, total) => {
          stopExam?.();
          Progress.set(c.id, item.id, { done: true, score, total });
          $('[data-quiz-after]', root).innerHTML = `${leftReason ? leftNote(leftReason) : ''}<button type="button" class="btn btn--glass" data-retake>${icon('refresh', 18)}Retake quiz</button>`;
          $('[data-retake]', root).addEventListener('click', () => window.dispatchEvent(new HashChangeEvent('hashchange')));
        }, { retry: false });
        $('[data-quiz-start]', root).addEventListener('click', () => {
          $('[data-quiz-intro]', root).hidden = true;
          run.hidden = false;
          stopExam = startExam(run, reason => { leftReason = reason; grade(true); });
          run.scrollTop = 0;
        });
        cleanups.push(() => stopExam?.());
      }
      if (lesson.assignment) cleanups.push(mountAssignment(root, c, item, lesson.assignment));
      $('[data-complete]', root)?.addEventListener('click', e => {
        Progress.set(c.id, item.id, { done: true });
        e.currentTarget.outerHTML = `<p class="done-note">${icon('check', 18)}Lesson complete</p>`;
      });
      return () => cleanups.forEach(fn => fn && fn());
    },
  };
}

function outlineLessonView(c, item, { head, pager, unitTitle, base }) {
  const r = Progress.get(c.id, item.id);
  const online = !!TUTOR.endpoint;
  const unit = c.units[item.unit];
  return {
    ...base,
    html: `
      ${head(`Unit ${item.unit + 1} · Week ${item.week}`, item.title)}
      <div class="container learn-body">
        <article class="lesson" data-lesson>
          <div class="tutor-lesson">
            <span class="tutor-lesson__icon">${icon('chat', 26)}</span>
            <div>
              <h2>Learn this lesson with ${TUTOR.name}</h2>
              <p>The full written lesson for this week is in production. Until it's ready, ${TUTOR.name}, your AI tutor, can teach it, quiz you and give you a practice assignment, all at your grade level.</p>
              ${online ? '' : `<p class="tutor-lesson__note">${icon('info', 16)}${TUTOR.name} is in offline mode on this preview site, so tutor-led lessons need the live site to work.</p>`}
              <div class="tutor-lesson__actions">
                <button type="button" class="btn btn--primary" data-ask="Teach me this lesson: ${esc(item.title)}.">${icon('play', 18)}Teach me this lesson</button>
                <button type="button" class="btn btn--glass" data-ask="Quiz me on ${esc(item.title)} with five questions, one at a time.">${icon('list', 18)}Quiz me</button>
                <button type="button" class="btn btn--glass" data-ask="Give me a practice assignment for ${esc(item.title)}.">${icon('pencil', 18)}Practice assignment</button>
              </div>
            </div>
          </div>
          <div class="objectives"><h2>Where this fits</h2><p>Unit ${item.unit + 1}: <b>${esc(unitTitle)}</b></p><ol class="unit-map">${unit.weeks.map(w => `<li${w === item.title ? ' aria-current="true"' : ''}>${esc(w)}</li>`).join('')}</ol></div>
        </article>
        ${r?.done ? `<p class="done-note">${icon('check', 18)}Lesson complete</p>` : `<button type="button" class="btn btn--glass" data-complete>${icon('check', 18)}Mark lesson complete</button>`}
        ${pager}
      </div>`,
    mount: root => {
      setTutorContext({ course: c, lesson: { id: item.id, title: item.title, unitTitle }, text: '' });
      $$('[data-ask]', root).forEach(b => b.addEventListener('click', () => openTutor(b.dataset.ask)));
      $('[data-complete]', root)?.addEventListener('click', e => {
        Progress.set(c.id, item.id, { done: true });
        e.currentTarget.outerHTML = `<p class="done-note">${icon('check', 18)}Lesson complete</p>`;
      });
    },
  };
}

/* ───────── exam mode ───────── */

const EXAM_RULES = `<ul class="exam-rules">
  <li>${'{{fs}}'}</li>
  <li>The AI tutor is off until you submit.</li>
  <li>Leaving full screen, switching to another window, tab or app, or locking your phone <b>ends the attempt</b> and submits the answers you have so far.</li>
</ul>`;
const isTouch = () => matchMedia('(pointer: coarse)').matches;
const rulesHtml = () => EXAM_RULES.replace('{{fs}}', isTouch() ? 'Stay in this app until you submit.' : 'The quiz opens full screen.');

// Puts `el` in full screen, hides the tutor, and calls onLeave(reason) once if the student leaves.
// Browsers can't truly block other apps; this detects leaving and ends the attempt instead.
function startExam(el, onLeave) {
  let done = false, wasFull = false, blurTimer = null;
  document.body.classList.add('in-exam');
  lockTutor(true);
  const leave = reason => { if (done) return; stop(); onLeave(reason); };
  const onVisibility = () => { if (document.hidden) leave('You left the app or switched tabs'); };
  const onFull = () => {
    if (document.fullscreenElement) wasFull = true;
    else if (wasFull) leave('You exited full screen');
  };
  // Desktop: focus moving to another window. A short grace period ignores the browser's own UI.
  const onBlur = () => { if (!isTouch()) blurTimer = setTimeout(() => leave('You switched to another window'), 1500); };
  const onFocus = () => clearTimeout(blurTimer);
  const onPageHide = () => leave('You left the app');
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('fullscreenchange', onFull);
  window.addEventListener('blur', onBlur);
  window.addEventListener('focus', onFocus);
  window.addEventListener('pagehide', onPageHide);
  el.classList.add('exam-surface');
  el.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
  function stop() {
    if (done) return;
    done = true;
    clearTimeout(blurTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('fullscreenchange', onFull);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    window.removeEventListener('pagehide', onPageHide);
    document.body.classList.remove('in-exam');
    lockTutor(false);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  }
  return stop;
}

const leftNote = reason => `<p class="exam-left">${icon('lock', 18)}<span><b>Attempt ended.</b> ${esc(reason)}, so your answers were submitted automatically.</span></p>`;

/* ───────── tests and exams ───────── */

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildTest(c, item, content, items) {
  if (!content) return null;
  const custom = content.tests?.[item.id];
  if (custom) {
    // `pool` lists lessons whose quiz questions join the test's own questions, shuffled.
    const pooled = (custom.pool || []).flatMap(id => content.lessons?.[id]?.quiz || []);
    const all = [...(custom.questions || []), ...pooled];
    const questions = custom.pool ? shuffle(all).slice(0, custom.count || all.length) : all;
    return { ...custom, questions: questions.map(shuffleChoices) };
  }
  if (item.kind === 'exam') {
    const lastUnit = item.id === 'midterm' ? 1 : 3;
    const pool = [];
    items.filter(i => i.unit <= lastUnit).forEach(i => {
      if (i.kind === 'lesson') pool.push(...(content.lessons?.[i.id]?.quiz || []));
      if (i.kind === 'test') pool.push(...(content.tests?.[i.id]?.questions || []));
    });
    if (!pool.length) return null;
    const count = item.id === 'midterm' ? 20 : 30;
    return { questions: shuffle(pool).slice(0, count).map(shuffleChoices), minutes: item.id === 'midterm' ? 40 : 60, cumulative: true };
  }
  return null;
}

function testView(c, item, content, { head, pager, unitTitle, base, items }) {
  const test = written(c, item) ? buildTest(c, item, content, items) : null;
  const r = Progress.get(c.id, item.id);
  const kicker = item.kind === 'exam' ? (item.id === 'midterm' ? 'Midterm · covers Units 1–2' : 'Final exam · covers the whole course') : `Unit ${item.unit + 1} test`;
  const title = test?.title || item.title;

  if (!test) {
    return {
      ...base,
      html: `
        ${head(kicker, title)}
        <div class="container learn-body">
          <div class="tutor-lesson">
            <span class="tutor-lesson__icon">${icon('lock', 26)}</span>
            <div>
              <h2>This test opens when its lessons are written</h2>
              <p>In the meantime, ${TUTOR.name} can give you a practice test on ${esc(item.kind === 'exam' ? c.title : unitTitle)}.</p>
              <div class="tutor-lesson__actions"><button type="button" class="btn btn--primary" data-ask>${icon('list', 18)}Practice test with ${TUTOR.name}</button></div>
            </div>
          </div>
          ${pager}
        </div>`,
      mount: root => {
        setTutorContext({ course: c, lesson: { id: item.id, title: item.title, unitTitle }, text: '' });
        $('[data-ask]', root).addEventListener('click', () => openTutor(`Give me a ten-question practice test on ${item.kind === 'exam' ? c.title : unitTitle}, one question at a time.`));
      },
    };
  }

  const n = test.questions.length;
  const seconds = test.secondsPerQuestion ? Math.round(test.secondsPerQuestion * n) : test.minutes ? test.minutes * 60 : 0;
  const mins = Math.round(seconds / 60);

  return {
    ...base,
    html: `
      ${head(kicker, title)}
      <div class="container learn-body">
        <div class="test-intro" data-intro>
          <ul class="test-facts">
            <li>${icon('list', 20)}<span><b>${n}</b> questions</span></li>
            ${seconds ? `<li>${icon('clock', 20)}<span><b>${mins}</b> minutes${test.secondsPerQuestion ? ', real test pace' : ''}</span></li>` : ''}
            ${r?.total ? `<li>${icon('award', 20)}<span>Best score <b>${r.score}/${r.total}</b> (${letter(Math.round((r.score / r.total) * 100))})</span></li>` : ''}
          </ul>
          ${test.intro ? `<p class="test-intro__text">${rich(test.intro)}</p>` : ''}
          ${test.cumulative ? '<p class="test-intro__text">Questions are drawn at random from every quiz and unit test in the units it covers, so each attempt is different.</p>' : ''}
          ${seconds ? '<p class="test-intro__text">The timer starts when you press Start. When time runs out your answers are submitted automatically.</p>' : ''}
          ${rulesHtml()}
          <button type="button" class="btn btn--prism btn--lg" data-start>${icon('play', 18)}Start${r ? ' again' : ''}</button>
        </div>
        <div class="test-run" data-run hidden>
          ${seconds ? `<div class="timer" data-timer role="timer" aria-live="off"><span>${icon('clock', 18)}</span><b data-time>${mins}:00</b></div>` : ''}
          ${quizHtml(test.questions, 'test', { submitLabel: 'Submit test', numbered: true })}
          <div class="test-result" data-result hidden></div>
        </div>
        ${pager}
      </div>`,
    mount: root => {
      setTutorContext({ course: c, lesson: { id: item.id, title: item.title, unitTitle }, text: '' });
      let timer = null, stopExam = null, leftReason = null;
      const stopTimer = () => { clearInterval(timer); stopExam?.(); };
      $('[data-start]', root).addEventListener('click', () => {
        $('[data-intro]', root).hidden = true;
        $('[data-run]', root).hidden = false;
        const form = $('[data-quiz="test"]', root);
        const grade = mountQuiz(form, test.questions, (score, total, detail) => {
          stopTimer();
          Progress.set(c.id, item.id, { done: true, score, total });
          showResult($('[data-result]', root), score, total, detail, leftReason);
        }, { requireAll: false, retry: false });
        stopExam = startExam($('[data-run]', root), reason => { leftReason = reason; grade(true); });
        if (seconds) {
          const end = Date.now() + seconds * 1000;
          const out = $('[data-time]', root);
          const tick = () => {
            const left = Math.max(0, Math.round((end - Date.now()) / 1000));
            out.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
            $('[data-timer]', root).classList.toggle('is-low', left <= 60);
            if (!left) { stopTimer(); grade(); }
          };
          tick();
          timer = setInterval(tick, 1000);
        }
      });
      return stopTimer;
    },
  };
}

function showResult(el, score, total, detail, leftReason) {
  const pct = Math.round((score / total) * 100);
  const skills = Object.entries(detail.bySkill);
  el.hidden = false;
  el.innerHTML = `
    <div class="result">
      ${leftReason ? leftNote(leftReason) : ''}
      <div class="result__score"><b>${pct}%</b><span>${score} of ${total} correct · ${letter(pct)}</span></div>
      ${skills.length > 1 ? `<div class="result__skills"><h3>By skill</h3><ul>${skills.map(([k, v]) => { const p = Math.round((v.right / v.total) * 100); return `<li><span>${esc(k)}</span><span class="bar"><i style="width:${p}%"></i></span><b>${v.right}/${v.total}</b></li>`; }).join('')}</ul></div>` : ''}
      <p class="result__note">Scroll up to review each question with its explanation.</p>
      <button type="button" class="btn btn--glass" onclick="location.reload()">${icon('refresh', 18)}Try a new attempt</button>
    </div>`;
  el.scrollIntoView({ block: 'center' });
}

/* ───────── quiz component ───────── */

// Shows answer choices in a fresh random order each time, so the right answer isn't always
// in the same spot. Returns a copy with the answer index remapped.
function shuffleChoices(q) {
  const order = shuffle(q.options.map((_, i) => i));
  return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
}

function quizHtml(questions, name, { submitLabel = 'Check answers', numbered = true } = {}) {
  const L = 'ABCDE';
  return `
    <form class="quiz" data-quiz="${name}" novalidate>
      <ol class="quiz__list">
        ${questions.map((q, i) => `
          <li class="quiz__q" data-q="${i}">
            <fieldset>
              <legend>${numbered ? `<span class="quiz__n">${i + 1}</span>` : ''}${q.passage ? `<span class="quiz__passage">${rich(q.passage)}</span>` : ''}<span class="quiz__prompt">${rich(q.prompt)}</span></legend>
              <div class="quiz__opts">
                ${q.options.map((o, j) => `
                  <label class="opt"><input type="radio" name="${name}-${i}" value="${j}"><span class="opt__key">${L[j]}</span><span class="opt__text">${rich(o)}</span></label>`).join('')}
              </div>
              <p class="quiz__why" hidden></p>
            </fieldset>
          </li>`).join('')}
      </ol>
      <div class="quiz__foot">
        <button type="submit" class="btn btn--primary">${submitLabel}</button>
        <span class="quiz__msg" data-msg aria-live="polite"></span>
      </div>
    </form>`;
}

function mountQuiz(form, questions, onGraded, { requireAll = true, retry = true } = {}) {
  const msg = $('[data-msg]', form);
  let graded = false;
  const grade = (force = false) => {
    if (graded) return;
    const answers = questions.map((_, i) => {
      const el = form.querySelector(`input[name$="-${i}"]:checked`);
      return el ? +el.value : null;
    });
    if (requireAll && !force && answers.includes(null)) {
      const missing = answers.filter(a => a === null).length;
      msg.textContent = `Answer ${missing === 1 ? 'the last question' : `all questions (${missing} left)`} first.`;
      return;
    }
    graded = true;
    let score = 0;
    const bySkill = {};
    questions.forEach((q, i) => {
      const li = form.querySelector(`[data-q="${i}"]`);
      const right = answers[i] === q.answer;
      if (right) score += 1;
      const skill = q.skill || 'General';
      bySkill[skill] = bySkill[skill] || { right: 0, total: 0 };
      bySkill[skill].total += 1;
      if (right) bySkill[skill].right += 1;
      li.classList.add(right ? 'is-right' : 'is-wrong');
      li.querySelectorAll('.opt').forEach((o, j) => {
        if (j === q.answer) o.classList.add('is-answer');
        o.querySelector('input').disabled = true;
      });
      const why = li.querySelector('.quiz__why');
      why.hidden = false;
      why.innerHTML = `<b>${right ? 'Correct.' : answers[i] === null ? 'Not answered.' : 'Not quite.'}</b> ${rich(q.why || '')}`;
    });
    const total = questions.length;
    msg.innerHTML = `<b>${score}/${total}</b> correct`;
    const btn = form.querySelector('[type="submit"]');
    if (retry) {
      btn.textContent = 'Try again';
      btn.type = 'button';
      btn.onclick = () => {
        graded = false;
        form.reset();
        form.querySelectorAll('.quiz__q').forEach(li => li.classList.remove('is-right', 'is-wrong'));
        form.querySelectorAll('.opt').forEach(o => { o.classList.remove('is-answer'); o.querySelector('input').disabled = false; });
        form.querySelectorAll('.quiz__why').forEach(w => (w.hidden = true));
        msg.textContent = '';
        btn.textContent = 'Check answers';
        btn.onclick = null;
        setTimeout(() => (btn.type = 'submit'));
        form.scrollIntoView({ block: 'start' });
      };
    } else {
      btn.disabled = true;
    }
    onGraded(score, total, { answers, bySkill });
  };
  form.addEventListener('submit', e => { e.preventDefault(); grade(); });
  // Answers can't be changed once graded, and the form scrolls inside the exam surface.
  return grade;
}

/* ───────── code editor and assignments ───────── */

function editorHtml(name, files) {
  const tabs = ['html', 'css', 'js'].filter(k => files[k] != null);
  return `
    <div class="editor" data-editor="${name}">
      <div class="editor__code">
        <div class="editor__tabs" role="tablist">
          ${tabs.map((k, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-tab="${k}">${k.toUpperCase()}</button>`).join('')}
        </div>
        ${tabs.map((k, i) => `<textarea class="editor__area" data-file="${k}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${k.toUpperCase()} code"${i ? ' hidden' : ''}>${esc(files[k])}</textarea>`).join('')}
      </div>
      <div class="editor__preview"><span class="editor__label">Preview</span><iframe title="Preview" sandbox="allow-scripts allow-forms"></iframe></div>
    </div>`;
}

const SCRIPT_END = '</scr' + 'ipt>';
const STORAGE_SHIM = `<script>try{window.localStorage.length}catch(e){var m={};var s={getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}};try{Object.defineProperty(window,'localStorage',{value:s,configurable:true})}catch(_){}}${SCRIPT_END}`;

// Builds the preview document. Students may write a whole page (lesson 1) or just body markup.
function buildDoc({ html = '', css = '', js = '' }, checks) {
  const full = /<html[\s>]|<!doctype/i.test(html);
  let doc = full ? html : `<!doctype html><html><head><meta charset="utf-8"><title>Preview</title></head><body>${html}</body></html>`;
  const style = css ? `<style>${css}</style>` : '';
  const checker = checks
    ? `<script>window.addEventListener('load',function(){setTimeout(function(){var c=[${checks.map(([label, fn]) => `[${JSON.stringify(label)},${fn.toString()}]`).join(',')}];var r=c.map(function(x){try{return [x[0],!!x[1](document,window)]}catch(e){return [x[0],false]}});parent.postMessage({dhChecks:r},'*')},60)});${SCRIPT_END}`
    : '';
  const script = (js ? `<script>${js.replace(/<\/script/gi, '<\\/script')}${SCRIPT_END}` : '') + checker;
  doc = /<\/head>/i.test(doc) ? doc.replace(/<\/head>/i, `${STORAGE_SHIM}${style}</head>`) : STORAGE_SHIM + style + doc;
  doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${script}</body>`) : doc + script;
  return doc;
}

function mountEditor(root, files, { onChange, checks } = {}) {
  if (!root) return { stop() {}, run() {}, read: () => ({}), frame: null };
  const frame = $('iframe', root);
  const areas = $$('[data-file]', root);
  const read = () => Object.fromEntries(['html', 'css', 'js'].map(k => [k, $(`[data-file="${k}"]`, root)?.value ?? '']));
  let t;
  const run = (withChecks = false) => { frame.srcdoc = buildDoc(read(), withChecks ? checks : null); };
  areas.forEach(a => {
    a.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { run(); onChange?.(read()); }, 350); });
    a.addEventListener('keydown', e => {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: en, value } = a;
        a.value = value.slice(0, s) + '  ' + value.slice(en);
        a.selectionStart = a.selectionEnd = s + 2;
        a.dispatchEvent(new Event('input'));
      }
    });
  });
  $$('[data-tab]', root).forEach(tab => tab.addEventListener('click', () => {
    $$('[data-tab]', root).forEach(x => x.setAttribute('aria-selected', String(x === tab)));
    areas.forEach(a => (a.hidden = a.dataset.file !== tab.dataset.tab));
  }));
  run();
  return { stop: () => clearTimeout(t), run, read, frame };
}

function assignmentHtml(a, saved) {
  const done = saved?.submitted;
  const steps = a.steps?.length ? `<ol class="steps">${a.steps.map(s => `<li>${rich(s)}</li>`).join('')}</ol>` : '';
  const rubric = a.rubric?.length ? `<div class="rubric"><h3>How it's graded</h3><ul>${a.rubric.map(s => `<li>${rich(s)}</li>`).join('')}</ul></div>` : '';
  const isCode = !!a.starter;
  return `
    <section class="block assignment" id="assignment">
      <h2 class="block__title">${icon('pencil', 20)}Assignment: ${esc(a.title)}</h2>
      <p class="assignment__prompt">${rich(a.prompt)}</p>
      ${steps}
      ${isCode ? `
        ${editorHtml('assignment', saved?.code || a.starter)}
        <div class="assignment__bar">
          <button type="button" class="btn btn--primary" data-check>${icon('check', 18)}Check my work</button>
          <button type="button" class="btn btn--glass btn--sm" data-restart>${icon('refresh', 16)}Start over</button>
        </div>
        <ul class="checks" data-checks aria-live="polite">${a.checks.map(([label]) => `<li>${icon('target', 16)}${rich(label)}</li>`).join('')}</ul>`
      : `
        ${rubric}
        <label class="sr-only" for="written">Your response</label>
        <textarea id="written" class="written" data-written rows="10" placeholder="Write your response here…">${esc(saved?.text || '')}</textarea>
        <div class="assignment__bar">
          <span class="wordcount" data-words></span>
          <button type="button" class="btn btn--glass btn--sm" data-feedback>${icon('chat', 16)}Ask ${TUTOR.name} for feedback</button>
          <button type="button" class="btn btn--primary" data-submit>${icon('check', 18)}${done ? 'Update submission' : 'Submit'}</button>
        </div>`}
      <p class="assignment__status" data-status>${done ? `${icon('check', 16)}Submitted${saved.score != null && isCode ? ` · ${Math.round(saved.score * 100)}% of checks passed` : ''}` : ''}</p>
    </section>`;
}

function mountAssignment(root, c, item, a) {
  const sec = $('#assignment', root);
  const status = $('[data-status]', sec);
  const saveA = patch => {
    const prev = Progress.get(c.id, item.id)?.assignment || {};
    Progress.set(c.id, item.id, { assignment: { ...prev, ...patch } });
  };

  if (a.starter) {
    const ed = mountEditor($('[data-editor="assignment"]', sec), Progress.get(c.id, item.id)?.assignment?.code || a.starter, {
      checks: a.checks,
      onChange: code => saveA({ code }),
    });
    const list = $('[data-checks]', sec);
    const onMsg = e => {
      if (e.source !== ed.frame.contentWindow || !e.data?.dhChecks) return;
      const results = e.data.dhChecks;
      const passed = results.filter(r => r[1]).length;
      list.innerHTML = results.map(([label, ok]) => `<li class="${ok ? 'is-pass' : 'is-fail'}">${icon(ok ? 'check' : 'x', 16)}${rich(label)}</li>`).join('');
      const score = passed / results.length;
      saveA({ submitted: true, score, code: ed.read() });
      status.innerHTML = passed === results.length
        ? `${icon('check', 16)}All ${results.length} checks passed. Nice work!`
        : `${passed} of ${results.length} checks passed. Fix the ones marked ✗ and check again.`;
    };
    window.addEventListener('message', onMsg);
    $('[data-check]', sec).addEventListener('click', () => ed.run(true));
    $('[data-restart]', sec).addEventListener('click', () => {
      if (!confirm('Replace your code with the starter code?')) return;
      ['html', 'css', 'js'].forEach(k => { const t = $(`[data-file="${k}"]`, sec); if (t) t.value = a.starter[k] ?? ''; });
      saveA({ code: a.starter });
      ed.run();
    });
    return () => { ed.stop(); window.removeEventListener('message', onMsg); };
  }

  const ta = $('[data-written]', sec);
  const words = $('[data-words]', sec);
  const count = () => { const n = (ta.value.match(/\S+/g) || []).length; words.textContent = `${n} word${n === 1 ? '' : 's'}${a.minWords ? ` · aim for ${a.minWords}+` : ''}`; };
  let t;
  ta.addEventListener('input', () => { count(); clearTimeout(t); t = setTimeout(() => saveA({ text: ta.value }), 400); });
  count();
  $('[data-submit]', sec).addEventListener('click', () => {
    const n = (ta.value.match(/\S+/g) || []).length;
    if (n < 10) { status.textContent = 'Write a little more before you submit.'; return; }
    saveA({ text: ta.value, submitted: true, score: 1 });
    status.innerHTML = `${icon('check', 16)}Submitted. Written work is graded by your teacher; you can update it any time.`;
  });
  $('[data-feedback]', sec).addEventListener('click', () => {
    const draft = ta.value.trim().slice(0, 1200);
    openTutor(draft
      ? `Here is my draft for the assignment "${a.title}". Give me feedback using the rubric, but don't rewrite it for me:\n\n${draft}`
      : `How should I get started on the assignment "${a.title}"?`);
  });
  return () => clearTimeout(t);
}

// Plain text of a lesson for the tutor: one paragraph per line.
function textOf(el) {
  return $$('h2, h3, p, li, dt, dd, .callout', el)
    .filter(x => !x.closest('pre'))
    .map(x => x.textContent.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}
