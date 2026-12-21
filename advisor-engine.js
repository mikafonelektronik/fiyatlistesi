/* Mikafon Akıllı Ürün Danışmanı — motor (deneysel). ES5, harici bağımlılık yok.
   Katalogdan yalnızca doğrulanmış alanları kullanır: model, marka, tip, özellik satırları, aksesuar metni, fiyat, stok kodu.
   Uyumluluk verisi katalogda olmadığı için "uyumlu aksesuar" uydurulmaz; yalnızca ürünün kendi aksesuar listesi gösterilir. */
(function(root){
  var S = null; /* MikafonSearch: arama çekirdeği */
  function getS(){ if (!S) S = (typeof module!=='undefined' && module.exports) ? require('./search-engine.js') : root.MikafonSearch; return S; }
  var STOP = ['merhaba','selam','slm','iyi','gunler','günler','teşekkürler','tesekkurler','sağol','sag ol','istiyorum','istiyoruz','lazim','lazım','bana','bir','icin','için','oner','öner','onerir','önerir','misin','ver','goster','göster','butcem','bütçem','butce','bütçe','ile','ve','de','da','hangisi','uygun','daha','fazla','en','iyi','kurulum','sistemi','sistem','mi','mı','mu','mü','olan','var','lazım','bunun','icin','bulabilir','misiniz','bir','tane','adet','hangi','nedir','kac','kaç','yardim','yardım','lutfen','lütfen','sey','şey','bir','ürün','urun'];
  var STOPN = {};
  function nz(s){ return getS().nz(s); }
  STOP.forEach(function(w){ STOPN[nz(w)] = 1; });

  /* katalogdaki markalar (normalize edilmiş) */
  function brandsOf(docs){
    var m = {};
    docs.forEach(function(d){ if (d.p.b) m[nz(d.p.b)] = d.p.b; });
    return m;
  }
  function budgetOf(text){
    var m = text.toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(usd|\$|eur|euro|€)\s*(altı|alti|altında|altinda|alt|ya kadar|e kadar)?/);
    if (!m) return null;
    var cur = /usd|\$/.test(m[2]) ? 'USD' : 'EURO';
    return { max: parseFloat(m[1].replace(',','.')), cur: cur, raw: m[0] };
  }
  function powerOf(text){
    var t = text.toLowerCase().replace(',', '.');
    var speakers = null, amp = null, m, re;
    /* "10 adet 6W" veya "10 x 6W" */
    re = /(\d+)\s*(?:adet|tane|x|×)\s*(\d+(?:\.\d+)?)\s*w\b/g;
    var sp = [];
    while ((m = re.exec(t))) sp.push({ n: parseInt(m[1],10), w: parseFloat(m[2]) });
    if (!sp.length) {
      re = /(\d+(?:\.\d+)?)\s*w\b[^.]{0,20}?(hoparl|speaker)/g;
      while ((m = re.exec(t))) sp.push({ n: 1, w: parseFloat(m[1]) });
    }
    if (sp.length) speakers = sp;
    /* "240w amfi" veya "amfi 240w" */
    m = t.match(/(\d+(?:\.\d+)?)\s*w(?:\s*rms)?\s*(?:amfi|amplifikat\w*|amp\b|anfi)/) || t.match(/(?:amfi|amplifikat\w*|amp\b|anfi)\s*(\d+(?:\.\d+)?)\s*w\b/);
    if (m) amp = parseFloat(m[1]);
    if (!speakers || !amp) return null;
    var total = 0; speakers.forEach(function(x){ total += x.n * x.w; });
    return { speakers: speakers, total: total, amp: amp };
  }
  function powerCalc(p){
    var pct = p.amp ? Math.round(p.total / p.amp * 100) : null;
    var verdict = pct === null ? '' : pct <= 80 ? 'Uygun: hoparlör toplamı amfinin gücünün %' + pct + ' kadar, rahat bir pay var.'
      : pct <= 100 ? 'Sınırda: hoparlör toplamı amfinin gücünün %' + pct + ' kadar, pay az.'
      : 'Aşıyor: hoparlör toplamı amfinin gücünün %' + pct + ' kadar, daha güçlü bir amfi ya da daha az hoparlör gerekir.';
    return { total: p.total, amp: p.amp, pct: pct, verdict: verdict,
      note: 'Bu ön hesaptır. 100V hattında tap ayarı, kablo kaybı ve kullanım payı dahil değildir; kesin kurulum için satış temsilcinize danışın.' };
  }
  /* soruyu temizle: marka, bütçe, güç ifadeleri ve dolgu kelimeleri ayıklanır, kalanı aramaya gider */
  function parse(text, docs){
    var raw = String(text || '').trim();
    var brandMap = brandsOf(docs);
    var brands = [];
    var budget = budgetOf(raw);
    var power = powerOf(raw);
    var compare = null;
    var cm = raw.match(/(.+?)\s+(ile|vs\.?|veya|karşılaştır|karsilastir)\s+(.+)/i);
    if (cm && /karşılaştır|karsilastir|\bvs\b|\bile\b/i.test(raw)) {
      compare = [cm[1].trim(), cm[3].replace(/karşılaştır|karsilastir/ig,'').trim()];
    }
    var rest = budget ? raw.replace(budget.raw, ' ') : raw;
    if (power) rest = rest.replace(/\d+(?:[.,]\d+)?\s*(?:adet|tane|x|×)?\s*\d*(?:[.,]\d+)?\s*w\b/ig, ' ');
    var words = nz(rest).split(' ').filter(Boolean);
    var keep = [];
    words.forEach(function(w){
      if (brandMap[w]) { if (brands.indexOf(brandMap[w])===-1) brands.push(brandMap[w]); return; }
      if (STOPN[w]) return;
      keep.push(w);
    });
    /* bütçe ve güç ifadelerinden kalan sayıları/birimleri at */
    var qClean = keep.filter(function(w){ return !/^(usd|eur|euro|altı|alti|altinda|altında|adet)$/.test(w); }).join(' ');
    return { raw: raw, brands: brands, budget: budget, power: power, compare: compare, q: qClean,
      searchText: (qClean + (budget ? ' ' + budget.raw : '')).trim(), hasWords: keep.length > 0 };
  }
  function uniqItems(res){
    var seen = {};
    return res.filter(function(r){ var k = String(r.d.p.s) + '|' + r.d.p.m; if (seen[k]) return false; seen[k] = 1; return true; });
  }
  /* yalnızca model adıyla net eşleşme kabul edilir (marka adıyla karşılaştırma belirsiz olur) */
  function findOne(docs, text){
    var r = getS().search(docs, text);
    var u = uniqItems(r.results || []);
    if (!u.length || u[0].score < 100) return null;
    return u[0].d;
  }
  function accessoryLines(p){
    var a = String(p.a || '').trim();
    if (!a) return [];
    return a.split(/,\s*/).map(function(x){ return x.trim(); }).filter(Boolean);
  }
  /* sonuç üretimi */
  function recommend(docs, text){
    var p = parse(text, docs);
    var out = { parsed: p, kind: 'list', items: [], questions: [] };
    if (!p.raw) { out.kind = 'ask'; out.questions = ['Ne tür bir sistem arıyorsunuz? (sahne, anons, iç mekân, dış mekân, 100V hoparlör)', 'Bütçeniz USD ya da EURO olarak kaç?']; return out; }
    if (p.power) { out.kind = 'power'; out.power = powerCalc(p.power); }
    if (p.compare) {
      var a = findOne(docs, p.compare[0]), b = findOne(docs, p.compare[1]);
      out.kind = 'compare'; out.compare = [a, b];
      if (!a || !b) out.questions = ['Karşılaştırmak istediğiniz iki ürünün modelini ya da markasını yazar mısınız?'];
      return out;
    }
    if (!p.q && !p.brands.length && !p.budget) {
      out.kind = 'ask';
      out.questions = ['Hangi marka ya da ürün tipine bakıyorsunuz? (ör. hoparlör, amfi, mikrofon, mikser)'];
      return out;
    }
    /* yalnızca marka adı yazıldıysa o markanın ürünleri listelenir */
    if (!p.q && !p.budget && p.brands.length) {
      var bl = docs.filter(function(d){ return p.brands.indexOf(d.p.b) !== -1; }).map(function(d){ return { d: d, score: 0 }; });
      out.items = bl.slice(0, 6).map(function(r){ return r.d; });
      out.total = bl.length; out.mode = 'marka';
      out.questions = ['Bu markada hangi ürün tipine bakıyorsunuz? (ör. hoparlör, amfi, mikser)'];
      return out;
    }
    var res = getS().search(docs, p.searchText);
    var list = uniqItems(res.results || []);
    if (p.brands.length) list = list.filter(function(r){ return p.brands.indexOf(r.d.p.b) !== -1; });
    out.items = list.slice(0, 6).map(function(r){ return r.d; });
    out.total = list.length;
    out.mode = res.mode;
    if (!out.items.length) { out.kind = 'none'; out.questions = ['Bu isteğe uygun ürün bulamadım. Kullanım yerini ya da bütçeyi biraz değiştirir misiniz?']; return out; }
    /* kısa sorgularda tamamlayıcı soru */
    if (!p.budget && !p.power && out.items.length > 3) out.questions.push('Bütçenizi USD ya da EURO olarak yazarsanız listeyi daraltabilirim.');
    if (res.mode === 'kismi') out.questions.push('Tam eşleşme bulunamadı, benzer ürünleri gösteriyorum.');
    return out;
  }
  function specLines(p){ return (p.sp || []).slice(0, 6); }
  var api = { parse: parse, recommend: recommend, powerOf: powerOf, powerCalc: powerCalc, budgetOf: budgetOf,
    accessoryLines: accessoryLines, specLines: specLines, findOne: findOne, uniqItems: uniqItems };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MikafonAdvisor = api;
})(typeof window !== 'undefined' ? window : this);
