import { BRAND, CATEGORIES, CATALOG, STATUS, FEATURED, findGame, findCategory } from './data.js';
import { gameArt, posterArt } from './art.js';
import { icon, logoMark } from './icons.js';
import { adSlot, hydrateAds } from './ads.js';
import { Pass, PLANS, PERKS, PAYMENTS, priceLabel, perMonth, yearlySavings, findPlan } from './pass.js';
import { findCourse } from './edu/catalog.js';
import { courseCard, viewEducation, viewRequirements, viewCourse, viewItem } from './edu/views.js';
import { mountTutor, showTutor } from './edu/tutor.js';
import { viewTeachers, viewTeacher, viewClass, viewClassroomPlans, viewTeach, viewMyLearning } from './edu/market.js';
import { initClassroom, launchUrl, viewClassroom, viewClass as viewCreditClass, viewClaim, viewJoin, viewImport, gameCreditsPanel, learningBanner } from './classroom-ui.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const slug = s => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const main = $('#main');
let cleanup = [];
let firstRender = true;

/* ───────────────────────── shared pieces ───────────────────────── */

function statusPill(status) {
  const s = STATUS[status];
  return s ? `<span class="pill pill--${s.tone}">${icon(s.icon, 13)}${s.label}</span>` : '';
}

const isPlayable = g => g.status === 'playable' && !!g.url;

function playButton(g, cls = '') {
  if (isPlayable(g)) {
    return `<a class="btn btn--primary ${cls}" href="${esc(launchUrl(g))}" target="_blank" rel="noopener">${icon('play', 18)}Play now</a>`;
  }
  return `<span class="btn btn--disabled ${cls}" aria-disabled="true">${icon(STATUS[g.status]?.icon || 'clock', 18)}${STATUS[g.status]?.label || 'Coming soon'}</span>`;
}

function gameCard(g) {
  const playable = isPlayable(g);
  const href = playable ? launchUrl(g) : `#/game/${g.id}`;
  const target = playable ? ' target="_blank" rel="noopener"' : '';
  const label = playable ? `Play ${g.title} (opens in a new tab)` : `${g.title}: ${STATUS[g.status]?.label || ''}`;
  return `
    <article class="gcard" style="--accent:${g.accent}">
      <a class="gcard__link" href="${esc(href)}"${target} aria-label="${esc(label)}">
        <div class="gcard__art">
          ${gameArt(g)}
          <span class="gcard__shade"></span>
          ${statusPill(g.status)}
          ${playable ? `<span class="gcard__play">${icon('play', 18)}</span>` : ''}
        </div>
        <div class="gcard__body">
          <h3 class="gcard__title">${esc(g.title)}</h3>
          <p class="gcard__meta">${g.genres.map(esc).join(' · ')}</p>
          ${g.educational ? `<p class="gcard__edu">${icon('award', 14)}Earns Classroom Credits</p>` : ''}
        </div>
      </a>
      <a class="gcard__info" href="#/game/${g.id}" aria-label="About ${esc(g.title)}" title="About ${esc(g.title)}">${icon('info', 18)}</a>
    </article>`;
}

function mediaCard(item) {
  const art = item.poster
    ? `<img src="${esc(item.poster)}" alt="" loading="lazy">`
    : posterArt(item.title);
  const tag = item.url ? 'a' : 'div';
  const attrs = item.url ? ` href="${esc(item.url)}" target="_blank" rel="noopener"` : '';
  return `
    <article class="mcard">
      <${tag} class="mcard__link"${attrs}>
        <div class="mcard__art">${art}</div>
        <h3 class="mcard__title">${esc(item.title)}</h3>
        <p class="mcard__meta">${[item.year, ...(item.genres || [])].filter(Boolean).map(esc).join(' · ')}</p>
      </${tag}>
    </article>`;
}

const cardFor = (catId, item) => (catId === 'gaming' ? gameCard(item) : mediaCard(item));

function rail({ id, title, sub, items, render, more }) {
  if (!items.length) return '';
  return `
    <section class="section rail" aria-labelledby="${id}">
      <div class="section__head container">
        <div>
          <h2 class="section__title" id="${id}">${title}</h2>
          ${sub ? `<p class="section__sub">${sub}</p>` : ''}
        </div>
        <div class="rail__controls">
          ${more ? `<a class="link-more" href="${more}">See all ${icon('chevron-right', 16)}</a>` : ''}
          <button class="rail__btn" type="button" data-rail-prev aria-label="Scroll ${esc(title)} left">${icon('chevron-left', 18)}</button>
          <button class="rail__btn" type="button" data-rail-next aria-label="Scroll ${esc(title)} right">${icon('chevron-right', 18)}</button>
        </div>
      </div>
      <div class="rail__track" data-rail>${items.map(render).join('')}</div>
    </section>`;
}

