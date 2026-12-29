// Mikafon: yalnızca kurulabilirlik için. Önbellek kullanmaz; her istek ağdan gelir,
// böylece fiyat güncellemeleri eski sürümde kalmaz.
// Yalnızca "internet yok" sayfası cihazda durur; ürünler ve fiyatlar saklanmaz.
var YOK = 'mikafon-cevrimdisi-1';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(YOK).then(function (c) { return c.add(new Request('cevrimdisi.html', { cache: 'reload' })); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// Sayfalar ve föyler her açılışta sunucuya sorulur; değişmediyse yeniden indirilmez, değiştiyse yenisi gelir.
self.addEventListener('fetch', function (e) {
  if (e.request.method === 'GET' && e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(function () { return fetch(e.request); }).catch(function () { return caches.match('cevrimdisi.html').then(function (r) { return r || Response.error(); }); }));
    return;
  }
  // videolar parça parça istenir; tarayıcı kendisi alsın
  if (/\.(mp4|webm)$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(fetch(e.request));
});
