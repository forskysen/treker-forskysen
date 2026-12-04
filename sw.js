/* Офлайн-режим. При выходе новой версии увеличьте число в CACHE. */
const CACHE = 'habits-v5';
const CDN = ['cdnjs.cloudflare.com'];
const APP_FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'css/styles.css',
  'js/gsap-fallback.js', 'js/config.js', 'js/state.js', 'js/schedule.js', 'js/ideas.js',
  'js/render.js', 'js/views.js', 'js/settings.js', 'js/sheet.js', 'js/animations.js',
  'js/events.js', 'js/timer.js', 'js/keyboard.js', 'js/main.js',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CDN.includes(url.hostname)) return;           // чужие адреса не трогаем

  if (req.mode === 'navigate') {                              // страница: сначала сеть, офлайн из кэша
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.origin + url.pathname, copy)); }
        return res;
      }).catch(() => caches.match(url.origin + url.pathname).then(hit => hit || caches.match('./') || caches.match('index.html')))
    );
    return;
  }

  e.respondWith(                                              // файлы: из кэша и тихое обновление
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