function emptyState(cat, filterName) {
  const filtered = !!filterName;
  const title = filtered ? `No ${esc(filterName)} ${cat.itemNoun[1]} yet` : esc(cat.emptyTitle);
  const text = filtered
    ? `Nothing in ${esc(filterName)} yet. Try another filter or check back soon.`
    : esc(cat.emptyText);
  return `
    <div class="empty${filtered ? ' empty--small' : ''}">
      <div class="empty__mark">${icon(cat.icon, filtered ? 28 : 40)}<span class="empty__gem">${logoMark(filtered ? 20 : 26)}</span></div>
      <h3 class="empty__title">${title}</h3>
      <p class="empty__text">${text}</p>
      ${filtered ? `<a class="btn btn--glass btn--sm" href="#/${cat.id}">Show all ${esc(cat.label.toLowerCase())}</a>` : ''}
    </div>`;
}

/* ───────────────────────── chrome: header, tab bar, footer ───────────────────────── */

function passButton() {
  const on = Pass.active();
  return on
    ? `<a class="pass-btn pass-btn--on" href="#/pass" data-pass-btn>${icon('check', 16)}<span>Diamond Pass</span></a>`
    : `<a class="pass-btn" href="#/pass" data-pass-btn>${icon('diamond', 16)}<span class="pass-btn__long">Go ad-free</span><span class="pass-btn__short">Ad-free</span></a>`;
}

function renderChrome() {
  $('#topbar').innerHTML = `
    <div class="topbar__inner container">
      <a class="brand" href="#/" aria-label="${BRAND.name} home">
        ${logoMark(30)}
        <span class="brand__word">Diamond<b>Hub</b></span>
      </a>
      <nav class="topnav" aria-label="Primary">
        <a href="#/" data-nav="home">Home</a>
        ${CATEGORIES.map(c => `<a href="#/${c.id}" data-nav="${c.id}">${c.label}</a>`).join('')}
      </nav>
      <div class="topbar__actions" data-pass-slot>${passButton()}</div>
    </div>`;

  $('#tabbar').innerHTML = `
    <a href="#/" data-nav="home">${icon('home', 22)}<span>Home</span></a>
    ${CATEGORIES.map(c => `<a href="#/${c.id}" data-nav="${c.id}">${icon(c.icon, 22)}<span>${c.label}</span></a>`).join('')}`;

  $('#footer').innerHTML = `
    <div class="container footer__inner">
      <div class="footer__brand">
        <a class="brand" href="#/" aria-label="${BRAND.name} home">${logoMark(26)}<span class="brand__word">Diamond<b>Hub</b></span></a>
        <p>${esc(BRAND.tagline)}</p>
      </div>
      <nav class="footer__links" aria-label="Categories">
        <h2>Browse</h2>
        ${CATEGORIES.map(c => `<a href="#/${c.id}">${c.label}</a>`).join('')}
      </nav>
      <nav class="footer__links" aria-label="Membership">
        <h2>Membership</h2>
        <a href="#/pass">Diamond Pass</a>
        <a href="#/pass#faq">Questions</a>
      </nav>
    </div>
    <div class="container footer__legal">© ${new Date().getFullYear()} ${BRAND.company}. All rights reserved.</div>`;
}

function updatePassChrome() {
  const slot = $('[data-pass-slot]');
  if (slot) slot.innerHTML = passButton();
  document.body.classList.toggle('is-premium', Pass.active());
}

