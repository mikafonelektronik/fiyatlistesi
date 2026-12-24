/* WhatsApp penceresi: ürünün durum görselini (1080×1920) tarayıcıda çizer, paylaşır ya da indirir.
   Yerleşimi gizli bir şablonda tarayıcı hesaplar, sonra aynı yerlere tuvale çizilir. */
(function(){
  'use strict';
  var W = 1080, H = 1920, SUR = '?v=20261223e';
  var bellek = {}, dlg, acik = null, dosya = null, sira = 0, fiyatli = true, hazir = null, SIM = null, LOGO = null;

  /* ---------- ürün bilgisi ---------- */
  function urun(stok, model){
    var g = (window.CATALOG && window.CATALOG.groups) || [], ilk = null;
    for (var i = 0; i < g.length; i++) for (var j = 0; j < g[i].items.length; j++) {
      var p = g[i].items[j];
      if (String(p.s) === stok) { if (duz(p.m) === model) return p; ilk = ilk || p; }
      else if (!stok && duz(p.m) === model) return p;
    }
    return ilk;
  }
  function duz(s){ return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function ek(p){
    var a = duz(duz(p.a).replace(/\s*\(\/?\s*\d{7,9}\)/g, '')), o = [], n;
    if (!a) return o;
    n = a.match(/\bNot:\s*(.*)$/);
    if (n) a = a.slice(0, n.index).trim().replace(/[;,.]$/, '');
    if (a) {
      if (/^Renk:/i.test(a)) {
        if (/ Renk:/.test(a)) a = a.split(/\s*(?:\S+\s+)?Renk:\s*/).filter(function(v, i, d){ return v && d.indexOf(v) === i; }).join(', ');
        else a = a.replace(/^Renk:\s*/i, '');
        o.push(['Renk', a]);
      } else o.push(['Aksesuar', a.replace(/^Aksesuar:\s*/i, '')]);
    }
    if (n) o.push(['Not', n[1]]);
    return o;
  }
  function kacis(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /* öne çıkan üç bilgi bu sıradan seçilir */
  var ONCE = ['Güç','Ses seviyesi','Koruma','Sürücü','Empedans','Bobin empedansı','100V hat','Kanal','Bölge','Yük kapasitesi','Kasa','Çap','Uzunluk','Ağırlık','Frekans'];
  function veri(p){
    var T = p.sp.slice(1).map(function(t){ t = duz(t); var i = t.indexOf(': '); return i < 0 ? ['Özellik', t] : [t.slice(0, i), t.slice(i + 2)]; }).concat(ek(p)), S = [];
    ONCE.forEach(function(k){ T.forEach(function(t){ if (t[0] === k && t[1].length <= 11) S.push(t); }); }); S = S.slice(0, 3);
    if (S.length < 3) S = S.concat(T.filter(function(t){ return S.indexOf(t) < 0 && /\d/.test(t[1]) && t[1].length <= 9 && ['Özellik','Renk','Not'].indexOf(t[0]) < 0; }).slice(0, 3 - S.length));
    if (S.length < 2) S = T.filter(function(t){ return /\d/.test(t[1]) && t[1].length <= 17 && t[0] !== 'Özellik'; }).slice(0, 2);
    if (S.length < 2) S = [];
    var Q = T.filter(function(t){ return S.indexOf(t) < 0; });
    /* bir iki kısa bilgisi olan ürünlerde bilgiler çerçeveye girer */
    if (!S.length && Q.length && Q.length < 4 && Q.every(function(x){ return x[1].length < 20; }) && Q.reduce(function(m, x){ return m + Math.max(x[1].length, x[0].length * .6); }, 0) < 44) { S = Q; Q = []; }
    return {S: S, Q: Q, a: duz(p.sp[0]), m: duz(p.m), b: duz(p.b), c: duz(p.c)};
  }
  function fiyatVar(p){ return /\d/.test(p.p); }
  function simge(k, d, tip){
    var i = SIM.b[k] || 'list-checks';
    SIM.k.some(function(r){ if (new RegExp(r[0]).test(k) && (!r[1] || new RegExp(r[1]).test(d)) && (!r[2] || new RegExp(r[2]).test(tip))) { i = r[3]; return true; } });
    return '<span class="im" data-s="' + i + '"></span>';
  }
  function birim(t){ var m = /^([\d.,×\/+"\-–° ]*\d["°]?)(\s*)([^\d]+)$/.exec(t); return m && !/^[Ω"°]$/.test(m[3].trim()) ? kacis(m[1]) + (m[2] ? ' ' : '') + '<i>' + kacis(m[3]) + '</i>' : kacis(t); }

  /* ---------- görseller ---------- */
  function yukle(src){
    return new Promise(function(ok, no){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ no(new Error('görsel')); }; i.src = src; });
  }
  function foto(src){                       /* beyaz kenarı kırp, açık renkli ürünü belirginleştir */
    return yukle(src).then(function(im){
      var c = document.createElement('canvas'), x = c.getContext('2d', {willReadFrequently: true});
      c.width = im.naturalWidth; c.height = im.naturalHeight;
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0);
      var d = x.getImageData(0, 0, c.width, c.height), a = d.data, X0 = 1e9, Y0 = 1e9, X1 = -1, Y1 = -1, t = 0, n = 0, i, k, m, q, px, py;
      for (i = 0; i < a.length; i += 4) {
        m = Math.min(a[i], a[i+1], a[i+2]);
        if (m >= 249) a[i] = a[i+1] = a[i+2] = 255;
        else { n++; t += (a[i] + a[i+1] + a[i+2]) / 3;
          if (m < 244) { q = i / 4; px = q % c.width; py = q / c.width | 0; if (px < X0) X0 = px; if (px > X1) X1 = px; if (py < Y0) Y0 = py; if (py > Y1) Y1 = py; } }
      }
      if (X1 < 0) return {c: c, x: 0, y: 0, w: c.width, h: c.height};
      var ort = t / n, g = ort > 200 ? 2.1 : ort > 170 ? 1.4 : 1;
      if (g > 1) { var tb = []; for (i = 0; i < 256; i++) tb[i] = Math.round(255 * Math.pow(i / 255, g)); for (i = 0; i < a.length; i += 4) for (k = 0; k < 3; k++) a[i+k] = tb[a[i+k]]; }
      x.putImageData(d, 0, 0);
      return {c: c, x: X0, y: Y0, w: X1 - X0 + 1, h: Y1 - Y0 + 1};
    });
  }

  /* ---------- şablon ---------- */
  var CSS = ":host{all:initial}.c,.c *{box-sizing:border-box;margin:0;padding:0}.c{position:relative;width:1080px;height:1920px;font-family:\"Mikafon Durum\",Poppins,Arial,sans-serif;font-weight:400;font-size:32px;line-height:normal;color:#0b2140;background:#fff;overflow:hidden;display:flex;flex-direction:column;-webkit-text-size-adjust:none;text-size-adjust:none;font-variant-ligatures:none;text-rendering:geometricPrecision}.c>*{flex:none}.c b,.c h1{font-weight:600}.c i{font-style:normal}.us{height:396px;position:relative;overflow:hidden;padding:104px 65px 0;color:#fff}.lg{width:268px;height:47px}.mr{display:block;margin-top:34px;color:#9fdcff;letter-spacing:.035em;white-space:nowrap;font-size:var(--wd-b);line-height:60px}h1{margin:-10px 0 0 -6px!important;font-size:var(--wd-m);line-height:143px;letter-spacing:-.04em;white-space:nowrap}.bn{height:92px;padding:0 65px!important;display:flex;align-items:center;color:#0b2d63}.bn.iki_{height:118px}.ac{font-size:38px;line-height:1.28;white-space:nowrap;color:#0a4cc6;font-weight:600}.tekm h1{margin-top:46px!important}.c .f{flex:1 1 0;min-height:0}.s3{margin:0 65px 10px!important;border:2px solid;border-radius:16px;padding:calc(16px*var(--wd-g2)) 26px calc(14px*var(--wd-g2))!important;display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;align-items:center;gap:0 26px}.s3.iki{grid-template-columns:repeat(2,auto)}.s3.tek{grid-template-columns:auto;justify-content:center}.s3.son{margin-bottom:34px!important}.s3 div{display:flex;align-items:center;justify-content:center;gap:calc(16px*var(--wd-g));min-width:max-content}.s3 b{display:block;font-size:var(--wd-r);line-height:1.12;letter-spacing:-.035em;white-space:nowrap;color:#0a4cc6}.s3 b i{font-weight:500;font-size:max(.5em,27px);letter-spacing:-.01em;margin-left:.08em}.s3 small{display:block;line-height:1.3;font-size:var(--wd-k);white-space:nowrap;color:#5a6b82}.im{width:1.24em;height:1.24em;display:block;flex:none}.s3 .im{font-size:calc(50px*var(--wd-g))}.oz{margin:0 65px 18px!important;font-size:var(--wd-z)}.oz div{display:grid;grid-template-columns:calc(1.24em*var(--wd-oi) + 19px) auto 1fr;align-items:center;border-top:2px solid #d9e3ed;padding:var(--wd-sp) 0!important}.s3+.oz div:first-child{border-top:0}.oz.yk div:first-child{border-top:4px solid #0a4cc6}.oz .im{font-size:calc(1em*var(--wd-oi))}.oz small{display:block;font-size:.86em;line-height:1.3;color:#5a6b82;padding-right:30px;white-space:nowrap}.oz b{display:block;font-weight:500;line-height:1.3;text-align:right;overflow-wrap:break-word;text-wrap:pretty}.al{height:236px;padding:46px 65px 0!important;display:flex;justify-content:space-between}.sk{color:#0b2d63}.sk small{display:block;font-size:30px;line-height:40px}.sk b{display:block;font-size:45px;line-height:58px}.pr{height:112px;white-space:nowrap;display:flex;align-items:baseline;gap:22px;color:#fff}.pr b{font-size:104px;line-height:112px;letter-spacing:-.04em}.pr i{font-weight:600;font-size:45px;color:#a8dbfb}.pr.yo b{font-size:56px;letter-spacing:-.02em}.al.fz{height:200px;padding-top:26px!important}.fz .sk b{color:#d5e7fb;font-size:38px;line-height:88px;font-weight:500}.fz .pr{height:88px}.fz .pr b{font-size:60px;line-height:88px;letter-spacing:-.01em}";
  function sablon(p, d, fiyat){
    var on = '', n = d.S.length, tek = /^M[İI]KAFON$/.test(d.b);
    return '<div class="us' + (tek ? ' tekm' : '') + '"><div class="lg"></div>' + (tek ? '' : '<b class="mr">' + kacis(d.b) + '</b>') + '<h1>' + kacis(d.m) + '</h1></div><div class="bn"><div class="ac">' + kacis(d.a) + '</div></div><div class="f"></div>'
      + (n ? '<div class="s3' + (n === 2 ? ' iki' : n === 1 ? ' tek' : '') + (d.Q.length ? '' : ' son') + '">' + d.S.map(function(q){ return '<div>' + simge(q[0], q[1], d.c) + '<p><b>' + birim(q[1]) + '</b><small><span>' + kacis(q[0]) + '</span></small></p></div>'; }).join('') + '</div>' : '')
      + (d.Q.length ? '<div class="oz' + (n ? '' : ' yk') + '">' + d.Q.map(function(q){ var ay = q[0] === on; on = q[0]; return '<div>' + (ay ? '<i></i><small></small>' : simge(q[0], q[1], d.c) + '<small>' + kacis(q[0]) + '</small>') + '<b>' + kacis(q[1]).replace(/W RMS/g, 'W\u00a0RMS') + '</b></div>'; }).join('') + '</div>' : '')
      + (fiyat ? '<div class="al"><div class="sk"><small>Stok kodu</small><b>' + kacis(p.s) + '</b></div>' + (fiyatVar(p) ? '<div class="pr"><b>' + kacis(p.p) + '</b><i>' + kacis(p.u) + '</i></div>' : '<div class="pr yo"><b>' + kacis(duz(p.n) || 'Fiyat sorunuz') + '</b></div>') + '</div>'
               : '<div class="al fz"><div class="sk"><b>Stok kodu</b></div><div class="pr"><b>' + kacis(p.s) + '</b></div></div>');
  }
  function gen(x){ var r = document.createRange(); r.selectNodeContents(x); return r.getBoundingClientRect().width; }
  function hepsi(c, s){ return [].slice.call(c.querySelectorAll(s)); }
  /* yazı boyları ürüne göre ayarlanır; dönüş: fotoğrafın yeri ve boyu */
  function yerles(c, ft, tip){
    var $ = function(s){ return c.querySelector(s); }, ver = function(k, x){ c.style.setProperty(k, x); };
    var h1 = $('h1'), mr = $('.mr'), ac = $('.ac'), s3 = $('.s3'), f = $('.f'), n = mr ? 134 : 150, b = 54, a = 38, r = 68, k = 30, z = 38, sp = .4, g = 1;
    ver('--wd-g', 1); ver('--wd-g2', 1); ver('--wd-oi', 1); ver('--wd-r', r + 'px'); ver('--wd-k', k + 'px'); ver('--wd-z', z + 'px'); ver('--wd-sp', sp + 'em');
    ver('--wd-m', n + 'px'); while (gen(h1) > 640 && n > 54) { n -= 2; ver('--wd-m', n + 'px'); }
    ver('--wd-b', b + 'px'); while (mr && gen(mr) > 560 && b > 34) { b--; ver('--wd-b', b + 'px'); }
    while (gen(ac) > 950 && a > 29) { a--; ac.style.fontSize = a + 'px'; }
    if (gen(ac) > 950) { ac.style.cssText = 'white-space:normal;text-wrap:balance;font-size:34px'; $('.bn').className = 'bn iki_'; }
    function tas(){ if (!s3) return false; var l = s3.lastElementChild; return l.offsetLeft - s3.offsetLeft + l.offsetWidth > s3.offsetWidth - 27; }
    function yuk(){ return f.offsetHeight - 52; }
    function sar(){ return hepsi(c, '.oz b').some(function(x){ return x.offsetHeight > parseFloat(getComputedStyle(x).fontSize) * 2; }); }
    function liste(){ ver('--wd-z', z + 'px'); ver('--wd-sp', sp + 'em'); }
    while (tas() && r > 30) { r--; ver('--wd-r', r + 'px'); }
    while (tas() && k > 21) { k--; ver('--wd-k', k + 'px'); }
    while (yuk() < 600 && sp > .24) { sp -= .02; liste(); }
    while (yuk() < 540 && z > 33) { z--; liste(); }
    while (yuk() < 340 && z > 27) { z--; if (sp > .16) sp -= .02; liste(); }
    var z0 = z; while (sar() && z > Math.min(z0, 30) - 1 && z > 27) { z--; liste(); }
    if (sar()) { z = z0; liste(); }
    /* bilgisi az olan ürünlerde yazılar ve simgeler büyür */
    var s1 = sar();
    function don(){ ver('--wd-g', g); ver('--wd-g2', g * g); ver('--wd-r', r * g + 'px'); ver('--wd-k', k * Math.min(g, 1.4) + 'px'); ver('--wd-z', z * Math.min(g, 1.35) + 'px'); ver('--wd-sp', sp * g + 'em'); ver('--wd-oi', 1 + (g - 1) * .35); }
    while (yuk() > 640 && g < 1.42) { g += .04; don(); if (tas() || yuk() < 600 || (!s1 && sar())) { g -= .04; don(); break; } }
    /* fotoğraf ölçüsü ortak: kablo ve konnektörler küçük, diğerleri göze aynı büyüklükte */
    var kb = /Konnekt|Kablolar$|Stage/.test(tip), o = Math.min(950 / ft.w, yuk() / ft.h, (kb ? 621 : 828) / ft.w, (kb ? 448.5 : 632.5) / ft.h, Math.sqrt((kb ? 165312.5 : 297562.5) / (ft.w * ft.h)), 2.4);
    return {w: ft.w * o, h: ft.h * o};
  }

  /* ---------- çizim ---------- */
  function kure(c){
    c.save(); c.beginPath(); c.rect(700, 0, 380, 396); c.clip();
    var X = 1030, Y = 205, R = 300, t = c.createRadialGradient(X - R + .6 * 2 * R, Y - R + .35 * 2 * R, 0, X - R + .6 * 2 * R, Y - R + .35 * 2 * R, .7 * 2 * R), u = Math.PI / 180, e = -18 * u, q = 24 * u;
    t.addColorStop(0, '#2f8df0'); t.addColorStop(1, '#0a4cc6'); c.fillStyle = t; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); c.fillStyle = '#7fd3f7';
    for (var la = -84; la < 85; la += 8) {
      var n = Math.max(1, Math.round(45 * Math.cos(la * u)));
      for (var j = 0; j < n; j++) {
        var a = la * u, b = 2 * Math.PI * j / n + (((Math.floor(la / 8) % 2) + 2) % 2) * Math.PI / n, x = Math.cos(a) * Math.sin(b), y = Math.sin(a), z = Math.cos(a) * Math.cos(b), y1 = y * Math.cos(e) - z * Math.sin(e);
        z = y * Math.sin(e) + z * Math.cos(e); y = x * Math.sin(q) + y1 * Math.cos(q); x = x * Math.cos(q) - y1 * Math.sin(q);
        if (z < .12) continue;
        c.globalAlpha = Math.min(1, .35 + .65 * Math.max(0, x * .35 - y * .45 + z * .75)); c.beginPath(); c.ellipse(X + R * x, Y + R * y, R * .052 * z, R * .052, Math.atan2(y, x), 0, 7); c.fill();
      }
    }
    c.restore();
  }
  function kutu(c, x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  /* her harf, tarayıcının onu koyduğu yere çizilir: aralıklar bire bir aynı kalır */
  function yazilar(c, el, sol, ust){
    var g = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, r = document.createRange();
    while ((n = g.nextNode())) {
      var s = getComputedStyle(n.parentNode), z = parseFloat(s.fontSize), t = n.data, i = 0, m, k;
      c.font = s.fontWeight + ' ' + z + 'px ' + s.fontFamily; c.fillStyle = s.color;
      while (i < t.length) {
        m = /^(?:[\ud800-\udbff][\udc00-\udfff]|[\s\S])[\u0300-\u036f]*/.exec(t.slice(i))[0];
        if (m.trim()) { r.setStart(n, i); r.setEnd(n, i + m.length); k = r.getClientRects(); k = k[k.length - 1]; if (k) c.fillText(m, k.left - sol, k.top - ust + (k.height - 1.4 * z) / 2 + 1.05 * z); }
        i += m.length;
      }
    }
  }
  function ciz(p, ft, fiyat){
    var d = veri(p), ev = document.createElement('div'), go, el, cv = document.createElement('canvas'), c = cv.getContext('2d');
    ev.setAttribute('aria-hidden', 'true'); ev.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none;contain:strict';
    go = ev.attachShadow ? ev.attachShadow({mode: 'open'}) : ev;
    go.innerHTML = '<style>' + CSS + '</style><div class="c">' + sablon(p, d, fiyat) + '</div>';
    document.body.appendChild(ev); el = go.querySelector('.c');
    cv.width = W; cv.height = H; c.textBaseline = 'alphabetic'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    try {
      var o = yerles(el, ft, d.c), K = el.getBoundingClientRect(), yer = function(x){ var r = x.getBoundingClientRect(); return {x: r.left - K.left, y: r.top - K.top, w: r.width, h: r.height}; }, q, s;
      c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#0a4cc6'; c.fillRect(0, 0, W, 396); kure(c); c.drawImage(LOGO, 65, 104, 268, 47);
      q = yer(el.querySelector('.bn')); c.fillStyle = '#d5e7fb'; c.fillRect(0, q.y, W, q.h);
      q = yer(el.querySelector('.f')); c.drawImage(ft.c, ft.x, ft.y, ft.w, ft.h, (W - o.w) / 2, q.y + (q.h - o.h) / 2, o.w, o.h);
      if ((s = el.querySelector('.s3'))) { q = yer(s); c.lineWidth = 2; kutu(c, q.x, q.y, q.w, q.h, 16); c.fillStyle = '#eaf3fd'; c.fill(); kutu(c, q.x + 1, q.y + 1, q.w - 2, q.h - 2, 15); c.strokeStyle = '#b9d0f1'; c.stroke(); }
      hepsi(el, '.oz div').forEach(function(x){ var t = parseFloat(getComputedStyle(x).borderTopWidth); if (!t) return; q = yer(x); c.fillStyle = t > 3 ? '#0a4cc6' : '#d9e3ed'; c.fillRect(q.x, q.y, q.w, t); });
      q = yer(el.querySelector('.al')); c.fillStyle = '#0a4cc6'; c.fillRect(0, q.y, W, H - q.y); if (fiyat) { c.fillStyle = '#d5e7fb'; c.fillRect(0, q.y, 529, H - q.y); }
      yazilar(c, el, K.left, K.top);
      s = hepsi(el, '.im').map(function(x){ q = yer(x); return '<svg x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" viewBox="0 0 24 24" overflow="visible" stroke-width="' + (x.closest('.s3') ? 1.5 : 1.8) + '">' + SIM.s[x.getAttribute('data-s')] + '</svg>'; }).join('');
      cv.bilgi = {tasan: hepsi(el, '.mr,h1,.ac,.s3 p,.oz b,.oz small,.al b,.al i').filter(function(x){ var r = document.createRange(); r.selectNodeContents(x); r = r.getBoundingClientRect(); return r.width && (r.left - K.left < 56 || r.right - K.left > 1024); }).length, foto: q && o.h, alt: Math.round(yer(el.querySelector('.al')).y + yer(el.querySelector('.al')).h), bos: yer(el.querySelector('.f')).h};
    } finally { ev.remove(); }
    if (!s) return Promise.resolve(cv);
    return yukle('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" stroke="#0a4cc6" stroke-linecap="round" stroke-linejoin="round">' + s + '</svg>')).then(function(i){ c.drawImage(i, 0, 0, W, H); return cv; });
  }

  function hazirlik(){                      /* yazı tipi, logo ve simgeler ilk açılışta bir kez iner */
    if (hazir) return hazir;
    hazir = Promise.all([
      Promise.all([['400', 'Poppins-Regular'], ['500', 'Durum-Medium'], ['600', 'Durum-SemiBold']].map(function(x){ var y = new FontFace('Mikafon Durum', 'url(fonts/' + x[1] + '.woff2)', {weight: x[0]}); return y.load().then(function(q){ document.fonts.add(q); }); })),
      fetch('durum-simge.json' + SUR).then(function(r){ if (!r.ok) throw new Error('simge'); return r.json(); }).then(function(j){ SIM = j; }),
      yukle('img/logo_white_hd.png').then(function(i){ var k = document.createElement('canvas'); k.width = 1072; k.height = 188; var x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 1072, 188); LOGO = k; })
    ]);
    hazir.catch(function(){ hazir = null; });
    return hazir;
  }
  function hazirla(p, src, fiyat){
    var im = bellek[src] || (bellek = {}, bellek[src] = foto(src));
    im.catch(function(){ delete bellek[src]; });
    return Promise.all([im, hazirlik()]).then(function(r){ return ciz(p, r[0], fiyat); });
  }

  /* ---------- pencere ---------- */
  var IK = {
    s: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    d: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m.01 1.67c4.54 0 8.23 3.69 8.23 8.24s-3.69 8.23-8.23 8.23c-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.55 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18s.21-1.07.15-1.18c-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01"/></svg>',
    i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/></svg>',
  };
  function kur(){
    var st = document.createElement('style');
    st.textContent = '.wd{border:0;padding:0;margin:auto;width:min(380px,calc(100vw - 32px));max-height:calc(100dvh - 32px);border-radius:18px;background:#fff;color:#0a1a2f;overflow:hidden;box-shadow:0 24px 70px rgba(10,26,47,.4);font-family:Poppins,"Segoe UI",Arial,sans-serif}.wd:focus{outline:none}.wd-t{min-width:0}.wd-h .wd-t b{display:block;font-size:17px;line-height:22px}.wd-t small{display:block;font-size:12.5px;line-height:18px;color:#5a6b85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wd[open]{display:flex;flex-direction:column}.wd::backdrop{background:rgba(10,26,47,.6)}'
    + '.wd-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 12px 12px 16px;border-bottom:1px solid #e3dfd5;flex:none}.wd-h b{font-size:15px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wd-h button{width:40px;height:40px;flex:0 0 40px;border:0;border-radius:50%;background:#faf9f6;color:#0a1a2f;display:grid;place-items:center;cursor:pointer}.wd-h svg{width:20px;height:20px}'
    + '.wd-b{padding:14px 16px 16px;display:grid;gap:8px;min-height:0;overflow:auto}.wd-o{position:relative;height:min(56dvh,560px,calc(100dvh - 286px));aspect-ratio:9/16;margin:0 auto 6px;border-radius:12px;overflow:hidden;background:#0f2a4a;display:grid;place-items:center;color:#cfe9f7;font-size:13px;text-align:center}.wd-o img{position:absolute;inset:0;width:100%;height:100%;display:block}'
    + '.wd-r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.wd-r[hidden]{display:none}.wd .wb{height:46px;box-sizing:border-box;border-radius:10px;border:1.5px solid #dfe5ee;background:#fff;color:#1b2a47;font:700 14px/1 Poppins,"Segoe UI",Arial,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 10px;cursor:pointer;white-space:nowrap}.wd .wb[hidden]{display:none}.wd .wb svg{width:20px;height:20px;flex:none}.wd .wb.on{background:#19b4e6;border-color:#19b4e6;color:#0a1a2f}.wd .wb.ana{background:#25d366;border-color:#25d366;color:#06351a}.wd .wb:disabled{opacity:.55;cursor:default}.wd .wb{height:44px}.wd .wd-f{grid-template-columns:repeat(3,minmax(0,1fr))}.wd .ind,.wd .dig{background:#eaf3fd;border-color:#c9def6;color:#0a4cc6}.wd .wb.ana svg{width:22px;height:22px}.wd .wb.dig{background:#e9edf3;color:#1b2a47}.wd .wd-f .wb{border-color:#b9c6d8}.wd .wd-f .wb.on{border-color:#0f8fba}.wd .wd-f .wb.ind{border-color:#8fb8ea}.wd .wb.ana{border-color:#17a34a}.wd .wb.dig{border-color:#b9c6d8}@media (max-width:379px){.wd-h .wd-t b{font-size:15.5px}.wd-t small{font-size:11.5px}.wd .wb{font-size:13px;gap:6px;padding:0 6px}}.wd button:focus-visible{outline:3px solid #19b4e6;outline-offset:2px}';
    document.head.appendChild(st);
    dlg = document.createElement('dialog'); dlg.className = 'wd'; dlg.setAttribute('aria-label', 'Sosyal medyada paylaş'); dlg.tabIndex = -1;
    dlg.innerHTML = '<div class="wd-h"><div class="wd-t"><b>Sosyal medyada paylaş</b><small>Durum, hikâye veya mesaj olarak</small></div><button type="button" data-k="x" aria-label="Kapat">' + IK.x + '</button></div><div class="wd-b"><div class="wd-o"><span>Hazırlanıyor…</span></div>'
      + '<div class="wd-r wd-f"><button type="button" class="wb" data-k="f1">Fiyatlı</button><button type="button" class="wb" data-k="f0">Fiyatsız</button><button type="button" class="wb ind" data-k="i" aria-label="Görseli indir">' + IK.i + 'İndir</button></div>'
      + '<div class="wd-r wd-a"><button type="button" class="wb ana" data-k="p">' + IK.d + 'WhatsApp</button><button type="button" class="wb ana" data-k="m">' + IK.d + 'WhatsApp’ta bağlantı gönder</button><button type="button" class="wb dig" data-k="s">' + IK.s + 'Diğer</button></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function(e){
      if (e.target === dlg) return dlg.close();
      var b = e.target.closest('[data-k]'); if (!b) return; var k = b.getAttribute('data-k');
      if (k === 'x') dlg.close();
      else if (k === 'f1' || k === 'f0') { fiyatli = k === 'f1'; yenile(); }
      else if (k === 'm') { acik.mesaj(fiyatli); }
      else if (k === 'i') indir();
      else if (k === 'p' || k === 's') paylas();
    });
    dlg.addEventListener('close', function(){ sira++; dosya = null; });
  }
  function q(s){ return dlg.querySelector(s); }
  /* telefonda görsel paylaşılır; paylaşım ekranı olmayan bilgisayarda aynı yerde yazılı mesaj düğmesi durur */
  function dugmeler(v){ q('[data-k=p]').hidden = !v; q('[data-k=m]').hidden = v; var d = q('[data-k=s]'); if (d) d.hidden = !v; q('.wd-a').style.gridTemplateColumns = v ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)'; }
  function kilit(x){ ['p','s','i'].forEach(function(k){ var b = q('[data-k=' + k + ']'); if (b) b.disabled = x; }); }
  function yenile(){
    var no = ++sira, o = q('.wd-o'), p = acik.p, eski = o.querySelector('img');
    dosya = null; kilit(true);
    q('[data-k=f1]').classList.toggle('on', fiyatli); q('[data-k=f0]').classList.toggle('on', !fiyatli);
    q('[data-k=f1]').setAttribute('aria-pressed', fiyatli); q('[data-k=f0]').setAttribute('aria-pressed', !fiyatli);
    hazirla(p, acik.src, fiyatli).then(function(cv){
      return new Promise(function(ok){ cv.toBlob(ok, 'image/jpeg', .94); });
    }).then(function(bl){
      if (no !== sira || !bl) return;
      dosya = new File([bl], duz(p.m).replace(/[^\w-]+/g, '_') + '_durum.jpg', {type: 'image/jpeg'});
      var im = new Image(), u = URL.createObjectURL(bl); im.alt = duz(p.m) + ' durum görseli';
      im.onload = function(){ URL.revokeObjectURL(u); if (no !== sira) return; if (eski) eski.remove(); o.appendChild(im); }; im.src = u;
      kilit(false);
      dugmeler(!!(navigator.share && navigator.canShare && navigator.canShare({files: [dosya]}) && matchMedia('(pointer:coarse)').matches));
    }).catch(function(){ if (no === sira) q('.wd-o span').textContent = 'Görsel hazırlanamadı. Bağlantınızı kontrol edip yeniden deneyin.'; });
  }
  /* iPhone ve iPad'de indirme bağlantısı boş bir dosya sayfası açar; orada paylaşım ekranı açılır, "Görüntüyü Kaydet" ile Fotoğraflar'a iner */
  var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function baglanti(){ if (!dosya) return; var a = document.createElement('a'), u = URL.createObjectURL(dosya); a.href = u; a.download = dosya.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }
  function paylas(){ if (!dosya) return; navigator.share({files: [dosya]}).catch(function(e){ if (!e || (e.name !== 'AbortError' && e.name !== 'InvalidStateError')) baglanti(); }); }
  function indir(){ if (IOS && dosya && navigator.share && navigator.canShare && navigator.canShare({files: [dosya]})) paylas(); else baglanti(); }

  window.MikafonDurum = {
    hazirla: hazirla,
    ac: function(kart, mesaj){
      var st = kart.querySelector('.stock[data-copy]'), md = kart.querySelector('.model'), im = kart.querySelector('.pimg img');
      var p = urun(st ? st.getAttribute('data-copy') : '', duz(md && md.textContent));
      if (!p || !im || !window.HTMLDialogElement || !window.Promise) return false;
      if (!dlg) kur();
      acik = {p: p, src: im.currentSrc || im.src, mesaj: mesaj}; fiyatli = true;
      var e = q('.wd-o img'); if (e) e.remove(); q('.wd-o span').textContent = 'Hazırlanıyor…';
      dugmeler(!!(navigator.share && matchMedia('(pointer:coarse)').matches));
      dlg.showModal(); dlg.focus({preventScroll: true}); yenile(); return true;
    }
  };
})();
