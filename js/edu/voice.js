// The read-aloud instructor. Uses the browser's built-in speech voices (on most phones and
// computers these include natural-sounding neural voices), reading a lesson paragraph by paragraph
// and highlighting the part being read. Free, works offline, and nothing leaves the device.
// To use recorded or studio AI narration later, give a lesson an `audio` URL and play that instead.

import { icon } from '../icons.js';

const KEY = 'diamondhub.voice.v1';
const supported = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

function prefs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
function savePrefs(p) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

// Prefer natural/neural English voices when the device has them.
function rankVoice(v) {
  let s = 0;
  if (/^en[-_]US/i.test(v.lang)) s += 4;
  else if (/^en/i.test(v.lang)) s += 2;
  if (/natural|neural|premium|enhanced/i.test(v.name)) s += 6;
  if (/google|samantha|aria|jenny|guy|ava|allison/i.test(v.name)) s += 2;
  if (v.localService === false) s += 1;
  return s;
}

export function narratorBar() {
  if (!supported()) return '';
  return `
    <div class="narrator" data-narrator>
      <button type="button" class="narrator__play" data-n-play aria-label="Listen to this lesson">${icon('volume', 18)}<span>Listen</span></button>
      <button type="button" class="narrator__btn" data-n-stop aria-label="Stop reading" hidden>${icon('stop', 16)}</button>
      <label class="narrator__field"><span class="sr-only">Reading speed</span>
        <select data-n-rate>
          <option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option><option value="1.5">1.5×</option>
        </select>
      </label>
      <label class="narrator__field narrator__voice"><span class="sr-only">Voice</span><select data-n-voice></select></label>
    </div>`;
}

export function mountNarrator(root, body) {
  const bar = root.querySelector('[data-narrator]');
  if (!bar || !body || !supported()) return () => {};
  const synth = window.speechSynthesis;
  const playBtn = bar.querySelector('[data-n-play]');
  const stopBtn = bar.querySelector('[data-n-stop]');
  const rateSel = bar.querySelector('[data-n-rate]');
  const voiceSel = bar.querySelector('[data-n-voice]');
  const p = prefs();
  if (p.rate) rateSel.value = String(p.rate);

  let voices = [];
  const fillVoices = () => {
    voices = synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => rankVoice(b) - rankVoice(a));
    if (!voices.length) voices = synth.getVoices();
    voiceSel.innerHTML = voices.map((v, i) => `<option value="${i}">${v.name.replace(/\s*\(.*?\)\s*/g, ' ').trim()}</option>`).join('');
    const saved = voices.findIndex(v => v.name === p.voice);
    voiceSel.value = String(saved >= 0 ? saved : 0);
    voiceSel.parentElement.hidden = voices.length < 2;
  };
  fillVoices();
  synth.addEventListener?.('voiceschanged', fillVoices);

  const blocks = () => [...body.querySelectorAll('h2, h3, p, li, .callout')].filter(el => !el.closest('pre, .quiz, .assignment, .playground') && el.textContent.trim());
  // `token` ties each utterance's end/error events to the current reading, so a cancelled
  // utterance (stop, jump, voice change) can't advance the queue.
  let queue = [], idx = 0, state = 'idle', token = 0;

  const setState = s => {
    state = s;
    bar.dataset.state = s;
    playBtn.innerHTML = s === 'playing' ? `${icon('pause', 18)}<span>Pause</span>` : `${icon('volume', 18)}<span>${s === 'paused' ? 'Resume' : 'Listen'}</span>`;
    playBtn.setAttribute('aria-label', s === 'playing' ? 'Pause reading' : 'Listen to this lesson');
    stopBtn.hidden = s === 'idle';
  };
  const clearMark = () => body.querySelectorAll('.is-reading').forEach(el => el.classList.remove('is-reading'));

  const speakNext = () => {
    clearMark();
    if (idx >= queue.length) return stop();
    const el = queue[idx];
    el.classList.add('is-reading');
    el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const u = new SpeechSynthesisUtterance(el.textContent.replace(/\s+/g, ' ').trim());
    const v = voices[+voiceSel.value];
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = +rateSel.value || 1;
    const mine = ++token;
    const advance = () => { if (mine === token && state === 'playing') { idx += 1; speakNext(); } };
    u.onend = advance;
    u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') advance(); };
    synth.speak(u);
  };
  const cancel = () => { token += 1; synth.cancel(); };
  const start = () => {
    cancel();
    queue = blocks();
    idx = 0;
    setState('playing');
    speakNext();
  };
  function stop() {
    cancel();
    clearMark();
    setState('idle');
  }

  playBtn.addEventListener('click', () => {
    if (state === 'idle') start();
    else if (state === 'playing') { synth.pause(); setState('paused'); }
    else { synth.resume(); setState('playing'); }
  });
  stopBtn.addEventListener('click', stop);
  const restartAtCurrent = () => {
    savePrefs({ rate: +rateSel.value, voice: voices[+voiceSel.value]?.name });
    if (state !== 'idle') { cancel(); setState('playing'); speakNext(); }
  };
  rateSel.addEventListener('change', restartAtCurrent);
  voiceSel.addEventListener('change', restartAtCurrent);

  // Clicking a paragraph while reading jumps there.
  body.addEventListener('click', e => {
    if (state === 'idle') return;
    const el = e.target.closest('h2, h3, p, li, .callout');
    const i = queue.indexOf(el);
    if (i >= 0) { idx = i; cancel(); setState('playing'); speakNext(); }
  });

  setState('idle');
  return () => {
    synth.removeEventListener?.('voiceschanged', fillVoices);
    cancel();
  };
}
