// Agent Diamond Hands, the Diamond Hub AI tutor ("Ask Agent Diamond Hands").
// A Diamond Pass feature, and switched off while a quiz or test is running.
//
// Online: questions go to TUTOR.endpoint (netlify/functions/tutor.mjs), which asks Claude and
// streams the answer back. The page sends the course, the lesson and an excerpt of the lesson so
// answers stay on topic. The API key lives only on the server.
// Offline (GitHub Pages, or no endpoint): the tutor answers from the lesson itself: it finds the
// passages that best match the question, and can quiz the student from the lesson's questions.

import { icon, logoMark } from '../icons.js';
import { Pass } from '../pass.js';
import { aiPolicyFor } from './classroom.js';
import { findTeacher } from './teachers.js';

// The rule set by the student's teacher for the open course: 'off', 'hints', 'on' or null.
const teacherPolicy = () => (ctx.course ? aiPolicyFor(ctx.course.id, findTeacher) : null);

let locked = false; // true while a quiz or test is in progress

export const TUTOR = {
  name: 'Agent Diamond Hands',
  // GitHub Pages can't run server code, so the tutor runs offline there.
  endpoint: /github\.io$/.test(location.hostname) || location.protocol === 'file:' ? '' : '/api/tutor',
};

let ctx = { course: null, lesson: null, text: '', quiz: [] };
let history = [];
let panel, launcher, log, form, input, busy = false, online = !!TUTOR.endpoint;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Small, safe markdown: escape first, then **bold**, `code`, lists and paragraphs.
function md(text) {
  const blocks = esc(text).split(/\n{2,}/);
  return blocks.map(b => {
    const lines = b.split('\n');
    if (lines.every(l => /^\s*([-*]|\d+\.)\s+/.test(l))) {
      const ordered = /^\s*\d+\./.test(lines[0]);
      return `<${ordered ? 'ol' : 'ul'}>${lines.map(l => `<li>${inline(l.replace(/^\s*([-*]|\d+\.)\s+/, ''))}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;
    }
    return `<p>${inline(b).replace(/\n/g, '<br>')}</p>`;
  }).join('');
}
const inline = s => s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

export function setTutorContext(next) {
  const changed = next.course?.id !== ctx.course?.id || next.lesson?.id !== ctx.lesson?.id;
  ctx = { course: null, lesson: null, text: '', quiz: [], ...next };
  if (changed) {
    history = [];
    if (log) renderWelcome();
    if (panel && !panel.hidden) renderGate();
  }
}

export function mountTutor() {
  if (panel) return;
  launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'tutor-launch';
  launcher.innerHTML = `${icon('chat', 20)}<span>Ask ${TUTOR.name}</span>`;
  launcher.setAttribute('aria-expanded', 'false');
  launcher.setAttribute('aria-controls', 'tutor');

  panel = document.createElement('section');
  panel.className = 'tutor';
  panel.id = 'tutor';
  panel.hidden = true;
  panel.setAttribute('aria-label', `${TUTOR.name}, AI tutor`);
  panel.innerHTML = `
    <header class="tutor__head">
      <span class="tutor__avatar">${logoMark(26)}</span>
      <div><strong>${TUTOR.name}</strong><span class="tutor__status" data-status></span></div>
      <button type="button" class="tutor__close" aria-label="Close tutor">${icon('x', 18)}</button>
    </header>
    <div class="tutor__log" data-log aria-live="polite"></div>
    <div class="tutor__chips" data-chips></div>
    <form class="tutor__form">
      <label class="sr-only" for="tutor-input">Ask a question</label>
      <textarea id="tutor-input" rows="1" maxlength="1500" placeholder="Ask about this lesson…"></textarea>
      <button type="submit" aria-label="Send">${icon('send', 18)}</button>
    </form>
    <p class="tutor__fine">AI can make mistakes. Check important answers with your teacher.</p>`;
  document.body.append(launcher, panel);

  log = panel.querySelector('[data-log]');
  form = panel.querySelector('form');
  input = form.querySelector('textarea');

  launcher.addEventListener('click', () => toggle(true));
  panel.querySelector('.tutor__close').addEventListener('click', () => toggle(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 120)}px`; });
  renderWelcome();
}

let wanted = false;
export function showTutor(show) {
  if (!launcher) return;
  wanted = show;
  launcher.hidden = !show || locked;
  if (!show) toggle(false);
}

// Quizzes and tests call this to hide the tutor for their whole duration.
export function lockTutor(on) {
  locked = on;
  if (!launcher) return;
  if (on) toggle(false);
  launcher.hidden = !wanted || on;
}

function toggle(open) {
  if (open && locked) return;
  if (open) renderGate();
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('tutor-open', open);
  if (open) setTimeout(() => input.focus(), 50);
}

export function openTutor(prompt) {
  if (locked) return;
  toggle(true);
  if (prompt && Pass.active()) send(prompt);
}

function renderWelcome() {
  panel.querySelector('[data-status]').textContent = online ? 'AI tutor' : 'Offline mode: answers from this lesson';
  const where = ctx.lesson ? `“${ctx.lesson.title}”` : ctx.course ? ctx.course.title : 'Diamond Hub Education';
  log.innerHTML = `<div class="msg msg--bot">${md(`Hi! I'm ${TUTOR.name}, your tutor for ${where}. Ask me anything, or pick a starter below.`)}</div>`;
  const chips = ctx.lesson
    ? ['Explain this lesson simply', 'Quiz me', 'Give me a hint on the assignment', 'Why does this matter?']
    : ['How do I get started?', 'What will I learn in this course?'];
  panel.querySelector('[data-chips]').innerHTML = chips.map(c => `<button type="button">${esc(c)}</button>`).join('');
  panel.querySelectorAll('[data-chips] button').forEach(b => b.addEventListener('click', () => send(b.textContent)));
}

function add(role, html) {
  const el = document.createElement('div');
  el.className = `msg msg--${role}`;
  el.innerHTML = html;
  log.append(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

// Non-members see an upgrade card instead of the chat.
function renderGate() {
  const off = teacherPolicy() === 'off';
  const member = Pass.active() && !off;
  panel.classList.toggle('is-gated', !member);
  let gate = panel.querySelector('[data-gate]');
  if (member) { gate?.remove(); return; }
  if (!gate) {
    gate = document.createElement('div');
    gate.className = 'tutor__gate';
    gate.dataset.gate = '';
    panel.querySelector('.tutor__head').after(gate);
  }
  gate.innerHTML = off ? `
    <span class="tutor__gate-icon">${icon('lock', 26)}</span>
    <h3>Your teacher has turned off Agent Diamond Hands for this class</h3>
    <p>Bring your questions to your teacher's class or office hours instead.</p>` : `
    <span class="tutor__gate-icon">${icon('lock', 26)}</span>
    <h3>Ask Agent Diamond Hands is a Diamond Pass feature</h3>
    <p>Get a personal AI tutor on every lesson: explanations at your level, hints on assignments and practice quizzes, plus no ads anywhere on Diamond Hub.</p>
    <a class="btn btn--prism btn--block" href="#/pass">See Diamond Pass plans</a>`;
  gate.querySelector('a')?.addEventListener('click', () => toggle(false));
}
document.addEventListener('passchange', () => { if (panel && !panel.hidden) renderGate(); });

async function send(raw) {
  if (!Pass.active() || locked || teacherPolicy() === 'off') return;
  const text = String(raw || '').trim().slice(0, 1500);
  if (!text || busy) return;
  input.value = '';
  input.style.height = 'auto';
  add('me', md(text));
  history.push({ role: 'user', content: text });
  busy = true;
  form.classList.add('is-busy');
  const bubble = add('bot', '<span class="typing"><i></i><i></i><i></i></span>');
  let answer = '';
  try {
    if (online) {
      answer = await askServer(bubble);
    } else {
      answer = offlineAnswer(text);
      bubble.innerHTML = md(answer);
    }
  } catch {
    online = false;
    panel.querySelector('[data-status]').textContent = 'Offline mode: answers from this lesson';
    answer = `${offlineAnswer(text)}\n\n(I couldn't reach the AI service, so this answer comes from the lesson itself.)`;
    bubble.innerHTML = md(answer);
  }
  history.push({ role: 'assistant', content: answer });
  history = history.slice(-16);
  busy = false;
  form.classList.remove('is-busy');
  log.scrollTop = log.scrollHeight;
}

