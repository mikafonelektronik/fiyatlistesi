/* Mikafon Çözüm Merkezi — yerel katalog motoru, dış servis içermez. */
(function(root){
'use strict';
const norm = v => String(v??'').replace(/×(?=[\d.,]+\s*(?:W|Ω|V|")|\D)/gi,' x ').replace(/×/g,'x').toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c])).replace(/[Ωω]/g,' ohm').replace(/\b(\d+(?:[.,]\d+)?)\s*(?:volt|v)\b/g,'$1v').replace(/\b(\d+(?:[.,]\d+)?)\s*(?:watt|w)\b/g,'$1w').replace(/\b(\d+(?:[.,]\d+)?)\s*ohm\b/g,'$1ohm').replace(/\b(en|ip)\s*-?\s*(\d+)/g,'$1$2').replace(/\b(amfiyi|amfi|anfi|amplifier|amplifikatoru)\b/g,'amplifikator').replace(/\b(hoparloru|speaker|hoparlorler|hoparlorleri)\b/g,'hoparlor').replace(/\b(ceiling)\b/g,'tavan').replace(/\b(wall)\b/g,'duvar').replace(/\b(wireless|telsiz)\b/g,'kablosuz').replace(/\b(microphone|mic|mikrofonu)\b/g,'mikrofon').replace(/\b(mixer|mikseri)\b/g,'mikser').replace(/\b(kolon|column)\b/g,'sutun').replace(/(\d),(?=\d)/g,'$1.').replace(/(?<!\d)\.|\.(?!\d)|[^a-z0-9.]+/g,' ').trim().replace(/\s+/g,' ');
const compact=v=>norm(v).replace(/[^a-z0-9]/g,'');
const price=v=>{let s=String(v??'').trim();if(!/^\d[\d.,]*$/.test(s))return null;if(/^\d{1,3}(,\d{3})+$/.test(s))s=s.replace(/,/g,'');else if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(,\d{3})+\.\d+$/.test(s))s=s.replace(/,/g,'');else s=s.replace(',','.');let n=Number(s);return Number.isFinite(n)?n:null};
const watts=t=>{let a=[];String(t).toLowerCase().replace(/(\d+(?:[.,]\d+)?(?:\s*\/\s*\d+(?:[.,]\d+)?)*)\s*(?:watt|w)\b/g,(_,x)=>{x.split('/').forEach(y=>a.push(Number(y.replace(',','.'))));return _});return a};
const volts=t=>/\b100\s*(?:v\b|volt\b)/i.test(t);
function build(catalog){const a=[];catalog.groups.forEach(g=>g.items.forEach((p,i)=>{const spec=(p.sp||[]).join(' • '), type=norm(p.c), txt=norm([p.m,p.b,p.c,spec,p.a].join(' '));a.push({p,g:g.n,i,group:g.title,id:g.n+':'+i,model:compact(p.m),brand:norm(p.b),type,txt,spec,price:price(p.p),currency: p.u==='EURO'||p.u==='EUR'?'EUR':'USD',codes:[String(p.s),...(p.codes||[]).map(String),...(String(p.a||'').match(/\b\d{7,9}\b/g)||[])],watts:watts(spec),tapWatts:(p.sp||[]).filter(volts).flatMap(line=>watts(line.replace(/^.*?rms/i,""))),v100:volts(spec)}); }));return a}
function unique(rows){const m=new Set();return rows.filter(d=>{const k=d.p.s+'|'+d.model;if(m.has(k))return false;m.add(k);return true})}
function exact(docs,q){let s=String(q||'').trim(), c=compact(s);if(!c)return [];return unique(docs.filter(d=>/^\d{6,}$/.test(c)?d.codes.includes(c):d.model===c))}
function types(d,k){switch(k){
 case 'mosque':return ['driver','horn','bell','column','pulpit','mixamp'].some(k=>types(d,k));
 case 'driver':return d.g===6&&d.type==='driver unitesi';
 case 'membrane':return d.g===6&&d.type.includes('membran');
 case 'horn':return d.type==='horn hoparlor'&&!types(d,'bell');
 case 'bell':return d.type==='horn hoparlor'&&/kasasi|hoparlor borusu/.test(norm(d.spec));
 case 'cabinet':return d.g===4&&d.type.includes('kabin hoparlor');
 case 'pulpit':return d.g===9&&/kursu|gooseneck/.test(norm(d.spec));
 case 'projector':return d.type==='projektor hoparlor';
 case 'mixamp':return d.g===2&&d.type.includes('mikser amplifikator');
 case'mic':return d.g===9;case'ceiling':return d.g===5&&d.type==='tavan hoparlor'&&/hoparl[oö]r/i.test(d.spec)&&!/arka kapak$/i.test(d.p.m);case'wall':return d.g===5&&d.type==='duvar hoparlor';case'column':return d.type.includes('sutun')&&d.type.includes('hoparlor');case'speaker':return [4,5].includes(d.g)&&!types(d,'bell')&&!d.type.includes('aksesuar')&&!/arka kapak$/i.test(d.p.m);case'amp':return [2,3].includes(d.g)&&d.type.includes('amplifikator');case'mixer':return d.g===2&&d.type.includes('mikser');case'light':return d.g===10;case'cable':return d.g===12&&d.type.includes('kablo');case'connector':return d.g===12&&d.type.includes('konnektor');case'conference':return d.g===7;case'alert':return d.g===1;case'accessory':return d.type.includes('aksesuar')||d.g===13;default:return true}}
const STOP=new Set('bana bir icin istiyorum istiyoruz lazim gerekli oner onerir misin goster bulun bul ariyorum olan urun urunler modeller model hangi hangisi ne nedir var mi mu daha ve ile olarak adet tane butcem butce kadar altinda alti alt almaliyim nasil uygun'.split(' '));
function query(raw,docs){let s=String(raw||''), n=norm(s), max=null, currency=null;
let m=s.match(/([\d.,]+)\s*(USD|EURO|EUR|\$|€|dolar|avro)\s*(?:altında|altı|alti|altinda|alt|veya daha az|(?:ye|ya|e)?\s*kadar|bütçe(?:m)?|butce(?:m)?)?/i);
if(!m)m=s.match(/(?:bütçem|butcem|bütçe|butce)\s*[:=]?\s*([\d.,]+)\s*(USD|EURO|EUR|\$|€|dolar|avro)/i);
if(m){max=price(m[1]);currency=/^(USD|\$|dolar)$/i.test(m[2])?'USD':'EUR';n=norm(s.replace(m[0],' '))}
n=n.replace(/\b(hoparler|hoparlorler|hoperlor)\b/g,'hoparlor').replace(/\b(sertifikali|sertifikasi|gucunde|renkli|guc|sistemi|sistem|hatli|tipi|olsun|modeli|olmalidir|veya|yuksek|adet)\b/g,' ').replace(/\s+/g,' ').trim();
n=n.replace(/\bmikrafon\b/g,"mikrofon");n=n.replace(/\b(?:driver(?:lar\w*|i|ler\w*)?|surucu\w*|d[aıi]rayvir|drayvir|driverunit)\b/g,'driver').replace(/\b(?:membran\w*|diyafram\w*)\b/g,'membran').replace(/\b(?:horn\w*|borulu|ru[op]or\w*)\b/g,'horn').replace(/\bhoparlor\w*\b/g,'hoparlor');
const worship=/\b(?:cami\w*|mescit\w*|minare\w*|ezan\w*)\b/.test(n);
let kind=/\bmembran\b/.test(n)?'membrane':/\bdriver\b/.test(n)?'driver':/\b(?:boru\w*|kasa\w*|huni\w*)\b/.test(n)&&/horn|hoparlor|minare/.test(n)?'bell':/\bhorn\b/.test(n)?'horn':'';
if(worship||kind){
 n=n.replace(/\b(?:cami\w*|mescit\w*|minare\w*|ezan\w*|kullanilan|kullanilacak|marka\w*|dis mekan|yedek|unite\w*|unit|hoparlorleri|seslendirme|modelleri|fiyat\w*)\b/g,' ').replace(/\s+/g,' ').trim();
 if(kind)n=n.replace(/\b(?:lar|ler|icin|uyumlu|hoparloru|dis|mekan|tane|markali|modellerini|onerisi)\b/g,' ').replace(/\b(?:driver|membran|horn|hoparlor|boru\w*|kasa\w*|huni\w*)\b/g,' ');
}
let category=''; if(/\bmikrofon\s+(ayak|stand|kablo)/.test(n))category=n.includes('kablo')?'cable':'accessory';else if(/\btavan\b/.test(n))category='ceiling';else if(/\bduvar\b/.test(n))category='wall';else if(/\bsutun\b/.test(n))category='column';else if(/\bmikrofon\b/.test(n))category='mic';else if(/\bamplifikator\b/.test(n))category='amp';else if(/\bmikser\b/.test(n))category='mixer';else if(/\bhoparlor\b/.test(n))category='speaker';else if(/\bkonnektor\b/.test(n))category='connector';else if(/\bkablo\b/.test(n))category='cable';
if(kind)category=kind;
else if(worship&&!category&&!/\b(?:nsu|su|hm|sc|nsc|sdb)\d/.test(n))category='mosque';
if(worship&&category==='speaker')category=/minare|ezan/.test(norm(raw))?'horn':'mosque';
if(worship&&/kursu|mihrap/.test(n))category='pulpit';
if(worship)n=n.replace(/\b(?:kursu|mihrap|hoparlor|icin|uygun|lazim|gerekli|sistemi|icinde|marka|anons|urunleri|ses|onerisi)\b/g,' ');
let brand='';for(const b of [...new Set(docs.map(d=>d.brand))].sort((a,b)=>b.length-a.length)){if(b&&(' '+n+' ').includes(' '+b+' ')){brand=b;n=(' '+n+' ').replace(' '+b+' ',' ').trim();break}}
const tech={volts:[...n.matchAll(/\b(\d+)v\b/g)].map(x=>x[1]).filter(v=>v!=='100'),v100:/\b100v\b/.test(n),w:[...n.matchAll(/\b(\d+(?:[.,]\d+)?)w\b/g)].map(x=>Number(x[1].replace(',','.'))),ohm:[...n.matchAll(/\b(\d+(?:[.,]\d+)?)ohm\b/g)].map(x=>x[1]),codes:[...n.matchAll(/\b(?:en54(?:\s*24)?|ip\d+)\b/g)].map(x=>x[0].replace(/\s+/g,''))};
n=n.replace(/\b\d+(?:[.,]\d+)?(?:w|ohm|v)\b/g,' ').replace(/\b(?:en54(?:\s*24)?|ip\d+)\b/g,' ');
let catWords={pulpit:['mikrofon'],mic:['mikrofon'],ceiling:['tavan','hoparlor'],wall:['duvar','hoparlor'],column:['sutun','hoparlor'],speaker:['hoparlor'],amp:['amplifikator'],mixer:['mikser'],cable:['kablo'],connector:['konnektor']}[category]||[];
let words=n.split(' ').filter(w=>w&&!STOP.has(w)&&!catWords.includes(w));return {empty:!!s.trim()&&!category&&!brand&&max==null&&!words.length&&!Object.values(tech).some(x=>x===true||x.length),category,brand,max,currency,tech,words,strict:/\balti(?:nda)?\b/.test(norm(raw))}}
function testCriteria(d,opts){let q=opts.query||{}, t=q.tech||{}, checks=[];const check=(name,ok)=>checks.push({name,ok:!!ok});
if(q.empty)check('Arama ifadesi',false);if(q.category)check('Ürün tipi',types(d,q.category));if(opts.category)check('Seçilen ürün tipi',types(d,opts.category));
if(opts.group)check('Ürün grubu',d.g===Number(opts.group));if(q.brand)check('Marka',d.brand===q.brand);if(opts.brand)check('Seçilen marka',d.brand===norm(opts.brand));
(t.volts||[]).forEach(v=>check(v+' V',norm(d.spec).split(' ').includes(v+'v')));
if(t.v100||opts.v100)check('100V',d.v100);
(t.w||[]).forEach(w=>check(w+' W',(t.v100&&types(d,'speaker')?d.tapWatts:d.watts).includes(w)));(t.ohm||[]).forEach(v=>check(v+' Ω',new RegExp('(^| )'+v.replace('.','\\.')+'ohm( |$)').test(d.txt)));
(t.codes||[]).forEach(c=>check(c.toUpperCase(),c==='en54'?/\ben54\b/.test(d.txt):c==='en5424'?/\ben54\s*24\b/.test(d.txt):d.txt.split(' ').includes(c)));
(q.words||[]).forEach(w=>check(w,(w.length>=2&&d.model.startsWith(compact(w)))||d.txt.split(' ').some(t=>t===w|| (w.length>=3&& !/\d/.test(w)&&t.startsWith(w)))));
if(q.max!=null)check('Sorgu bütçesi ≤ '+q.max+' '+(q.currency||''),d.price!=null&&(q.strict?d.price<q.max:d.price<=q.max)&&(!q.currency||d.currency===q.currency));if(opts.max!=null)check('Seçilen bütçe ≤ '+opts.max+' '+(opts.currency||''),d.price!=null&&d.price<=opts.max&&(!opts.currency||d.currency===opts.currency));
return checks}
function find(docs,raw='',opts={}){let e=exact(opts.group?docs.filter(d=>d.g===Number(opts.group)):docs,raw);const q=query(raw,docs);let rows=opts.group||opts.brand||opts.category||opts.max!=null||opts.v100?e.filter(d=>testCriteria(d,{...opts,query:{}}).every(x=>x.ok)):e;if(e.length)return {rows,query:q,exact:true};if(/^\d{6,}$/.test(String(raw).trim()))return{rows:[],query:q,exact:false};
rows=unique(docs.filter(d=>testCriteria(d,{...opts,query:q}).every(c=>c.ok)));if(q.category==='mosque')rows.sort((a,b)=>Number(types(b,'driver'))-Number(types(a,'driver')));
if(q.max!=null||opts.max!=null||opts.sort==='price')rows.sort((a,b)=>a.currency.localeCompare(b.currency)||(a.price??Infinity)-(b.price??Infinity));return {rows,query:q,exact:false}}
function power(docs,count,tap,reserve=20,max=null,currency='USD'){count=Number(count);tap=Number(tap);reserve=Number(reserve);if(!Number.isInteger(count)||count<1||!Number.isFinite(tap)||tap<=0||!Number.isFinite(reserve)||reserve<0||reserve>100)return null;
const total=Number((count*tap).toFixed(6)), minimum=Number((total*(1+reserve/100)).toFixed(6));const rows=unique(docs.filter(d=>types(d,'amp')&&d.v100)).map(d=>{const lines=(d.p.sp||[]).filter(s=>/\b(?:güç|power)\s*:\s*\d+(?:[.,]\d+)?\s*w\s*rms\b/i.test(s));const cap=lines.length===1?watts(lines[0])[0]:null;return {d,cap}}).filter(x=>x.cap!=null&&x.cap>=minimum&&(max==null||(x.d.price!=null&&x.d.price<=max&&x.d.currency===currency))).sort((a,b)=>a.cap-b.cap||(a.d.price??Infinity)-(b.d.price??Infinity));return{total,minimum,rows,count,tap,reserve}}
function accessories(docs,model){let found=exact(docs,model);if(found.length!==1)return {found,rows:[]};let d=found[0];let rows=[];if(d.brand==='zenith audio'&&/^(mc|md)\d/.test(d.model)){rows=unique(docs).filter(x=>x.brand===d.brand&&x.type.includes('aksesuar')&&/\bmc ve md serisi\b/.test(norm(x.spec))&&/braket/.test(norm(x.spec)));}
if(types(d,'driver')){
 const base=compact(d.p.m.split('/')[0]),ohm=d.txt.match(/\b\d+ohm\b/)?.[0];
 const size=x=>norm(x.spec).match(/\b(\d+)\s*mm\b/)?.[1];
 rows=unique(docs).filter(x=>types(x,'membrane')&&x.brand===d.brand&&compact(x.spec.split(/membran/i)[0])===base&&ohm&&x.txt.split(' ').includes(ohm));
 const conflict=rows.some(x=>size(x)&&size(d)&&size(x)!==size(d));
 return {found,rows,notes:d.p.a||'',part:true,series:!rows.length?'Bu model ve empedans için katalogda membran eşleşmesi yok.':conflict?'Ölçü farkı var. Model ve empedans eşleşiyor ancak katalogdaki milimetre değerleri farklı. Parça uygunluğunu üreticiyle doğrulayın.':'Membran açıklamasındaki seri ve empedans eşleşiyor. Montaj ölçülerini ve ürün revizyonunu doğrulayın.'};
}
return {found,rows,notes:d.p.a||'',series:rows.length?'Katalogda MC/MD serisi için belirtilen braketler; montaj yöntemi ve taşıma kapasitesi ayrıca doğrulanmalı.':''}}
function intent(raw){const n=norm(raw);let m=String(raw).match(/(\d+)\s*(?:adet|tane|x|×)\s*(\d+(?:[.,]\d+)?)\s*(?:watt|w)\b/i);if(m&&!/ohm|\b(?:4|8|16|70)v\b/.test(n)&&/amplifikator|hoparlor|100v/.test(n))return{mode:'power',count:+m[1],tap:+m[2].replace(',','.')};if(/karsilastir|\bvs\b/.test(n)){const a=String(raw).replace(/karşılaştır(?:mak istiyorum)?|karsilastir/ig,'').trim().split(/\s+(?:ile|vs\.?|ve)\s+/i);if(a.length===2)return{mode:'compare',a:a[0].trim(),b:a[1].trim()}}if(/aksesuar|montaj aparat|braket/.test(n)){let a=String(raw).match(/^([A-Z0-9][A-Z0-9\- /]*?)(?:\s+(?:için|icin|ile|uyumlu|montaj|aksesuar|braket))/i);if(a)return{mode:'accessory',model:a[1].trim()}}
if(/restoran|restaurant|kafe|otel|magaza|okul|mekan|metrekare|\bm2\b/.test(n)&&/sistem|muzik|seslendirme/.test(n))return{mode:'project',area:Number((n.match(/(\d+)\s*(?:metrekare|m2)\b/)||[])[1])||'',venue:/restoran|restaurant|kafe/.test(n)?'restaurant':/otel/.test(n)?'hotel':/magaza/.test(n)?'shop':/okul/.test(n)?'school':'other'};return{mode:'find'}}
const api={norm,compact,price,watts,build,exact,types,query,testCriteria,find,power,accessories,intent,unique};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MikafonAdvisor=api;
})(typeof window!=='undefined'?window:this);
