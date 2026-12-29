/* Windows bilgisayarlarda pencereler donmadan açılsın */
(function(){'use strict';
var W=/Windows/i.test(navigator.userAgent)&&!!window.createImageBitmap&&!!window.fetch&&!!window.Worker;window.HZL=W;
/* resim ekrana basılmadan önce arkada açılır */
window.HZD=function(i){if(!W||!i.decode)return;var f=i.onload;i.onload=function(){i.decode().then(f,f)}};if(!W)return;
/* 6 x 4 kareli şerit arka planda (Worker) açılır ve 24 küçük kareye bölünür; Image gibi kullanılır, .kr kareler */
var is=null,no=0,bk={};
function isci(){if(is!==null)return is;try{is=new Worker(URL.createObjectURL(new Blob(["onmessage=function(e){var q=e.data;fetch(q.u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(m){var w=m.width/6,h=m.height/4,o=Math.min(1,q.en/w),L=[];for(var i=0;i<24;i++)L.push(createImageBitmap(m,Math.round(i%6*w),Math.round((i/6|0)*h),Math.round(w),Math.round(h),{resizeWidth:Math.round(w*o),resizeHeight:Math.round(h*o),resizeQuality:'high'}));return Promise.all(L).then(function(k){m.close();postMessage({n:q.n,k:k},k)})}).catch(function(){postMessage({n:q.n})})}"],{type:'text/javascript'})));is.onmessage=function(e){var f=bk[e.data.n];delete bk[e.data.n];if(f)f(e.data.k)};is.onerror=function(){is=false;Object.keys(bk).forEach(function(n){var f=bk[n];delete bk[n];f()})}}catch(e){is=false}return is}
window.HZS=function(en){var o={ok:0,width:0,height:0};
function eski(u){var i=new Image();i.onload=function(){o.b=i;if(o.onload)o.onload()};i.onerror=function(){if(o.onerror)o.onerror()};i.src=u}
Object.defineProperty(o,'src',{set:function(u){if(!isci()){eski(u);return}var n=++no;bk[n]=function(k){if(!k){eski(u);return}o.kr=k;o.width=k[0].width*6;o.height=k[0].height*4;if(o.onload)o.onload()};is.postMessage({n:n,u:new URL(u,location.href).href,en:en})}});return o};
/* tek büyük resim: arkada açılır ve istenen genişliğe küçültülür; .b hazır resim */
window.HZB=function(en){var o={ok:0};function eski(u){var i=new Image();i.onload=function(){o.b=i;if(o.onload)o.onload()};i.onerror=function(){if(o.onerror)o.onerror()};i.src=u}
Object.defineProperty(o,'src',{set:function(u){fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return createImageBitmap(b,{resizeWidth:en,resizeQuality:'high'})}).then(function(b){o.b=b;setTimeout(function(){if(o.onload)o.onload()},0)},function(){eski(u)})}});return o};
/* tuvalin altına ya da üstüne sabit katman */
window.HZT=function(cv,ust){var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.pointerEvents='none';c.width=c.height=1;cv.parentNode.insertBefore(c,ust?cv.nextSibling:cv);return{c:c,x:c.getContext('2d'),boy:function(w,h){if(c.width!==w||c.height!==h){c.width=w;c.height=h}else{this.x.setTransform(1,0,0,1,0,0);this.x.clearRect(0,0,w,h)}},gor:function(v){v=v?'':'hidden';if(c.style.visibility!==v)c.style.visibility=v}}};
})();
