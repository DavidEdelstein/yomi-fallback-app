/* Yomi Fallback service worker — caches ONLY the app shell so the installed
   app opens offline. Post generation is always live: cross-origin requests
   (Sefaria, Hebcal, audio hosts) are never intercepted or cached, so text
   can never go stale. CACHE_VERSION is stamped by build_app.py from the
   index.html build hash; every app push therefore updates installed copies. */
const CACHE_VERSION = 'yomi-fallback-d0892dd1ff28';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => Promise.allSettled(APP_SHELL.map((u) => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // Same-origin GET only. Everything else (Sefaria/Hebcal text fetches,
  // audio links) goes straight to the network, uncached.
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname;
  const isShell = APP_SHELL.some((u) => path.endsWith(u.replace('./', '/')) || path.endsWith('/'));
  if (!isShell && event.request.mode !== 'navigate') return;
  if (event.request.mode === 'navigate' || path.endsWith('/') || path.endsWith('/index.html')) {
    // Network-first for the page itself: online opens always get the latest
    // push; the cache is only the offline fallback.
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Shell assets (manifest/icons): cache-first, refreshed on version change.
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || fetch(event.request))
  );
});
