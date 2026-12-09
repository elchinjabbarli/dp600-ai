// DP-600 AI Asistan service worker - 2026.12.09 v3 (Gemini Vision, AI-first)
var CACHE = 'dp600ai-2026.12.09-v3';
var BASE = new URL('./', self.location.href);
var ASSETS = ['', 'index.html', 'bank.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png']
  .map(function (p) { return new URL(p, BASE).href; });
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  try { if (new URL(e.request.url).origin !== self.location.origin) return; } catch (err) { return; }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        try {
          if (res && res.status === 200) {
            var u = new URL(e.request.url);
            if (u.origin === self.location.origin || res.type === 'basic' || res.type === 'opaque') {
              var cp = res.clone();
              caches.open(CACHE).then(function (c) { c.put(e.request, cp); });
            }
          }
        } catch (err) {}
        return res;
      }).catch(function () {
        return caches.match(new URL('index.html', BASE).href);
      });
    })
  );
});
