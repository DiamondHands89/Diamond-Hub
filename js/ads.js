// Ad slots. Members with an active Diamond Pass never see a slot, and the ad network's script is
// never loaded for them.
//
// PROVIDERS (ADS.provider)
//   'house'   Default. Slots show Diamond Hands promos (Diamond Pass and the games) so the layout,
//             sizes and "Advertisement" labels are in place before an ad network is approved.
//   'adsense' Google AdSense. Set ADS.adsense.client to your publisher id (ca-pub-…) and create one
//             ad unit per slot kind in AdSense, then paste the unit ids into ADS.adsense.slots.
//             AdSense also needs an ads.txt file at the root of your domain and a privacy policy page.

import { Pass, PLANS, perMonth } from './pass.js';
import { CATALOG } from './data.js';
import { gameArt } from './art.js';
import { icon } from './icons.js';

export const ADS = {
  provider: 'house',
  adsense: {
    client: '',
    slots: { leaderboard: '', rectangle: '', infeed: '' },
  },
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Markup for an empty slot; hydrateAds() fills it after it is on the page.
export function adSlot(kind) {
  if (Pass.active()) return '';
  return `<aside class="ad ad--${kind}" data-ad="${kind}" aria-label="Advertisement"><span class="ad__label">Advertisement</span><div class="ad__body"></div></aside>`;
}

let houseTurn = 0;
function houseCreatives() {
  const yearly = PLANS.find(p => p.id === 'yearly');
  const playable = CATALOG.gaming.filter(g => g.status === 'playable' && g.url);
  return [
    { pass: true, title: 'Go ad-free with Diamond Pass', text: yearly ? `No ads across Diamond Hub, from ${perMonth(yearly)}/mo billed yearly.` : 'No ads across Diamond Hub.', cta: 'See plans', href: '#/pass' },
    ...playable.map(g => ({ game: g, title: g.title, text: g.tagline, cta: 'Play free', href: g.url, external: true })),
  ];
}

function renderHouse(el, kind) {
  const list = houseCreatives();
  const c = list[houseTurn++ % list.length];
  const target = c.external ? ' target="_blank" rel="noopener"' : '';
  const art = c.game ? gameArt(c.game) : '';
  el.querySelector('.ad__body').innerHTML = `
    <a class="house house--${kind}${c.pass ? ' house--pass' : ''}" href="${esc(c.href)}"${target}>
      <span class="house__art">${art}</span>
      <span class="house__copy">
        <strong>${esc(c.title)}</strong>
        <span>${esc(c.text)}</span>
      </span>
      <span class="house__cta">${esc(c.cta)} ${icon(c.external ? 'external' : 'chevron-right', 16)}</span>
    </a>`;
}

let adsenseLoaded = false;
function loadAdsense() {
  if (adsenseLoaded) return;
  adsenseLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADS.adsense.client)}`;
  document.head.appendChild(s);
}

function renderAdsense(el, kind) {
  const slot = ADS.adsense.slots[kind];
  if (!ADS.adsense.client || !slot) return renderHouse(el, kind);
  loadAdsense();
  const format = kind === 'infeed' ? 'fluid' : 'auto';
  el.querySelector('.ad__body').innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${esc(ADS.adsense.client)}" data-ad-slot="${esc(slot)}" data-ad-format="${format}" data-full-width-responsive="true"></ins>`;
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    /* ad blocked or not ready; the slot stays empty */
  }
}

export function hydrateAds(root = document) {
  if (Pass.active()) {
    root.querySelectorAll('[data-ad]').forEach(el => el.remove());
    return;
  }
  root.querySelectorAll('[data-ad]:not([data-ad-ready])').forEach(el => {
    el.dataset.adReady = '1';
    const kind = el.dataset.ad;
    if (ADS.provider === 'adsense') renderAdsense(el, kind);
    else renderHouse(el, kind);
  });
}
