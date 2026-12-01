// Diamond Classroom pages: find a teacher, teacher profiles, classes, the subscription page,
// the teacher's classroom builder, and the family's "My learning" page.

import { SUBJECTS, LEVELS, COURSES, findCourse, gradeLabel } from './catalog.js';
import {
  CLASSROOM, MISSION, FORMATS, PARENT_LEVELS, AI_POLICIES, deadlineLabel,
  allTeachers, findTeacher, findClass, seatsLeft, classesForCourse, initials, money,
} from './teachers.js';
import { Classroom } from './classroom.js';
import { TUTOR, setTutorContext } from './tutor.js';
import { icon } from '../icons.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const BRAND = 'Diamond Hub';

const fmtDate = d => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const planPrice = p => `${money(p.price)}/${p.interval === 'year' ? 'yr' : 'mo'}`;
const cheapest = () => CLASSROOM.plans.reduce((a, b) => (b.price < a.price ? b : a));
const courseTitle = k => findCourse(k.courseId)?.title || k.title || 'Class';
const teacherColor = t => SUBJECTS[t.subjects?.[0]]?.color || '#8fa2ff';

function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('is-on'), 4200);
}

function sheet(html, bind) {
  const dlg = $('#sheet');
  dlg.innerHTML = `<form method="dialog" class="sheet sheet--wide"><button class="sheet__close" value="cancel" formnovalidate aria-label="Close">${icon('x', 20)}</button>${html}</form>`;
  dlg.returnValue = '';
  dlg.showModal();
  bind?.(dlg.querySelector('form'), dlg);
  return dlg;
}

const badge = t => (t.draft ? '<span class="tbadge tbadge--draft">Your draft · only you can see it</span>' : t.sample ? '<span class="tbadge">Sample profile</span>' : '');
const avatar = (t, size = 56) => `<span class="avatar" style="--c:${teacherColor(t)};--s:${size}px" aria-hidden="true">${esc(initials(t.name || '?'))}</span>`;

/* ───────── cards ───────── */

export function teacherCard(t) {
  const open = t.classes.reduce((n, k) => n + seatsLeft(k), 0);
  return `
    <a class="tcard" href="#/teachers/${t.id}" style="--c:${teacherColor(t)}">
      <span class="tcard__top">${avatar(t)}<span class="tcard__who"><b>${esc(t.name)}</b><span>${esc(t.location || '')}${t.years ? ` · ${t.years} yrs teaching` : ''}</span></span></span>
      ${badge(t)}
      <span class="tcard__headline">${esc(t.headline || '')}</span>
      <span class="tcard__cred">${icon('award', 15)}${esc(t.credentials?.[0] || 'Teacher')}</span>
      <span class="tcard__tags">${(t.subjects || []).map(s => `<span><i class="dot" style="--c:${SUBJECTS[s]?.color}"></i>${esc(SUBJECTS[s]?.label || s)}</span>`).join('')}</span>
      <span class="tcard__foot">
        <span>${t.classes.length} class${t.classes.length === 1 ? '' : 'es'}${t.classes.length ? ` · ${open} seat${open === 1 ? '' : 's'} open` : ''}</span>
        ${t.tutoring ? `<span class="tcard__rate">Tutoring <b>${money(t.tutoring.rate)}</b>/hr</span>` : '<span class="tcard__rate">Classes only</span>'}
      </span>
    </a>`;
}

export function classCard(t, k, { showTeacher = true } = {}) {
  const c = findCourse(k.courseId);
  const left = seatsLeft(k);
  const pct = Math.round(((k.enrolled || 0) / k.size) * 100);
  const mine = Classroom.enrolled(t.id, k.id);
  return `
    <article class="kcard" style="--c:${SUBJECTS[c?.subject]?.color || teacherColor(t)}">
      <a class="kcard__link" href="#/teachers/${t.id}/class/${k.id}">
        <span class="kcard__kicker">${esc(c ? gradeLabel(c) : '')}${c ? ` · ${esc(SUBJECTS[c.subject]?.label)}` : ''}</span>
        <h3 class="kcard__title">${esc(courseTitle(k))}</h3>
        ${showTeacher ? `<span class="kcard__teacher">${avatar(t, 26)}${esc(t.name)}${t.sample ? ' <small>(sample)</small>' : ''}</span>` : ''}
        <ul class="kcard__facts">
          <li>${icon(FORMATS[k.format]?.icon || 'play', 15)}${esc(FORMATS[k.format]?.label || '')}</li>
          <li>${icon('clock', 15)}${esc(k.schedule)}</li>
          <li>${icon('book', 15)}Starts ${fmtDate(k.starts)} · 18 weeks</li>
        </ul>
        <span class="kcard__chips">
          <span>${icon('heart', 13)}${esc(PARENT_LEVELS[k.parent?.level]?.short || '')}</span>
          <span>${icon('chat', 13)}${esc(AI_POLICIES[k.ai]?.short || '')}</span>
        </span>
        <span class="kcard__seats"><span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span><span>${mine ? (mine.waitlist ? 'You\'re on the waitlist' : 'You\'re enrolled') : left ? `${left} of ${k.size} seats left` : `Full · ${k.size} students`}</span></span>
      </a>
    </article>`;
}

/* ───────── teachers-first intro for the Education page ───────── */

