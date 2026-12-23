/* Açık kalan sayfa ve masaüstü uygulaması: ekrana geri dönülünce yeni sürüm var mı bakılır, varsa sayfa yenilenir */
(function () {
  'use strict';
  if (!window.fetch || !/^https?:$/.test(location.protocol)) return;
  var ilk = 0, son = Date.now(), ARA = 60000;
  function im() {
    return fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      return r.ok ? Date.parse(r.headers.get('last-modified')) || 0 : 0;
    }).catch(function () { return 0; });
  }
  /* yazı yazılırken ya da bir pencere açıkken yenilenmez */
  function mesgul() {
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.value) return true;
    return !!document.querySelector('dialog[open]');
  }
  function bak() {
    if (document.visibilityState !== 'visible' || Date.now() - son < ARA) return;
    son = Date.now();
    im().then(function (y) {
      if (!y || !ilk || y - ilk < ARA) return;          /* sunucular arasındaki birkaç saniyelik fark sayılmaz */
      if (mesgul()) { son = 0; return; }
      try { if (sessionStorage.getItem('mk-yeni') === y + location.pathname) return; sessionStorage.setItem('mk-yeni', y + location.pathname); } catch (e) { return; }  /* aynı sürüm için bir kez */
      location.reload();
    });
  }
  ilk = Date.parse(document.lastModified) || 0;
  document.addEventListener('visibilitychange', bak);
  window.addEventListener('focus', bak);
  setInterval(bak, 5 * ARA);
})();
