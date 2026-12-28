/* Mikafon arama arayüzü: temizle düğmesi, anlık öneriler, klavye gezinmesi, son aramalar. ES5. */
(function(){
  var ENG = window.MikafonSearch;
  if (!ENG) return;
  (function(){ var st=document.createElement('style'); st.id='sx-css'; st.textContent='\n.sx-clear{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;border-radius:10px;background:#eef2f7;color:#40506b;font-size:20px;line-height:1;cursor:pointer;z-index:2}\n.sx-clear:hover{background:#e0e7f1}\n.sx-clear[hidden]{display:none}\ninput[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;display:none}\n.search input,.gsearch input{padding-right:52px!important}\n.search input::-webkit-search-cancel-button,.search input::-webkit-search-decoration{-webkit-appearance:none;display:none}\n.sx-sug{position:fixed;z-index:200;background:#fff;border-radius:12px;box-shadow:0 18px 40px rgba(15,42,74,.22);border:1px solid #e4dfd3;max-height:70vh;overflow:auto;padding:6px;box-sizing:border-box}\n.sx-row{display:flex;align-items:center;gap:12px;padding:8px;border-radius:8px;text-decoration:none;color:#1b2a47}\n.sx-row.on,.sx-row:hover{background:#eef4fb}\n.sx-th{width:44px;height:44px;flex:0 0 44px;border-radius:8px;background:#fff;border:1px solid #e4dfd3;box-sizing:border-box;display:flex;align-items:center;justify-content:center;overflow:hidden}\n.sx-th img{max-width:100%;max-height:100%;object-fit:contain}\n.sx-tx{flex:1;min-width:0;display:flex;flex-direction:column}\n.sx-tx b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sx-tx small{font-size:12px;color:#5b6b82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.fk18.fk18{display:inline-flex!important;align-items:stretch;flex:none;box-sizing:border-box;height:32px;border:1px solid #bcd3ea;border-radius:10px;background:#eef5fc;color:#0d4f8c;font-family:inherit;font-weight:700;white-space:nowrap;line-height:1;vertical-align:middle}.fk18.fk18 b{display:flex!important;align-items:center;margin:3px 0 3px 3px;padding:0 7px;border-radius:7px;background:linear-gradient(180deg,#2a8df5,#0d58de);color:#fff;font-size:14px;font-weight:700;line-height:1;letter-spacing:-.01em;font-variant-numeric:tabular-nums}.fk18.fk18 i{display:flex;align-items:center;padding:0 7px;font-style:normal;font-size:11px;letter-spacing:.02em}.fk18.fk18.yok{align-items:center;padding:0 9px;font-size:12px}@media print{.fk18.fk18{height:auto;border:0;background:none;color:#000;gap:4px}.fk18.fk18 b{margin:0;padding:0;background:none;color:#000}.fk18.fk18 i{padding:0;color:#000}}.sx-pr{font-size:13px;font-weight:700;color:#2f5daa;white-space:nowrap}\n.sx-foot{margin:6px 0 0;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:#eef4fb;color:#1b4f8e;font:600 13px Poppins,Arial}\n.sx-foot kbd{font:600 11px Poppins,Arial;background:#2f5daa;color:#fff;border:1px solid #2f5daa;border-bottom-width:2px;border-radius:6px;padding:2px 7px}\n.sx-head{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;font-size:12px;color:#5b6b82;font-weight:600}\n.sx-rc{border:0;background:none;color:#2f5daa;font-size:12px;cursor:pointer}\n.sx-rq{display:inline-block;margin:3px;padding:6px 12px;border-radius:8px;border:1px solid #d6dde8;background:#fff;color:#1b2a47;font-size:13px;cursor:pointer}\nmark{background:none;color:inherit;font-weight:800;padding:0}\n.rtools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}\n.rt-b{display:flex;flex-wrap:wrap;gap:6px}\n.rt-chip{border:1px solid #d6dde8;background:#fff;border-radius:8px;padding:6px 10px;font:600 13px Poppins,Arial;color:#1b2a47;cursor:pointer}\n.rt-chip i{font-style:normal;color:#5b6b82;font-weight:500;margin-left:4px}\n.rt-chip.on{background:#2f5daa;border-color:#2f5daa;color:#fff}\n.rt-chip.on i{color:#dfe9f7}\n.rt-s{font-size:13px;color:#5b6b82;display:flex;align-items:center;gap:6px}\n.rt-s select{border:1px solid #d6dde8;border-radius:8px;padding:6px 8px;font:inherit;background:#fff;color:#1b2a47}\n'; document.head.appendChild(st); })();

  var KEY = 'mk_recent';
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fold1(ch){ var m = {'ş':'s','ç':'c','ğ':'g','ı':'i','î':'i','ö':'o','ü':'u','û':'u','â':'a','İ':'i','I':'i'}; return m[ch] || ch.toLowerCase(); }
  /* metindeki sorgu parçalarını <mark> ile vurgular (Türkçe harfleri ve büyük/küçük harfi yok sayar) */
  function hl(text, q){
    text = String(text == null ? '' : text);
    var toks = ENG.tokens(q).filter(function(t){ return t.length >= 2; });
    if (!toks.length) return esc(text);
    var folded = '', i;
    for (i = 0; i < text.length; i++) folded += fold1(text.charAt(i));
    var mark = new Array(text.length), t, p, k;
    toks.forEach(function(tk){
      var f = tk.replace(/\s/g, '');
      p = folded.indexOf(f);
      while (p !== -1){ for (k = p; k < p + f.length && k < text.length; k++) mark[k] = 1; p = folded.indexOf(f, p + 1); }
    });
    var out = '', on = false;
    for (i = 0; i < text.length; i++){
      if (mark[i] && !on){ out += '<mark>'; on = true; }
      if (!mark[i] && on){ out += '</mark>'; on = false; }
      out += esc(text.charAt(i));
    }
    if (on) out += '</mark>';
    return out;
  }
  function recentGet(){ try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; } }
  function recentAdd(q){
    q = (q || '').trim(); if (q.length < 2) return;
    var list = recentGet().filter(function(x){ return x !== q; });
    list.unshift(q); list = list.slice(0, 6);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch(e){}
  }
  function recentClear(){ try { localStorage.removeItem(KEY); } catch(e){} }
  /* son bakılan ürünler: kolay.js kaydeder, güncel bilgi katalogdan alınır */
  function sonGet(){
    var L = [], out = [], G = (window.CATALOG || {}).groups || [];
    try { L = JSON.parse(localStorage.getItem('mk-son') || '[]'); } catch(e){}
    L.forEach(function(x){
      if (out.length >= 4) return;
      for (var g = 0; g < G.length; g++) for (var i = 0; i < G[g].items.length; i++){
        var it = G[g].items[i];
        if (String(it.s) === x.s && String(it.m).replace(/\s+/g, ' ').trim() === x.m){ out.push({it: it, h: 'grup-' + ('0' + G[g].n).slice(-2) + '.html?urun=p' + i}); return; }
      }
    });
    return out;
  }
  function kutu(it){ return it.p === '—' ? '<span class="fk18 yok">'+esc(it.n || 'Fiyat sorunuz')+'</span>' : '<span class="fk18"><b>'+esc(it.p)+'</b> <i>'+esc(it.u)+'</i></span>'; }
  function price(it){ return it.p === '—' ? (it.n || 'Fiyat sorunuz') : (it.p + ' ' + it.u); }
  /* opts: input, wrap (konumlandırma kapsayıcısı), docs (fn -> ENG docs), entries (fn -> [{d,g,idx}]), href(entry), onSubmit(q) */
  function mount(opts){
    var inp = opts.input, wrap = opts.wrap;
    if (!inp || !wrap) return null;
    var clr = document.createElement('button');
    clr.type = 'button'; clr.className = 'sx-clear'; clr.setAttribute('aria-label', 'Aramayı temizle'); clr.textContent = '×'; clr.hidden = true;
    wrap.appendChild(clr);
    var box = document.createElement('div'); box.className = 'sx-sug'; box.setAttribute('role', 'listbox'); box.hidden = true;
    document.body.appendChild(box);
    function place(){
      var r = inp.getBoundingClientRect();
      box.style.top = (r.bottom + 6) + 'px'; box.style.left = r.left + 'px'; box.style.width = r.width + 'px';
    }
    window.addEventListener('scroll', function(){ if (!box.hidden) place(); }, {passive: true});
    window.addEventListener('resize', function(){ if (!box.hidden) place(); });
    var active = -1, rows = [], timer = null;
    function syncClear(){ clr.hidden = !inp.value; }
    function close(){ box.hidden = true; box.innerHTML = ''; rows = []; active = -1; }
    function render(){
      var q = inp.value.trim();
      if (!q){ return showRecent(); }
      var docs = opts.docs();
      var r = ENG.search(docs, q);
      var list = ENG.uniq(r.results).slice(0, 6).map(function(x){ return opts.entry(x.d); }).filter(Boolean);
      if (!list.length){ close(); return; }
      rows = list;
      box.innerHTML = list.map(function(e, i){
        var it = e.it;
        return '<a class="sx-row" role="option" href="' + esc(opts.href(e)) + '" data-i="' + i + '">' +
          '<span class="sx-th">' + (it.img ? '<img loading="lazy" src="img/' + esc(it.img) + '" alt="">' : '') + '</span>' +
          '<span class="sx-tx"><b>' + hl(it.m, q) + '</b><small>' + esc(it.b || '') + (it.s ? ' · ' + hl(it.s, q) : '') + '</small></span>' +
          '<span class="sx-pr">' + kutu(it) + '</span></a>';
      }).join('') + '<div class="sx-foot"><span>' + (ENG.uniq(r.results).length > 1 ? 'Tüm ' + ENG.uniq(r.results).length + ' sonucu gör' : 'Tüm sonuçları gör') + '</span><kbd>' + (window.matchMedia && matchMedia('(pointer:coarse)').matches ? 'Gör' : 'Enter ↵') + '</kbd></div>';
      active = -1; box.hidden = false; place();
    }
    function showRecent(){
      var list = recentGet();
      var son = sonGet();
      if (!list.length && !son.length){ close(); return; }
      rows = []; active = -1; place();
      box.innerHTML = (son.length ? '<div class="sx-head">Son baktıklarınız <button type="button" class="sx-rc sx-rs">Temizle</button></div>' + son.map(function(x){
        return '<a class="sx-row" href="' + x.h + '"><span class="sx-th">' + (x.it.img ? '<img src="img/' + esc(x.it.img) + '" alt="">' : '') + '</span><span class="sx-tx"><b>' + esc(x.it.m) + '</b><small>' + esc(x.it.b || '') + (x.it.s ? ' · ' + esc(x.it.s) : '') + '</small></span><span class="sx-pr">' + kutu(x.it) + '</span></a>';
      }).join('') : '') + (!list.length ? '' : '<div class="sx-head">Son aramalar <button type="button" class="sx-rc">Temizle</button></div>' +
        list.map(function(q){ return '<button type="button" class="sx-rq" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join(''));
      box.hidden = false;
    }
    function setActive(i){
      var els = box.querySelectorAll('.sx-row');
      if (!els.length) return;
      if (i < 0) i = els.length - 1; if (i >= els.length) i = 0;
      active = i;
      Array.prototype.forEach.call(els, function(el, k){ el.classList.toggle('on', k === i); });
      els[i].scrollIntoView({block: 'nearest'});
    }
    function submit(q){ recentAdd(q); close(); if (opts.onSubmit) opts.onSubmit(q); }
    inp.addEventListener('input', function(){
      syncClear(); clearTimeout(timer);
      timer = setTimeout(render, 120);
    });
    inp.addEventListener('focus', function(){ if (!inp.value.trim()) showRecent(); else render(); });
    inp.addEventListener('keydown', function(e){
      if (e.key === 'ArrowDown'){ e.preventDefault(); if (box.hidden) render(); setActive(active + 1); }
      else if (e.key === 'ArrowUp'){ e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Escape'){ close(); }
      else if (e.key === 'Enter'){
        var q = inp.value.trim();
        if (active >= 0 && rows[active]){ e.preventDefault(); recentAdd(q); window.location.href = opts.href(rows[active]); return; }
        if (q){ e.preventDefault(); submit(q); }
      }
    });
    clr.addEventListener('click', function(){ inp.value = ''; syncClear(); close(); if (opts.onClear) opts.onClear(); inp.focus(); });
    box.addEventListener('click', function(e){
      if (e.target.closest('.sx-rs')){ try { localStorage.removeItem('mk-son'); } catch(err){} showRecent(); return; }
      var rc = e.target.closest('.sx-rc'); if (rc){ recentClear(); close(); return; }
      var rq = e.target.closest('.sx-rq'); if (rq){ inp.value = rq.getAttribute('data-q'); syncClear(); render(); if (opts.onSubmit) opts.onSubmit(inp.value); return; }
    });
    document.addEventListener('click', function(e){ if (!wrap.contains(e.target) && !box.contains(e.target)) close(); });
    syncClear();
    return {close: close, render: render};
  }
  window.MikafonSearchUI = {mount: mount, hl: hl, recentAdd: recentAdd};
})();
