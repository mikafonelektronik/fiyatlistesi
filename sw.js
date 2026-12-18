// Mikafon: yalnızca kurulabilirlik için. Önbellek kullanmaz; her istek ağdan gelir,
// böylece fiyat güncellemeleri eski sürümde kalmaz.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