function setActiveNav(key) {
  $$('[data-nav]').forEach(a => {
    const on = a.dataset.nav === key;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

/* ───────────────────────── home ───────────────────────── */

function heroSlide(g, i, total) {
  const cat = isPlayable(g) ? 'Play free in your browser' : 'Gaming';
  return `
    <article class="hero__slide${i === 0 ? ' is-active' : ''}" data-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${total}: ${esc(g.title)}"${i === 0 ? '' : ' aria-hidden="true" inert'}>
      <div class="hero__art">${gameArt(g, 'xMaxYMid')}</div>
      <div class="hero__scrim"></div>
      <div class="hero__content container">
        <div class="hero__eyebrow">${statusPill(g.status)}<span>${cat}</span></div>
        <h2 class="hero__title">${esc(g.title)}</h2>
        <p class="hero__tag">${esc(g.tagline)}</p>
        <div class="tags">${g.genres.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
        <div class="hero__cta">
          ${playButton(g)}
          <a class="btn btn--glass" href="#/game/${g.id}">${icon('info', 18)}Details</a>
        </div>
      </div>
    </article>`;
}

function categoryTile(c) {
  const items = CATALOG[c.id];
  let count;
  if (c.id === 'gaming') {
    const live = items.filter(isPlayable).length;
    count = `${plural(items.length, c.itemNoun)} · ${live} playable`;
  } else if (c.id === 'education') {
    count = `${items.length} courses · K–12`;
  } else {
    count = items.length ? plural(items.length, c.itemNoun) : 'Coming soon';
  }
  return `
    <a class="tile tile--${c.id}" href="#/${c.id}">
      <span class="tile__icon">${icon(c.icon, 26)}</span>
      <span class="tile__label">${c.label}</span>
      <span class="tile__count">${count}</span>
    </a>`;
}

function passPromo() {
  if (Pass.active()) {
    return `
      <section class="section container">
        <div class="promo promo--thanks">
          <span class="promo__icon">${icon('shield', 28)}</span>
          <div><h2>You're ad-free</h2><p>Thanks for being a Diamond Pass member. Ads are off across Diamond Hub.</p></div>
        </div>
      </section>`;
  }
  const yearly = PLANS.find(p => p.best) || PLANS[0];
  return `
    <section class="section container">
      <div class="promo">
        <div class="promo__glow" aria-hidden="true"></div>
        <div class="promo__copy">
          <span class="promo__kicker">${icon('diamond', 16)} Diamond Pass</span>
          <h2>Watch, play and listen without ads.</h2>
          <p>One membership removes ads across every part of Diamond Hub. Plans start at ${perMonth(yearly)}/mo billed yearly.</p>
        </div>
        <a class="btn btn--prism" href="#/pass">See plans ${icon('chevron-right', 18)}</a>
      </div>
    </section>`;
}

function upcomingCategories() {
  const empty = CATEGORIES.filter(c => c.id !== 'gaming' && !CATALOG[c.id].length);
  if (!empty.length) return '';
  return `
    <section class="section container" aria-labelledby="soon-h">
      <div class="section__head"><div>
        <h2 class="section__title" id="soon-h">Coming to Diamond Hub</h2>
        <p class="section__sub">New channels are being built. Here's what's next.</p>
      </div></div>
      <div class="soon">
        ${empty.map(c => `
          <a class="soon__card soon__card--${c.id}" href="#/${c.id}">
            <span class="soon__icon">${icon(c.icon, 24)}</span>
            <span class="soon__name">${c.label}</span>
            <span class="soon__text">${esc(c.blurb)}</span>
            <span class="soon__chips">${c.filters.slice(0, 4).map(f => `<span>${esc(f)}</span>`).join('')}${c.filters.length > 4 ? `<span>+${c.filters.length - 4}</span>` : ''}</span>
          </a>`).join('')}
      </div>
    </section>`;
}

function viewHome() {
  const featured = FEATURED.map(findGame).filter(Boolean);
  const games = CATALOG.gaming;
  const playable = games.filter(isPlayable);
  const upcoming = games.filter(g => !isPlayable(g));
  const FEATURED_COURSES = ['web-development', 'sat-prep', 'act-prep', 'economics', 'us-law', 'anatomy', 'algebra-1', 'biology'];
  const eduRail = rail({ id: 'rail-learn', title: 'Learn something new', sub: 'Full semester courses with quizzes, tests, a read-aloud instructor and an AI tutor.', items: FEATURED_COURSES.map(findCourse).filter(Boolean), render: courseCard, more: '#/education' });
  const mediaRails = CATEGORIES.filter(c => c.id !== 'gaming' && c.id !== 'education' && CATALOG[c.id].length)
    .map(c => rail({ id: `rail-${c.id}`, title: c.label, items: CATALOG[c.id], render: mediaCard, more: `#/${c.id}` }))
    .join('');

  return {
    title: `${BRAND.name} · ${BRAND.company}`,
    nav: 'home',
    html: `
      <h1 class="sr-only">${BRAND.name}</h1>
      <section class="hero" data-hero aria-roledescription="carousel" aria-label="Featured">
        <div class="hero__slides">${featured.map((g, i) => heroSlide(g, i, featured.length)).join('')}</div>
        <div class="hero__dots container" role="group" aria-label="Choose a featured title">
          ${featured.map((g, i) => `<button type="button" class="hero__dot${i === 0 ? ' is-active' : ''}" data-dot="${i}" aria-label="Show ${esc(g.title)}" aria-pressed="${i === 0}"><span></span></button>`).join('')}
        </div>
      </section>

      <section class="section container" aria-label="Categories">
        <div class="tiles">${CATEGORIES.map(categoryTile).join('')}</div>
      </section>

      ${rail({ id: 'rail-play', title: 'Play now', sub: 'Free to play in your browser. Tap a game to launch it.', items: playable.filter(g => !g.educational), render: gameCard, more: '#/gaming?status=playable' })}

      ${rail({ id: 'rail-learn', title: 'Learn and earn', sub: 'Learning games that earn Classroom Credits. Higher grade levels earn exponentially more.', items: games.filter(g => g.educational), render: gameCard, more: '#/gaming?genre=learning' })}
      <section class="section container">${learningBanner()}</section>

      <div class="container ad-row">${adSlot('leaderboard')}</div>

      ${rail({ id: 'rail-soon', title: 'On the horizon', sub: 'Coming soon and in development at Diamond Hands.', items: upcoming, render: gameCard, more: '#/gaming?status=upcoming' })}

      ${eduRail}
      ${mediaRails}
      ${passPromo()}
      ${upcomingCategories()}`,
    mount: root => {
      mountHero(root);
      mountRails(root);
    },
  };
}

function mountHero(root) {
  const hero = $('[data-hero]', root);
  if (!hero) return;
  const slides = $$('[data-slide]', hero);
  const dots = $$('[data-dot]', hero);
  let current = 0, timer = null, paused = false;

  const show = n => {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const on = i === current;
      s.classList.toggle('is-active', on);
      s.toggleAttribute('inert', !on);
      if (on) s.removeAttribute('aria-hidden');
      else s.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === current);
      d.setAttribute('aria-pressed', String(i === current));
    });
  };
  const start = () => {
    stop();
    if (!reducedMotion() && !paused && slides.length > 1) {
      hero.classList.add('is-playing');
      timer = setInterval(() => show(current + 1), 7000);
    }
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
    hero.classList.remove('is-playing');
  };
  const restart = () => {
    // restart the progress bar animation on the active dot
    hero.classList.remove('is-playing');
    void hero.offsetWidth;
    start();
  };

  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.dot); restart(); }));
  hero.addEventListener('mouseenter', () => { paused = true; stop(); });
  hero.addEventListener('mouseleave', () => { paused = false; start(); });
  hero.addEventListener('focusin', () => { paused = true; stop(); });
  hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { paused = false; start(); } });

  let x0 = null;
  hero.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x0 = e.clientX; }, { passive: true });
  hero.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 45) { show(current + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });

  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVis);
  cleanup.push(() => { stop(); document.removeEventListener('visibilitychange', onVis); });
  start();
}

