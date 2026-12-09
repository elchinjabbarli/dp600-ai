// DP-600 AI Asistan service worker - 2026.12.09 v10
// v10: (index.html v10 ile birlikte) sayfa ACILISINDA motor otomatik
//      baslatma kaldirildi — iPhone bellek limitini asan otomatik WebGPU
//      yuklemesi sekmeyi kapatıyordu. Motor artik SADECE dugmeyle baslar
//      + ucus kayitcisi (kara kutu) cokme anini raporlar. SW
//      controllerchange reload'u indirme sirasinda devre disi.
var CACHE = 'dp600ai-2026.12.09-v10';
var BASE = new URL('./', self.location.href);
var ASSETS = ['', 'index.html', 'bank.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png']
  .map(function (p) { return new URL(p, BASE).href; });
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function isAppShell(u) {
  // ana sayfa ve index.html - bunlar her zaman agdan taze cekilir
  return u.pathname.replace(/\/+$/, '') === BASE.pathname.replace(/\/+$/, '') ||
    u.pathname === new URL('index.html', BASE).pathname;
}
function cachePut(req, res) {
  try {
    if (res && res.status === 200) {
      var cp = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, cp); });
    }
  } catch (err) {}
}
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u;
  try { u = new URL(e.request.url); } catch (err) { return; }
  if (u.origin !== self.location.origin) return;

  // 1) App shell (ana sayfa / index.html): NETWORK-FIRST
  if (isAppShell(u) || e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(function (res) {
        cachePut(e.request, res);
        return res;
      }).catch(function () {
        return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match(new URL('index.html', BASE).href);
        });
      })
    );
    return;
  }

  // 2) Diger dosyalar (ikon, manifest, bank.json, vendor wasm/core): CACHE-FIRST
  //    vendor/ altindaki buyuk wasm dosyalari ilk istekte cache'e yazilir —
  //    sonraki acilislarda internetsiz erisilir.
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        cachePut(e.request, res);
        return res;
      }).catch(function () {
        return caches.match(new URL('index.html', BASE).href);
      });
    })
  );
});
