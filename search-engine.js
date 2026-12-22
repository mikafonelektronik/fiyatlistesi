/* Mikafon arama çekirdeği: ES5, GitHub Pages uyumlu, harici bağımlılık yok */
(function(root){
  var FOLD = {'ş':'s','ç':'c','ğ':'g','ı':'i','î':'i','ö':'o','ü':'u','û':'u','â':'a','Ş':'s','Ç':'c','Ğ':'g','İ':'i','Ö':'o','Ü':'u'};
  var UNIT = {'volt':'v','v':'v','watt':'w','w':'w','ohm':'ohm','ω':'ohm','hz':'hz','khz':'khz','db':'db','mm':'mm','kg':'kg','m':'m','cm':'cm'};
  function lowerTr(s){ return (s||'').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase(); }
  function fold(s){ return s.replace(/[şçğıîöüûâŞÇĞİÖÜ]/g, function(ch){ return FOLD[ch] || ch; }); }
  /* normalize: birim-sayı bağlantıları, EN54/IP65 gibi kodlar, ayraçlar */
  function nz(s){
    var t = fold(lowerTr(String(s||'')));
    t = t.replace(/×(?=\D)/g,' x ').replace(/×/g,'x').replace(/(\d),(?=\d)/g,'$1.');
    t = t.replace(/ω/g,' ohm ');
    t = t.replace(/(\d)[\s]*(?:volt)\b/g,'$1v').replace(/(\d)[\s]*(?:watt)\b/g,'$1w');
    t = t.replace(/(\d+(?:[.,]\d+)?)\s*(ohm|khz|hz|db|mm|kg|cm|v|w|m)\b/g, function(_, n, u){ return n.replace(',','.') + u; });
    t = t.replace(/\b(en|ip)[\s\-]*(\d+)\b/g, '$1$2');
    t = t.replace(/(\d+)\s*x\s*(\d+)/g, '$1x$2');
    t = t.replace(/(\d+x\d+(?:\.\d+)?)mm\b/g, '$1 mm');
    t = t.replace(/[^a-z0-9.x\s]+/g, ' ');
    return t.replace(/\s+/g,' ').trim();
  }
  /* model karşılaştırması: sadece harf ve rakam */
  function compact(s){ return fold(lowerTr(String(s||''))).replace(/[^a-z0-9]/g,''); }
  var SYN = {
    'amplifikator':['amfi','anfi','amp','amplifier','amplificator','yukselteci','yukselteç','yukseltec'],
    'hoparlor':['speaker','hopar','hoperlor','hoparlör','hoparlorr'],
    'mikrofon':['mic','mik','mikro','microphone'],
    'mikser':['mixer','mixr','miksr'],
    'konnektor':['konektor','connector'],
    'sutun':['kolon','column','sutun'],
    'tavan':['ceiling'],
    'duvar':['wall'],
    'kablosuz':['wireless','telsiz'],
    'horn':['borulu','borulu'],
    'subwoofer':['sub','subbas','subbass'],
    'kablo':['cable','kabl'],
    'anons':['announcement'],
    'band':['bant'],
    'pil':['pilli'],
    'anten':['antenli'],
    'trafo':['trafolu'],
    'govde':['govdeli'],
    'bridge':['bride']
  };
  var SYNMAP = {};
  Object.keys(SYN).forEach(function(k){ SYN[k].concat([k]).forEach(function(x){ SYNMAP[nz(x)] = SYN[k].concat([k]).map(nz); }); });
  function lev(a,b){
    if (a===b) return 0;
    if (Math.abs(a.length-b.length)>1) return 9;
    var prev=[],cur,i,j;
    for(j=0;j<=b.length;j++) prev[j]=j;
    for(i=1;i<=a.length;i++){ cur=[i];
      for(j=1;j<=b.length;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      prev=cur; }
    return prev[b.length];
  }
  /* sorgu birimlerini belgeyle aynı biçimde normalize et */
  function tokens(s){ return nz(s).split(' ').filter(Boolean); }
  function isNumericCode(q){ return /^\d{6,}$/.test(q.replace(/\s/g,'')); }
  function docOf(p, gTitle){
    var codes = [p.s].concat(p.codes||[]);
    var acc = p.a || '';
    var extra = (acc.match(/\(?(\d{7,9})\)?/g)||[]).map(function(x){return x.replace(/[()]/g,'');});
    codes = codes.concat(extra).filter(Boolean);
    var doc = {
      p: p,
      codes: codes.map(String),
      model: nz(p.m), modelC: compact(p.m),
      brand: nz(p.b), type: nz(p.c),
      specs: nz((p.sp||[]).join(' . ')),
      acc: nz(acc),
      name: nz(p.m + ' ' + (p.b||'') + ' ' + (p.c||'')),
      group: gTitle
    };
    doc.specTok = doc.specs.split(' ');
    doc.modelTok = doc.model.split(' ');
    doc.brandTok = doc.brand.split(' ');
    doc.typeTok = doc.type.split(' ');
    doc.accTok = doc.acc.split(' ');
    return doc;
  }
  function build(catalog){
    var docs=[];
    catalog.groups.forEach(function(g){ g.items.forEach(function(it){ docs.push(docOf(it, g.title)); }); });
    return docs;
  }
  /* bir sorgu terimi bir belgede hangi alanda ve kaç puanla geçiyor */
  function fieldScore(d, t){
    var variants = SYNMAP[t] || [t];
    var best = 0, where = '';
    function test(toks, w, label){
      variants.forEach(function(v){
        var exact = toks.indexOf(v) !== -1;
        if (exact && w > best){ best=w; where=label; }
      });
      if (!best && t.length>=5){
        var tol = t.length>=8?2:1;
        toks.forEach(function(x){ if (x.length>=5 && lev(x,t)<=tol && w*0.6>best){ best=w*0.6; where=label+'~'; } });
      }
    }
    test(d.modelTok, 100, 'model');
    if (t.length>=3 && d.modelC.indexOf(compact(t))===0 && compact(t).length>=3 && !best){ best=80; where='model~'; }
    test(d.brandTok, 60, 'marka');
    test(d.typeTok, 50, 'tip');
    test(d.specTok, 30, 'ozellik');
    test(d.accTok, 20, 'aksesuar');
    return {score:best, where:where};
  }
  function search(docs, rawQ, opts){
    opts = opts||{};
    var q = (rawQ||'').trim();
    if (!q) return {results:[], mode:'bos'};
    /* 1) stok kodu: tam eşleşme, bulanık yok */
    var digits = q.replace(/\s/g,'');
    if (isNumericCode(digits)) {
      var byCode = docs.filter(function(d){ return d.codes.indexOf(digits)!==-1; });
      return {results: byCode.map(function(d){return {d:d, score:1000, why:'stok kodu'};}), mode:'kod'};
    }
    /* 2) fiyat sınırı: "150 usd altı" */
    var maxPrice=null, maxCur=null, pm = lowerTr(q).match(/(\d+(?:[.,]\d+)?)\s*(usd|eur|euro|\$|€)\s*(altı|alti|altında|altinda|alt)/);
    var qClean = q;
    if (pm) { maxPrice = parseFloat(pm[1].replace(',','.')); maxCur = /usd|\$/.test(pm[2]) ? 'USD' : 'EURO'; qClean = q.replace(pm[0],' '); }
    var qt = tokens(qClean);
    if (!qt.length && maxPrice===null) return {results:[], mode:'bos'};
    var all = docs.map(function(d){
      var total=0, matched=0, detail=[];
      var ok = true;
      qt.forEach(function(t){
        var r = fieldScore(d, t);
        if (r.score>0){ matched++; total+=r.score; detail.push(t+':'+r.where); }
        else ok = false;
      });
      if (maxPrice!==null){
        var pr = parseFloat(String(d.p.p).replace(/\./g,'').replace(',','.'));
        if (isNaN(pr) || pr > maxPrice || (maxCur && d.p.u !== maxCur)) ok=false;
      }
      return {d:d, score: total, ok: ok, matched: matched, why: detail.join(' ')};
    });
    var hits = all.filter(function(r){return r.ok;}).sort(function(a,b){return b.score-a.score;});
    if (hits.length) return {results:hits, mode:'tam'};
    /* 3) hiç tam eşleşme yoksa: en çok terimi tutan ürünler (yalnızca yarısından fazlası) */
    var need = Math.max(1, Math.ceil(qt.length/2));
    var partial = all.filter(function(r){ return r.matched>=need && r.matched<qt.length; }).sort(function(a,b){return b.matched-a.matched || b.score-a.score;}).slice(0,20);
    return {results: partial, mode: partial.length?'kismi':'yok'};
  }
  function uniq(res){ var seen={}; return res.filter(function(r){ var k=String(r.d.p.s)+'|'+r.d.p.m; if(seen[k]) return false; seen[k]=1; return true; }); }
  var api = {uniq:uniq, nz:nz, tokens:tokens, compact:compact, build:build, search:search, lev:lev};
  if (typeof module!=='undefined' && module.exports) module.exports = api; else root.MikafonSearch = api;
})(typeof window!=='undefined' ? window : this);
