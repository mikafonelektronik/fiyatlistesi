/* Belge penceresi: teknik föy, CE belgesi ve sertifikalar sitenin içinde açılır (Geri, Kaydet, Gönder) */
(function(){'use strict';
if(window.MikafonBelge||!window.HTMLDialogElement||!window.fetch||!window.Promise)return;
var K=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,''),D=null,$={},ac=null,zm=1,son=0,kap=null,bk=0;
var IK={g:'<path d="M15 5l-7 7 7 7"/>',k:'<path d="M12 4v11M7.5 10.8L12 15.3l4.5-4.5M5 19.5h14"/>',s:'<path d="M20.5 3.5L10 14M20.5 3.5l-6.6 17-3.9-6.5L3.5 10z"/>'};
var ik=function(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IK[n]+'</svg>'};
var CSS='.blg{border:0;padding:0;margin:0;width:100vw;max-width:none;height:100vh;height:100dvh;max-height:none;background:#e6eaf0;color:#0a1a2f;font-family:inherit;overflow:hidden}.blg[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}.blg::backdrop{background:#0f2a4a}'
+'.blg *{box-sizing:border-box}.blg svg{width:20px;height:20px;flex:none}.blg button{font:600 15px/1 inherit;font-family:inherit;height:48px;border-radius:14px;border:1px solid transparent;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 18px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:scale .14s cubic-bezier(.23,1,.32,1)}.blg button:active{scale:.97}.blg button:focus-visible{outline:3px solid #19b4e6;outline-offset:2px}.blg button:disabled{opacity:.45}'
+'.blg-u{background:#0f2a4a;color:#fff;display:grid;grid-template-columns:84px minmax(0,1fr) 84px;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px}.blg-u .g{height:44px;width:84px;padding:0 10px 0 6px;background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.22);color:#fff;gap:4px}.blg-t{text-align:center;min-width:0;min-height:52px;display:flex;flex-direction:column;justify-content:center}.blg-t b{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;font-size:16px;line-height:21px;font-weight:700}.blg-t.u b{font-size:14px;line-height:18px}.blg-t span{font-size:12px;line-height:16px;color:#a9d8ef}'
+'.blg-o{overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px;touch-action:pan-x pan-y pinch-zoom}.blg-s{position:relative;margin:0 auto 12px;width:100%;background:#fff;box-shadow:0 1px 3px rgba(10,26,47,.16),0 8px 24px rgba(10,26,47,.10);aspect-ratio:210/297}.blg-s:last-child{margin-bottom:0}.blg-s canvas{display:block;width:100%;height:100%}'
+'.blg-m{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-size:14px;line-height:21px;color:#51617a}.blg-m i{width:30px;height:30px;border-radius:50%;border:3px solid #cfe0ee;border-top-color:#19b4e6;animation:blgd .8s linear infinite}@keyframes blgd{to{rotate:360deg}}.blg-m a{color:#1d5fae;font-weight:600}'
+'.blg-a{background:#fff;border-top:1px solid #dfe4ec;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px))}.blg .k{background:#fff;border-color:#c9d3e0;color:#0f2a4a}.blg .s{background:#0f2a4a;color:#fff}'
+'.blg-n{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));translate:-50% 0;width:max-content;max-width:calc(100% - 32px);background:#0a1a2f;color:#fff;border-radius:12px;padding:10px 14px;font-size:13px;line-height:18px;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}.blg-n.v{opacity:1}'
+'@media(min-width:700px){.blg-s{width:min(100%,840px)}.blg-o{padding:20px}.blg-a{display:flex;justify-content:center}.blg-a button{width:200px}}@media(prefers-reduced-motion:reduce){.blg-m i{animation-duration:2.4s}.blg button{transition:none}}@media print{.blg{display:none!important}}';
function kur(){
 var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
 D=document.createElement('dialog');D.className='blg';D.setAttribute('aria-labelledby','blg-b');
 D.innerHTML='<div class="blg-u"><button type="button" class="g">'+ik('g')+'Geri</button><div class="blg-t"><b id="blg-b"></b><span></span></div><div></div></div><div class="blg-o" tabindex="-1"></div><div class="blg-a"><button type="button" class="k">'+ik('k')+'Kaydet</button><button type="button" class="s">'+ik('s')+'Gönder</button></div><div class="blg-n" role="status"></div>';
 document.body.appendChild(D);
 var q=function(c){return D.querySelector(c)};$={g:q('.g'),b:q('b'),t:q('.blg-t span'),o:q('.blg-o'),k:q('.k'),s:q('.s'),n:q('.blg-n')};
 $.g.onclick=geri;$.k.onclick=kaydet;$.s.onclick=gonder;
 D.addEventListener('cancel',function(e){e.preventDefault();geri()});
 $.o.addEventListener('click',function(e){var c=e.target.closest('canvas');if(!c)return;var t=Date.now();if(t-son<340){son=0;buyut(e)}else son=t});
 var z;addEventListener('resize',function(){if(ac){clearTimeout(z);z=setTimeout(ciz,180)}});
}
function not(m){$.n.textContent=m;$.n.classList.add('v');clearTimeout(bk);bk=setTimeout(function(){$.n.classList.remove('v')},4200)}
var kb=null;function kut(){return kb||(kb=new Promise(function(ok,ol){if(window.pdfjsLib)return ok(window.pdfjsLib);var s=document.createElement('script');s.src=K+'vendor/pdfjs/pdf.min.js';s.onload=function(){var L=window.pdfjsLib;if(!L)return ol();L.GlobalWorkerOptions.workerSrc=K+'vendor/pdfjs/pdf.worker.min.js';ok(L)};s.onerror=function(){kb=null;ol()};document.head.appendChild(s)}))}
function bosalt(){if(ac&&ac.pdf)ac.pdf.destroy();$.o.innerHTML='';ac=null}
/* u: adres; v: sayfada hazırlanan PDF (Listem, proje listesi), n: dosya adı */
function acil(u,ad,tur,v,n){
 if(!D)kur();if(ac)bosalt();zm=1;kap=document.activeElement;
 var A=ac={u:u,ad:ad,tur:tur,f:null,sy:[]};$.b.textContent=ad;$.t.textContent=tur;$.b.parentNode.classList.toggle('u',ad.length>18);$.k.disabled=$.s.disabled=true;$.n.classList.remove('v');
 $.o.innerHTML='<div class="blg-s"><div class="blg-m"><i></i>Belge açılıyor</div></div>';
 if(!D.open)D.showModal();$.o.scrollTo(0,0);$.g.focus({preventScroll:true});
 if(!(history.state&&history.state.blg))history.pushState({blg:1},'');
 (v?Promise.resolve(v.buffer?v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength):v):fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})).then(function(b){
  if(ac!==A)return;n=n||(ad+' '+tur).replace(/[\/\\:*?"<>|]+/g,'-')+'.pdf';A.f=new File([b],n,{type:'application/pdf'});$.k.disabled=$.s.disabled=false;
  return kut().then(function(L){return L.getDocument({data:new Uint8Array(b.slice(0)),isEvalSupported:false}).promise}).then(function(p){
   if(ac!==A){p.destroy();return}A.pdf=p;var i,P=[];for(i=1;i<=p.numPages;i++)P.push(p.getPage(i));
   return Promise.all(P).then(function(S){if(ac!==A)return;$.o.innerHTML='';A.sy=S.map(function(s,i){var v=s.getViewport({scale:1}),d=document.createElement('div'),c=document.createElement('canvas');d.className='blg-s';d.style.aspectRatio=v.width+'/'+v.height;c.setAttribute('role','img');c.setAttribute('aria-label',ad+' '+tur+(S.length>1?', sayfa '+(i+1):''));d.appendChild(c);$.o.appendChild(d);return {s:s,d:d,c:c,w:v.width,g:0,r:null}});return ciz()})})
 }).catch(function(){if(ac!==A)return;$.o.innerHTML='<div class="blg-s"><div class="blg-m">Belge burada gösterilemedi.'+(u?'<a target="_blank" rel="noopener">Tarayıcıda aç</a>':'Kaydet düğmesi çalışır.')+'</div></div>';if(u)$.o.querySelector('a').href=u});
}
/* ekran çözünürlüğünde çizer; büyütünce yeniden, daha net çizer */
function ciz(){var A=ac;if(!A)return;A.sy.forEach(function(y){var g=Math.min(2600,Math.round(y.d.clientWidth*Math.min(3,Math.max(2,devicePixelRatio||1))));if(!g||y.g===g)return;y.g=g;if(y.r)y.r.cancel();var v=y.s.getViewport({scale:g/y.w}),t=document.createElement('canvas');t.width=Math.round(v.width);t.height=Math.round(v.height);y.r=y.s.render({canvasContext:t.getContext('2d',{alpha:false}),viewport:v});y.r.promise.then(function(){y.r=null;y.c.width=t.width;y.c.height=t.height;y.c.getContext('2d').drawImage(t,0,0);t.width=t.height=0},function(){})})}
function buyut(e){var c=e.target.closest('.blg-s'),r=c.getBoundingClientRect(),o=$.o.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;zm=zm>1?1:2.2;
 ac.sy.forEach(function(q){q.d.style.width=zm>1?Math.round(q.d.clientWidth*zm)+'px':''});r=c.getBoundingClientRect();$.o.scrollLeft+=r.left+x*r.width-(o.left+o.width/2);$.o.scrollTop+=r.top+y*r.height-(o.top+o.height/2);ciz()}
function kapat(){if(!D||!D.open)return;D.close();bosalt();if(kap&&kap.focus)kap.focus({preventScroll:true})}
function geri(){if(history.state&&history.state.blg)history.back();else kapat()}
/* pencere açıkken geri tuşu yalnızca belgeyi kapatır, alttaki pencere açık kalır */
addEventListener('popstate',function(e){if(D&&D.open){e.stopImmediatePropagation();kapat()}},true);
addEventListener('pageshow',function(e){if(e.persisted&&D&&D.open&&!(history.state&&history.state.blg))kapat()});
var dok=matchMedia('(pointer:coarse)'),ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),uyg=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
function pay(f){return navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})}
function indir(f){var l=URL.createObjectURL(f),a=document.createElement('a');a.href=l;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(l)},60000)}
/* dosyayı kaydeder ya da gönderir; haber: kısa bilgi gösteren işlev, u ve yazi: bilgisayarda WhatsApp'a giden bağlantı ve metin */
function dk(f,haber){if(ios&&(uyg||/^image/.test(f.type))&&pay(f)){haber(/^image/.test(f.type)?'Listeden Görüntüyü Kaydet\'i seçin':'Listeden Dosyalara Kaydet\'i seçin');navigator.share({files:[f]}).catch(function(e){if(e&&e.name!=='AbortError')indir(f)});return}indir(f);if(!ios)haber('İndirildi')}
function dg(f,haber,yazi,u){var y=function(){if(u)window.open('https://wa.me/?text='+encodeURIComponent(yazi+'\n'+new URL(u,location.href).href),'_blank','noopener');else{indir(f);haber('Belge indirildi, mesajınıza ekleyebilirsiniz')}};if(dok.matches&&pay(f))navigator.share({files:[f]}).catch(function(e){if(e&&e.name!=='AbortError')y()});else y()}
function kaydet(){if(ac&&ac.f)dk(ac.f,not)}
function gonder(){if(ac&&ac.f)dg(ac.f,not,ac.ad+' '+ac.tur,ac.u)}
function bilgi(a){var u=a.getAttribute('href')||'',ce=/(^|\/)ce\/[^\/]+\.pdf/.test(u),b=/(^|\/)belgeler\//.test(u),c=a.closest('.pc'),ad='';
 if(b){var t=a.querySelector('h2,h3,b,strong,.t');return [t?t.textContent.trim():'Belge',a.getAttribute('data-tur')||'Sertifika']}
 if(c&&c.querySelector('.model'))ad=c.querySelector('.model').textContent;else ad=a.getAttribute('data-ad')||urun(u);
 return [ad.replace(/\s+/g,' ').trim()||'Mikafon',ce?'CE Belgesi':'Teknik Föy']}
function urun(u){var k=(u.match(/\/(\d{6,})/)||[])[1],r='';try{(window.CATALOG||CATALOG).groups.some(function(g){return g.items.some(function(i){return String(i.s)===k&&(r=i.m)})})}catch(e){}return r}
document.addEventListener('click',function(e){if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('download')||!/^[^:]*\.pdf(\?|$)/.test(a.getAttribute('href')))return;if(a.closest('.blg'))return;e.preventDefault();var b=bilgi(a);acil(a.href,b[0],b[1])});
document.addEventListener('touchstart',function(e){var a=e.target.closest&&e.target.closest('a[href$=".pdf"]');if(a)kut().catch(function(){})},{passive:true});
window.MikafonBelge={ac:acil,pdf:function(v,ad,tur,n){acil('',ad,tur,v,n)},kaydet:dk,gonder:dg,ik:ik};
})();