export function teachersIntro() {
  const featured = allTeachers().slice(0, 4);
  const counts = k => allTeachers().filter(t => t.subjects?.includes(k)).length;
  return `
    <section class="tx-hero">
      <div class="tx-hero__glow" aria-hidden="true"></div>
      <div class="container tx-hero__inner">
        <span class="tx-hero__kicker">${icon('cap', 16)}Diamond Classroom</span>
        <h1>Real teachers. Every subject. Anywhere.</h1>
        <p>Find a certified teacher for any subject and grade, join a live class or book private tutoring, and learn from home on your schedule. Agent Diamond Hands, our AI tutor, is there as an extra tool.</p>
        <div class="tx-hero__cta">
          <a class="btn btn--prism btn--lg" href="#/teachers">${icon('target', 18)}Find a teacher</a>
          <a class="btn btn--glass btn--lg" href="#/classroom/plans">How it works</a>
          <a class="btn btn--glass btn--lg" href="#/teach">${icon('pencil', 18)}Teach on Diamond Hub</a>
        </div>
      </div>
    </section>
    <section class="container section" aria-labelledby="shop-h">
      <div class="section__head"><div><h2 class="section__title" id="shop-h">Shop by subject</h2><p class="section__sub">Browse teachers the way you'd shop: pick a subject, then compare teachers, styles, schedules and prices.</p></div><span class="link-row"><a class="link-more" href="#/classroom">${icon('award', 16)}Classroom Credits</a><a class="link-more" href="#/my-learning">My learning ${icon('chevron-right', 16)}</a></span></div>
      <div class="shop">${Object.entries(SUBJECTS).map(([k, s]) => `
        <a class="shop__tile" href="#/teachers?subject=${k}" style="--c:${s.color}">
          <span class="shop__icon">${icon(s.icon, 22)}</span>
          <span class="shop__name">${esc(s.label)}</span>
          <span class="shop__n">${counts(k) ? `${counts(k)} teacher${counts(k) === 1 ? '' : 's'}` : 'Teachers wanted'}</span>
        </a>`).join('')}
      </div>
    </section>
    ${featured.length ? `
    <section class="container section" aria-labelledby="ft-h">
      <div class="section__head"><div><h2 class="section__title" id="ft-h">Meet some teachers</h2>${CLASSROOM.showSamples ? '<p class="section__sub">Sample profiles that show how teacher listings will look.</p>' : ''}</div><a class="link-more" href="#/teachers">See all ${icon('chevron-right', 16)}</a></div>
      <div class="grid grid--teachers">${featured.map(teacherCard).join('')}</div>
    </section>` : ''}`;
}

export function courseTeachersSection(course) {
  const list = classesForCourse(course.id);
  const tutors = allTeachers().filter(t => t.tutoring && t.subjects?.includes(course.subject));
  return `
    <section class="course-teachers">
      <h2 class="section__title">Take this course with a teacher</h2>
      ${list.length
        ? `<div class="grid grid--classes">${list.map(({ teacher, klass }) => classCard(teacher, klass)).join('')}</div>`
        : `<p class="muted">No teacher is running a class for this course yet.${tutors.length ? ` <a href="#/teachers?subject=${course.subject}&want=tutoring">Find a ${esc(SUBJECTS[course.subject]?.label)} tutor</a> instead.` : ''}</p>`}
      <p class="muted small">You can also work through the course on your own for free below.</p>
    </section>`;
}

/* ───────── find a teacher ───────── */

export function viewTeachers(params) {
  setTutorContext({});
  const f = {
    q: params.get('q') || '',
    subject: SUBJECTS[params.get('subject')] ? params.get('subject') : '',
    level: LEVELS.some(l => l.id === params.get('level')) ? params.get('level') : '',
    want: ['classes', 'tutoring'].includes(params.get('want')) ? params.get('want') : '',
    max: +params.get('max') || 0,
    parent: PARENT_LEVELS[params.get('parent')] ? params.get('parent') : '',
    small: params.get('small') === '1',
  };
  const opt = (v, label, cur) => `<option value="${v}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;

  return {
    title: `Find a teacher · ${BRAND}`,
    nav: 'education',
    html: `
      <header class="page-head page-head--education">
        <div class="container">
          <span class="page-head__icon">${icon('target', 28)}</span>
          <div>
            <h1 class="page-head__title">Find a teacher</h1>
            <p class="page-head__sub">Certified teachers from across the country. Compare subjects, styles, schedules, class sizes and prices, then join a class or book a tutor.</p>
          </div>
          <a class="btn btn--glass btn--sm page-head__action" href="#/teach">${icon('pencil', 16)}Teach on Diamond Hub</a>
        </div>
      </header>
      <div class="container">
        ${CLASSROOM.showSamples ? `<p class="sample-note">${icon('info', 16)}Preview: the teachers below are sample profiles that show how the marketplace works. Real teachers appear here as they join.</p>` : ''}
        <form class="tfilters" data-filters>
          <label class="tfilters__search"><span class="sr-only">Search</span>${icon('target', 16)}<input name="q" type="search" placeholder="Search by name, subject or course" value="${esc(f.q)}"></label>
          <label><span>Subject</span><select name="subject">${opt('', 'All subjects', f.subject)}${Object.entries(SUBJECTS).map(([k, s]) => opt(k, s.label, f.subject)).join('')}</select></label>
          <label><span>Level</span><select name="level">${opt('', 'All levels', f.level)}${LEVELS.map(l => opt(l.id, `${l.label} (${l.sub})`, f.level)).join('')}</select></label>
          <label><span>Looking for</span><select name="want">${opt('', 'Classes or tutoring', f.want)}${opt('classes', 'Classes', f.want)}${opt('tutoring', 'Private tutoring', f.want)}</select></label>
          <label><span>Tutoring budget</span><select name="max">${opt(0, 'Any price', f.max)}${[40, 50, 60, 75, 100].map(n => opt(n, `Up to ${money(n)}/hr`, f.max)).join('')}</select></label>
          <label><span>Parent involvement</span><select name="parent">${opt('', 'Any', f.parent)}${Object.entries(PARENT_LEVELS).map(([k, p]) => opt(k, p.label, f.parent)).join('')}</select></label>
          <label class="tfilters__check"><input type="checkbox" name="small" value="1"${f.small ? ' checked' : ''}><span>Small classes (12 or fewer)</span></label>
        </form>
        <p class="sr-only" aria-live="polite" data-count></p>
        <div class="grid grid--teachers" data-grid></div>
      </div>`,
    mount: root => {
      const form = $('[data-filters]', root);
      const grid = $('[data-grid]', root);
      const draw = () => {
        const d = Object.fromEntries(new FormData(form));
        const q = (d.q || '').trim().toLowerCase();
        const max = +d.max || 0;
        const list = allTeachers().filter(t => {
          const classOk = k =>
            (!d.parent || k.parent?.level === d.parent) &&
            (!d.small || k.size <= 12) &&
            (!d.level || findCourse(k.courseId)?.level === d.level || (t.levels || []).includes(d.level));
          if (d.subject && !t.subjects?.includes(d.subject)) return false;
          if (d.level && !(t.levels || []).includes(d.level)) return false;
          if (d.want === 'tutoring' && !t.tutoring) return false;
          if (d.want === 'classes' && !t.classes.length) return false;
          if (max && (!t.tutoring || t.tutoring.rate > max) && d.want !== 'classes') return false;
          if ((d.parent || d.small) && !t.classes.some(classOk)) return false;
          if (q) {
            const hay = [t.name, t.headline, t.bio, ...(t.subjects || []).map(s => SUBJECTS[s]?.label), ...t.classes.map(courseTitle)].join(' ').toLowerCase();
            if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
          }
          return true;
        });
        grid.innerHTML = list.length
          ? list.map(teacherCard).join('')
          : `<div class="empty empty--small" style="grid-column:1/-1"><h3 class="empty__title">No teachers match yet</h3><p class="empty__text">Try fewer filters. New teachers join all the time.</p><a class="btn btn--glass btn--sm" href="#/teachers">Clear filters</a></div>`;
        $('[data-count]', root).textContent = `${list.length} teachers`;
        const qs = new URLSearchParams(Object.entries(d).filter(([, v]) => v && v !== '0'));
        history.replaceState(null, '', `#/teachers${qs.toString() ? `?${qs}` : ''}`);
      };
      form.addEventListener('input', draw);
      form.addEventListener('submit', e => e.preventDefault());
      draw();
    },
  };
}