async function askServer(bubble) {
  const res = await fetch(TUTOR.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: history,
      context: {
        course: ctx.course?.title || '',
        grade: ctx.course?.grade || '',
        lesson: ctx.lesson?.title || '',
        unit: ctx.lesson?.unitTitle || '',
        excerpt: (ctx.text || '').slice(0, 9000),
        policy: teacherPolicy() || '',
      },
    }),
  });
  if (!res.ok || !res.body) throw new Error(`tutor ${res.status}`);
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let out = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    out += dec.decode(value, { stream: true });
    bubble.innerHTML = md(out);
    log.scrollTop = log.scrollHeight;
  }
  return out.trim() || 'Sorry, I could not come up with an answer. Try asking another way.';
}

/* ───────── offline helper ───────── */

const STOP = new Set('a an and are as at be but by can do does for from how i if in is it its me my of on or so that the this to was what when where which who why will with you your about explain tell give please'.split(' '));
const words = s => s.toLowerCase().match(/[a-z0-9]+/g)?.filter(w => !STOP.has(w) && w.length > 1) || [];

function offlineAnswer(question) {
  const q = question.toLowerCase();
  if (!ctx.text) {
    return "Open a lesson and I'll answer from it. Once the AI tutor is connected I can help with anything in the course.";
  }
  if (/quiz|test me|practice question/.test(q) && ctx.quiz.length) {
    const pick = ctx.quiz[Math.floor(Math.random() * ctx.quiz.length)];
    const letters = 'ABCD';
    return `Here's one from this lesson:\n\n**${pick.prompt}**\n\n${pick.options.map((o, i) => `${letters[i]}. ${o}`).join('\n')}\n\nTry it in the lesson quiz below to check your answer.`;
  }
  const paras = ctx.text.split(/\n+/).map(s => s.trim()).filter(s => s.length > 40);
  const terms = words(question);
  if (/simpl|summar|explain|overview|main idea|lesson about/.test(q) || !terms.length) {
    const key = paras.slice(0, 2).join('\n\n');
    return `Here's the heart of this lesson:\n\n${key}`;
  }
  const scored = paras
    .map(p => {
      const pw = words(p);
      const score = terms.reduce((s, t) => s + pw.filter(w => w === t || w.startsWith(t) || t.startsWith(w)).length, 0);
      return { p, score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  if (!scored.length) {
    return "I couldn't find that in this lesson. Try different words, or ask your teacher. When the AI tutor is connected I can answer questions beyond the lesson.";
  }
  return `Here's what the lesson says:\n\n${scored.map(x => x.p).join('\n\n')}`;
}
