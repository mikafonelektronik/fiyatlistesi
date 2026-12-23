// Mikafon: yalnızca kurulabilirlik için. Önbellek kullanmaz; her istek ağdan gelir,
// böylece fiyat güncellemeleri eski sürümde kalmaz.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// Sayfalar ve föyler her açılışta sunucuya sorulur; değişmediyse yeniden indirilmez, değiştiyse yenisi gelir.
self.addEventListener('fetch', function (e) {
  if (e.request.method === 'GET' && e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(function () { return fetch(e.request); }));
    return;
  }
  e.respondWith(fetch(e.request));
});
