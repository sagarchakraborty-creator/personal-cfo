// Personal CFO service worker. Bump VERSION whenever the app files change, so phones pick up the new copy.
const VERSION = '2026-12-07.44';
const CACHE = 'personal-cfo-' + VERSION;
const PRECACHE = ['./', './index.html', './alerts.js', './cat.js', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png'];

// A new version takes over at once (no banner to tap); the page reloads itself when it does.
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('personal-cfo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // The encrypted figures: always try the network first, fall back to the last copy for offline use.
  if (url.pathname.endsWith('/data.enc.json')) {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./data.enc.json', copy)); return r; })
      .catch(() => caches.match('./data.enc.json')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