function mountRails(root) {
  $$('.rail', root).forEach(section => {
    const track = $('[data-rail]', section);
    const prev = $('[data-rail-prev]', section), next = $('[data-rail-next]', section);
    const step = () => Math.max(track.clientWidth * 0.85, 240);
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
      section.classList.toggle('rail--static', max <= 0);
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reducedMotion() ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reducedMotion() ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(track);
    cleanup.push(() => ro.disconnect());
    sync();
  });
}

/* ───────────────────────── category pages ───────────────────────── */

const STATUS_FILTERS = [
  ['all', 'All'],
  ['playable', 'Play now'],
  ['upcoming', 'Coming soon'],
];

function viewCategory(catId, params) {
  const cat = findCategory(catId);
  const items = CATALOG[catId];
  const genre = cat.filters.find(f => slug(f) === params.get('genre')) || null;
  const statusKey = cat.statusFilter && STATUS_FILTERS.some(([k]) => k === params.get('status')) ? params.get('status') : 'all';
  const state = { genre, status: statusKey };

  const countFor = f => items.filter(i => (i.genres || []).includes(f)).length;
  const chips = [
    `<button type="button" class="chip" data-genre="" aria-pressed="${!genre}">All<span class="chip__n">${items.length}</span></button>`,
    ...cat.filters.map(f => `<button type="button" class="chip" data-genre="${slug(f)}" aria-pressed="${genre === f}">${esc(f)}<span class="chip__n">${countFor(f)}</span></button>`),
  ].join('');

  const statusSeg = cat.statusFilter
    ? `<div class="seg" role="group" aria-label="Availability">${STATUS_FILTERS.map(([k, l]) => `<button type="button" class="seg__btn" data-status="${k}" aria-pressed="${statusKey === k}">${l}</button>`).join('')}</div>`
    : '';

  const live = catId === 'gaming' ? items.filter(isPlayable).length : 0;
  const summary = items.length
    ? catId === 'gaming' ? `${plural(items.length, cat.itemNoun)} · ${live} playable now` : plural(items.length, cat.itemNoun)
    : 'Coming soon';

  return {
    title: `${cat.title} · ${BRAND.name}`,
    nav: cat.id,
    html: `
      <header class="page-head page-head--${cat.id}">
        <div class="container">
          <span class="page-head__icon">${icon(cat.icon, 28)}</span>
          <div>
            <h1 class="page-head__title">${cat.title}</h1>
            <p class="page-head__sub">${esc(cat.blurb)}</p>
          </div>
          <span class="page-head__count">${summary}</span>
        </div>
      </header>
      <div class="container">
        <div class="filters">
          <div class="chips" role="group" aria-label="Filter ${esc(cat.label)} by genre">${chips}</div>
          ${statusSeg}
        </div>
        <div data-learning></div>
        <p class="sr-only" aria-live="polite" data-results></p>
        <div class="grid grid--${catId === 'gaming' ? 'games' : 'media'}" data-grid></div>
        <div class="ad-row">${adSlot('leaderboard')}</div>
      </div>`,
    mount: root => {
      const grid = $('[data-grid]', root);
      const announce = $('[data-results]', root);
      const draw = () => {
        let list = items;
        if (state.genre) list = list.filter(i => (i.genres || []).includes(state.genre));
        if (state.status === 'playable') list = list.filter(isPlayable);
        if (state.status === 'upcoming') list = list.filter(i => !isPlayable(i));
        if (!items.length) {
          grid.className = 'grid grid--empty';
          grid.innerHTML = emptyState(cat, state.genre);
        } else if (!list.length) {
          grid.className = 'grid grid--empty';
          grid.innerHTML = emptyState(cat, state.genre || (state.status === 'playable' ? 'playable' : 'upcoming'));
        } else {
          grid.className = `grid grid--${catId === 'gaming' ? 'games' : 'media'}`;
          const cards = list.map(i => cardFor(catId, i));
          if (cards.length >= 3) cards.splice(3, 0, adSlot('infeed'));
          grid.innerHTML = cards.join('');
          hydrateAds(grid);
        }
        announce.textContent = `${plural(list.length, cat.itemNoun)} shown`;
        const banner = $('[data-learning]', root);
        if (banner) banner.innerHTML = state.genre === 'Learning' ? learningBanner() : '';
      };
      const syncUrl = () => {
        const q = new URLSearchParams();
        if (state.genre) q.set('genre', slug(state.genre));
        if (state.status !== 'all') q.set('status', state.status);
        const qs = q.toString();
        history.replaceState(null, '', `#/${cat.id}${qs ? `?${qs}` : ''}`);
      };
      $$('[data-genre]', root).forEach(b => b.addEventListener('click', () => {
        state.genre = cat.filters.find(f => slug(f) === b.dataset.genre) || null;
        $$('[data-genre]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        syncUrl();
        draw();
      }));
      $$('[data-status]', root).forEach(b => b.addEventListener('click', () => {
        state.status = b.dataset.status;
        $$('[data-status]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        syncUrl();
        draw();
      }));
      // keep the chosen chip in view on narrow screens
      $('.chip[aria-pressed="true"]', root)?.scrollIntoView({ block: 'nearest', inline: 'center' });
      draw();
    },
  };
}

/* ───────────────────────── game detail ───────────────────────── */

function viewGame(id) {
  const g = findGame(id);
  if (!g) return viewNotFound();
  const others = CATALOG.gaming.filter(x => x.id !== g.id);
  const platforms = g.platforms.map(p => `<span class="tag">${icon(p === 'Web' ? 'globe' : p === 'Mobile' ? 'phone' : 'clock', 14)}${esc(p)}</span>`).join('');
  return {
    title: `${g.title} · ${BRAND.name}`,
    nav: 'gaming',
    html: `
      <article class="detail" style="--accent:${g.accent}">
        <div class="detail__banner">
          <div class="detail__art">${gameArt(g, 'xMaxYMid')}</div>
          <div class="detail__scrim"></div>
          <div class="container detail__top"><a class="back" href="#/gaming">${icon('arrow-left', 18)}Gaming</a></div>
          <div class="container detail__head">
            <div class="hero__eyebrow">${statusPill(g.status)}</div>
            <h1 class="detail__title">${esc(g.title)}</h1>
            <p class="detail__tag">${esc(g.tagline)}</p>
            <div class="hero__cta">${playButton(g, 'btn--lg')}</div>
          </div>
        </div>
        <div class="container detail__body">
          <div class="detail__main">
            <h2 class="detail__h">About the game</h2>
            <p class="detail__desc">${esc(g.description)}</p>
            ${g.highlights.length ? `
              <h2 class="detail__h">Highlights</h2>
              <ul class="highlights">${g.highlights.map(h => `<li>${icon('sparkle', 18)}<span>${esc(h)}</span></li>`).join('')}</ul>` : ''}
            ${g.educational ? gameCreditsPanel(g) : ''}
            ${isPlayable(g) ? `<p class="detail__note">${icon('external', 16)}Opens on GitHub Pages in a new tab. Your progress saves in that browser.</p>` : ''}
          </div>
          <aside class="detail__side">
            <dl class="facts">
              <div><dt>Status</dt><dd>${statusPill(g.status)}</dd></div>
              ${g.educational ? `<div><dt>Learning</dt><dd>${icon('award', 15)} Classroom Credits</dd></div>` : ''}
              <div><dt>Genre</dt><dd class="tags">${g.genres.map(x => `<a class="tag tag--link" href="#/gaming?genre=${slug(x)}">${esc(x)}</a>`).join('')}</dd></div>
              <div><dt>Platforms</dt><dd class="tags">${platforms}</dd></div>
              <div><dt>Studio</dt><dd>${BRAND.company}</dd></div>
            </dl>
            ${adSlot('rectangle')}
          </aside>
        </div>
      </article>
      ${rail({ id: 'rail-more', title: 'More from Diamond Hands', items: others, render: gameCard, more: '#/gaming' })}`,
    mount: root => mountRails(root),
  };
}

/* ───────────────────────── Diamond Pass ───────────────────────── */

function viewPass(params) {
  const active = Pass.get();
  const plan = Pass.plan();
  const save = yearlySavings();
  const sandbox = PAYMENTS.mode === 'sandbox';

  const memberCard = active ? `
    <div class="member">
      <span class="member__badge">${logoMark(34)}</span>
      <div class="member__copy">
        <h2>You're a Diamond Pass member</h2>
        <p>${plan ? `${plan.name} plan · ${priceLabel(plan)}` : 'Active'}${active.renews ? ` · renews ${new Date(active.renews).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}` : ''}${active.source === 'sandbox' ? ' · test mode' : ''}</p>
      </div>
      ${PAYMENTS.mode === 'live' && PAYMENTS.manageUrl
        ? `<a class="btn btn--glass" href="${esc(PAYMENTS.manageUrl)}" target="_blank" rel="noopener">Manage membership</a>`
        : `<button type="button" class="btn btn--glass" data-cancel>Cancel membership</button>`}
    </div>` : '';

  const planCard = p => `
    <div class="plan${p.best ? ' plan--best' : ''}${plan?.id === p.id ? ' plan--current' : ''}">
      ${p.best && save > 0 ? `<span class="plan__flag">Save ${save}%</span>` : ''}
      <h3 class="plan__name">${p.name}</h3>
      <p class="plan__price"><b>${priceLabel(p).split('/')[0]}</b><span>/${p.interval}</span></p>
      <p class="plan__note">${p.months > 1 ? `Just ${perMonth(p)}/mo, billed yearly.` : 'Billed monthly.'} Cancel anytime.</p>
      ${plan?.id === p.id
        ? `<span class="btn btn--disabled btn--block">${icon('check', 18)}Current plan</span>`
        : `<button type="button" class="btn ${p.best ? 'btn--prism' : 'btn--primary'} btn--block" data-subscribe="${p.id}" ${Pass.canBuy() ? '' : 'disabled'}>${active ? 'Switch to' : 'Get'} ${p.name}</button>`}
    </div>`;

  return {
    title: `Diamond Pass · ${BRAND.name}`,
    nav: 'pass',
    html: `
      <section class="pass-hero">
        <div class="pass-hero__glow" aria-hidden="true"></div>
        <div class="container pass-hero__inner">
          <span class="pass-hero__gem">${logoMark(64)}</span>
          <h1>Diamond Pass</h1>
          <p>Go ad-free across all of Diamond Hub: gaming, movies, shows, education and music.</p>
        </div>
      </section>
      <div class="container pass-body">
        ${memberCard}
        <div class="plans">
          <div class="plan plan--free">
            <h3 class="plan__name">Free</h3>
            <p class="plan__price"><b>$0</b></p>
            <p class="plan__note">Everything on Diamond Hub, supported by ads.</p>
            <span class="btn btn--disabled btn--block">${active ? 'Included' : 'Your current plan'}</span>
          </div>
          ${PLANS.map(planCard).join('')}
        </div>
        ${sandbox ? `<p class="pass-note">${icon('info', 16)}Test mode: subscribing turns the Pass on in this browser and charges nothing.</p>` : ''}
        ${PAYMENTS.mode === 'disabled' ? `<p class="pass-note">${icon('clock', 16)}Memberships open soon.</p>` : ''}

        <section class="section perks" aria-labelledby="perks-h">
          <h2 class="section__title" id="perks-h">What you get</h2>
          <ul class="perk-list">${PERKS.map(([ic, t]) => `<li><span>${icon(ic, 22)}</span>${esc(t)}</li>`).join('')}</ul>
        </section>

        <section class="section faq" id="faq" aria-labelledby="faq-h">
          <h2 class="section__title" id="faq-h">Questions</h2>
          <details><summary>What does Diamond Pass remove?</summary><p>Every ad slot on Diamond Hub: banners, in-feed ads and sidebar ads on every page and in every category. It also unlocks Ask Agent Diamond Hands, the AI tutor in Education.</p></details>
          <details><summary>Does it remove ads inside the games?</summary><p>Diamond Pass covers Diamond Hub itself. Games open on their own sites, and some show their own ads. Ad-free play inside each game will come as games link up with your Diamond Hub membership.</p></details>
          <details><summary>Can I cancel?</summary><p>Yes, anytime. You keep the Pass until the end of the period you paid for.</p></details>
          <details><summary>Is everything still free without the Pass?</summary><p>Yes. The free plan includes everything on Diamond Hub, with ads.</p></details>
        </section>
      </div>`,
    mount: root => {
      $$('[data-subscribe]', root).forEach(b => b.addEventListener('click', () => openCheckout(b.dataset.subscribe)));
      $('[data-cancel]', root)?.addEventListener('click', confirmCancel);
      if (location.hash.endsWith('#faq')) $('#faq', root)?.scrollIntoView();
    },
  };
}

function openCheckout(planId) {
  const plan = findPlan(planId);
  if (!plan) return;
  const dlg = $('#sheet');
  const sandbox = PAYMENTS.mode === 'sandbox';
  dlg.innerHTML = `
    <form method="dialog" class="sheet">
      <button class="sheet__close" value="cancel" aria-label="Close">${icon('x', 20)}</button>
      <span class="sheet__gem">${logoMark(44)}</span>
      <h2 class="sheet__title">Diamond Pass · ${plan.name}</h2>
      <p class="sheet__price"><b>${priceLabel(plan)}</b>${plan.months > 1 ? ` · ${perMonth(plan)}/mo` : ''}</p>
      <ul class="sheet__perks">${PERKS.map(([ic, t]) => `<li>${icon(ic, 18)}${esc(t)}</li>`).join('')}</ul>
      ${sandbox ? `<p class="sheet__test">${icon('info', 16)}Test mode: no payment is taken. The Pass turns on in this browser.</p>` : '<p class="sheet__fine">You\'ll finish checkout on Stripe\'s secure payment page.</p>'}
      <button class="btn btn--prism btn--block btn--lg" value="confirm">${sandbox ? 'Start test membership' : 'Continue to payment'}</button>
    </form>`;
  dlg.returnValue = '';
  dlg.showModal();
  dlg.addEventListener('close', function onClose() {
    dlg.removeEventListener('close', onClose);
    if (dlg.returnValue !== 'confirm') return;
    const res = Pass.subscribe(plan.id);
    if (res.redirect) location.href = res.redirect;
    else if (res.ok) toast('Welcome to Diamond Pass. Ads are off across Diamond Hub.');
    else toast(res.message || 'Something went wrong.');
  });
}

function confirmCancel() {
  const dlg = $('#sheet');
  dlg.innerHTML = `
    <form method="dialog" class="sheet">
      <button class="sheet__close" value="cancel" aria-label="Close">${icon('x', 20)}</button>
      <h2 class="sheet__title">Cancel Diamond Pass?</h2>
      <p class="sheet__fine">Ads will come back across Diamond Hub. You can rejoin anytime.</p>
      <div class="sheet__row">
        <button class="btn btn--glass" value="cancel">Keep my Pass</button>
        <button class="btn btn--danger" value="confirm">Cancel membership</button>
      </div>
    </form>`;
  dlg.returnValue = '';
  dlg.showModal();
  dlg.addEventListener('close', function onClose() {
    dlg.removeEventListener('close', onClose);
    if (dlg.returnValue === 'confirm') {
      Pass.cancel();
      toast('Your Diamond Pass has been cancelled.');
    }
  });
}

/* ───────────────────────── misc ───────────────────────── */

function viewNotFound() {
  return {
    title: `Not found · ${BRAND.name}`,
    nav: '',
    html: `
      <div class="container notfound">
        <span>${logoMark(56)}</span>
        <h1>This page slipped through the Lattice.</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a class="btn btn--primary" href="#/">Back to Diamond Hub</a>
      </div>`,
  };
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 4200);
}

/* ───────────────────────── router ───────────────────────── */

function parseHash() {
  // #/path?query#anchor
  const raw = location.hash.replace(/^#/, '') || '/';
  const [route] = raw.split('#');
  const [path, query = ''] = route.split('?');
  return { path: path.replace(/\/+$/, '') || '/', params: new URLSearchParams(query) };
}

async function resolve(path, params) {
  if (path === '/') return viewHome();
  if (path === '/pass') return viewPass(params);
  if (path === '/education') return viewEducation(params);
  if (path === '/education/requirements') return viewRequirements();
  if (path === '/teachers') return viewTeachers(params);
  if (path === '/classroom/plans') return viewClassroomPlans();
  if (path === '/teach') return viewTeach();
  if (path === '/my-learning') return viewMyLearning();
  let t = path.match(/^\/teachers\/([\w-]+)$/);
  if (t) return viewTeacher(t[1]) || viewNotFound();
  t = path.match(/^\/teachers\/([\w-]+)\/class\/([\w-]+)$/);
  if (t) return viewClass(t[1], t[2]) || viewNotFound();
  let e = path.match(/^\/learn\/([\w-]+)$/);
  if (e) return viewCourse(e[1]) || viewNotFound();
  e = path.match(/^\/learn\/([\w-]+)\/([\w-]+)$/);
  if (e) return (await viewItem(e[1], e[2])) || viewNotFound();
  if (path === '/classroom') return viewClassroom(params);
  if (path === '/classroom/claim') return viewClaim(params);
  if (path === '/classroom/join') return viewJoin(params);
  if (path === '/classroom/import') return viewImport(params);
  let c = path.match(/^\/classroom\/class\/([\w-]+)$/);
  if (c) return viewCreditClass(c[1], params);
  let m = path.match(/^\/game\/([\w-]+)$/);
  if (m) return viewGame(m[1]);
  m = path.match(/^\/([\w-]+)$/);
  if (m && findCategory(m[1])) return viewCategory(m[1], params);
  return viewNotFound();
}

let renderToken = 0;
async function render() {
  const token = ++renderToken;
  cleanup.forEach(fn => fn());
  cleanup = [];
  const sheet = $('#sheet');
  if (sheet.open) sheet.close();
  const { path, params } = parseHash();

  if (path === '/pass' && Pass.handleReturn(params)) {
    history.replaceState(null, '', '#/pass');
    setTimeout(() => toast('Welcome to Diamond Pass. Ads are off across Diamond Hub.'), 50);
  }

  let view;
  try {
    view = await resolve(path, params);
  } catch (err) {
    console.error(err);
    view = viewNotFound();
  }
  if (token !== renderToken) return; // a newer navigation won
  document.title = view.title;
  showTutor(view.nav === 'education');
  main.innerHTML = view.html;
  setActiveNav(view.nav === 'classroom' ? 'education' : view.nav); // Classroom Credits lives under Education
  if (!firstRender) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    main.focus({ preventScroll: true });
  }
  firstRender = false;
  const undo = view.mount?.(main);
  if (typeof undo === 'function') cleanup.push(undo);
  hydrateAds(main);
}

/* ───────────────────────── boot ───────────────────────── */

initClassroom({ toast, render });
renderChrome();
updatePassChrome();
mountTutor();
render();
window.addEventListener('hashchange', render);
document.addEventListener('marketplacechange', () => render()); // teacher marketplace (js/edu/classroom.js)
document.addEventListener('passchange', () => {
  updatePassChrome();
  render();
});
window.addEventListener('storage', e => {
  if (e.key && e.key.startsWith('diamondhub.pass')) location.reload();
  // A learning game on this same site finished a round: refresh the classroom page.
  if (e.key && e.key.startsWith('dhd.classroom') && parseHash().path.startsWith('/classroom') && !$('#sheet').open) render();
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // When a new version takes over, reload once so the page isn't left running the old files.
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
  });
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
}
