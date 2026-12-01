// Diamond Hub service worker: makes the hub installable and lets it open offline.
// Bump VERSION whenever you deploy so visitors pick up the new files.
const VERSION = 'diamond-hub-v5';

const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'css/education.css',
  'css/market.css',
  'js/app.js',
  'js/data.js',
  'js/art.js',
  'js/icons.js',
  'js/ads.js',
  'js/pass.js',
  'js/edu/catalog.js',
  'js/edu/views.js',
  'js/edu/progress.js',
  'js/edu/voice.js',
  'js/edu/tutor.js',
  'js/edu/author.js',
  'js/edu/teachers.js',
  'js/edu/classroom.js',
  'js/edu/market.js',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
];

self.addEventListener('install', event => {
  // cache: 'reload' skips the browser's HTTP cache, so a new version never stores old files.
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  // Only handle this site's own files. Ads, fonts, the games and the AI tutor go straight to the network.
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/api/')) return;

  // Pages: network first so a new deploy shows up right away; fall back to the cached shell offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put('index.html', copy));
          return res;
        })
        .catch(() => caches.match('index.html')),
    );
    return;
  }

  // Everything else: network first (always the latest version), cached copy only when offline.
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request)),
  );
});
