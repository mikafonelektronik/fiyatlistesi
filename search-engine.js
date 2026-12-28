/* Mikafon arama çekirdeği: ES5, GitHub Pages uyumlu, harici bağımlılık yok */
(function(root){
  var FOLD = {'ş':'s','ç':'c','ğ':'g','ı':'i','î':'i','ö':'o','ü':'u','û':'u','â':'a','Ş':'s','Ç':'c','Ğ':'g','İ':'i','Ö':'o','Ü':'u'};
  var UNIT = {'volt':'v','v':'v','watt':'w','w':'w','ohm':'ohm','ω':'ohm','hz':'hz','khz':'khz','db':'db','mm':'mm','kg':'kg','m':'m','cm':'cm'};
  function lowerTr(s){ return (s||'').replace(/\u0307/g,'').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase(); }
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
    'baloncuk':['kopuk'],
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
    'bridge':['bride'],
    'driver':['drayver','drayvir','draver','diriver'],
    'tweeter':['tiviter','tivitir','tivitor','twiter','twitter','tvitir'],
    'klavye':['org','keyboard'],
    'sehpa':['stand','standi','ayak','ayagi','sehpasi'],
    'akrobat':['akrobatik']
  };
  var SYNMAP = {};
  Object.keys(SYN).forEach(function(k){ SYN[k].concat([k]).forEach(function(x){ SYNMAP[nz(x)] = SYN[k].concat([k]).map(nz); }); });
  /* halk arasında kullanılan adlar */
  var SOZ = [[/\brobot( isik\w*)?\b/g,'moving head']];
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
    doc.titleTok = nz((p.sp||[])[0]).split(' ');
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
  /* katalogdaki kelimeler: hangisi var, ne kadar sık ve ne kadar önemli yerde geçiyor */
  function sozluk(docs){
    if (docs.voc) return docs.voc;
    var w = {}, mc = [], join = {};
    function ekle(toks, k){ toks.forEach(function(x){ if (/^[a-z]{3,}$/.test(x)) w[x] = (w[x]||0) + k; }); }
    docs.forEach(function(d){
      ekle(d.brandTok,4); ekle(d.typeTok,4); ekle(d.titleTok,2); ekle(d.modelTok,2); ekle(d.specTok,1); ekle(d.accTok,1);
      mc.push(d.modelC); d.brandTok.concat(d.typeTok).forEach(function(x){ join[x]=1; });
      d.modelZ = sifirsiz(d.modelC);
      d.mik = /mikrofonlar/.test(nz(d.group));
    });
    docs.voc = {w:w, mc:mc, join:join, terim:{}};
    return docs.voc;
  }
  function sifirsiz(m){ return m.replace(/([a-z])0+(?=\d)/g,'$1'); }
  function modelVar(voc, c){ return c.length>=3 && voc.mc.some(function(m){ return m.indexOf(c)===0; }); }
  /* yer değiştirmiş iki harfi tek hata sayan uzaklık */
  function uzak(a,b,max){
    if (a===b) return 0; if (Math.abs(a.length-b.length)>max) return 9;
    var d=[],i,j; for(i=0;i<=a.length;i++){ d[i]=[i]; } for(j=0;j<=b.length;j++) d[0][j]=j;
    for(i=1;i<=a.length;i++) for(j=1;j<=b.length;j++){
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
      if (i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
    }
    return d[a.length][b.length];
  }
  /* sorgudaki bir kelimeyi yorumla: bilinen kelime, kelimenin başı ya da yazım hatası */
  function yorumla(voc, t){
    if (voc.terim.hasOwnProperty(t)) return voc.terim[t];
    var o = {t:[t], bas:false, yakin:false}, k = Object.keys(voc.w);
    if (/\d/.test(t)) { o.sifir = !modelVar(voc, compact(t)); o.yakin = o.sifir && t.length>=5; }
    else if (!SYNMAP[t] && !voc.w[t] && !modelVar(voc, t)) {
      if (t.length>=3 && k.some(function(x){ return x.indexOf(t)===0; })) o.bas = true;
      else if (t.length>=4) {
        var tol = t.length>=8?2:1, en=null, puan=-1;
        k.concat(Object.keys(SYNMAP).filter(function(x){ return !voc.w[x] && x.indexOf(' ')<0; })).forEach(function(x){
          if (x.length<4) return;
          var u = uzak(t, x, tol); if (u>tol) return;
          var p = (3-u)*1000 + (x[0]===t[0]?500:0) + Math.min(400, voc.w[x]||50);
          if (p>puan){ puan=p; en=x; }
        });
        var bol = null, i;
        for (i=3;i<=t.length-3 && !bol;i++) if (voc.w[t.slice(0,i)] && voc.w[t.slice(i)]) bol=[t.slice(0,i),t.slice(i)];
        if (bol) o.t = bol; else if (en) o.t = [en];
      }
    }
    return (voc.terim[t] = o);
  }
  /* bir sorgu terimi bir belgede hangi alanda ve kaç puanla geçiyor */
  function fieldScore(d, t, o){
    var variants = SYNMAP[t] || [t];
    var best = 0, where = '', c = compact(t);
    function test(toks, w, label){
      variants.forEach(function(v){ if (w > best && toks.indexOf(v) !== -1){ best=w; where=label; } });
      if (o.bas && w*0.8>best && toks.some(function(x){ return x.indexOf(t)===0; })){ best=w*0.8; where=label+'~'; }
      if (!best && t.length>=5){
        var tol = t.length>=8?2:1;
        toks.forEach(function(x){
          if (x.length<5 || w*0.6<=best) return;
          /* bilinen kelimede yalnızca ek farkı (mikrofon, mikrofonu); bilinmeyende harf hatası da */
          var ek = variants.some(function(v){ return v.length>=5 && Math.abs(x.length-v.length)<=(v.length>=8?2:1) && (x.indexOf(v)===0 || v.indexOf(x)===0); });
          if (/\d/.test(t) ? (o.yakin && lev(x,t)<=tol) : ek){ best=w*0.6; where=label+'~'; }
        });
      }
    }
    if (d.modelC===c && (c.length>=3 && !SYNMAP[t] || c.length>=2 && /\d/.test(c) && /[a-z]/.test(c))) return {score:160, where:'model='};
    test(d.modelTok, 100, 'model');
    if (c.length>=3 && !best && d.modelC.indexOf(c)===0){ best=80; where='model~'; }
    if (o.kisa && best<80 && d.modelC.indexOf(c)===0){ best=80; where='model~'; }
    if (!best && o.sifir && c.length>=3 && /[a-z]/.test(c) && d.modelZ===sifirsiz(c)){ best=90; where='model0'; }
    test(d.brandTok, 60, 'marka');
    test(d.typeTok, 50, 'tip');
    test(d.titleTok, 40, 'tanim');
    test(d.specTok, 30, 'ozellik');
    test(d.accTok, 20, 'aksesuar');
    return {score:best, where:where};
  }
  function birlestir(voc, ham){
    var o=[], i=0, oldu=false;
    while (i<ham.length){
      var k = i+1<ham.length ? compact(ham[i]+ham[i+1]) : '';
      var harf = /[a-z]/.test(k), rakam = /\d/.test(k);
      if (k && harf && ((rakam && /[a-z]$/.test(ham[i]) && k.length>=3 && modelVar(voc,k)) || (!rakam && k.length>=6 && voc.join[k]))) { o.push(k); i+=2; oldu=true; }
      else { o = o.concat(yorumla(voc, ham[i]).t); i++; }
    }
    return oldu ? o : null;
  }
  function search(docs, rawQ, opts){
    opts = opts||{};
    var q = (rawQ||'').trim();
    if (!q) return {results:[], mode:'bos'};
    /* 1) stok kodu: tam eşleşme, bulanık yok */
    var digits = q.replace(/\s/g,'');
    if (isNumericCode(digits)) {
      var byCode = docs.filter(function(d){ return d.codes.indexOf(digits)!==-1; });
      /* eksik yazılmış stok kodu: bu rakamlarla başlayanlar */
      if (!byCode.length && digits.length<8) byCode = docs.filter(function(d){ return d.codes.some(function(k){ return k.indexOf(digits)===0; }); });
      return {results: byCode.map(function(d){return {d:d, score:1000, why:'stok kodu'};}), mode:'kod'};
    }
    /* 2) fiyat sınırı: "150 usd altı" */
    var maxPrice=null, maxCur=null, pm = lowerTr(q).match(/(\d+(?:[.,]\d+)*)\s*(usd|eur|euro|\$|€)\s*(altı|alti|altında|altinda|alt)/);
    var qClean = q;
    if (pm) { maxPrice = parseFloat(pm[1].replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.')); maxCur = /usd|\$/.test(pm[2]) ? 'USD' : 'EURO'; qClean = q.replace(pm[0],' '); }
    var voc = sozluk(docs), nq = nz(qClean);
    SOZ.forEach(function(x){ nq = nq.replace(x[0], x[1]); });
    /* "cami hoparlörü": Çözüm Merkezi'nde camiye uygun diye ayıklanan ürünler */
    var ym = nq.match(/\b(minare|ezan|cami|mescit|mescid)\w*/), yer = null;
    if (ym) {
      yer = api.yer && api.yer[/minare|ezan/.test(ym[1]) ? 'minare' : 'cami'] || null;
      nq = nq.replace(/\b(minare|ezan|cami|mescit|mescid|ses|sistem|seslendir|uygun|icin|ic|dis)\w*/g,' ').replace(/\s+/g,' ').trim();
      if (yer) { docs = docs.filter(function(d){ return yer.indexOf(String(d.p.s))!==-1; }); docs.voc = voc; }
      if (!nq) return {results: yer ? docs.slice().sort(function(a,b){ return yer.indexOf(String(a.p.s))-yer.indexOf(String(b.p.s)); }).map(function(d){ return {d:d, score:1, why:'cami'}; }) : [], mode: yer?'tam':'yok'};
    }
    /* "dış mekan hoparlörü": Çözüm Merkezi'nin dış mekân / IP korumalı listesi */
    var DIS = /\b(dis (mekan|ortam|cephe)|acik alan|bahce|outdoor)\w*/g;
    if (!yer && api.yer && api.yer.dis && DIS.test(nq)) {
      yer = api.yer.dis;
      nq = nq.replace(DIS,' ').replace(/\b(uygun|icin|tipi|kullan)\w*/g,' ').replace(/\s+/g,' ').trim();
      docs = docs.filter(function(d){ return yer.indexOf(String(d.p.s))!==-1; }); docs.voc = voc;
      if (!nq) return {results: docs.map(function(d){ return {d:d, score:1, why:'dis'}; }), mode:'tam'};
    }
    var ham = nq.split(' ').filter(Boolean), qt = [];
    ham.forEach(function(t){ var y = yorumla(voc, t); qt = qt.concat(y.t); });
    if (!qt.length && maxPrice===null) return {results:[], mode:'bos'};
    /* ayrı yazılmış model ya da marka: "md 022", "studio master" */
    /* tek başına iki harf ("kp"): bu harflerle başlayan modeller; hiç sonuç yoksa bu harflerle başlayan kelimeler */
    var kisa = ham.length===1 && qt.length===1 && compact(qt[0]).length===2 ? {t:qt, bas:false, yakin:false, kisa:true} : null;
    var bt = birlestir(voc, ham), ilk = [];
    if (bt) { ilk = tara(docs, bt).filter(function(r){return r.ok;}).sort(sirala); }
    var all = tara(docs, qt);
    if (kisa && !all.some(function(r){ return r.ok; })) { kisa.bas = true; all = tara(docs, qt); }
    function sirala(a,b){return b.score-a.score || (yer ? yer.indexOf(String(a.d.p.s))-yer.indexOf(String(b.d.p.s)) : 0);}
    /* "mikrofon" ya da "hoparlör" arayana önce kendisi, sonra ayağı ve kablosu */
    function tara(docs, qt){ var ana = qt.some(function(t){ return /^(mikrofon|hoparlor)/.test((SYNMAP[t]||[t]).join(' ').replace(/.*\b(mikrofon|hoparlor)\b.*/,'$1')); }) && !/ayak|ayag|sehpa|stand|kablo\b|kablosu\b|aksesuar|konnektor|konektor|akrobat|kapak|braket|membran|\d/.test(qt.join(' '));
      var yr = kisa ? [kisa] : qt.map(function(t){ return yorumla(voc, t); }); return docs.map(function(d){
      var total=0, matched=0, detail=[];
      var ok = true;
      qt.forEach(function(t, i){
        var r = fieldScore(d, t, yr[i]);
        if (r.score>0){ matched++; total+=r.score; detail.push(t+':'+r.where); }
        else ok = false;
      });
      if (maxPrice!==null){
        var pr = parseFloat(String(d.p.p).replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.'));
        if (isNaN(pr) || pr > maxPrice || (maxCur && d.p.u !== maxCur)) ok=false;
      }
      if (ana && /ayak|sehpa|kablolar|aksesuar|konnektor/.test(d.type)) total *= 0.4;
      else if (ana && d.mik && qt.some(function(t){ return /^mi[ck]/.test(t); })) total += 40;
      return {d:d, score: total, ok: ok, matched: matched, why: detail.join(' ')};
    }); }
    var hits = all.filter(function(r){return r.ok;}).sort(function(a,b){return b.score-a.score;});
    if (ilk.length) { var var_ = ilk.map(function(r){ return r.d; }); hits = ilk.concat(hits.filter(function(r){ return var_.indexOf(r.d)<0; })); }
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