/* ───────── teacher profile ───────── */

export function viewTeacher(id) {
  const t = findTeacher(id);
  if (!t) return null;
  setTutorContext({});
  const tut = t.tutoring;
  return {
    title: `${t.name} · ${BRAND}`,
    nav: 'education',
    html: `
      <header class="t-head" style="--c:${teacherColor(t)}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="#/education">Education</a>${icon('chevron-right', 14)}<a href="#/teachers">Find a teacher</a></nav>
          <div class="t-head__row">
            ${avatar(t, 92)}
            <div class="t-head__who">
              ${badge(t)}
              <h1>${esc(t.name)}</h1>
              <p class="t-head__headline">${esc(t.headline || '')}</p>
              <p class="t-head__meta">${[t.location, t.tz && `${t.tz} time zone`, t.years && `${t.years} years teaching`, t.languages?.length && `Teaches in ${t.languages.join(', ')}`].filter(Boolean).map(esc).join(' · ')}</p>
            </div>
          </div>
          <div class="t-head__cta">
            ${tut ? `<button type="button" class="btn btn--primary" data-tutor>${icon('chat', 18)}Request private tutoring</button>` : ''}
            ${t.classes.length ? `<a class="btn btn--glass" href="#classes" data-jump>${icon('list', 18)}See classes</a>` : ''}
            <button type="button" class="btn btn--glass" data-message>${icon('send', 18)}Message</button>
          </div>
        </div>
      </header>
      <div class="container t-body">
        <div class="t-main">
          <section><h2 class="section__title">About</h2><p class="t-text">${esc(t.bio || '')}</p></section>
          <section><h2 class="section__title">Teaching style</h2><p class="t-text">${esc(t.style || '')}</p></section>
          <section id="classes"><h2 class="section__title">Classes</h2>
            ${t.classes.length ? `<div class="grid grid--classes">${t.classes.map(k => classCard(t, k, { showTeacher: false })).join('')}</div>` : '<p class="muted">No classes scheduled right now.</p>'}
          </section>
        </div>
        <aside class="t-side">
          <div class="side-card">
            <h2>Credentials</h2>
            <ul class="side-list">${(t.credentials || []).map(c => `<li>${icon('award', 18)}${esc(c)}</li>`).join('')}</ul>
            <p class="small muted">${t.sample ? 'Sample profile: this is not a real teacher.' : t.draft ? 'Draft: credentials are verified when you submit for review.' : 'Verified by Diamond Hub before this teacher went live.'}</p>
          </div>
          ${tut ? `
          <div class="side-card">
            <h2>Private tutoring</h2>
            <p class="t-rate"><b>${money(tut.rate)}</b> per hour</p>
            <p class="small muted">Rate set by ${esc(t.name.split(' ')[0])}. ${tut.lengths.map(n => `${n} min: ${money((tut.rate * n) / 60)}`).join(' · ')}</p>
            <ul class="side-list">${tut.availability.map(a => `<li>${icon('clock', 18)}${esc(a)}</li>`).join('')}</ul>
            <button type="button" class="btn btn--primary btn--block" data-tutor>Request a session</button>
          </div>` : ''}
        </aside>
      </div>`,
    mount: root => {
      $$('[data-tutor]', root).forEach(b => b.addEventListener('click', () => tutoringSheet(t)));
      $('[data-message]', root).addEventListener('click', () => toast('Messaging opens when accounts launch. All messages stay on Diamond Hub, and parents can read them.'));
      $('[data-jump]', root)?.addEventListener('click', e => { e.preventDefault(); $('#classes', root).scrollIntoView({ behavior: 'smooth' }); });
    },
  };
}

function tutoringSheet(t) {
  const tut = t.tutoring;
  sheet(`
    <h2 class="sheet__title">Private tutoring with ${esc(t.name)}</h2>
    <p class="sheet__fine">${money(tut.rate)} per hour, set by the teacher. You're only charged after ${esc(t.name.split(' ')[0])} confirms a time.</p>
    <div class="form-grid">
      <label><span>Student's first name</span><input name="student" required maxlength="40" autocomplete="off"></label>
      <label><span>Session length</span><select name="len">${tut.lengths.map(n => `<option value="${n}">${n} minutes · ${money((tut.rate * n) / 60)}</option>`).join('')}</select></label>
      <label><span>Preferred time</span><select name="when">${tut.availability.map(a => `<option>${esc(a)}</option>`).join('')}</select></label>
      <label class="span-2"><span>What would you like help with?</span><textarea name="notes" rows="3" maxlength="600" placeholder="For example: preparing for the Unit 2 test on fractions"></textarea></label>
    </div>
    <p class="sheet__test">${icon('info', 16)}Test mode: requests are saved in this browser. No payment is taken and the teacher isn't contacted.</p>
    <button class="btn btn--prism btn--block btn--lg" value="send" data-send>Send request</button>`, form => {
    form.addEventListener('submit', e => {
      const btn = e.submitter;
      if (btn?.value !== 'send') return;
      const d = Object.fromEntries(new FormData(form));
      if (!d.student.trim()) { e.preventDefault(); form.student.focus(); return; }
      const len = +d.len;
      Classroom.requestTutoring({ teacherId: t.id, student: d.student.trim(), minutes: len, price: Math.round(tut.rate * len / 60 * 100) / 100, when: d.when, notes: d.notes });
      setTimeout(() => toast(`Request sent to ${t.name}. Track it in My learning.`), 50);
    });
  });
}

/* ───────── class page ───────── */

