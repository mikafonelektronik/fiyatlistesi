/* WhatsApp penceresi: ürünün durum görselini (1080×1920) tarayıcıda çizer, paylaşır ya da indirir */
(function(){
  'use strict';
  var W = 1080, H = 1920, F = 'Poppins, "Segoe UI", Arial, sans-serif';
  var UST = 130, BOY = 1580, GEN = 960, SOL = 60, IC = 960, SUT = 458, ARA = 44;
  var bellek = {}, dlg, acik = null, dosya = null, sira = 0, fiyatli = true, zemin = null;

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
  function ikili(x){ var m = duz(x).match(/^([^:]{2,28}):\s(.*)$/); return m ? [m[1], m[2]] : ['Özellik', duz(x)]; }
  function ek(p){
    var a = duz(duz(p.a).replace(/\s*\(\d{7,9}\)/g, '')), o = [], n;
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
  function fiyatVar(p){ return /\d/.test(p.p); }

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

  /* ---------- çizim ---------- */
  function ciz(p, ft, fiyat){
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); c.textBaseline = 'alphabetic'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    function yaz(z, b){ c.font = (b ? '700 ' : '400 ') + z + 'px ' + F; }
    function en(s, z, b, ls){ yaz(z, b); aralik(ls ? ls * z : 0); var w = c.measureText(s).width; aralik(0); return w; }
    function aralik(v){ if ('letterSpacing' in c) c.letterSpacing = v + 'px'; }
    function satir(s, x, ust, z, b, L, renk, ls){ yaz(z, b); aralik(ls ? ls * z : 0); c.fillStyle = renk; c.fillText(s, x, ust + (L - 1.4 * z) / 2 + 1.05 * z); aralik(0); }
    function kutu(x, y, w, h, r){ var a = typeof r === 'number' ? [r, r, r, r] : r; c.beginPath(); c.moveTo(x + a[0], y); c.arcTo(x + w, y, x + w, y + h, a[1]); c.arcTo(x + w, y + h, x, y + h, a[2]); c.arcTo(x, y + h, x, y, a[3]); c.arcTo(x, y, x + w, y, a[0]); c.closePath(); }
    function bol(s, z, b, w){ var k = s.split(' '), o = [], t = ''; k.forEach(function(q){ var y = t ? t + ' ' + q : q; if (t && en(y, z, b) > w) { o.push(t); t = q; } else t = y; }); if (t) o.push(t); return o; }
    /* birden çok satıra bölünen bilgi, satır sayısı artmıyorsa virgülden bölünür */
    function virgul(s, z, w){
      var o = bol(s, z, true, w), k = [], t = ''; if (o.length < 2) return o;
      s.replace(/, /g, ',\u0001').split('\u0001').forEach(function(q){ var y = t ? t + ' ' + q : q; if (t && en(y, z, true) > w) { k.push(t); t = q; } else t = y; }); k.push(t);
      return k.length === o.length && k.every(function(q){ return en(q, z, true) <= w; }) ? k : o;
    }
    function dengeli(s, z, w){ var n = bol(s, z, false, w).length, lo = w / 2, hi = w, m; if (n < 2) return bol(s, z, false, w); for (var i = 0; i < 9; i++) { m = (lo + hi) / 2; if (bol(s, z, false, m).length > n) lo = m; else hi = m; } return bol(s, z, false, hi); }

    /* bilgi satırları: kısalar iki sütun, uzunlar tam satır */
    var h = p.sp.slice(1).map(ikili).concat(ek(p)), sat = [], bek = null;
    function uzun(q, f){ return q[1].length > 25 || q[0].length > 26 || en(q[1], f, true) > SUT || en(q[0], f * .8, false) > SUT; }
    h.forEach(function(q, i){
      if (bek) { sat.push([bek, q]); bek = null; return; }
      if (uzun(q, 36) || i + 1 >= h.length || uzun(h[i + 1], 36)) sat.push([q]); else bek = q;
    });

    var model = duz(p.m), mz = 88; while (en(model, mz, true, -.025) > 950 && mz > 24) mz -= 2;
    var acik1 = duz(p.sp[0]);
    function olc(g, f, k){
      var z = 39, z0 = z; while (en(acik1, z, false) > 956 && z > z0 * .8) z--;
      var ds = en(acik1, z, false) <= 956 ? [acik1] : dengeli(acik1, z = z0, 956);
      var y = 62 + 36 + 50 + 14 + mz * 1.08 + ds.length * z * 1.35 + 30, rs = [], pd = f * .36 * k;
      y = Math.max(340, y); var ky = y; y += g + 84 + 14;          /* kutu hep aynı yerden başlar */
      sat.forEach(function(r, i){
        var t = r.map(function(q){ return virgul(q[1], f, r.length > 1 ? SUT : IC); });
        var hh = pd * 2 + f * .8 * 1.3 + Math.max.apply(null, t.map(function(v){ return v.length; })) * f * 1.3 + (i < sat.length - 1 ? 2 : 0);
        rs.push({y: y, h: hh, t: t, r: r}); y += hh;
      });
      return {h: y, ky: ky, rs: rs, ds: ds, dz: z, pd: pd};
    }
    var son = BOY - (sat.length ? 0 : 36);          /* bilgi satırı yoksa kutu şeride yapışmasın */
    /* fotoğraf, çözünürlüğünün kaldırdığından fazla büyütülmez */
    var buyuk = Math.max(ft.w, ft.h), sinir = Math.max(1.35, Math.min(2.7, 400 / buyuk));
    /* standart: her ürün aynı büyüklük sınırında, kutu yüksekliği satır sayısına göre sabit */
    var ol = Math.min(sinir, 640 / ft.w, 430 / ft.h, Math.sqrt(172000 / (ft.w * ft.h)));
    function sigar(f){ return sat.every(function(r){ return r.length < 2 || r.every(function(q){ return en(q[1], f, true) <= SUT; }); }); }
    var ns = sat.length, g = ns > 3 ? 480 : ns > 2 ? 600 : ns > 1 ? 760 : ns ? 930 : 1106, f = 42, k = 1, o;
    while (f > 36 && !sigar(f)) f--;
    o = olc(g, f, k);
    while (o.h > son && f > 24) { f--; o = olc(g, f, k); }
    while (o.h > son && g > 300) { g -= 20; o = olc(g, f, k); }
    while (son - o.h > 8 && k < 3) { k += .05; o = olc(g, f, k); }
    while (o.h > son && k > 1) { k -= .05; o = olc(g, f, k); }

    c.drawImage(zemin, 0, 0, W, H);
    /* üst bölüm: etiketler, model, açıklama */
    var y = UST + 98, mw = en(p.b, 25, true, .05) + 40, tw = en(duz(p.c), 25, false) + 44;
    c.fillStyle = '#19b4e6'; kutu(SOL, y, mw, 50, 13); c.fill(); satir(p.b, SOL + 20.5, y, 25, true, 50, '#fff', .05);
    c.fillStyle = '#eef4fc'; c.strokeStyle = '#1d5fae'; c.lineWidth = 2; kutu(SOL + mw + 15, y + 1, tw - 2, 48, 12); c.fill(); c.stroke(); satir(duz(p.c), SOL + mw + 36, y, 25, false, 50, '#0a1a2f');
    y += 64; satir(model, SOL, y, mz, true, mz * 1.08, '#fff', -.025);
    y += mz * 1.08; o.ds.forEach(function(s){ satir(s, SOL, y, o.dz, false, o.dz * 1.35, '#cfe3f5'); y += o.dz * 1.35; });
    /* ürün kutusu */
    y = UST + o.ky;
    c.save(); c.shadowColor = 'rgba(10,26,47,.16)'; c.shadowBlur = 54; c.shadowOffsetY = 20; c.fillStyle = '#fff'; kutu(SOL, y, GEN, g + 84, 36); c.fill(); c.restore();
    c.strokeStyle = '#e3ebf4'; c.lineWidth = 2; kutu(SOL + 1, y + 1, GEN - 2, g + 82, 35); c.stroke();
    var or = Math.min(ol, g / ft.h), fw = ft.w * or, fh = ft.h * or;
    c.drawImage(ft.c, ft.x, ft.y, ft.w, ft.h, SOL + (GEN - fw) / 2, y + 42 + (g - fh) / 2, fw, fh);
    o.rs.forEach(function(r, i){
      r.r.forEach(function(q, j){
        var x = SOL + j * (SUT + ARA), t = UST + r.y + o.pd;
        satir(q[0], x, t, f * .8, false, f * .8 * 1.3, '#66758c'); t += f * .8 * 1.3;
        r.t[j].forEach(function(s){ satir(s, x, t, f, true, f * 1.3, '#0a1a2f'); t += f * 1.3; });
        if (i < o.rs.length - 1) { c.fillStyle = '#dfe7f0'; c.fillRect(x, Math.round(UST + r.y + r.h - 2), r.r.length > 1 ? SUT : IC, 2); }
      });
    });
    /* alt şerit */
    var sy = 1746, sag = SOL + GEN;
    if (!fiyat) {
      satir('Stok kodu', SOL, sy, 30, false, 148, '#a9c6df');
      satir(String(p.s), sag - en(String(p.s), 50, true), sy, 50, true, 148, '#fff');
    } else {
      satir('Stok kodu', SOL, sy + 32.75, 25, false, 32.5, '#a9c6df');
      satir(String(p.s), SOL, sy + 65.25, 42, true, 58, '#fff');
      var by = sy + 30;
      if (fiyatVar(p)) {
        var a1 = en(p.p, 50, true) + 68, a2 = en(p.u, 31, true, .06) + 58, tx = sag - a1 - a2 - 6;
        c.fillStyle = '#fff'; kutu(tx, by, a1 + a2 + 6, 88, 26); c.fill();
        c.fillStyle = '#1d5fae'; kutu(tx + 3 + a1, by + 3, a2, 82, [0, 23, 23, 0]); c.fill();
        satir(p.p, tx + 37, by, 50, true, 88, '#0f2a4a'); satir(p.u, tx + 3 + a1 + 28, by, 31, true, 88, '#fff', .06);
      } else {
        var s = duz(p.n) || 'Fiyat sorunuz', sw = en(s, 36, true) + 68;
        c.fillStyle = '#fff0d6'; kutu(sag - sw, by, sw, 88, 26); c.fill(); satir(s, sag - sw + 34, by, 36, true, 88, '#8a4b00');
      }
    }
    cv.bilgi = {f: f, g: g, h: o.h, fark: son - o.h, tasan: sat.some(function(r){ return r.length > 1 && r.some(function(q){ return en(q[1], f, true) > SUT + 1; }); })};
    return cv;
  }

  function hazirla(p, src, fiyat){
    var ff = document.fonts ? Promise.all([document.fonts.load('400 30px Poppins', 'Aşğ×Ω'), document.fonts.load('700 30px Poppins', 'Aşğ×Ω')]).catch(function(){}) : Promise.resolve();
    var z = zemin ? Promise.resolve(zemin) : yukle('img/durum-zemin.jpg?v=2').then(function(i){ return zemin = i; });
    var im = bellek[src] || (bellek = {}, bellek[src] = foto(src));
    im.catch(function(){ delete bellek[src]; });
    return Promise.all([ff, z, im]).then(function(r){ return ciz(p, r[2], fiyat); });
  }

  /* ---------- pencere ---------- */
  var IK = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    d: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8a9.2 9.2 0 0 1 8 4.6M21.2 12a9.2 9.2 0 0 1-4.6 8M12 21.2a9.2 9.2 0 0 1-8-4.6M2.8 12a9.2 9.2 0 0 1 4.6-8"/></svg>',
    i: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/></svg>',
    m: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H10l-4.5 4V16H4z"/></svg>'
  };
  function kur(){
    var st = document.createElement('style');
    st.textContent = '.wd{border:0;padding:0;margin:auto;width:min(380px,calc(100vw - 32px));max-height:calc(100dvh - 32px);border-radius:18px;background:#fff;color:#0a1a2f;overflow:hidden;box-shadow:0 24px 70px rgba(10,26,47,.4);font-family:Poppins,"Segoe UI",Arial,sans-serif}.wd[open]{display:flex;flex-direction:column}.wd::backdrop{background:rgba(10,26,47,.6)}'
    + '.wd-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 12px 12px 16px;border-bottom:1px solid #e3dfd5;flex:none}.wd-h b{font-size:15px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wd-h button{width:40px;height:40px;flex:0 0 40px;border:0;border-radius:50%;background:#faf9f6;color:#0a1a2f;display:grid;place-items:center;cursor:pointer}.wd-h svg{width:20px;height:20px}'
    + '.wd-b{padding:14px 16px 16px;display:grid;gap:8px;min-height:0;overflow:auto}.wd-o{position:relative;height:min(56dvh,560px,calc(100dvh - 330px));aspect-ratio:9/16;margin:0 auto 6px;border-radius:12px;overflow:hidden;background:#0f2a4a;display:grid;place-items:center;color:#cfe9f7;font-size:13px;text-align:center}.wd-o img{position:absolute;inset:0;width:100%;height:100%;display:block}'
    + '.wd-r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.wd-r[hidden]{display:none}.wd .wb{height:46px;box-sizing:border-box;border-radius:10px;border:1.5px solid #dfe5ee;background:#fff;color:#1b2a47;font:700 14px/1 Poppins,"Segoe UI",Arial,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 10px;cursor:pointer;white-space:nowrap}.wd .wb[hidden]{display:none}.wd .wb svg{width:20px;height:20px;flex:none}.wd .wb.on{background:#19b4e6;border-color:#19b4e6;color:#fff}.wd .wb.ana{background:#25d366;border-color:#25d366;color:#06351a}.wd .wb:disabled{opacity:.55;cursor:default}@media (max-width:379px){.wd .wb{font-size:13px;gap:6px;padding:0 6px}}.wd button:focus-visible{outline:3px solid #19b4e6;outline-offset:2px}';
    document.head.appendChild(st);
    dlg = document.createElement('dialog'); dlg.className = 'wd'; dlg.setAttribute('aria-label', 'WhatsApp ile paylaş');
    dlg.innerHTML = '<div class="wd-h"><b></b><button type="button" data-k="x" aria-label="Kapat">' + IK.x + '</button></div><div class="wd-b"><div class="wd-o"><span>Hazırlanıyor…</span></div>'
      + '<div class="wd-r wd-f"><button type="button" class="wb" data-k="f1">Fiyatlı</button><button type="button" class="wb" data-k="f0">Fiyatsız</button></div>'
      + '<button type="button" class="wb ana" data-k="p">' + IK.d + 'Durumda paylaş</button>'
      + '<div class="wd-r"><button type="button" class="wb" data-k="m">' + IK.m + 'Mesaj gönder</button><button type="button" class="wb" data-k="i">' + IK.i + 'Görseli indir</button></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function(e){
      if (e.target === dlg) return dlg.close();
      var b = e.target.closest('[data-k]'); if (!b) return; var k = b.getAttribute('data-k');
      if (k === 'x') dlg.close();
      else if (k === 'f1' || k === 'f0') { fiyatli = k === 'f1'; yenile(); }
      else if (k === 'm') { acik.mesaj(fiyatli); }
      else if (k === 'i') indir();
      else if (k === 'p') paylas();
    });
    dlg.addEventListener('close', function(){ sira++; dosya = null; });
  }
  function q(s){ return dlg.querySelector(s); }
  function yenile(){
    var no = ++sira, o = q('.wd-o'), p = acik.p, eski = o.querySelector('img');
    dosya = null; q('[data-k=p]').disabled = q('[data-k=i]').disabled = true;
    q('[data-k=f1]').classList.toggle('on', fiyatli); q('[data-k=f0]').classList.toggle('on', !fiyatli);
    q('[data-k=f1]').setAttribute('aria-pressed', fiyatli); q('[data-k=f0]').setAttribute('aria-pressed', !fiyatli);
    hazirla(p, acik.src, fiyatli || !fiyatVar(p)).then(function(cv){
      return new Promise(function(ok){ cv.toBlob(ok, 'image/jpeg', .94); });
    }).then(function(bl){
      if (no !== sira || !bl) return;
      dosya = new File([bl], duz(p.m).replace(/[^\w-]+/g, '_') + '_durum.jpg', {type: 'image/jpeg'});
      var im = new Image(), u = URL.createObjectURL(bl); im.alt = duz(p.m) + ' durum görseli';
      im.onload = function(){ URL.revokeObjectURL(u); if (no !== sira) return; if (eski) eski.remove(); o.appendChild(im); }; im.src = u;
      q('[data-k=p]').disabled = q('[data-k=i]').disabled = false;
      q('[data-k=p]').hidden = !(navigator.share && navigator.canShare && navigator.canShare({files: [dosya]}) && matchMedia('(pointer:coarse)').matches);
    }).catch(function(){ if (no === sira) q('.wd-o span').textContent = 'Görsel hazırlanamadı. Bağlantınızı kontrol edip yeniden deneyin.'; });
  }
  function indir(){ if (!dosya) return; var a = document.createElement('a'), u = URL.createObjectURL(dosya); a.href = u; a.download = dosya.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }
  function paylas(){ if (!dosya) return; navigator.share({files: [dosya]}).catch(function(e){ if (!e || e.name !== 'AbortError') indir(); }); }

  window.MikafonDurum = {
    hazirla: hazirla,
    ac: function(kart, mesaj){
      var st = kart.querySelector('.stock[data-copy]'), md = kart.querySelector('.model'), im = kart.querySelector('.pimg img');
      var p = urun(st ? st.getAttribute('data-copy') : '', duz(md && md.textContent));
      if (!p || !im || !window.HTMLDialogElement || !window.Promise) return false;
      if (!dlg) kur();
      acik = {p: p, src: im.currentSrc || im.src, mesaj: mesaj}; fiyatli = true;
      var e = q('.wd-o img'); if (e) e.remove(); q('.wd-o span').textContent = 'Hazırlanıyor…';
      q('.wd-h b').textContent = duz(p.m) + ' · WhatsApp ile paylaş'; q('.wd-f').hidden = !fiyatVar(p);
      q('[data-k=p]').hidden = !(navigator.share && matchMedia('(pointer:coarse)').matches);
      dlg.showModal(); yenile(); return true;
    }
  };
})();
