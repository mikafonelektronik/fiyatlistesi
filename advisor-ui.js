/* Mikafon Akıllı Ürün Danışmanı — sohbet arayüzü (deneysel). ES5. Katalog window.CATALOG'dan okunur. */
(function(){
  var ADV = null, DOCS = null;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function docs(){
    if (!DOCS) DOCS = window.MikafonSearch.build(window.CATALOG);
    return DOCS;
  }
  var CSS = [
    '.adv-fab{position:fixed;right:14px;bottom:84px;z-index:90;border:0;border-radius:999px;padding:10px 14px;background:#2f5daa;color:#fff;font:700 13px Poppins,Arial;box-shadow:0 8px 22px rgba(15,42,74,.3);cursor:pointer}',
    '@media (min-width:700px){.adv-fab{bottom:20px;right:20px}}',
    '.adv-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.22);font-size:10px;font-weight:600}',
    '.adv-ov{position:fixed;inset:0;background:rgba(10,20,38,.45);z-index:250;display:none}',
    '.adv-ov.on{display:flex;align-items:flex-end;justify-content:center}',
    '@media (min-width:700px){.adv-ov.on{align-items:center}}',
    '.adv-box{background:#f4f2ed;width:100%;max-width:720px;height:88vh;border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden}',
    '@media (min-width:700px){.adv-box{height:80vh;border-radius:18px}}',
    '.adv-hd{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#0f2a4a;color:#fff}',
    '.adv-hd b{font-size:15px}',
    '.adv-x{border:0;background:rgba(255,255,255,.14);color:#fff;width:34px;height:34px;border-radius:10px;font-size:18px;cursor:pointer}',
    '.adv-log{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}',
    '.adv-m{max-width:94%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.45;color:#1b2a47;background:#fff;border:1px solid #e4dfd3}',
    '.adv-m.u{align-self:flex-end;background:#2f5daa;color:#fff;border-color:#2f5daa}',
    '.adv-q{margin:0;padding-left:18px;color:#5b6b82;font-size:13px}',
    '.adv-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px}',
    '.adv-chip{border:1px solid #d6dde8;background:#fff;border-radius:999px;padding:6px 10px;font:600 12px Poppins,Arial;color:#1b2a47;cursor:pointer}',
    '.adv-form{display:flex;gap:8px;padding:10px 14px 14px;background:#fff;border-top:1px solid #e4dfd3}',
    '.adv-form input{flex:1;min-width:0;height:44px;border-radius:12px;border:1px solid #d6dde8;padding:0 12px;font:inherit;font-size:16px}',
    '.adv-form button{height:44px;border:0;border-radius:12px;background:#2f5daa;color:#fff;padding:0 16px;font:700 14px Poppins,Arial;cursor:pointer}',
    '.adv-card{display:flex;gap:12px;background:#fff;border:1px solid #e4dfd3;border-radius:12px;padding:10px;margin-top:8px}',
    '.adv-card .th{width:64px;height:64px;flex:0 0 64px;border-radius:8px;background:#fff;border:1px solid #e4dfd3;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.adv-card .th img{max-width:100%;max-height:100%;object-fit:contain}',
    '.adv-card .bd{flex:1;min-width:0}',
    '.adv-card .nm{font-weight:700;font-size:14px}',
    '.adv-card .sub{font-size:12px;color:#5b6b82}',
    '.adv-card .pr{font-weight:700;color:#2f5daa;font-size:13px;margin-top:2px}',
    '.adv-card ul{margin:4px 0 0;padding-left:16px;font-size:12px;color:#26324a}',
    '.adv-acc{font-size:12px;color:#5b6b82;margin-top:4px}',
    '.adv-act{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}',
    '.adv-act button,.adv-act a{border:1px solid #d6dde8;background:#fff;border-radius:8px;padding:5px 9px;font:600 12px Poppins,Arial;color:#1b2a47;text-decoration:none;cursor:pointer}',
    '.adv-act button.ok{background:#e9f6ec;border-color:#b9e0c3;color:#1f6b35}',
    '.adv-tbl{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px;background:#fff}',
    '.adv-tbl td,.adv-tbl th{border:1px solid #e4dfd3;padding:6px;vertical-align:top;text-align:left}',
    '.adv-note{font-size:12px;color:#5b6b82;margin-top:6px}'
  ].join('\n');
  function line(text, who){
    var d = document.createElement('div');
    d.className = 'adv-m' + (who === 'u' ? ' u' : '');
    d.innerHTML = text;
    return d;
  }
  function card(d, idx, g){
    var p = d.p;
    var img = p.img ? '<img loading="lazy" src="img/' + esc(p.img) + '" alt="">' : '';
    var specs = (p.sp || []).slice(0, 3).map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('');
    var acc = ADV.accessoryLines(p);
    var price = p.p && p.p !== '—' ? esc(p.p) + ' ' + esc(p.u || '') : esc(p.n || 'Fiyat sorunuz');
    var href = 'grup-' + String(g).padStart(2, '0') + '.html#p' + idx;
    return '<div class="adv-card"><div class="th">' + img + '</div><div class="bd">' +
      '<div class="nm">' + esc(p.m) + '</div>' +
      '<div class="sub">' + esc(p.b) + ' · ' + esc(p.c) + ' · Stok kodu ' + esc(p.s) + '</div>' +
      '<div class="pr">' + price + '</div>' +
      (specs ? '<ul>' + specs + '</ul>' : '') +
      (acc.length ? '<div class="adv-acc">Ürünle birlikte listelenen: ' + esc(acc.join(', ')) + '</div>' : '') +
      '<div class="adv-act"><a href="' + href + '">Ürün sayfası</a>' +
      '<button type="button" data-fav="' + esc(p.s || p.m) + '" data-g="' + g + '" data-i="' + idx + '">Listeme ekle</button></div>' +
      '</div></div>';
  }
  function groupOf(doc){
    var n = null, idx = null;
    window.CATALOG.groups.forEach(function(g){ g.items.forEach(function(it, i){ if (it === doc.p) { n = g.n; idx = i; } }); });
    return { n: n, idx: idx };
  }
  function renderAnswer(log, text){
    var r = ADV.recommend(docs(), text);
    var html = '';
    if (r.kind === 'ask') {
      html = '<div>Daha iyi öneri için birkaç bilgi verir misiniz?</div><ul class="adv-q">' + r.questions.map(function(q){ return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>';
    } else if (r.kind === 'power') {
      var pw = r.power;
      html = '<div><b>100V toplam güç ön hesabı</b></div>' +
        '<div>Hoparlör toplamı ' + pw.total + ' W, amfi ' + pw.amp + ' W.</div>' +
        '<div>' + esc(pw.verdict) + '</div><div class="adv-note">' + esc(pw.note) + '</div>';
      if (r.items.length) html += r.items.map(function(d){ var gi = groupOf(d); return card(d, gi.idx, gi.n); }).join('');
    } else if (r.kind === 'compare') {
      var a = r.compare[0], b = r.compare[1];
      if (!a || !b) {
        html = '<ul class="adv-q">' + r.questions.map(function(q){ return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>';
      } else {
        var rows = [['Marka', a.p.b, b.p.b], ['Tip', a.p.c, b.p.c], ['Stok kodu', a.p.s, b.p.s],
          ['Fiyat', (a.p.p && a.p.p !== '—' ? a.p.p + ' ' + a.p.u : (a.p.n || 'Fiyat sorunuz')), (b.p.p && b.p.p !== '—' ? b.p.p + ' ' + b.p.u : (b.p.n || 'Fiyat sorunuz'))],
          ['Özellikler', (a.p.sp || []).slice(0, 5).map(esc).join('<br>'), (b.p.sp || []).slice(0, 5).map(esc).join('<br>')]];
        html = '<table class="adv-tbl"><tr><th></th><th>' + esc(a.p.m) + '</th><th>' + esc(b.p.m) + '</th></tr>' +
          rows.map(function(r2){ return '<tr><th>' + r2[0] + '</th><td>' + (r2[1] && r2[1].indexOf('<br>')===-1 ? esc(r2[1]) : (r2[1]||'')) + '</td><td>' + (r2[2] && r2[2].indexOf('<br>')===-1 ? esc(r2[2]) : (r2[2]||'')) + '</td></tr>'; }).join('') + '</table>';
      }
    } else if (r.kind === 'none') {
      html = '<div>' + esc(r.questions[0]) + '</div>';
    } else {
      html = '<div>' + r.total + ' ürün buldum, en uygun ' + r.items.length + ' tanesi:</div>' +
        r.items.map(function(d){ var gi = groupOf(d); return card(d, gi.idx, gi.n); }).join('');
      if (r.questions.length) html += '<ul class="adv-q">' + r.questions.map(function(q){ return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>';
    }
    log.appendChild(line(html, 'b'));
    log.scrollTop = log.scrollHeight;
  }
  function mount(){
    if (!window.MikafonAdvisor || !window.MikafonSearch) return;
    ADV = window.MikafonAdvisor;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'adv-fab';
    fab.innerHTML = 'Danışman<span class="adv-tag">deneysel</span>';
    document.body.appendChild(fab);
    var ov = document.createElement('div'); ov.className = 'adv-ov';
    ov.innerHTML = '<div class="adv-box" role="dialog" aria-label="Akıllı ürün danışmanı">' +
      '<div class="adv-hd"><b>Akıllı Ürün Danışmanı</b><button type="button" class="adv-x" aria-label="Kapat">×</button></div>' +
      '<div class="adv-log"></div>' +
      '<div class="adv-chips">' +
      ['100V hoparlör sistemi', 'Sahne mikseri', 'Anons sistemi', '150 USD altı mikrofon', '10 adet 6W hoparlör 240W amfi'].map(function(c){ return '<button type="button" class="adv-chip">' + esc(c) + '</button>'; }).join('') +
      '</div>' +
      '<form class="adv-form"><input type="search" placeholder="Örn: 100V 6W tavan hoparlörü, 150 USD altı mikrofon" aria-label="Sorunuz"><button type="submit">Sor</button></form>' +
      '</div>';
    document.body.appendChild(ov);
    var log = ov.querySelector('.adv-log'), form = ov.querySelector('form'), inp = ov.querySelector('input');
    var greeted = false;
    function open(){
      ov.classList.add('on');
      if (!greeted) {
        greeted = true;
        log.appendChild(line('Merhaba. Marka, model, ürün tipi, teknik özellik ya da bütçe yazabilirsiniz. Örnek: 100V 6W tavan hoparlörü, 150 USD altı mikrofon, ya da iki model adı için "karşılaştır".', 'b'));
      }
      setTimeout(function(){ inp.focus(); }, 50);
    }
    function close(){ ov.classList.remove('on'); }
    function ask(text){
      text = String(text || '').trim();
      if (!text) return;
      log.appendChild(line(esc(text), 'u'));
      renderAnswer(log, text);
    }
    fab.addEventListener('click', open);
    ov.querySelector('.adv-x').addEventListener('click', close);
    ov.addEventListener('click', function(e){ if (e.target === ov) close(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
    form.addEventListener('submit', function(e){ e.preventDefault(); ask(inp.value); inp.value = ''; });
    ov.querySelector('.adv-chips').addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('.adv-chip') : null;
      if (b) ask(b.textContent);
    });
    log.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('button[data-fav]') : null;
      if (!b || !window.mkFavAdd) return;
      window.mkFavAdd({ k: b.getAttribute('data-fav'), g: parseInt(b.getAttribute('data-g'),10), i: parseInt(b.getAttribute('data-i'),10) });
      b.textContent = 'Listede ✓'; b.classList.add('ok');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
