// Offline support: the app's own files come from cache and update in the background.
// Online lookups (Open Food Facts, TikTok) always go straight to the network.
const CACHE = 'macros-v5';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/foods-db.js', './js/foods-db-more.js', './js/foods-db-extra.js', './js/parser.js', './js/app.js', './vendor/zxing.min.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // shared links arrive as ./?text=...; serve the cached app shell for them
  const key = url.pathname.endsWith('/') ? new Request(url.origin + url.pathname) : e.request;
  e.respondWith(
    caches.match(key).then(cached => {
      const network = fetch(e.request)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