export function viewClass(teacherId, classId) {
  const t = findTeacher(teacherId);
  const k = findClass(t, classId);
  if (!k) return null;
  setTutorContext({});
  const c = findCourse(k.courseId);
  const left = seatsLeft(k);
  const mine = Classroom.enrolled(t.id, k.id);
  const p = PARENT_LEVELS[k.parent?.level] || PARENT_LEVELS.none;
  const row = (ic, label, value, extra = '') => `<div class="policy"><span class="policy__icon">${icon(ic, 20)}</span><div><dt>${label}</dt><dd>${value}${extra}</dd></div></div>`;
  return {
    title: `${courseTitle(k)} with ${t.name} · ${BRAND}`,
    nav: 'education',
    html: `
      <header class="course-head" style="--c:${SUBJECTS[c?.subject]?.color || teacherColor(t)}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="#/teachers">Find a teacher</a>${icon('chevron-right', 14)}<a href="#/teachers/${t.id}">${esc(t.name)}</a></nav>
          <div class="course-head__row">
            ${avatar(t, 60)}
            <div>
              <h1 class="course-head__title">${esc(courseTitle(k))}</h1>
              <p class="course-head__meta">Taught by <a href="#/teachers/${t.id}">${esc(t.name)}</a>${c ? ` · ${esc(gradeLabel(c))}` : ''} ${badge(t)}</p>
            </div>
          </div>
          ${c ? `<p class="course-head__blurb">${esc(c.blurb)}</p>` : ''}
        </div>
      </header>
      <div class="container course-body">
        <div class="course-main">
          <h2 class="section__title">How ${esc(t.name.split(' ')[0])} runs this class</h2>
          <p class="muted">Every teacher sets their own classroom rules. Here are ${esc(t.name.split(' ')[0])}'s.</p>
          <dl class="policies">
            ${row(FORMATS[k.format]?.icon || 'play', 'Format', esc(FORMATS[k.format]?.label), `<small>${esc(FORMATS[k.format]?.text || '')}</small>`)}
            ${row('clock', 'Schedule', esc(k.schedule), `<small>Starts ${fmtDate(k.starts)} · 18 weeks</small>`)}
            ${row('list', 'Class size', `Up to ${k.size} students`, `<small>${left ? `${left} seat${left === 1 ? '' : 's'} left` : 'Full: join the waitlist'}</small>`)}
            ${row('pencil', 'Deadlines and late work', esc(deadlineLabel(k.deadline)))}
            ${row('heart', 'Parent involvement', esc(p.label), `<small>${esc(p.text)}</small>`)}
            ${row('chat', TUTOR.name, esc(AI_POLICIES[k.ai]?.label || ''), `<small>${k.ai === 'off' ? 'The AI tutor is unavailable for this course while enrolled.' : k.ai === 'hints' ? 'The AI tutor gives hints and questions, not answers.' : 'Students with Diamond Pass can use the AI tutor.'}</small>`)}
          </dl>
          ${k.parent?.level === 'contract' && k.parent.terms?.length ? `
            <section class="contract">
              <h2 class="section__title">Parent contract</h2>
              <p class="muted">A parent or guardian signs this when enrolling.</p>
              <ol>${k.parent.terms.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
            </section>` : ''}
          ${c ? `<p class="muted">Curriculum: <a href="#/learn/${c.id}">${esc(c.title)} syllabus</a> (16 weekly lessons, unit tests, midterm and final).</p>` : ''}
        </div>
        <aside class="course-side">
          <div class="side-card enroll-card">
            <h2>${mine ? (mine.waitlist ? 'You\'re on the waitlist' : 'You\'re enrolled') : left ? 'Join this class' : 'This class is full'}</h2>
            <span class="bar" aria-hidden="true"><i style="width:${Math.round(((k.enrolled || 0) / k.size) * 100)}%"></i></span>
            <p class="small muted">${k.enrolled || 0} of ${k.size} seats taken</p>
            <p>${Classroom.active() ? 'Included in your Diamond Classroom plan.' : `Included with Diamond Classroom, from ${planPrice(cheapest())}.`}</p>
            ${mine
              ? `<a class="btn btn--glass btn--block" href="#/my-learning">My learning</a><button type="button" class="btn btn--glass btn--block btn--sm" data-drop>${mine.waitlist ? 'Leave waitlist' : 'Drop this class'}</button>`
              : `<button type="button" class="btn btn--prism btn--block btn--lg" data-enroll>${left ? 'Enroll' : 'Join the waitlist'}</button>`}
            ${t.tutoring ? `<button type="button" class="btn btn--glass btn--block btn--sm" data-tutor>Or book private tutoring · ${money(t.tutoring.rate)}/hr</button>` : ''}
          </div>
        </aside>
      </div>`,
    mount: root => {
      $('[data-enroll]', root)?.addEventListener('click', () => enrollFlow(t, k));
      $('[data-tutor]', root)?.addEventListener('click', () => tutoringSheet(t));
      $('[data-drop]', root)?.addEventListener('click', () => {
        if (confirm(`Drop ${courseTitle(k)}?`)) { Classroom.drop(t.id, k.id); toast('Class dropped.'); }
      });
    },
  };
}

function enrollFlow(t, k) {
  if (!Classroom.active()) return planSheet(() => enrollSheet(t, k));
  enrollSheet(t, k);
}

function planSheet(then) {
  sheet(`
    <h2 class="sheet__title">Join with Diamond Classroom</h2>
    <p class="sheet__fine">${esc(MISSION.body[0])}</p>
    <div class="mini-plans">${CLASSROOM.plans.map(p => `
      <button class="mini-plan${p.best ? ' is-best' : ''}" value="${p.id}">
        <b>${esc(p.name)}</b><span>${planPrice(p)}</span><small>${esc(p.note)}</small>
      </button>`).join('')}
    </div>
    <p class="sheet__test">${icon('info', 16)}Test mode: choosing a plan turns it on in this browser and charges nothing.</p>
    <a class="small" href="#/classroom/plans">Learn more about Diamond Classroom</a>`, (form, dlg) => {
    dlg.addEventListener('close', function done() {
      dlg.removeEventListener('close', done);
      const id = dlg.returnValue;
      if (!CLASSROOM.plans.some(p => p.id === id)) return;
      Classroom.subscribe(id);
      setTimeout(() => { toast('Diamond Classroom is on.'); then?.(); }, 60);
    });
  });
}

function enrollSheet(t, k) {
  const full = !seatsLeft(k);
  const contract = k.parent?.level === 'contract';
  const p = PARENT_LEVELS[k.parent?.level] || PARENT_LEVELS.none;
  sheet(`
    <h2 class="sheet__title">${full ? 'Join the waitlist' : 'Enroll'}: ${esc(courseTitle(k))}</h2>
    <p class="sheet__fine">With ${esc(t.name)} · ${esc(k.schedule)} · starts ${fmtDate(k.starts)}</p>
    <div class="form-grid">
      <label class="span-2"><span>Student's first name</span><input name="student" required maxlength="40" autocomplete="off"></label>
    </div>
    <div class="sheet__policy"><b>Parent involvement: ${esc(p.label)}.</b> ${esc(p.text)}</div>
    <div class="sheet__policy"><b>Deadlines:</b> ${esc(deadlineLabel(k.deadline))}</div>
    ${contract ? `
      <div class="contract contract--sign">
        <h3>Parent contract</h3>
        <ol>${(k.parent.terms || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
        <label><span>Parent or guardian full name</span><input name="parent" required maxlength="80" autocomplete="off"></label>
        <label class="check"><input type="checkbox" name="agree" required><span>I am the student's parent or guardian and I agree to this contract.</span></label>
      </div>` : ''}
    <button class="btn btn--prism btn--block btn--lg" value="ok">${full ? 'Join waitlist' : 'Confirm enrollment'}</button>`, form => {
    form.addEventListener('submit', e => {
      if (e.submitter?.value !== 'ok') return;
      if (!form.reportValidity()) { e.preventDefault(); return; }
      const d = Object.fromEntries(new FormData(form));
      Classroom.enroll(t.id, k.id, {
        student: d.student.trim(),
        waitlist: full,
        contract: contract ? { signedBy: d.parent.trim(), terms: k.parent.terms, at: new Date().toISOString() } : null,
      });
      setTimeout(() => toast(full ? 'You\'re on the waitlist.' : `${d.student.trim()} is enrolled. See you in class!`), 50);
    });
  });
}

/* ───────── Diamond Classroom (subscription + mission) ───────── */

export function viewClassroomPlans() {
  setTutorContext({});
  const active = Classroom.plan();
  const rates = allTeachers().filter(t => t.tutoring).map(t => t.tutoring.rate);
  return {
    title: `Diamond Classroom · ${BRAND}`,
    nav: 'education',
    html: `
      <section class="pass-hero">
        <div class="pass-hero__glow" aria-hidden="true"></div>
        <div class="container pass-hero__inner">
          <span class="tx-hero__kicker">${icon('cap', 16)}Diamond Classroom</span>
          <h1>Our mission</h1>
          <p class="mission__title">${esc(MISSION.title)}</p>
        </div>
      </section>
      <div class="container pass-body">
        <div class="mission">${MISSION.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>

        <h2 class="section__title center">Plans</h2>
        <div class="plans plans--2">
          ${CLASSROOM.plans.map(p => `
            <div class="plan${p.best ? ' plan--best' : ''}${active?.id === p.id ? ' plan--current' : ''}">
              <h3 class="plan__name">${esc(p.name)}</h3>
              <p class="plan__price"><b>${money(p.price)}</b><span>/${p.interval}</span></p>
              <p class="plan__note">${esc(p.note)} Join any teacher's class with open seats. Cancel anytime.</p>
              ${active?.id === p.id
                ? `<span class="btn btn--disabled btn--block">${icon('check', 18)}Current plan</span>`
                : `<button type="button" class="btn ${p.best ? 'btn--prism' : 'btn--primary'} btn--block" data-plan="${p.id}">${active ? 'Switch to' : 'Choose'} ${esc(p.name)}</button>`}
            </div>`).join('')}
        </div>
        ${CLASSROOM.mode === 'sandbox' ? `<p class="pass-note">${icon('info', 16)}Test mode: choosing a plan turns it on in this browser and charges nothing.</p>` : ''}
        ${active ? `<p class="center"><button type="button" class="btn btn--glass btn--sm" data-cancel>Cancel Diamond Classroom</button></p>` : ''}

        <section class="section">
          <h2 class="section__title">How it works</h2>
          <ol class="steps-3">
            <li><b>Shop for a teacher</b><span>Browse by subject and grade. Compare teaching styles, schedules, class sizes and parent involvement.</span></li>
            <li><b>Join a class or book a tutor</b><span>Classes are included in your plan. Private tutoring is paid per session at the teacher's own rate.</span></li>
            <li><b>Learn from anywhere</b><span>Live and self-paced lessons, assignments and grades in one place, with parents kept in the loop.</span></li>
          </ol>
        </section>

        <section class="section">
          <h2 class="section__title">Private tutoring prices</h2>
          <p class="muted">Each teacher sets their own hourly rate${rates.length ? ` (currently ${money(Math.min(...rates))} to ${money(Math.max(...rates))} an hour)` : ''}. You don't need a subscription to book tutoring. Families see the full price before booking; teachers keep ${Math.round((1 - CLASSROOM.tutoringFee) * 100)}% of every session.</p>
        </section>

        <section class="section">
          <h2 class="section__title">Teachers run their own classrooms</h2>
          <ul class="perk-list">
            <li><span>${icon('list', 22)}</span>Class size limits</li>
            <li><span>${icon('heart', 22)}</span>Parent involvement, up to a signed parent contract</li>
            <li><span>${icon('pencil', 22)}</span>Deadlines and late-work policies</li>
            <li><span>${icon('clock', 22)}</span>Schedule and format: live, hybrid or self-paced</li>
            <li><span>${icon('award', 22)}</span>Their own tutoring rates</li>
            <li><span>${icon('chat', 22)}</span>Whether ${esc(TUTOR.name)} is allowed in class</li>
          </ul>
        </section>

        <section class="section">
          <h2 class="section__title">Safety standards</h2>
          <p class="muted">Before a teacher can teach on Diamond Hub, they must:</p>
          <ul class="perk-list">
            <li><span>${icon('shield', 22)}</span>Verify their identity and pass a criminal background check</li>
            <li><span>${icon('award', 22)}</span>Have their teaching credentials verified</li>
            <li><span>${icon('heart', 22)}</span>Complete child-safety training</li>
            <li><span>${icon('chat', 22)}</span>Keep all communication on Diamond Hub, where parents can see it</li>
          </ul>
        </section>

        <section class="section faq">
          <h2 class="section__title">Questions</h2>
          <details><summary>Is the course library still free?</summary><p>Yes. Every course, lesson, quiz and test can be used on your own for free. Diamond Classroom adds real teachers.</p></details>
          <details><summary>Where does ${esc(TUTOR.name)} fit in?</summary><p>${esc(TUTOR.name)} is an AI tutor included with Diamond Pass. It's an extra tool for practice and questions between classes, and each teacher decides whether it's allowed in their class.</p></details>
          <details><summary>Can students in any state join?</summary><p>Yes. Classes are online, so students can learn from any teacher regardless of location. Check with your school or district if you need a class to count for official credit.</p></details>
          <details><summary>What is a parent contract?</summary><p>Some teachers ask a parent or guardian to agree to a few commitments before a student starts, such as nightly reading or replying to weekly updates. You'll see the full contract before enrolling.</p></details>
        </section>
      </div>`,
    mount: root => {
      $$('[data-plan]', root).forEach(b => b.addEventListener('click', () => { Classroom.subscribe(b.dataset.plan); toast('Diamond Classroom is on.'); }));
      $('[data-cancel]', root)?.addEventListener('click', () => { if (confirm('Cancel Diamond Classroom?')) Classroom.cancel(); });
    },
  };
}

/* ───────── Teach on Diamond Hub (classroom builder) ───────── */

const blankClass = () => ({ id: `c${Date.now().toString(36)}`, courseId: '', format: 'live', schedule: '', starts: '2027-01-11', size: 15, enrolled: 0, deadline: { policy: 'grace', days: 2, penalty: 10 }, parent: { level: 'updates', terms: [] }, ai: 'hints' });

export function viewTeach() {
  setTutorContext({});
  const saved = Classroom.teacher();
  const p = saved || { name: '', headline: '', location: '', tz: 'ET', years: '', languages: ['English'], credentials: [], subjects: [], levels: [], bio: '', style: '', tutoring: { rate: 45, lengths: [30, 60], availability: [] }, classes: [blankClass()] };
  const fee = CLASSROOM.tutoringFee;
  const courseOpts = cur => `<option value="">Choose a course from the library</option>${LEVELS.map(l => `<optgroup label="${esc(l.label)}">${COURSES.filter(c => c.level === l.id).map(c => `<option value="${c.id}"${c.id === cur ? ' selected' : ''}>${esc(c.title)}</option>`).join('')}</optgroup>`).join('')}`;
  const radios = (name, map, cur) => Object.entries(map).map(([k, v]) => `<label class="radio"><input type="radio" name="${name}" value="${k}"${k === cur ? ' checked' : ''}><span><b>${esc(v.label)}</b>${v.text ? `<small>${esc(v.text)}</small>` : ''}</span></label>`).join('');
  const classForm = (k, i) => `
    <fieldset class="builder__class" data-class="${i}">
      <legend>Class ${i + 1}</legend>
      <input type="hidden" name="id" value="${esc(k.id)}">
      <div class="form-grid">
        <label class="span-2"><span>Course</span><select name="courseId" required>${courseOpts(k.courseId)}</select></label>
        <label><span>Schedule</span><input name="schedule" value="${esc(k.schedule)}" placeholder="Mon & Wed · 4:00–4:50 PM ET" required></label>
        <label><span>Start date</span><input type="date" name="starts" value="${esc(k.starts)}" required></label>
        <label><span>Class size limit</span><input type="number" name="size" min="1" max="200" value="${k.size}" required></label>
      </div>
      <h4>Format</h4><div class="radios">${radios(`format-${i}`, FORMATS, k.format)}</div>
      <h4>Deadlines and late work</h4>
      <div class="radios">${radios(`deadline-${i}`, { strict: { label: 'Firm deadlines', text: 'Late work is not accepted.' }, grace: { label: 'Grace period', text: 'Late work accepted for a few days with a penalty.' }, flexible: { label: 'Flexible', text: 'Work is due by the end of each unit.' } }, k.deadline?.policy)}</div>
      <div class="form-grid" data-grace>
        <label><span>Grace period (days)</span><input type="number" name="days" min="1" max="14" value="${k.deadline?.days ?? 2}"></label>
        <label><span>Late penalty (% per day)</span><input type="number" name="penalty" min="0" max="50" value="${k.deadline?.penalty ?? 10}"></label>
      </div>
      <h4>Parent involvement</h4><div class="radios">${radios(`parent-${i}`, PARENT_LEVELS, k.parent?.level)}</div>
      <label class="block-label" data-terms><span>Parent contract terms (one per line)</span><textarea name="terms" rows="4" placeholder="I will check my child's planner every Sunday.">${esc((k.parent?.terms || []).join('\n'))}</textarea></label>
      <h4>${esc(TUTOR.name)} in this class</h4><div class="radios">${radios(`ai-${i}`, AI_POLICIES, k.ai)}</div>
      <button type="button" class="btn btn--glass btn--sm" data-remove-class="${i}">${icon('x', 16)}Remove this class</button>
    </fieldset>`;

  return {
    title: `Teach on Diamond Hub · ${BRAND}`,
    nav: 'education',
    html: `
      <section class="tx-hero tx-hero--teach">
        <div class="tx-hero__glow" aria-hidden="true"></div>
        <div class="container tx-hero__inner">
          <span class="tx-hero__kicker">${icon('pencil', 16)}For teachers</span>
          <h1>Your classroom. Your rules.</h1>
          <p>Teach students from anywhere in the country. Set your class sizes, parent involvement, deadlines and schedule, and set your own price for private tutoring.</p>
        </div>
      </section>
      <div class="container">
        <ul class="edu-features">
          <li>${icon('award', 20)}<span><b>Set your own rates</b>Keep ${Math.round((1 - fee) * 100)}% of every tutoring session</span></li>
          <li>${icon('list', 20)}<span><b>Run it your way</b>Size limits, parent contracts, late policies</span></li>
          <li>${icon('book', 20)}<span><b>Curriculum ready</b>Teach from 64 ready-made semester courses</span></li>
          <li>${icon('chat', 20)}<span><b>AI on your terms</b>Allow ${esc(TUTOR.name)}, hints only, or off</span></li>
        </ul>

        <form class="builder" data-builder novalidate>
          <div class="builder__main">
            <h2 class="section__title">Build your teacher profile</h2>
            <p class="muted">Your draft is saved in this browser. Preview it in the marketplace, then submit it for review.</p>
            <fieldset class="builder__card">
              <legend>About you</legend>
              <div class="form-grid">
                <label><span>Full name</span><input name="name" value="${esc(p.name)}" required maxlength="60"></label>
                <label><span>City and state</span><input name="location" value="${esc(p.location)}" maxlength="60"></label>
                <label class="span-2"><span>Headline</span><input name="headline" value="${esc(p.headline)}" maxlength="90" placeholder="Middle school science that students actually look forward to"></label>
                <label><span>Years teaching</span><input type="number" name="years" min="0" max="60" value="${esc(p.years)}"></label>
                <label><span>Time zone</span><select name="tz">${['ET', 'CT', 'MT', 'PT', 'AKT', 'HT'].map(z => `<option${z === p.tz ? ' selected' : ''}>${z}</option>`).join('')}</select></label>
                <label class="span-2"><span>Credentials (one per line)</span><textarea name="credentials" rows="3" placeholder="Certified teacher, Ohio (grades 7–12 science)">${esc((p.credentials || []).join('\n'))}</textarea></label>
                <label class="span-2"><span>Languages you teach in (comma separated)</span><input name="languages" value="${esc((p.languages || []).join(', '))}"></label>
                <label class="span-2"><span>About you</span><textarea name="bio" rows="3" maxlength="600">${esc(p.bio)}</textarea></label>
                <label class="span-2"><span>Your teaching style</span><textarea name="style" rows="3" maxlength="600">${esc(p.style)}</textarea></label>
              </div>
              <h4>Subjects</h4>
              <div class="checks-row">${Object.entries(SUBJECTS).map(([k, s]) => `<label class="pill-check"><input type="checkbox" name="subjects" value="${k}"${p.subjects?.includes(k) ? ' checked' : ''}><span>${esc(s.label)}</span></label>`).join('')}</div>
              <h4>Levels</h4>
              <div class="checks-row">${LEVELS.map(l => `<label class="pill-check"><input type="checkbox" name="levels" value="${l.id}"${p.levels?.includes(l.id) ? ' checked' : ''}><span>${esc(l.label)}</span></label>`).join('')}</div>
            </fieldset>

            <fieldset class="builder__card">
              <legend>Private tutoring</legend>
              <label class="check"><input type="checkbox" name="tutorOn"${p.tutoring ? ' checked' : ''}><span>I offer private tutoring</span></label>
              <div class="form-grid" data-tutoring>
                <label><span>Your hourly rate (USD)</span><input type="number" name="rate" min="10" max="500" step="1" value="${p.tutoring?.rate ?? 45}"></label>
                <label><span>Session lengths (minutes, comma separated)</span><input name="lengths" value="${esc((p.tutoring?.lengths || [30, 60]).join(', '))}"></label>
                <label class="span-2"><span>Availability (one per line)</span><textarea name="availability" rows="2" placeholder="Mon–Thu 4–7 PM ET">${esc((p.tutoring?.availability || []).join('\n'))}</textarea></label>
                <p class="span-2 payout" data-payout></p>
              </div>
            </fieldset>

            <div data-classes>${(p.classes?.length ? p.classes : []).map(classForm).join('')}</div>
            <button type="button" class="btn btn--glass" data-add-class>${icon('list', 18)}Add a class</button>
          </div>

          <aside class="builder__side">
            <div class="builder__sticky">
              <h2 class="builder__h">Preview</h2>
              <div data-preview></div>
              <div class="builder__actions">
                <button type="submit" class="btn btn--primary btn--block">${icon('check', 18)}Save draft</button>
                ${saved ? `<a class="btn btn--glass btn--block" href="#/teachers/my-classroom">View my profile</a>` : ''}
                <button type="button" class="btn btn--prism btn--block" data-review>Submit for review</button>
                ${saved ? '<button type="button" class="btn btn--glass btn--block btn--sm" data-delete>Delete draft</button>' : ''}
              </div>
              <p class="small muted" data-status></p>
            </div>
          </aside>
        </form>
      </div>`,
    mount: root => {
      const form = $('[data-builder]', root);
      const list = s => s.split('\n').map(x => x.trim()).filter(Boolean);
      const read = () => {
        const d = new FormData(form);
        const classes = $$('[data-class]', form).map(fs => {
          const i = fs.dataset.class;
          const v = n => fs.querySelector(`[name="${n}"]`)?.value ?? '';
          const r = n => fs.querySelector(`[name="${n}-${i}"]:checked`)?.value;
          return {
            id: v('id'), courseId: v('courseId'), schedule: v('schedule').trim(), starts: v('starts'),
            size: Math.max(1, +v('size') || 1), enrolled: 0, format: r('format') || 'live',
            deadline: { policy: r('deadline') || 'grace', days: +v('days') || 2, penalty: +v('penalty') || 0 },
            parent: { level: r('parent') || 'none', terms: list(v('terms')) },
            ai: r('ai') || 'on',
          };
        });
        const tutorOn = d.get('tutorOn') === 'on';
        return {
          name: (d.get('name') || '').trim(), headline: (d.get('headline') || '').trim(), location: (d.get('location') || '').trim(),
          tz: d.get('tz'), years: +d.get('years') || 0,
          languages: (d.get('languages') || '').split(',').map(x => x.trim()).filter(Boolean),
          credentials: list(d.get('credentials') || ''), bio: (d.get('bio') || '').trim(), style: (d.get('style') || '').trim(),
          subjects: d.getAll('subjects'), levels: d.getAll('levels'),
          tutoring: tutorOn ? {
            rate: Math.max(10, +d.get('rate') || 10),
            lengths: (d.get('lengths') || '').split(',').map(n => +n).filter(n => n >= 15 && n <= 180),
            availability: list(d.get('availability') || ''),
          } : null,
          classes,
        };
      };
      const sync = () => {
        const prof = read();
        if (prof.tutoring && !prof.tutoring.lengths.length) prof.tutoring.lengths = [60];
        $('[data-tutoring]', form).hidden = !prof.tutoring;
        if (prof.tutoring) $('[data-payout]', form).innerHTML = `Families pay ${money(prof.tutoring.rate)}/hr. You keep <b>${money(prof.tutoring.rate * (1 - fee))}</b> per hour after the ${Math.round(fee * 100)}% Diamond Hub fee.`;
        $$('[data-class]', form).forEach((fs, idx) => {
          const k = prof.classes[idx];
          fs.querySelector('[data-grace]').hidden = k.deadline.policy !== 'grace';
          fs.querySelector('[data-terms]').hidden = k.parent.level !== 'contract';
        });
        const preview = { ...prof, id: 'my-classroom', draft: true, name: prof.name || 'Your name', classes: prof.classes.filter(k => k.courseId) };
        $('[data-preview]', root).innerHTML = teacherCard(preview).replace(/href="[^"]*"/, 'href="#/teach" tabindex="-1"') +
          (preview.classes[0] ? classCard(preview, preview.classes[0], { showTeacher: false }).replace(/href="[^"]*"/, 'href="#/teach" tabindex="-1"') : '');
        return prof;
      };
      const validate = prof => {
        const missing = [];
        if (!prof.name) missing.push('your name');
        if (!prof.subjects.length) missing.push('at least one subject');
        prof.classes.forEach((k, i) => {
          if (!k.courseId) missing.push(`a course for class ${i + 1}`);
          if (!k.schedule) missing.push(`a schedule for class ${i + 1}`);
          if (k.parent.level === 'contract' && !k.parent.terms.length) missing.push(`contract terms for class ${i + 1}`);
        });
        if (!prof.tutoring && !prof.classes.length) missing.push('a class or private tutoring');
        return missing;
      };
      form.addEventListener('input', sync);
      form.addEventListener('change', sync);
      form.addEventListener('submit', e => {
        e.preventDefault();
        const prof = sync();
        const missing = validate(prof);
        if (missing.length) { $('[data-status]', root).textContent = `Add ${missing.join(', ')}.`; return; }
        Classroom.saveTeacher({ ...prof, status: Classroom.teacher()?.status || 'draft' });
        toast('Draft saved. Your profile now shows in Find a teacher on this device.');
      });
      $('[data-add-class]', form).addEventListener('click', () => {
        const prof = read();
        prof.classes.push(blankClass());
        $('[data-classes]', form).innerHTML = prof.classes.map(classForm).join('');
        // restore the classes' entered values
        prof.classes.forEach((k, i) => {
          const fs = form.querySelector(`[data-class="${i}"]`);
          fs.querySelector('[name="courseId"]').value = k.courseId;
        });
        sync();
      });
      form.addEventListener('click', e => {
        const b = e.target.closest('[data-remove-class]');
        if (!b) return;
        const prof = read();
        prof.classes.splice(+b.dataset.removeClass, 1);
        $('[data-classes]', form).innerHTML = prof.classes.map(classForm).join('');
        sync();
      });
      $('[data-review]', form).addEventListener('click', () => {
        const prof = sync();
        const missing = validate(prof);
        if (missing.length) { $('[data-status]', root).textContent = `Add ${missing.join(', ')} before submitting.`; return; }
        Classroom.saveTeacher({ ...prof, status: 'submitted' });
        sheet(`
          <h2 class="sheet__title">Thanks for applying to teach</h2>
          <p class="sheet__fine">Before your profile goes live to families, Diamond Hub will ask you to:</p>
          <ul class="sheet__perks">
            <li>${icon('shield', 18)}Verify your identity and complete a background check</li>
            <li>${icon('award', 18)}Upload your teaching credentials for verification</li>
            <li>${icon('heart', 18)}Complete child-safety training</li>
            <li>${icon('play', 18)}Record a short sample lesson</li>
          </ul>
          <p class="sheet__test">${icon('info', 16)}Preview site: applications open at launch. Your draft is saved on this device.</p>
          <button class="btn btn--primary btn--block" value="ok">Got it</button>`);
      });
      $('[data-delete]', form)?.addEventListener('click', () => { if (confirm('Delete your teacher draft?')) Classroom.deleteTeacher(); });
      sync();
    },
  };
}

/* ───────── My learning ───────── */

export function viewMyLearning() {
  setTutorContext({});
  const plan = Classroom.plan();
  const planInfo = plan && CLASSROOM.plans.find(p => p.id === plan.id);
  const enrolls = Classroom.enrollments().map(e => ({ e, t: findTeacher(e.teacherId) })).filter(x => x.t && findClass(x.t, x.e.classId));
  const reqs = Classroom.requests().map(r => ({ r, t: findTeacher(r.teacherId) })).filter(x => x.t);
  return {
    title: `My learning · ${BRAND}`,
    nav: 'education',
    html: `
      <div class="container narrow">
        <h1 class="doc-title">My learning</h1>
        <p class="doc-lede">Your classes, tutoring requests and Diamond Classroom plan. Saved in this browser.</p>
        <div class="side-card my-plan">
          ${planInfo
            ? `<h2>Diamond Classroom: ${esc(planInfo.name)}</h2><p>${planPrice(planInfo)} · ${esc(planInfo.note)}</p><a class="btn btn--glass btn--sm" href="#/classroom/plans">Manage plan</a>`
            : `<h2>No Diamond Classroom plan</h2><p>Join teacher-led classes from ${planPrice(cheapest())}. Tutoring and the course library don't need a plan.</p><a class="btn btn--primary btn--sm" href="#/classroom/plans">See plans</a>`}
        </div>

        <h2 class="section__title my-h">Classes</h2>
        ${enrolls.length ? `<ul class="my-list">${enrolls.map(({ e, t }) => {
          const k = findClass(t, e.classId);
          return `<li>
            <a href="#/teachers/${t.id}/class/${k.id}"><b>${esc(courseTitle(k))}</b><span>${esc(e.student || 'Student')} · with ${esc(t.name)} · ${esc(k.schedule)}</span>
            <small>${e.waitlist ? 'Waitlist' : `Starts ${fmtDate(k.starts)}`}${e.contract ? ` · Parent contract signed by ${esc(e.contract.signedBy)} on ${new Date(e.contract.at).toLocaleDateString()}` : ''}</small></a>
            <button type="button" class="btn btn--glass btn--sm" data-drop="${t.id}|${k.id}">${e.waitlist ? 'Leave' : 'Drop'}</button></li>`;
        }).join('')}</ul>` : '<p class="muted">No classes yet. <a href="#/teachers?want=classes">Find a class</a>.</p>'}

        <h2 class="section__title my-h">Tutoring requests</h2>
        ${reqs.length ? `<ul class="my-list">${reqs.map(({ r, t }) => `<li>
            <a href="#/teachers/${t.id}"><b>${esc(t.name)} · ${r.minutes} min · ${money(r.price)}</b><span>${esc(r.student)} · ${esc(r.when)}</span><small>Waiting for the teacher to confirm${r.notes ? ` · “${esc(r.notes)}”` : ''}</small></a>
            <button type="button" class="btn btn--glass btn--sm" data-cancel-req="${r.id}">Cancel</button></li>`).join('')}</ul>` : '<p class="muted">No tutoring requests. <a href="#/teachers?want=tutoring">Find a tutor</a>.</p>'}
      </div>`,
    mount: root => {
      $$('[data-drop]', root).forEach(b => b.addEventListener('click', () => { const [t, k] = b.dataset.drop.split('|'); Classroom.drop(t, k); }));
      $$('[data-cancel-req]', root).forEach(b => b.addEventListener('click', () => Classroom.cancelRequest(b.dataset.cancelReq)));
    },
  };
}
