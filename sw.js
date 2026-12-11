// Offline support. The app's own files load fresh from the internet when possible
// (so updates show up right away) and fall back to the saved copy when offline.
// Online lookups (Open Food Facts, TikTok) are not touched.
const CACHE = 'macros-v8';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/icons.js', './js/foods-db.js', './js/foods-db-more.js', './js/foods-db-extra.js', './js/foods-db-israel.js',
  './js/parser.js', './js/app.js', './vendor/zxing.min.js',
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
  // shared links arrive as ./?text=...; they all use the same app page
  const key = url.pathname.endsWith('/') ? new Request(url.origin + url.pathname) : e.request;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // network first, but don't wait more than 3 seconds on a bad connection
      const res = await Promise.race([
        fetch(e.request, { cache: 'no-cache' }),
        new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 3000)),
      ]);
      if (res.ok) cache.put(key, res.clone());
      return res;
    } catch (err) {
      const cached = await cache.match(key);
      return cached || fetch(e.request);
    }
  })());
});
