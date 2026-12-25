/* Mikafon Çözüm Merkezi arayüzü. Arama motoru: advisor-engine.js */
(function(){
'use strict';
if(!window.MikafonAdvisor||!window.CATALOG||document.querySelector('.cz-launch'))return;
const st=document.createElement('style');st.id='cz-css';st.textContent=`
.cz-launch{position:fixed;right:16px;bottom:18px;z-index:89;height:40px;display:flex;align-items:center;gap:10px;padding:0 16px;border:1px solid #34618b;border-radius:999px;background:#0f2a4a;color:#fff;font:700 13px/1 Poppins,Arial;box-shadow:0 8px 25px #0f2a4a35;cursor:pointer}
.cz-launch svg{width:20px;height:20px}@media(hover:hover){.cz-launch:hover{background:#1d5fae}}
.cz-ov{--ink:#0a1a2f;--mut:#51617a;--blue:#1064ab;--deep:#0f2a4a;--cy:#19b4e6;--tint:#eaf5fd;--tb:#bfdcf0;--ln:#d9e2ec;position:fixed;inset:0;z-index:400;display:none;align-items:center;justify-content:center;padding:20px;background:#08172dbb;backdrop-filter:blur(3px);font:14px/1.5 Poppins,Arial,sans-serif;color:var(--ink)}
.cz-ov.open{display:flex}.cz-ov *{box-sizing:border-box;min-width:0}.cz-ov [hidden]{display:none!important}
.cz-ov button,.cz-ov input,.cz-ov select,.cz-ov textarea{font-family:inherit;color:inherit}.cz-ov button{cursor:pointer}
.cz-ov :focus-visible{outline:2px solid var(--cy);outline-offset:2px}
.cz-panel{position:relative;width:min(1200px,100%);height:min(880px,95dvh);display:flex;flex-direction:column;overflow:hidden;border-radius:18px;background:#f3f6fa;box-shadow:0 32px 110px #03182c70}
.cz-i{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.cz-i.back{transform:rotate(180deg)}
.cz-head{flex:none;display:flex;align-items:center;gap:16px;padding:14px 24px;color:#fff;background:linear-gradient(105deg,#0b223c,#154b79)}
.cz-head img{width:104px}.cz-head>div{flex:1;padding-left:16px;border-left:1px solid #ffffff38;font-size:18px;line-height:1.35;font-weight:700}.cz-head small{display:block;font-size:12px;font-weight:400;color:#c4d9ee}
.cz-beta{display:none}@keyframes czbeta{0%,100%{box-shadow:0 0 0 0 rgba(60,200,245,.6)}60%{box-shadow:0 0 0 5px rgba(60,200,245,0)}}
.cz-close{flex:none;width:42px;height:42px;display:grid;place-items:center;border:1px solid #ffffff40;border-radius:12px;background:#ffffff14;color:#fff!important}@media(hover:hover){.cz-close:hover{background:#ffffff2b}}
.cz-nav{flex:none;display:flex;gap:8px;padding:12px 24px;background:#fff;border-bottom:1px solid var(--ln)}
.cz-nav button{height:40px;display:flex;align-items:center;gap:8px;padding:0 16px;border:1px solid #cfdbe7;border-radius:8px;background:#fff;color:#1d5fae;font-size:13px;font-weight:600}
@media(hover:hover){.cz-nav button:hover{background:var(--tint)}}.cz-nav button[aria-current]{background:var(--blue);border-color:var(--blue);color:#fff}
.cz-nav i{min-width:20px;height:20px;padding:0 5px;border-radius:6px;display:grid;place-items:center;background:var(--cy);color:#04243a;font:700 12px/1 Poppins,Arial}
.cz-body{flex:1;overflow:auto;padding:24px;outline:0;overscroll-behavior:contain}.cz-ov .cz-body:focus-visible{outline:0}
.cz-foot{flex:none;display:flex;justify-content:space-between;gap:8px;padding:9px 24px;background:#fff;border-top:1px solid var(--ln);font-size:12px;color:var(--mut)}
.cz-ov h2,.cz-ov h3,.cz-ov h4,.cz-ov p{margin:0;font-family:inherit;color:var(--ink)}
.cz-ov h2{font-size:27px;line-height:1.2;letter-spacing:-.6px;font-weight:700}.cz-ov h2+p{margin-top:6px;color:var(--mut)}.cz-ov h3{font-size:18px;line-height:1.3;font-weight:700}
.cz-h3{margin:26px 0 12px!important}
.cz-btn{min-height:40px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 16px;border:1px solid var(--tb);border-radius:8px;background:#fff;color:var(--blue)!important;font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap}
@media(hover:hover){.cz-btn:hover{background:var(--tint)}}.cz-btn.p{background:var(--blue);border-color:var(--blue);color:#fff!important}@media(hover:hover){.cz-btn.p:hover{background:#0c5390}}.cz-btn.done{background:#e6f6ee;border-color:#a9dcc1;color:#11663a!important}.cz-wide{width:100%}
.cz-link{padding:4px 2px;border:0;background:none;color:var(--blue)!important;font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
/* arama */
.cz-sw{position:relative}.cz-search{height:58px;display:flex;align-items:center;gap:12px;padding:0 8px 0 18px;border:1px solid var(--tb);border-radius:12px;background:#fff;color:var(--blue);box-shadow:0 3px 12px #12365a0d}
.cz-search:focus-within{border-color:var(--cy);box-shadow:0 0 0 3px #28b8ee44}
.cz-search input{flex:1;height:44px;padding:0;border:0;outline:0!important;background:none;color:var(--ink);font-size:16px;-webkit-appearance:none;appearance:none}.cz-search .cz-btn{min-width:84px;height:40px}
.cz-line{display:flex;gap:10px}.cz-line .cz-search{flex:1}.cz-specb{height:58px;border-radius:12px;background:#fff}
.cz-sug{position:absolute;z-index:5;left:0;right:0;top:calc(100% + 6px);padding:8px;border:1px solid var(--tb);border-radius:12px;background:#fff;box-shadow:0 20px 44px #0f2a4a38}
.cz-sug button{width:100%;display:flex;align-items:center;gap:12px;padding:8px;border:0;border-radius:8px;background:none;text-align:left}@media(hover:hover){.cz-sug button:hover,.cz-sug button:focus{background:var(--tint)}}
.cz-sug button>span:not(.cz-pic):not(.cz-ti){flex:1}.cz-sug b{display:block;line-height:1.3}.cz-sug small{color:var(--mut);font-size:12px}.cz-sug strong{color:var(--blue);font-size:13px;white-space:nowrap}
.cz-sug .all{margin-top:6px;padding:10px 12px;background:var(--tint);color:#1b4f8e;font-weight:600;font-size:13px}.cz-sug kbd{padding:2px 8px;border-radius:6px;background:var(--blue);color:#fff;font:600 12px Poppins,Arial}
.cz-pic{flex:none;width:132px;height:132px;display:grid;place-items:center;overflow:hidden;padding:6px;border:1px solid #e1e6ec;border-radius:8px;background:#fff}.cz-pic{position:relative}.cz-pic img{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);object-fit:contain}.cz-pic.s img{inset:3px;width:calc(100% - 6px);height:calc(100% - 6px)}.cz-pic>span{width:100%;height:100%;background-repeat:no-repeat;background-size:800% 800%}.cz-pic.s{width:52px;height:52px;padding:3px}
/* ana ekran */
.cz-hero h2+p{margin-bottom:16px}.cz-ex{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.cz-ex button{height:32px;padding:0 13px;border:1px solid #cfdbe7;border-radius:8px;background:#fff;color:#23527f;font-size:13px}@media(hover:hover){.cz-ex button:hover{border-color:var(--blue);background:var(--tint)}}
.cz-tasks{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}
.cz-task{display:grid;grid-template-columns:52px 1fr;grid-template-rows:1fr auto;gap:14px;padding:18px;border:1px solid var(--tb);border-radius:12px;background:var(--tint);text-align:left}
@media(hover:hover){.cz-task:hover{border-color:var(--blue);background:#dceffb}}.cz-ti{width:52px;height:52px;display:grid;place-items:center;border-radius:10px;background:var(--blue);color:#fff}.cz-ti .cz-i,.cz-ti .cz-ni{width:26px;height:26px}
.cz-task b{display:block;font-size:17px;line-height:1.3}.cz-task small{display:block;margin-top:4px;font-size:13px;line-height:1.45;color:#3d506b}
.cz-task em{grid-column:1/-1;height:40px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:8px;background:var(--blue);color:#fff;font:600 13px Poppins,Arial}@media(hover:hover){.cz-task:hover em{background:#0c5390}}.cz-task em .cz-i{width:15px;height:15px}
.cz-ark{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}.cz-ark button{position:relative;height:128px;padding:0;border:0;border-radius:12px;overflow:hidden;background:#0f2a4a;color:#fff!important;text-align:left;-webkit-tap-highlight-color:transparent}.cz-ark img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 34%}.cz-ark button+button img{object-position:50% 18%}.cz-ark button::after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 20%,rgba(8,20,38,.9) 82%)}.cz-ark span{position:absolute;z-index:1;left:14px;right:12px;bottom:11px}.cz-ark b{display:block;font-size:16px;line-height:21px}.cz-ark small{display:block;font-size:12.500px;line-height:17px;color:#d6e6f4}
.cz-ar{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:#f3f7fb}.cz-ar header{flex:none;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:#fff;border-bottom:1px solid #d6e2ed}.cz-ar button{height:44px;border:0;background:none;display:flex;align-items:center;gap:6px;color:#1264ac;font:700 15px Poppins,Arial,sans-serif;cursor:pointer}.cz-ar .k{width:44px;justify-content:center;color:#0a1a2f}.cz-ar iframe{flex:1;width:100%;border:0}
.cz-fams{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.cz-fams.c3{grid-template-columns:repeat(3,1fr)}
.cz-fams button{min-height:76px;display:flex;align-items:center;gap:12px;padding:11px;border:1px solid var(--ln);border-radius:12px;background:#fff;text-align:left}@media(hover:hover){.cz-fams button:hover{border-color:var(--blue);background:var(--tint)}}.cz-fams b{display:block;font-size:14px;line-height:1.3}.cz-fams small{font-size:12px;color:var(--mut)}
#cz-res .cz-fams{grid-template-columns:repeat(2,1fr);gap:14px}
/* ürün bul */
.cz-find{display:grid;grid-template-columns:240px 1fr;gap:20px;margin-top:18px;align-items:start}.cz-find.solo{grid-template-columns:1fr}.cz-find.solo .cz-side{display:none!important}.cz-fd{display:none}
.cz-side{padding:16px;border:1px solid var(--ln);border-radius:12px;background:#fff}.cz-sf{margin:0 0 16px;padding:0;border:0}.cz-sf:last-child{margin:0}.cz-sf>label:not(.cz-chk),.cz-sf legend{display:block;margin-bottom:6px;padding:0;font-size:13px;font-weight:600}
.cz-ov select,.cz-sf input[type=number],.cz-spec textarea{width:100%;height:40px;padding:0 12px;border:1px solid #c5d2df;border-radius:8px;background:#fff;font-size:14px}
.cz-ov select{-webkit-appearance:none;appearance:none;padding-right:34px;text-overflow:ellipsis;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231064ab' stroke-width='2.500' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 11px center/15px}
@media(min-width:761px){.cz-side select{font-size:13px;padding-right:30px}}
.cz-two{display:grid;grid-template-columns:1fr 84px;gap:8px}
.cz-chk{display:flex;align-items:center;gap:9px;min-height:32px;font-size:14px;cursor:pointer}.cz-chk input{width:18px;height:18px;margin:0;flex:none;accent-color:var(--blue)}.cz-chk small{margin-left:auto;color:var(--mut);font-size:12px}
.cz-seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.cz-seg button{height:40px;border:1px solid #c5d2df;border-radius:8px;background:#fff;font-size:13px}.cz-seg button[aria-pressed=true]{border-color:var(--blue);background:var(--blue);color:#fff}
.cz-rh{min-height:40px;display:flex;align-items:center;gap:10px;margin-bottom:10px}.cz-rh h3{flex:1}.cz-rh>span{color:var(--mut);white-space:nowrap}.cz-fb{display:none}
#cz-res>.cz-btn:first-child{margin-bottom:10px}
.cz-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:12px;font-size:13px}.cz-chips>span{color:var(--mut)}
.cz-chip{height:32px;display:flex;align-items:center;gap:7px;padding:0 9px 0 12px;border:1px solid var(--blue);border-radius:8px;background:var(--tint);color:#0c4a80!important;font-size:13px;font-weight:600}.cz-chip .cz-i{width:13px;height:13px;stroke-width:2.600}@media(hover:hover){.cz-chip:hover{background:#d3eafa}}.cz-chip.off{border:1px dashed #b98a2f;background:#fff7e6;color:#7a5200!important;text-decoration:line-through}
.cz-info{display:flex;gap:10px;margin-bottom:12px;padding:11px 14px;border:1px solid var(--tb);border-radius:10px;background:var(--tint);font-size:13px;color:#1e3a59}.cz-info .cz-i{margin-top:1px;color:var(--blue)}.cz-info.w{border-color:#ecd3a0;background:#fff8ea;color:#5c4207}.cz-info.w .cz-i{color:#a36b00}
.cz-small{margin-bottom:12px!important;font-size:12px;color:var(--mut)!important}
.cz-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-bottom:14px}
.cz-card{display:grid;grid-template-columns:132px 1fr;grid-template-rows:auto 1fr auto auto;gap:12px 14px;padding:16px;border:1px solid var(--ln);border-radius:12px;background:#fff;box-shadow:0 2px 8px #12365a08}
.cz-card>*:not(.cz-pic):not(.cz-main){grid-column:1/-1}
.cz-main{display:flex;flex-direction:column;gap:8px;justify-content:center}.cz-tags{display:flex;flex-wrap:wrap;gap:8px}.cz-tags>*{height:32px;display:flex;align-items:center;padding:0 11px;border-radius:8px;font-size:13px;line-height:1;white-space:nowrap}.cz-tags b{background:#1d5fae;color:#fff;font-size:12px;letter-spacing:.04em}.cz-tags span{background:#eef4fb;color:#23405f}
.cz-card h4{font-size:19px;line-height:1.2;font-weight:700;letter-spacing:-.4px;overflow-wrap:anywhere}.cz-meta{display:flex;flex-wrap:wrap;gap:8px}
.cz-stock,.cz-price,.cz-ask{height:32px;display:flex;align-items:center;border-radius:8px;white-space:nowrap}.cz-stock{gap:7px;padding:0 10px;border:1px dashed #c5d0dd;background:#fafbfd;font-size:13px}.cz-stock i{font-style:normal;font-size:11px;color:var(--mut)}@media(hover:hover){.cz-stock:hover{border-color:var(--blue)}}
.cz-price{overflow:hidden;border:1px solid var(--cy)}.cz-price b{height:100%;display:flex;align-items:center;padding:1px 10px 0;line-height:1;background:var(--cy);color:#04243a;font-size:15px}.cz-price i{line-height:1;padding:0 9px;font-style:normal;font-weight:700;font-size:12px;color:#1d5fae}.cz-ask{padding:0 11px;background:#fff1d6;color:#7a4d00;font-size:13px;font-weight:600}
.cz-facts{margin:0;padding:0;list-style:none;display:grid;gap:4px;align-content:start;color:#26324a}.cz-facts li{display:flex;gap:10px;line-height:1.45;overflow-wrap:anywhere}.cz-facts li::before{content:'';flex:none;width:6px;height:6px;margin-top:.5em;border-radius:50%;background:var(--cy)}
.cz-more{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}.cz-more details{flex:1}.cz-more summary{min-height:32px;line-height:32px;color:var(--blue);font-size:13px;font-weight:600;cursor:pointer}.cz-more .cz-chk{height:32px;min-height:0;line-height:32px;font-size:13px;font-weight:600;color:var(--blue)}
.cz-part{height:32px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;border:1px solid var(--tb);border-radius:8px;background:var(--tint);color:#0c4a80!important;font-size:13px;font-weight:600}.cz-part .cz-i{width:14px;height:14px}
.cz-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cz-acts>*{height:32px;display:flex;align-items:center;justify-content:center;border:1px solid #c4e4f4;border-radius:8px;background:#f5fbfe;color:#2a5f8f!important;font-size:13px;font-weight:600;text-decoration:none}@media(hover:hover){.cz-acts>*:hover{background:#ddf0fb}}.cz-acts .done{background:#e6f6ee;border-color:#a9dcc1;color:#11663a!important}
.cz-empty{margin-bottom:14px;padding:22px;border:1px solid var(--ln);border-radius:12px;background:#fff;text-align:center}.cz-empty b{font-size:16px}.cz-empty p{color:var(--mut)}
.cz-spec{padding:16px;border:1px solid var(--tb);border-radius:12px;background:#fff}.cz-spec label{font-weight:600}.cz-spec textarea{height:auto;margin:8px 0 10px;padding:11px 12px;font-size:16px;line-height:1.5;resize:vertical}.cz-spec div{display:flex;gap:8px}
/* proje */
.cz-steps{display:flex;gap:8px;margin:0 0 18px;padding:0;list-style:none}.cz-steps li{flex:1;display:flex;align-items:center;gap:9px;padding-top:10px;border-top:3px solid #cbd7e3;color:var(--mut);font-size:13px;font-weight:600}.cz-steps i{flex:none;width:24px;height:24px;display:grid;place-items:center;border-radius:7px;background:#dbe4ed;font-style:normal;font-size:12px}.cz-steps .cz-i{width:14px;height:14px;stroke-width:3}.cz-steps .on,.cz-steps .ok{border-color:var(--blue);color:var(--ink)}.cz-steps .on i,.cz-steps .ok i{background:var(--blue);color:#fff}
.cz-places{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}.cz-places button{min-height:56px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 16px;border:1px solid var(--tb);border-radius:10px;background:#fff;font-size:15px;font-weight:600;text-align:left}@media(hover:hover){.cz-places button:hover{border-color:var(--blue);background:var(--tint)}}.cz-places .cz-i{width:15px;height:15px;color:var(--blue)}
.cz-ph{display:flex;align-items:center;gap:16px}.cz-ph>div{flex:1}
.cz-use{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0}.cz-use>span{flex:0 0 72px;font-size:13px;line-height:1.3;font-weight:600}.cz-use button{height:40px;padding:0 14px;border:1px solid #c5d2df;border-radius:8px;background:#fff;font-size:13px;font-weight:600}@media(hover:hover){.cz-use button:hover{background:var(--tint)}}.cz-use button[aria-pressed=true]{border-color:var(--blue);background:var(--blue);color:#fff}
.cz-proj{display:grid;grid-template-columns:1fr 344px;gap:18px;align-items:start}.cz-zones{display:grid;gap:10px}
.cz-zone{border:1px solid var(--ln);border-radius:12px;background:#fff;overflow:hidden}.cz-zone.has{border-color:#7fb9de}.cz-zone.open{border-color:var(--blue)}
.cz-zh{width:100%;min-height:74px;display:flex;align-items:center;gap:13px;padding:10px 14px;border:0;background:none;text-align:left}@media(hover:hover){.cz-zh:hover{background:#f5fbfe}}.cz-zh:focus-visible{outline-offset:-3px}.cz-zh>span:not(.cz-pic){flex:1}.cz-zh b{display:block;font-size:15px;line-height:1.3}.cz-zh small{font-size:13px;color:var(--mut)}.cz-zh em{display:flex;align-items:center;gap:5px;font-style:normal;font-size:13px;color:var(--mut);white-space:nowrap}.cz-zone.has em{color:#11663a;font-weight:600}.cz-zh em .cz-i{width:15px;height:15px}.cz-zh .ch{color:var(--blue)}.cz-zone.open .ch{transform:rotate(180deg)}
.cz-zb{padding:12px 14px 14px;border-top:1px solid var(--ln);background:#f8fbfd}.cz-zf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.cz-row{display:grid;grid-template-columns:52px 1fr auto 116px;align-items:center;gap:12px;margin-bottom:8px;padding:9px;border:1px solid var(--ln);border-radius:10px;background:#fff}.cz-row.sel{border-color:var(--blue);background:var(--tint)}.cz-row b{display:block;line-height:1.3}.cz-row small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;line-height:1.4;color:var(--mut)}.cz-row a{font-size:12px;font-weight:600;color:var(--blue)}.cz-row strong{font-size:14px;color:#1d5fae;white-space:nowrap}
.cz-step{height:40px;display:grid;grid-template-columns:36px 1fr 36px;overflow:hidden;border:1px solid #9fc6e2;border-radius:8px;background:#fff}.cz-step button{border:0;background:#eaf5fd;color:var(--blue);font-size:18px;font-weight:600;line-height:1}@media(hover:hover){.cz-step button:hover{background:#cfe7f8}}.cz-step input{width:100%;padding:0;border:0;text-align:center;font-size:15px;font-weight:600;-moz-appearance:textfield;appearance:textfield}.cz-step input::-webkit-inner-spin-button{display:none}
.cz-sum{position:sticky;top:0;padding:16px;border:1px solid var(--tb);border-radius:12px;background:#fff}.cz-sum h3{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:12px}.cz-sum h3 span{font-size:12px;font-weight:400;color:var(--mut)}.cz-none{padding:20px 14px;border:1px dashed #b9cbdc;border-radius:10px;color:var(--mut);text-align:center;font-size:13px}
.cz-items{max-height:306px;overflow:auto;display:grid;gap:12px;margin-bottom:12px}.cz-it{display:grid;grid-template-columns:52px 1fr 30px;gap:8px 11px;align-items:center;padding-bottom:12px;border-bottom:1px solid #e6ecf2}.cz-it b{display:block;line-height:1.3}.cz-it small{font-size:12px;color:var(--mut)}.cz-iq{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center}.cz-iq .cz-step{width:116px}
.cz-x{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:7px;background:none;color:var(--mut)!important}@media(hover:hover){.cz-x:hover{background:#fdeaea;color:#a32020!important}}.cz-x .cz-i{width:15px;height:15px}
.cz-tot{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;align-items:baseline;margin-bottom:12px}.cz-tot>b{display:grid;font-size:22px;line-height:1.3;text-align:right;color:#0c4a80}.cz-tot>span i{display:block;font-style:normal;font-size:12px;color:var(--mut)}.cz-tot small{grid-column:1/-1;font-size:12px;color:var(--mut)}
.cz-share{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
.cz-bar{flex:none;display:flex;align-items:center;gap:10px;padding:10px 24px;background:var(--deep);color:#fff}.cz-bar>span{flex:1}.cz-bar .p{border-color:#fff3}.cz-bar.project{display:none}
.cz-toast{position:absolute;left:50%;bottom:112px;z-index:9;width:max-content;transform:translateX(-50%);max-width:90%;padding:11px 18px;border-radius:10px;background:#0a1a2f;color:#fff;font-weight:600;font-size:13px;box-shadow:0 10px 30px #0006;text-align:center}
/* karşılaştır */
.cz-body h2+p+.cz-sw{margin-top:16px}.cz-tw{margin-top:18px;overflow-x:auto;border:1px solid var(--ln);border-radius:12px;background:#fff}
.cz-t{width:100%;min-width:calc(150px + var(--c)*200px);border-collapse:collapse;table-layout:fixed;font-size:14px}.cz-t th:first-child{width:180px}.cz-t th,.cz-t td{padding:11px 14px;border-bottom:1px solid #e6ecf2;border-left:1px solid #e6ecf2;text-align:left;vertical-align:top;white-space:pre-line;overflow-wrap:anywhere}.cz-t th:first-child{border-left:0}.cz-t tbody th{font-weight:600}.cz-t .d>*{background:var(--tint)}.cz-t td i{color:#6a788d}
.cz-t thead th{position:relative;vertical-align:bottom;white-space:normal;font-weight:400}.cz-t thead .cz-pic{width:110px;height:110px;margin-bottom:8px}.cz-t thead b{display:block;margin:0 0 10px;font-size:17px;line-height:1.25}.cz-t thead small{color:var(--mut);font-size:12px}.cz-tb{display:grid;gap:6px;margin-top:6px}.cz-t thead .cz-btn{width:100%;margin:0;padding-inline:6px}.cz-t thead .cz-x{position:absolute;right:6px;top:8px}
@media(max-width:1020px){.cz-items{max-height:none}.cz-proj{grid-template-columns:1fr}.cz-sum{position:static;scroll-margin-top:12px}.cz-bar.project{display:flex}.cz-find{grid-template-columns:210px 1fr}.cz-cards{grid-template-columns:1fr}.cz-fams{grid-template-columns:repeat(2,1fr)}#cz-res .cz-fams{grid-template-columns:repeat(2,1fr)}}
.cz-ph,.cz-proj{column-gap:18px}
@media(min-width:761px){.cz-side .cz-chk{gap:8px;font-size:13px}}
@media(min-width:1021px){.cz-side .cz-chk{white-space:nowrap}}
@media(min-width:761px) and (max-width:1020px){.cz-side .cz-chk{font-size:12px;gap:6px}}
 .cz-nav .cz-ni{width:20px;height:20px;flex:none;display:block}
 .cz-ov .cz-mh{margin:20px 0 10px;font-size:15px;line-height:22px;font-weight:700}.cz-mk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:64px;gap:8px}.cz-mk button{display:flex;align-items:center;gap:10px;min-width:0;padding:0 10px;border:1px solid #cfdfec;border-radius:12px;background:#fff;color:#0a1a2f!important;font-size:13px;line-height:18px;font-weight:700;text-align:left;-webkit-tap-highlight-color:transparent}.cz-mk i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:11px;background:#d9f3fc;color:#1d5fae}.cz-mk svg{display:block;width:24px;height:24px}.cz-mk span{min-width:0}.cz-mk button:active{border-color:#1264ac;background:#e6f1fa}.cz-mk button:active i{background:#1264ac;color:#fff}@media(max-width:375px){.cz-mk button{gap:8px;padding:0 8px;font-size:12px;line-height:16px}}
@media(min-width:761px){.cz-mk{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.cz-mk button{gap:12px;padding:0 12px;font-size:15px;line-height:20px}}@media(hover:hover){.cz-mk button:hover{border-color:var(--blue);background:var(--tint)}}
@media(min-width:761px){.cz-head>div{display:flex;align-items:center;min-height:42px}.cz-beta{display:inline-flex;align-items:center;gap:6px;height:22px;margin-left:10px;padding:0 9px;border-radius:11px;background:rgba(4,16,32,.45);color:#dcebf8;font-size:12px;line-height:1;font-weight:700}.cz-beta i{width:7px;height:7px;border-radius:50%;background:#3cc8f5;animation:czbeta 2s ease-in-out infinite}}@media(min-width:761px) and (prefers-reduced-motion:reduce){.cz-beta i{animation:none}}
@media(min-width:861px){.cz-tb{grid-template-columns:1fr 1fr;gap:8px}.cz-t thead .cz-chk{min-height:40px}}
@media(min-width:861px){.cz-line{display:grid;grid-template-columns:240px 1fr;gap:20px}.cz-line .cz-specb{order:-1;width:100%}}
@media(min-width:861px) and (max-width:1020px){.cz-line{grid-template-columns:210px 1fr}}
@media(min-width:761px){.cz-use{flex-wrap:nowrap}.cz-use button{flex:1 1 auto;padding:0 8px;white-space:nowrap}}
@media(min-width:761px) and (max-width:860px){.cz-use{flex-wrap:wrap}.cz-use>span{flex:0 0 100%}.cz-use>span br{display:none}}
@media(min-width:1021px){.cz-use{margin-right:362px}.cz-steps:has(~.cz-proj) li:last-child{flex:0 0 344px;margin-left:10px}.cz-ph>.cz-btn{flex:0 0 344px}.cz-sum:has(.cz-none){min-height:162px;display:flex;flex-direction:column}.cz-sum .cz-none{flex:1;display:grid;place-content:center;padding-block:8px}}
@media(max-width:760px){
 .cz-launch{bottom:88px;right:12px;font-size:12px;padding:0 12px}.cz-ov{padding:0}.cz-panel{height:100dvh;border-radius:0}.cz-head{padding:10px 14px;gap:11px}.cz-head img{width:80px}.cz-head>div{padding-left:11px;font-size:16px}.cz-head>div{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;min-width:0}.cz-head small{display:none}
 .cz-beta{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 9px;border-radius:11px;background:rgba(4,16,32,.45);color:#dcebf8;font-size:12px;line-height:1;font-weight:700}.cz-beta i{width:7px;height:7px;border-radius:50%;background:#3cc8f5;animation:czbeta 2s ease-in-out infinite}
 .cz-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 10px}.cz-nav button{position:relative;height:56px;flex-direction:column;justify-content:center;gap:4px;padding:0 2px;font-size:12px;line-height:1.1}.cz-nav span{white-space:nowrap}.cz-nav i{position:absolute;top:4px;right:6px}
 .cz-nav .cz-ni{width:23px;height:23px;flex:none;display:block}
 .cz-ov .cz-mh{margin:20px 0 10px;font-size:15px;line-height:22px;font-weight:700}.cz-mk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:64px;gap:8px}.cz-mk button{display:flex;align-items:center;gap:10px;min-width:0;padding:0 10px;border:1px solid #cfdfec;border-radius:12px;background:#fff;color:#0a1a2f!important;font-size:13px;line-height:18px;font-weight:700;text-align:left;-webkit-tap-highlight-color:transparent}.cz-mk i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:11px;background:#d9f3fc;color:#1d5fae}.cz-mk svg{display:block;width:24px;height:24px}.cz-mk span{min-width:0}.cz-mk button:active{border-color:#1264ac;background:#e6f1fa}.cz-mk button:active i{background:#1264ac;color:#fff}@media(max-width:375px){.cz-mk button{gap:8px;padding:0 8px;font-size:12px;line-height:16px}}
 .cz-body{padding:18px 14px}.cz-det{position:fixed;inset:0;z-index:500;background:#f4f2ed}.cz-det header{display:flex;align-items:center;justify-content:space-between;height:68px;padding:0 16px;border-bottom:1px solid #e3dfd5;background:#fff;color:#0a1a2f;font:700 16px/1.4 Poppins,Arial,sans-serif}.cz-det header button{width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:50%;background:#f4f2ed;color:#0a1a2f}.cz-det header svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.cz-det p{margin:40px 0;text-align:center;color:#5b6a80;font:400 14px/1.5 Poppins,Arial,sans-serif}.cz-det iframe{position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden}.cz-det.hazir iframe{visibility:visible}
 .cz-cards:has(.cz-k5){gap:12px}
 .cz-k5{position:relative;min-width:0;padding:16px;border:1px solid #dbe5ef;border-radius:16px;background:#fff;color:#0a1a2f;line-height:20px}
 .cz-k5 header{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;height:40px;margin-bottom:12px}.cz-k5 header>div{min-width:0}.cz-k5 small{display:block;font-size:12px;line-height:16px;font-weight:700;color:#1d5fae;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .cz-k5 h4{margin:0;font-size:18px;line-height:24px;font-weight:700;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cz-k5 h4.uz{font-size:14px}.cz-k5 h4 a{color:inherit!important;text-decoration:none}.cz-k5 h4 a::after{content:'';position:absolute;inset:0;z-index:1;border-radius:16px}
 .cz-kf{flex:none;display:flex;height:40px;border:1px solid #19b4e6;border-radius:12px;overflow:hidden;line-height:38px;font-weight:700}.cz-kf b{min-width:68px;padding:0 10px;background:#19b4e6;color:#0a1a2f;font-size:16px;text-align:center}.cz-kf i{width:46px;font-style:normal;font-size:12px;text-align:center;color:#1d5fae}.cz-kf.yok{padding:0 12px;font-size:13px;color:#1d5fae}
 .cz-kg{display:grid;grid-template-columns:108px minmax(0,1fr);gap:16px}.cz-k5 .cz-pic{position:relative;display:block;width:auto;height:108px;padding:0;border:1px solid #e1e9f1;border-radius:12px;background:#fff;overflow:hidden}.cz-k5 .cz-pic img{position:absolute;inset:7px;width:calc(100% - 14px);height:calc(100% - 14px);max-width:none;object-fit:contain}
 .cz-k5 ul{display:grid;grid-auto-rows:1fr;height:108px;margin:0;padding:0;list-style:none}.cz-k5 li{display:grid;grid-template-columns:18px max-content minmax(0,1fr);column-gap:8px;align-items:center;min-height:0;margin:0}.cz-k5 li+li{box-shadow:inset 0 1px #e6edf4}.cz-k5 li span{font-size:13px;color:#5b6a80;white-space:nowrap}.cz-k5 li b{font-size:13px;font-weight:700;text-align:right;white-space:nowrap}.cz-k5 li b.uz{font-size:12px;line-height:15px;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
 .cz-k5 svg{display:block;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.cz-ki{width:18px;height:18px;color:#19a3d2}
 .cz-k5 .cz-part{position:relative;z-index:1;width:100%;height:44px;margin-top:16px;border-radius:12px}
 .cz-k5 footer{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px}.cz-k5 footer>*{position:relative;box-sizing:border-box;width:auto;height:44px;min-height:0;margin:0;padding:0;display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #cfdeeb;border-radius:12px;background:#fff;color:#1264ac!important;font:700 13px/20px Poppins,Arial,sans-serif;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.cz-k5 footer svg{width:20px;height:20px}
 .cz-kc input{position:absolute;opacity:0;width:100%;height:100%;margin:0}.cz-kc svg,.cz-kc span{pointer-events:none}.cz-k5 .cz-kc:has(:checked){background:#0f2a4a;border-color:#0f2a4a;color:#fff!important}.cz-k5 .cz-kl.on{background:#fff5f7;border-color:#f0b9c4;color:#d8304f!important}.cz-kl.on path{fill:currentColor}.cz-k5 footer>:focus-visible,.cz-kc:has(:focus-visible){outline:3px solid #19b4e6;outline-offset:2px}
 @media(max-width:375px){.cz-k5{padding:12px}.cz-kg{grid-template-columns:96px minmax(0,1fr);gap:12px}.cz-k5 li{column-gap:6px}.cz-k5 li b{font-size:12px}.cz-k5 footer>*{gap:4px;font-size:12px}}
 @media(max-width:389px){.cz-head img{width:60px}}@media(prefers-reduced-motion:reduce){.cz-beta i{animation:none}}
 .cz-foot{padding:7px 14px;justify-content:center}.cz-foot span:first-child{display:none}.cz-ov h2{font-size:23px}
 .cz-search{height:54px;padding-left:14px;gap:9px}.cz-search .cz-btn{min-width:62px;height:40px;padding:0 12px}.cz-ex{flex-wrap:nowrap;margin-inline:-14px;padding-inline:14px;overflow-x:auto;scrollbar-width:none}.cz-ex button{flex:none}
 .cz-line{display:grid}.cz-specb{height:40px;border-radius:8px}
 .cz-tasks{grid-template-columns:1fr;gap:10px;margin-top:18px}.cz-task{grid-template-columns:46px 1fr 30px;grid-template-rows:auto;align-items:center;gap:12px;padding:14px}.cz-ti{width:46px;height:46px}.cz-task em{grid-column:auto;width:30px;height:30px;overflow:hidden;font-size:0;gap:0}
 .cz-ark{gap:10px;margin-top:10px}.cz-ark button{height:138px}.cz-ark b{font-size:14px;line-height:19px}.cz-ark small{font-size:11.500px;line-height:15px;min-height:30px}
 .cz-fams,.cz-fams.c3,#cz-res .cz-fams{grid-template-columns:1fr 1fr;gap:8px}.cz-fams button{gap:9px;padding:9px}.cz-fams b{font-size:13px}.cz-fams .cz-pic{width:44px;height:44px}
 .cz-find{display:block;margin-top:12px}.cz-side{display:none;margin-bottom:12px}.cz-find.open .cz-side{display:block}.cz-fb,.cz-fd{display:inline-flex}.cz-find.open{display:flex;flex-direction:column-reverse}.cz-find.open>*{width:100%}.cz-find.open{flex-direction:column}
 .cz-ov select,.cz-sf input[type=number]{font-size:16px}.cz-chk{min-height:40px}
 .cz-card{grid-template-columns:104px 1fr;padding:13px;gap:11px 12px}.cz-card .cz-pic{width:104px;height:104px}.cz-card h4{font-size:18px}
 .cz-steps li{font-size:12px;gap:6px;line-height:1.2}.cz-places{grid-template-columns:1fr 1fr;gap:8px}.cz-places button{padding:8px 12px;font-size:14px;line-height:1.3}
 .cz-ph{align-items:flex-start;flex-direction:column;gap:10px}.cz-use{flex-wrap:nowrap;overflow-x:auto;margin-inline:-14px;padding:3px 14px;scrollbar-width:none}.cz-use>span{display:none}.cz-use button{flex:none}
 .cz-zh{padding:10px;gap:10px}.cz-zh em{font-size:12px}.cz-zb{padding:10px}.cz-row{grid-template-columns:52px 1fr 116px;gap:8px 10px}.cz-row strong{grid-column:1/3;grid-row:2;align-self:center}.cz-row>div{grid-column:2/-1}.cz-row>.cz-btn,.cz-row>.cz-step{grid-column:3;grid-row:2}
 .cz-bar{padding:9px 14px}.cz-bar>span{font-size:13px;line-height:1.35}.cz-bar>span b{display:block;font-size:15px}
 .cz-t{min-width:calc(92px + var(--c)*130px);font-size:13px}.cz-t th:first-child{width:92px;position:sticky;left:0;z-index:1;background:#fff}.cz-t .d th:first-child{background:var(--tint)}.cz-t th,.cz-t td{padding:9px 10px}.cz-t thead .cz-pic{width:84px;height:84px}.cz-t thead b{font-size:15px}.cz-t thead .cz-chk{align-items:flex-start;font-size:12px;line-height:1.3}
}
@media(prefers-reduced-motion:reduce){.cz-ov *{transition:none!important;animation:none!important}}
@media(max-width:380px){.cz-nav button{font-size:11px}}
.cz-t thead .cz-chk{overflow-wrap:normal}.cz-side{padding-bottom:0}
@media(max-width:760px){.cz-side{padding-bottom:16px}.cz-t thead th:first-child{padding-inline:7px}.cz-t thead .cz-chk{display:grid;gap:5px;font-size:12px}}
`;document.head.append(st);
const A=window.MikafonAdvisor,BASE=window.MC_BASE||'';
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n);
const money=(n,c)=>n==null?'Fiyat sorunuz':nf(n)+' '+(c==='EUR'?'EUR':'USD');
const fold=x=>String(x??'').normalize('NFC').replace(/[âàá]/g,'a').replace(/[ÂÀÁ]/g,'A').replace(/[îí]/g,'i').replace(/[ÎÍ]/g,'İ').replace(/[ûú]/g,'u').replace(/[ÛÚ]/g,'U').replace(/[’‘`´]/g,"'");
const N=x=>A.norm(fold(x)),C=x=>A.compact(fold(x));
const allDocs=A.build(window.CATALOG),docs=A.unique(allDocs);
docs.forEach(d=>{d.gs=[...new Set(allDocs.filter(x=>x.p.s===d.p.s&&x.p.m===d.p.m).map(x=>x.g))]});
const inG=(d,l)=>d.gs.some(n=>l.includes(n));
const byId=new Map(docs.map(d=>[d.id,d]));
docs.forEach((d,n)=>{d.n=n;d.txt=fold(d.txt).replace(/\bmatrix\b/g,'matriks').replace(/\bwi fi\b/g,'wifi').replace(/\bkonektor/g,'konnektor');d.s0=N((d.p.sp||[])[0]||'');d.all=[d.p.m,d.p.b,d.p.c,d.spec,d.p.a].join(' ');
 d.color=((String(d.p.a||'').match(/Renk:\s*([\s\S]*)/i)||[])[1]||'').toLocaleLowerCase('tr')});

/* ---------- Ürün tipleri: her ürün en az bir aileye bağlıdır ---------- */
const FAM=[['spk','Hoparlör',[4,5,6],'MD022'],['amp','Amfi, mikser ve işlemci',[2,3,8],'DC200'],['mic','Mikrofon',[9],'VCL-600'],['pa','Acil anons ve seslendirme',[1],'EVA C-V4'],['conf','Konferans ve simultane',[7],'MC9160-1'],['light','Işık ve sahne efekti',[10,11],'BEM 10R'],['cable','Kablo ve konnektör',[12],'PC-MIC-XMXF/20'],['stand','Stand ve montaj',[13],'']];
const t=(d,k)=>A.types(d,k),g=(...n)=>d=>n.includes(d.g),s0=re=>d=>re.test(d.s0);
const and=(a,b)=>d=>a(d)&&b(d);
const isAmp=d=>[2,3].includes(d.g)&&d.type.includes('amplifikator')||d.g===1&&/amplifikator/.test(d.s0);
/* [id, aile, ad, sorgudaki karşılığı, katalog ölçütü] — özelden genele sıralı */
const KIND=[
 ['membrane','spk','Yedek membran',/\bmembran\w*|\bdiyafram\w*/,d=>t(d,'membrane')],
 ['cable','cable','Kablo',/\bkablo(?:su|lar|lari)?\b/,d=>d.g===12&&(/kablo/.test(d.type)||/kablo/.test(d.s0))&&d.type!=='konnektorler'],
 ['stage','cable','Stage box',/\bstage ?box\w*|\bsahne kutusu\b/,d=>d.type==='stage boxlar'],
 ['conn','cable','Konnektör',/\bkonnektor\w*|\bfis(?:i|ler)?\b/,d=>d.type==='konnektorler'],
 ['micstand','stand','Mikrofon ayağı',/\bmikrofon (?:stand|ayag|ayak|sehpa)\w*/,d=>d.type==='mikrofon ayaklari'],
 ['spkstand','stand','Hoparlör sehpası ve askısı',/\b(?:hoparlor|kabin|sutun) (?:stand|ayag|ayak|sehpa|aski)\w*/,d=>d.type==='sehpa'],
 ['note','stand','Nota sehpası',/\bnota\b(?: sehpa\w*)?/,d=>d.type==='nota sehpasi'],
 ['bracket','spk','Sütun braketi ve aksesuarı',/\b(?:slim array )?sutun aksesuar\w*|\bbraket\w*|\bmontaj aparat\w*|\baski aparat\w*/,d=>d.type==='slim array sutun aksesuari'],
 ['stand','stand','Tüm stand ve ayaklar',/\bstand\w*|\bsehpa\w*|\bayak\w*|\bayagi\b/,g(13)],
 ['simul','conf','Simultane çeviri',/\bsimultane\w*(?: (?:tercume|ceviri)\w*)?|\btercuman\w*|\bceviri sistem\w*/,d=>d.type==='simultane'],
 ['pamic','pa','Anons mikrofonu',/\banons mikrofon\w*/,d=>d.g===1&&/mikrofon/.test(d.s0)&&!/uyari|dugme|algilama/.test(d.s0)],
 ['lav','mic','Yaka mikrofonu',/\byaka\w*(?: mikrofon)?/,d=>d.g===9&&/\byaka\b/.test(d.txt)],
 ['desk','mic','Masa, kürsü ve gooseneck mikrofon',/\b(?:masa|kursu|gooseneck|konferans|toplanti|gise|mihrap)\w*(?: tipi)? mikrofon\w*|\bgooseneck\b/,d=>[1,7,9].includes(d.g)&&/mikrofon/.test(d.txt)&&/\bkursu|gooseneck|\bmasa\b|\bmasa tipi|\bgise|konusmaci mikrofon/.test(d.s0+' '+N(d.spec))&&!/uyari/.test(d.s0)],
 ['hand','mic','Kablosuz el mikrofonu',/\bel (?:tipi )?mikrofon\w*/,d=>d.g===9&&d.type==='kablosuz'&&/\bel\b/.test(d.s0)],
 ['wireless','mic','Kablosuz mikrofon',/\bkablosuz(?: mikrofon\w*)?/,d=>d.g===9&&d.type.startsWith('kablosuz')],
 ['inst','mic','Enstrüman mikrofonu',/\benstruman\w*(?: mikrofon\w*)?/,d=>d.g===9&&/enstruman/.test(d.type)],
 ['wired','mic','Kablolu mikrofon',/\bkablolu(?: mikrofon\w*)?|\bvokal mikrofon\w*/,d=>d.g===9&&d.type.startsWith('kablolu')],
 ['mic','mic','Tüm mikrofonlar',/\bmikrofon\w*/,g(9)],
 ['timer','pa','Zil ve zaman saati',/\b(?:(?:okul|ders) )?zil\w*(?: (?:saat|sistem)\w*)?|\bzaman saat\w*/,d=>d.g===1&&/\bzil/.test(N(d.spec))],
 ['volume','pa','Ses kontrol ve kanal seçici',/\bses kontrol\w*|\bvolum\w*|\bkanal secici\b/,d=>d.g===1&&/ses kontrol|kanal secici/.test(d.s0)],
 ['battery','pa','Akü',/\baku(?:ler|leri|su)?\b/,d=>d.g===1&&/\baku/.test(d.s0)],
 ['ip','pa','IP ses ve decoder',/\bdecoder\w*|\bip (?:ses|anons)\w*|\btcp ip\b/,d=>d.g===1&&/^tcp ip/.test(d.type)],
 ['pa','pa','Tüm anons ürünleri',/\b(?:acil )?anons\w*|\btahliye\w*|\bacil durum\w*/,g(1)],
 ['conf','conf','Konferans sistemi',/\bkonferans\w*|\bdelege\w*|\bbaskan\b|\btoplanti sistem\w*/,and(g(7),d=>d.type!=='simultane')],
 ['mixamp','amp','Mikser amfi',/\bmikser amplifikator\w*|\bmikserli amplifikator\w*|\bpower mikser\w*/,d=>d.type==='mikser amplifikator'],
 ['power','amp','Power amfi',/\b(?:power|guc) amplifikator\w*/,d=>d.g===3||d.g===1&&/power amplifikator|serisi amplifikator/.test(d.s0)],
 ['amp','amp','Tüm amfiler',/\bamplifikator\w*/,isAmp],
 ['dmixer','amp','Dijital mikser',/\bdijital mikser\w*/,d=>d.type==='dijital mikser'],
 ['amixer','amp','Analog mikser',/\banalog mikser\w*/,d=>d.type==='analog mikser'||d.g===1&&/analog mikser/.test(d.s0)],
 ['mixer','amp','Tüm mikserler',/\bmikser\w*/,d=>d.g===2&&!d.type.includes('amplifikator')||d.g===1&&/mikser/.test(d.s0)],
 ['dsp','amp','Ses işlemcisi',/\b(?:dsp |ses |matriks )?(?:prosesor|islemci)\w*|^\s*dsp\s*$/,d=>d.g===8&&/dsp|matriks/.test(d.type)],
 ['media','amp','Müzik kaynağı',/\bmedya oynatici\w*|\bmuzik (?:calar|kaynag)\w*/,d=>d.g===8&&d.type==='medya oynatici'],
 ['ceiling','spk','Tavan hoparlörü',/\btavan(?: tipi)?(?: hoparlor)?/,d=>t(d,'ceiling')],
 ['wall','spk','Duvar hoparlörü',/\bduvar(?: tipi)?(?: hoparlor)?/,d=>t(d,'wall')],
 ['column','spk','Sütun hoparlör',/\bsutun(?: hoparlor)?|\bslim array\b/,d=>t(d,'column')],
 ['bell','spk','Horn kasası ve borusu',/\bhorn kasa\w*|\bhoparlor boru\w*|\bhuni\w*|\bboru\b/,d=>t(d,'bell')],
 ['horn','spk','Borulu (horn) hoparlör',/\bhorn\w*(?: hoparlor)?|\bborulu(?: hoparlor)?/,d=>t(d,'horn')],
 ['driver','spk','Driver ünitesi',/\bdriver\w*(?: unite\w*)?/,d=>t(d,'driver')],
 ['marine','spk','Neme dayanıklı hoparlör',/\b(?:marin|havuz|hamam|spa|tekne|nemli alan)\w*(?: hoparlor)?/,d=>d.g===5&&/\bneme\b|\bnemli\b/.test(d.s0)],
 ['sub','spk','Subwoofer',/\bsub ?woofer\w*|\bsub ?bas\w*|\bsub\b|\bbas hoparlor/,d=>d.g===4&&d.type.startsWith('subwoofer')],
 ['array','spk','Line array',/\bline ?array(?: hoparlor)?/,d=>d.g===4&&d.type.startsWith('line array')],
 ['guitar','spk','Gitar amfisi',/\bgitar (?:amplifikator|hoparlor)\w*/,d=>d.type==='gitar hoparloru'],
 ['monitor','spk','Sahne ve stüdyo monitörü',/\bmonitor\w*(?: hoparlor)?|\bstudyo hoparlor\w*/,d=>d.g===4&&/monitor|studyo/.test(d.type)],
 ['cabinet','spk','Kabin hoparlör',/\bkabin\b(?: hoparlor)?/,d=>d.g===4&&(d.type.includes('kabin')||d.type==='2 yollu hoparlor')],
 ['raw','spk','Çıplak hoparlör ve tiz',/\btiz ve ciplak(?: hoparlor)?|\bciplak(?: hoparlor)?|\btweeter\w*|\btiz\b/,d=>/ciplak/.test(d.type)],
 ['speaker','spk','Tüm hoparlörler',/\bhoparlor\w*/,d=>t(d,'speaker')&&d.type!=='gitar hoparloru'||d.type==='projektor hoparlor'],
 ['moving','light','Moving head',/\bmoving(?: head)?\w*|\brobot isik\w*/,d=>/moving head/.test(d.type)],
 ['theatre','light','Tiyatro spotu',/\btiyatro\w*(?: spot\w*)?|\bfresnel\b|\bprofil spot\w*/,d=>d.type==='tiyatro spot'],
 ['par','light','LED par',/\b(?:led )?par\b/,d=>d.type==='led par'],
 ['efx','light','Strobe ve retro efekt',/\bisik efekt\w*|\befekt isi[gk]\w*/,d=>d.g===10&&/retro efekt|led efekt|strobe/.test(d.type)],
 ['dmx','light','DMX kontrol',/\bdmx\b(?: \w*kontrol\w*)?/,d=>d.type==='dmx kontrol'],
 ['clamp','light','Kelepçe ve güvenlik halatı',/\b(?:truss )?kelepce\w*|\btruss\b|\bguvenlik halat\w*/,d=>/kelepce|halat/.test(d.type)],
 ['smoke','light','Sis ve duman likiti',/\b(?:sis|duman)\b(?: likit\w*)?/,d=>d.type==='sis duman'],
 ['foam','light','Köpük likiti',/\bkopuk\b(?: likit\w*)?/,d=>d.type==='kopuk'],
 ['fluid','light','Tüm efekt likitleri',/\blikit\w*/,g(11)],
 ['light','light','Tüm ışık ürünleri',/\bisi[kg]\w*|\bspot\w*|\baydinlatma\w*/,g(10)]
].map(([id,fam,label,re,test])=>({id,fam,label,re,test}));
const K=Object.fromEntries(KIND.map(k=>[k.id,k]));KIND.forEach(k=>k.count=docs.filter(k.test).length);
const FAMK=id=>{const f=FAM.find(x=>x[0]===id);return{id:'fam:'+id,label:f[1],test:d=>inG(d,f[2]),fam:id}};
const kindOf=id=>!id?null:id.startsWith('fam:')?FAMK(id.slice(4)):K[id];
const FEAT={v100:['100V hatlı',d=>d.v100,/\b100v\b/],en54:['EN54',d=>/\ben54/.test(d.txt),/\ben54(?: 24| 16| 4)?\b/],outdoor:['Dış mekân / IP korumalı',d=>/\bIP\s*X?\s*\d\d|su geçirmez|neme dayan|nemli alan|dış mek[aâ]nda kullan|açık alan hoparl/i.test(d.all),/\bdis (?:mekan|ortam|cephe)\w*|\bbahce\w*|\bacik alan\w*|\bsu gecirmez\w*|\boutdoor\b|\bavlu\w*/],
 portable:['Şarjlı / taşınabilir',d=>d.g===4&&/\bsarjli|\bakulu|\btasinabilir|\bbatarya/.test(d.txt),/\b(?:sarjli|akulu|bataryali|tasinabilir|mobil|portatif|seyyar(?= hoparlor))\b/],
 active:['Aktif',d=>/\baktif\b/.test(d.txt),/\baktif\b/],passive:['Pasif',d=>/\bpasif\b/.test(d.txt),/\bpasif\b/],bt:['Bluetooth',d=>/bluetooth|\bbt\b/.test(d.txt)&&!/opsiyonel bluetooth/.test(d.txt),/\bbluetooth\w*|\bbt\b/]};
const COLORS=['Siyah','Beyaz','Gri'];
const brands=[...new Set(docs.map(d=>d.p.b))].sort((a,b)=>a.localeCompare(b,'tr'));
const STOP=new Set('ve veya ile icin bir bana lazim gerekli oner onerir misin goster bul ariyorum istiyorum istiyoruz olan olsun urun urunu urunler urunleri model modeli modeller hangi hangisi ne nedir var mi mu en az cok fazla adet tane tipi tip tur turu sistem sistemi sistemleri set seti fiyat fiyati fiyatli uygun iyi kaliteli profesyonel sertifikali sertifikasi hatli guc gucu gucunde renk renkli marka markali unite unitesi kadar alti altinda ses olmalidir olacaktir ozellikli da de seri serisi renkte'.split(' '));

const blank=()=>({q:'',kind:'',brand:'',color:'',max:null,cur:'USD',sort:'',w:null,wmin:false,ohm:null,inch:null,ip:null,ch:null,len:null,feat:[],words:[]});
/* Yazım hatası düzeltme: kelime katalogda, tiplerde ve mekânlarda hiç yoksa en yakın bilinen kelimeye çevrilir. */
const VOC=new Map(),DISP=new Map();
docs.forEach(d=>[d.p.c,d.spec].join(' ').split(/[\s,;:()/&+]+/).forEach(o=>{const w=N(o);if(/^[a-z]{4,}$/.test(w)){VOC.set(w,(VOC.get(w)||0)+1);if(!DISP.has(w))DISP.set(w,o.toLocaleLowerCase('tr'))}}));
'hoparlör mikrofon amplifikatör mikser kablosuz konnektör konferans simultane subwoofer restoran cami hastane fabrika mağaza toplantı düğün bluetooth sehpa braket membran sütun duvar tavan yaka kürsü dış mekân bahçe siyah beyaz karşılaştır sistem ortam cephe açık alan geçirmez dayanıklı taşınabilir şarjlı akülü mobil dolar kürsüsü gitar davul adet fiyat listesi ürün spor salonu toplantı odası alışveriş merkezi kampüs üniversite otel ofis okul klinik poliklinik sağlık depo lojistik fitness sahne konser konut sitesi mescit minare ezan atölye kafe pahalı'.split(' ').forEach(o=>{const w=N(o);VOC.set(w,(VOC.get(w)||0)+500);DISP.set(w,o)});
function dist(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()],pp;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}pp=p;p=c}return p[b.length]}
const SUF=/^(?:l[ae]r)?(?:[iu]|s[iu]|n?[iu]n|[iu]m)?(?:n?[dt][ae]n?|y?[ae]|[yn][iu]|yl[ae])?$|^l[iu]k?$|^s[iu]z$|^c[iu]$/;
brands.forEach(b=>N(b).split(' ').forEach((w,i)=>{if(!i&&w.length>=5){VOC.set(w,(VOC.get(w)||0)+100);DISP.set(w,b.split(' ')[0])}}));
function nearest(w){
 if(w.length<4||/\d/.test(w)||STOP.has(w)||VOC.has(w))return w;
 for(const v of VOC.keys())if(v.startsWith(w)||w.startsWith(v)&&SUF.test(w.slice(v.length)))return w;
 if(docs.some(d=>d.model.includes(w)||d.txt.includes(' '+w)))return w;
 if(brands.some(b=>N(b).includes(w))||PLACES.some(p=>p[2].test(w))||KIND.some(k=>k.re.test(w))||Object.values(FEAT).some(f=>f[2].test(w))||/^(?:ucuz|ekonomik|hesapli|dolar|avro|kanal|tercume|kirmizi|mavi|yesil|sari|turuncu)/.test(w))return w;
 let best=w,bd=w.length>=7?3:2,bf=0;for(const [v,f] of VOC){if(v.length<4||v[0]!==w[0])continue;let q=dist(w,v);if(v.length>=6&&w.length>v.length+1&&SUF.test(w.slice(v.length)))q=Math.min(q,dist(w.slice(0,v.length),v));if(q<bd||q===bd&&best!==w&&f>bf){best=v;bd=q;bf=f}}
 return best;
}
/* Serbest metni ölçütlere çevirir. spec=true: şartname metni; tanınmayan kelimeler filtre olmaz. */
function parse(raw,spec){
 const F=blank();F.q=raw;let s=fold(raw).toLocaleLowerCase('tr').replace(/([a-zçğıöşü0-9])'(?:l[ıiuü]|d[ea]n?|t[ea]n?|n?[ıiuü]n|y?[ıiuüea])(?![a-zçğıöşü'])/g,'$1'),m;F.fix=[];
 m=s.match(/([\d.,]*\d)\s*(USD|EURO|EUR|\$|€|dolar|avro)/i);
 if(m){F.max=A.price(m[1]);F.cur=/^(usd|\$|dolar)$/i.test(m[2])?'USD':'EUR';s=s.replace(m[0],' ')}
 m=s.match(/(\d+(?:[.,]\d+)?)\s*(?:"|”|''|inç|[iı]nch|[iı]nc)(?:l[iıuü]k)?(?![a-zçğıöşü])/i);
 if(m){F.inch=m[1].replace(',','.');s=s.replace(m[0],' ')}
 m=s.match(/\b[iı]?(?:ıp|ip)\s*-?x?\s*(\d\d)(?!\d)/i)||s.match(/(?:^|\s)[ıi]p\s*-?x?\s*(\d\d)(?!\d)/i);if(m){F.ip=m[1];s=s.replace(m[0],' ')}
 let n=' '+N(s).replace(/\banfi\w*|\bampli\b|\bamfisi\b/g,'amplifikator').replace(/\bhoparlor\w+/g,'hoparlor').replace(/\bmikrafon\w*/g,'mikrofon').replace(/\bmikrofon(?:lar|lari|u)\b/g,'mikrofon')+' ';
 n=n.replace(/(\d) ?watt?(?:lik|li)?\b/g,'$1w').replace(/(\d)w(?:lik|li)\b/g,'$1w').replace(/(\d) ?volt(?:luk|lu)?\b/g,'$1v').replace(/(\d) ?ohm(?:luk|lu)\b/g,'$1ohm');
 n=n.replace(/\bam+fi\w*|\banfi\w*/g,'amplifikator').replace(/\b(?:sabvufer|subvufer|sabwoofer|sabufer|vufer)\w*/g,'subwoofer').replace(/\bmatrix\b/g,'matriks').replace(/\bwi fi\b/g,'wifi').replace(/\bstudio master\b/g,'studiomaster').replace(/\bkonektor/g,'konnektor').replace(/\bgomme\b(?: tavan)?/g,'tavan').replace(/\bex ?proof\b|\batex\b/g,'patlamaya dayanikli');
 n=' '+n.trim().split(/\s+/).map(w=>{const y=nearest(w);if(!y||y===w)return w;const o=String(raw).split(/[\s,;:.!?]+/).find(x=>N(x)===w)||w;F.fix.push([o,DISP.get(y)||y]);return y}).join(' ')+' ';
 n=n.replace(/\bhoparlor\w+/g,'hoparlor');
 F.text=n.trim();
 const take=re=>{const x=n.match(re);if(!x)return null;n=n.replace(x[0],' ');return x};
 if(take(/\b(?:en )?(?:ucuz|ekonomik|hesapli)\w*/))F.sort='price';if(take(/\b(?:en )?pahali\w*/))F.sort='desc';
 for(const k in FEAT)if(take(FEAT[k][2]))F.feat.push(k);
 m=take(/\b(en az|minimum|min|asgari)? ?(\d+(?:\.\d+)?)w\b/);if(m){F.w=+m[2];F.wmin=!!m[1]}
 m=take(/\b(\d+(?:\.\d+)?)ohm\b/);if(m)F.ohm=m[1];
 m=take(/\b(\d+) kanal\w*/);if(m)F.ch=+m[1];
 m=take(/\b(siyah|beyaz|gri)\w*/);if(m)F.color=m[1][0].toUpperCase()+m[1].slice(1);
 for(const b of brands.slice().sort((a,b)=>b.length-a.length)){const x=' '+N(b)+' ';if(N(b)&&n.includes(x)){F.brand=b;n=n.replace(x,' ');break}}
 if(!F.brand)for(const w of n.trim().split(/\s+/)){if(w.length<4)continue;const y=brands.filter(b=>N(b).split(' ')[0].startsWith(w));if(y.length===1&&!KIND.some(k=>k.re.test(w))){F.brand=y[0];n=n.replace(' '+w+' ',' ');N(y[0]).split(' ').slice(1).forEach(z=>n=n.replace(' '+z+' ',' '));break}}
 for(const k of [K.guitar,...KIND]){const x=n.match(k.re);if(x){F.kind=k.id;n=n.replace(x[0],k.id==='pa'||k.id==='conf'?' ':' ');break}}
 if(F.kind==='cable'){m=take(/\b(\d+(?:\.\d+)?) ?m(?:etre\w*)?\b/);if(m)F.len=m[1]}
 const orig=w=>String(raw).split(/[\s,;:.!?]+/).find(x=>N(x)===w)||DISP.get(w)||w;F.names={};
 F.rest=n.trim().split(/\s+/).filter(w=>w&&!STOP.has(w)&&w.length>1);
 if(!spec){const y=F.rest.filter(w=>/^(?:cami|mescit|mescid|minare|ezan)/.test(w));if(y.length){F.yer=y.some(w=>/^(?:minare|ezan)/.test(w))?'minare':'cami';F.rest=F.rest.filter(w=>!y.includes(w)&&!/^(?:ses|sistem|seslendir|uygun|dis|ic$)/.test(w))}}
 F.rest.forEach(w=>F.names[w]=orig(w));if(!spec)F.words=F.rest;
 return F;
}
const wordHit=(d,w)=>d.txt.split(' ').some(x=>x===w||w.length>=3&&x.startsWith(w)||x.length>=4&&w.startsWith(x)&&w.length-x.length<=4)||w.length>=2&&d.model.includes(C(w));
/* Etkin ölçütler: [anahtar, etiket, sınama, kaldır] */
function criteria(F){
 const L=[],k=kindOf(F.kind);
 if(k)L.push(['kind',k.label,k.test,()=>F.kind='']);
 if(F.yer)L.push(['yer',YER[F.yer][0],d=>YER[F.yer][1].has(d),()=>F.yer='']);
 if(F.brand)L.push(['brand',F.brand,d=>d.p.b===F.brand,()=>F.brand='']);
 F.feat.forEach(x=>L.push([x,FEAT[x][0],FEAT[x][1],()=>F.feat=F.feat.filter(y=>y!==x)]));
 if(F.w!=null)L.push(['w',F.wmin?'En az '+nf(F.w)+'W':nf(F.w)+'W',d=>{const a=d.v100&&d.tapWatts.length&&!isAmp(d)?[...d.tapWatts,...d.watts]:d.watts;return F.wmin?a.some(x=>x>=F.w):a.includes(F.w)},()=>{F.w=null;F.wmin=false}]);
 if(F.ohm)L.push(['ohm',F.ohm+'Ω',d=>new RegExp('(^| )'+F.ohm.replace('.','\\.')+'ohm( |$)').test(d.txt),()=>F.ohm=null]);
 if(F.inch)L.push(['inch',F.inch.replace('.',',')+'"',d=>new RegExp('(^|[^\\d.,])'+F.inch.replace('.','[.,]')+'\\s*(?:"|”|\'\')').test(d.spec),()=>F.inch=null]);
 if(F.ip)L.push(['ip','IP'+F.ip,d=>new RegExp('\\bIP\\s*X?\\s*'+F.ip,'i').test(d.all),()=>F.ip=null]);
 if(F.ch)L.push(['ch',F.ch+' kanal',d=>new RegExp('(^| )'+F.ch+' (?:kanal|x \\d+w|ch\\b)').test(d.txt),()=>F.ch=null]);
 if(F.len)L.push(['len',F.len.replace('.',',')+' metre',d=>new RegExp('(^|[^\\d.,x×])'+F.len.replace('.','[.,]')+'\\s*m(?![a-zçğıöşü²])','i').test(d.spec),()=>F.len=null]);
 if(F.color)L.push(['color',F.color,d=>d.color.includes(F.color.toLocaleLowerCase('tr')),()=>F.color='']);
 if(F.max!=null)L.push(['max','En çok '+money(F.max,F.cur),d=>d.price!=null&&d.currency===F.cur&&d.price<=F.max,()=>F.max=null]);
 F.words.forEach(w=>L.push(['word:'+w,(F.names||{})[w]||DISP.get(w)||w,d=>wordHit(d,w),()=>F.words=F.words.filter(y=>y!==w)]));
 return L;
}
function modelHits(q){
 q=fold(q);
 const c=C(q);if(!c)return[];
 const e=A.exact(docs,q);if(e.length)return e;
 if(/^\d{4,}$/.test(c))return docs.filter(d=>d.codes.some(x=>x.startsWith(c)));
 if(c.length<2||/^\d+(?:w|v|ohm)$/.test(c))return[];
 if(!/\d/.test(c)&&KIND.some(k=>(N(q).match(k.re)||[''])[0].trim()===N(q)))return[];
 const st=docs.filter(d=>d.model.startsWith(c));
 if(!st.length){const nq=' '+N(q)+' ',M=docs.filter(d=>{const m=N(d.p.m);if(m.length<3||!nq.includes(' '+m+' '))return false;const rest=nq.replace(' '+m+' ',' ').trim().split(/\s+/).filter(w=>w&&!STOP.has(w));return rest.every(w=>wordHit(d,w))});if(M.length){const L=Math.max(...M.map(d=>N(d.p.m).length));if(L>=5||/\d/.test(c))return M.filter(d=>N(d.p.m).length===L)}}
 return st.length?st:/\d/.test(c)&&c.length>=3&&!/^\d+w$/.test(c)?docs.filter(d=>d.model.includes(c)):[];
}
function sortRows(rows,F){
 const by={price:(a,b)=>a.currency.localeCompare(b.currency)*-1||(a.price??1e12)-(b.price??1e12),desc:(a,b)=>a.currency.localeCompare(b.currency)*-1||(b.price??-1)-(a.price??-1),name:(a,b)=>a.p.m.localeCompare(b.p.m,'tr',{numeric:true})}[F.sort];
 if(!by&&F.yer&&!F.kind){const o=[...YER[F.yer][1]];return rows.slice().sort((a,b)=>o.indexOf(a)-o.indexOf(b))}
 if(!by&&!F.kind&&F.words&&F.words.length){const k=d=>F.words.every(w=>N(d.p.m+' '+d.p.c+' '+((d.p.sp||[])[0]||'')).includes(w))?0:1;return rows.slice().sort((a,b)=>k(a)-k(b))}
 if(!by&&['amp','power'].includes(F.kind)&&!F.wmin)return rows.slice().sort((a,b)=>Number(a.g===1)-Number(b.g===1));
 return by?rows.slice().sort(by):F.wmin&&F.w!=null?rows.slice().sort((a,b)=>Math.min(...a.watts.filter(x=>x>=F.w))-Math.min(...b.watts.filter(x=>x>=F.w))):rows;
}
/* Arama. Sonuç yoksa hangi ölçütün engellediğini bulur ve açıkça söyler. */
function search(F){
 let L=criteria(F),rows=docs.filter(d=>L.every(c=>c[2](d))),note='';
 if(F.w!=null&&!F.wmin&&['amp','mixamp','power'].includes(F.kind)){
  const G={...F,wmin:true},M=criteria(G),up=sortRows(docs.filter(d=>M.every(c=>c[2](d))),G);
  if(up.length>rows.length)return{rows:F.sort?up:[...rows,...up.filter(d=>!rows.includes(d))],L,note:rows.length?nf(F.w)+'W olan '+rows.length+' ürün başta. Ardından daha güçlü olanlar, en yakından başlayarak gösteriliyor.':nf(F.w)+'W değerinde amfi yok. '+nf(F.w)+'W üzerindekiler, en yakından başlayarak gösteriliyor.'};
 }
 if(rows.length||!L.length)return{rows:sortRows(rows,F),L,note};
 const order=L.map((c,i)=>i).filter(i=>L[i][0]!=='kind').sort((a,b)=>Number(L[b][0].startsWith('word:'))-Number(L[a][0].startsWith('word:')));
 const tryDrop=ix=>docs.filter(d=>L.every((c,i)=>ix.includes(i)||c[2](d)));
 const say=ix=>'“'+ix.map(i=>L[i][1]).join('” ve “')+'” ölçütüne uyan ürün yok. '+(L.length>ix.length?'Bu ölçüt olmadan bulunanlar:':'');
 if(L.length>1){
  for(const i of order){const r=tryDrop([i]);if(r.length)return{rows:sortRows(r,F),L,note:say([i]),relaxed:[i]}}
  const words=order.filter(i=>L[i][0].startsWith('word:'));
  if(words.length>1&&words.length<L.length){const r=tryDrop(words);if(r.length)return{rows:sortRows(r,F),L,note:say(words),relaxed:words}}
 }
 return{rows:[],L,note:''};
}
function lookup(q){const m=modelHits(q);if(m.length)return{F:{...blank(),q},rows:m,L:[],model:true};const F=smart(q);return{F,...search(F)}}
function smart(q){const F=parse(q);if(docs.some(d=>criteria(F).every(c=>c[2](d)))||F.yer||F.max!=null||F.w!=null)return F;
 const ws=F.text.split(/\s+/).filter(w=>w.length>1&&!STOP.has(w));if(ws.length<2||!docs.some(d=>ws.every(w=>wordHit(d,w))))return F;
 const G=blank();G.q=q;G.fix=F.fix;G.text=F.text;G.words=ws;G.names={};ws.forEach(w=>G.names[w]=String(q).split(/[\s,;:.!?]+/).find(x=>N(x)===w)||DISP.get(w)||w);return G}

/* ---------- Mekânlar ---------- */
const PLACES=[['mosque','Cami / mescit',/\b(?:cami|mescit|mescid|minare|ezan)\w*/],['restaurant','Restoran / kafe',/\b(?:restoran|restaurant|kafe|cafe)\w*/],['shop','Mağaza',/\bmagaza\w*/],['hotel','Otel',/\botel\w*/],['office','Ofis',/\bofis\w*/],['meeting','Toplantı / konferans salonu',/\b(?:toplanti|konferans) (?:salon|oda)\w*/],['school','Okul',/\bokul\w*/],['campus','Üniversite / kampüs',/\b(?:universite|kampus)\w*/],['hospital','Hastane',/\bhastane\w*/],['clinic','Klinik / sağlık merkezi',/\b(?:poliklinik|klinik|saglik merkezi)\w*/],['factory','Fabrika / atölye',/\b(?:fabrika|atolye)\w*/],['warehouse','Depo / lojistik',/\b(?:depo|lojistik)\w*/],['mall','AVM',/\b(?:avm|alisveris merkezi)\w*/],['gym','Spor salonu',/\b(?:spor salon|fitness)\w*/],['wedding','Düğün salonu',/\bdugun(?: salon)?\w*/],['stage','Sahne / konser',/\b(?:sahne|konser)\w*/],['residence','Konut sitesi',/\bkonut site\w*/],['other','Diğer',/(?!)/]];
const USES=[['music','Fon müziği'],['speech','Konuşma ve anons'],['meeting','Toplantı ve konferans'],['live','Canlı sahne'],['emergency','Acil anons (EN54)']];
const USE0=v=>v==='stage'||v==='wedding'?'live':v==='meeting'?'meeting':['mosque','hospital','school','clinic','factory','warehouse','campus','residence'].includes(v)?'speech':'music';
const ROLE={ceiling:K.ceiling,wall:K.wall,column:K.column,horn:K.horn,driver:K.driver,bell:K.bell,membrane:K.membrane,cabinet:K.cabinet,sub:K.sub,array:K.array,monitor:{label:'Sahne monitörü',test:d=>d.type==='monitor hoparlor'},projector:{label:'Projektör hoparlör',test:d=>d.type==='projektor hoparlor'},pulpit:{label:'Kürsü ve masa mikrofonu',test:d=>d.g===9&&K.desk.test(d)},wireless:K.wireless,wiredmic:{label:'Kablolu mikrofon',test:d=>d.p.c==='Kablolu'},mic:K.mic,mixamp:K.mixamp,amp:{label:'Power amfi',test:d=>d.g===3},desk:{label:'Ses mikseri',test:d=>d.g===2&&!d.type.includes('amplifikator')},dsp:{label:'DSP işlemci',test:d=>d.type==='dsp prosesor'},matrix:{label:'Matriks işlemci',test:d=>d.g===8&&d.type.includes('matriks')},media:K.media,conference:{label:'Konferans sistemi',test:K.conf.test},pa:{label:'Anons ekipmanı',test:d=>d.g===1&&/genel acil anons|tcp ip/.test(d.type)&&!/\baku|amplifikator/.test(d.s0)},timer:K.timer,light:{label:'Sahne ışığı',test:d=>d.g===10&&/moving head|led par|tiyatro spot/.test(d.type)},
 e_ctrl:{label:'Kontrol ünitesi',test:d=>d.g===1&&/en54/.test(d.txt)&&/kontrol modulu|bolge arttirici/.test(d.s0)},e_mic:{label:'Anons mikrofonu',test:d=>d.g===1&&/en54/.test(d.txt)&&/anons mikrofon/.test(d.s0)},e_amp:{label:'Amplifikatör',test:d=>d.g===1&&/en54/.test(d.txt)&&/amplifikator/.test(d.s0)},e_spk:{label:'Hoparlör',test:d=>[4,5].includes(d.g)&&/en54/.test(d.txt)&&t(d,'speaker')},e_bat:{label:'Akü ve şarj',test:d=>d.g===1&&/en54/.test(d.txt)&&/\baku|batarya/.test(d.s0)}};
Object.values(ROLE).forEach(r=>r.rows=docs.filter(r.test));
/* Borulu hoparlör bölümlerinin ilk ürünü ve kapak görseli */
{const r=ROLE.horn.rows,i=r.findIndex(d=>d.p.m==='OUT-250T');if(i>0)r.unshift(...r.splice(i,1))}
const ZONES={
 mosque:{column:'Cami içi',pulpit:'Kürsü / mihrap',mixamp:'Ses merkezi',horn:'Minare / avlu',driver:'Minare (mevcut boru için)',membrane:'Yedek parça'},
 hospital:{ceiling:'Bekleme salonu ve koridor',wall:'Poliklinik girişi',pulpit:'Danışma',mixamp:'Ses merkezi',pa:'Genel anons',matrix:'Katlar ve bölgeler'},
 clinic:{ceiling:'Bekleme alanı',wall:'Hasta kabul',pulpit:'Danışma',mixamp:'Ses merkezi',media:'Fon müziği'},
 factory:{horn:'Üretim alanı',wall:'Yemekhane',ceiling:'İdari ofis',pulpit:'Güvenlik noktası',mixamp:'Ses merkezi',timer:'Vardiya saatleri',pa:'Vardiya anonsu'},
 warehouse:{horn:'Yükleme alanı',wall:'Sevkiyat ofisi',pulpit:'Kontrol masası',mixamp:'Ses merkezi',timer:'Mesai saatleri',pa:'Depo anonsu'},
 school:{wall:'Derslik',ceiling:'Öğretmenler odası ve koridor',horn:'Okul bahçesi',timer:'Ders zili',pulpit:'Müdürlük anonsu',mixamp:'Ses merkezi',wireless:'Tören ve etkinlik',wiredmic:'Kürsü / sunum'},
 campus:{column:'Amfi / derslik',pulpit:'Ders kürsüsü',conference:'Senato salonu',wireless:'Seminer',horn:'Kampüs meydanı',mixamp:'Ses merkezi',matrix:'Bina yönetimi'},
 gym:{wall:'Antrenman alanı',cabinet:'Grup dersleri',sub:'Bas desteği',wireless:'Eğitmen',mixamp:'Ses merkezi',media:'Müzik yayını'},
 meeting:{conference:'Katılımcı masaları',pulpit:'Konuşmacı kürsüsü',wireless:'Soru / cevap',column:'Salon önü',ceiling:'Oturma alanı',mixamp:'Ses merkezi',dsp:'Ses işleme'},
 wedding:{cabinet:'Ana salon',sub:'Dans pisti',wireless:'Sunucu / vokal',monitor:'Orkestra',desk:'Ses masası',amp:'Güç katı',light:'Sahne aydınlatması'},
 stage:{cabinet:'Ana ses',array:'Seyirci alanı',sub:'Alt frekanslar',monitor:'Sanatçı',wireless:'Vokal / sunucu',desk:'Ses masası',amp:'Güç katı',light:'Sahne aydınlatması'},
 mall:{ceiling:'Mağaza geçişleri',column:'Atrium',wall:'Yemek katı',mixamp:'Ses merkezi',pa:'Genel anons',matrix:'Katlar ve bölgeler',media:'Fon müziği'},
 residence:{wall:'Sosyal tesis',ceiling:'Bina girişi',horn:'Ortak açık alan',pulpit:'Güvenlik noktası',mixamp:'Yönetim ofisi',pa:'Site anonsu'},
 office:{ceiling:'Açık ofis',conference:'Toplantı odası',wall:'Ortak alan',pulpit:'Resepsiyon',mixamp:'Ses merkezi',media:'Fon müziği'},
 hotel:{ceiling:'Lobi ve koridorlar',wall:'Restoran',column:'Balo salonu',conference:'Toplantı salonu',mixamp:'Ses merkezi',media:'Fon müziği',pulpit:'Resepsiyon'},
 restaurant:{ceiling:'Yemek alanı',wall:'Oturma bölümü / teras',mixamp:'Ses merkezi',media:'Fon müziği',cabinet:'Canlı müzik',wireless:'Vokal'},
 shop:{ceiling:'Satış alanı',wall:'Teşhir bölümü',mixamp:'Ses merkezi',media:'Fon müziği',pulpit:'Kasa / danışma'},
 other:{ceiling:'Tavan montajı',wall:'Duvar montajı',column:'Konuşma alanı',cabinet:'Salon',mic:'Konuşmacı',mixamp:'Ses merkezi',media:'Müzik yayını'},
 emergency:{e_ctrl:'Merkez',e_mic:'Danışma / güvenlik',e_amp:'Güç katı',e_spk:'Bölgeler',e_bat:'Yedek besleme'}
};
/* Mekâna uymayan ürünler: camide ve konuşma alanlarında bas ağırlıklı sütun, tünel/exproof boru, gişe ve enstrüman mikrofonu gibi */
const HAYIR=(()=>{const m=re=>d=>re.test(d.p.m),bas=d=>d.type==='array sutun hoparlor',ozel=m(/^(?:TUN70T|DP-25EEXT)$/),gise=m(/^GM-20P$/),ens=d=>/enstruman/.test(d.type)||d.p.m==='IEM 5120',guc=d=>/power mikser/.test(d.s0),veya=(...f)=>d=>f.some(x=>x(d));return{
 mosque:{column:bas,horn:veya(ozel,m(/^OUT-2\d0T$/)),pulpit:gise,membrane:d=>/^ct\d/.test(d.s0)},
 campus:{column:bas,horn:ozel,pulpit:gise,wireless:ens,mixamp:guc},school:{horn:ozel,pulpit:gise,wireless:ens,wiredmic:m(/^(?:GM-20P|CAM 4|CB-1[03]0)$/),mixamp:guc},
 meeting:{column:bas,pulpit:gise,wireless:ens},mall:{column:bas,mixamp:guc},other:{column:bas},residence:{horn:ozel,mixamp:guc},gym:{wireless:ens},restaurant:{wireless:ens},
 hospital:{mixamp:guc},clinic:{mixamp:guc},factory:{mixamp:guc},warehouse:{mixamp:guc},office:{mixamp:guc}}})();
const uygun=(v,k)=>{const f=(HAYIR[v]||{})[k];return f?ROLE[k].rows.filter(d=>!f(d)):ROLE[k].rows};
const zr=k=>uygun(P.venue,k);
const CAMI=[...uygun('mosque','column'),...uygun('mosque','horn'),...ROLE.driver.rows,...ROLE.bell.rows,...uygun('mosque','pulpit'),...ROLE.mic.rows.filter(d=>!/enstruman/.test(d.type)&&!/^(?:IEM 5120|GM-20P|CAM 4)$/.test(d.p.m)),...uygun('mosque','mixamp'),...uygun('mosque','membrane')];
const MINARE=[...uygun('mosque','horn'),...ROLE.driver.rows,...ROLE.bell.rows,...uygun('mosque','membrane')];
const YER={cami:['Cami için uygun',new Set(CAMI)],minare:['Minare için uygun',new Set(MINARE)]};
/* Ana arama da aynı ayıklanmış listeyi kullanır */
if(window.MikafonSearch)window.MikafonSearch.yer={cami:[...new Set(CAMI)].map(d=>String(d.p.s)),minare:[...new Set(MINARE)].map(d=>String(d.p.s)),dis:docs.filter(FEAT.outdoor[1]).map(d=>String(d.p.s))};
const zones=()=>P.use==='emergency'?ZONES.emergency:P.venue==='mosque'?ZONES.mosque:P.use==='meeting'?ZONES.meeting:P.use==='live'&&!['wedding','stage'].includes(P.venue)?ZONES.stage:ZONES[P.venue]||ZONES.other;

/* ---------- Durum ---------- */
let view='home',F=blank(),specMode=false,shown=12,openZone='',zoneBrand='',zoneSort='',zoneAll=false,parts=null,onlyDiff=false,filtersOpen=false;
let P={venue:'',use:'',items:[]},cmp=[];
try{const s=JSON.parse(localStorage.getItem('mk-cozum')||'null');if(s){P={venue:s.v||'',use:s.u||'',items:(s.i||[]).map(x=>({d:docs.find(d=>String(d.p.s)===x[0]&&d.p.m===x[1]),q:x[2],zone:x[3]})).filter(x=>x.d)}}}catch{}
const save=()=>{try{localStorage.setItem('mk-cozum',JSON.stringify({v:P.venue,u:P.use,i:P.items.map(x=>[String(x.d.p.s),x.d.p.m,x.q,x.zone])}))}catch{}};

/* ---------- Parçalar ---------- */
const I={find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',project:'<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',compare:'<path d="M20 8H5m0 0 3.500-3.500M5 8l3.500 3.500M4 16h15m0 0-3.500-3.500M19 16l-3.500 3.500"/>',home:'<path d="M4 11 12 4l8 7v9h-5v-5H9v5H4z"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.01"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',down:'<path d="m6 9.500 6 6 6-6"/>',go:'<path d="m9 5 7 7-7 7"/>',spec:'<path d="M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h3"/>'};
/* Mekân ikonları Hugeicons, sekmeler Phosphor (MIT). Sıra: ilk 6 sık seçilenler */
const MI={mosque:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path stroke-linejoin="round" d="M5.465 13C2.348 9.5 7.665 7.75 9 6c1.336 1.75 6.652 3.5 3.535 7zm12.298-6c-2.059-2.5.605-3.75 1.487-5c.883 1.25 3.546 2.5 1.487 5z"/><path d="M10 3.657A1.172 1.172 0 1 1 8.343 2"/><path stroke-linejoin="round" d="M9 4v2m8 11v5H4.143c-1.01 0-1.515 0-1.83-.293C2 21.414 2 20.943 2 20v-3c0-1.886 0-2.828.628-3.414C3.255 13 4.265 13 6.286 13h6.428c2.02 0 3.03 0 3.658.586S17 15.114 17 17"/><path stroke-linejoin="round" d="M15 22h2.687c2.15 0 3.226 0 3.846-.658s.514-1.685.3-3.74L20.728 7h-3.124l-.972 6.5M7 22v-2c-.017-3 2.5-4 2.5-4s2.517 1 2.5 4v2"/></g>',restaurant:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path stroke-linejoin="round" d="M15 10L4 21.001m14-18l-3 3c-.545.545-.818.818-.964 1.112a2 2 0 0 0 0 1.776c.146.294.419.567.964 1.112s.818.818 1.112.964a2 2 0 0 0 1.776 0c.294-.146.567-.419 1.112-.964l3-3m-2-2.002l-3 3"/><path d="M8.845 9.846c-1.365 1.365-3.237 1.706-4.944 0c-1.706-1.707-2.6-4.814-1.235-6.18c1.365-1.364 4.472-.47 6.179 1.236c1.706 1.707 1.365 3.579 0 4.944Zm0 0L20 21"/></g>',shop:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="m17.5 8.75l-2.455 10.803a1.8 1.8 0 0 0 1.753 2.197H18"/><path d="M19.22 21.75H4.78a1.78 1.78 0 0 1-1.727-2.213l2.19-8.757c.363-1.455.545-2.183 1.088-2.606c.542-.424 1.292-.424 2.792-.424h5.754c1.5 0 2.25 0 2.792.424c.543.423.725 1.15 1.088 2.606l2.19 8.757a1.782 1.782 0 0 1-1.728 2.213"/><path d="M15 7.75v-2a3 3 0 1 0-6 0v2m1 3h2.5"/></g>',hotel:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2 20.5h20m-10-14a8 8 0 0 0-7.938 7.002c-.069.548-.543.977-1.01 1.273a1.77 1.77 0 0 0-.799 1.205L2 17h20l-.253-1.02a1.77 1.77 0 0 0-.8-1.205c-.466-.296-.94-.725-1.009-1.273A8 8 0 0 0 12 6.5m0 0v-3m0 0H9.5m2.5 0h2.5m4.5 2l-.5 1m2 2l1-.5M5 5.5l.5 1m-2 2l-1-.5"/>',school:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="m20 7.5l-4.6-3.255C13.753 3.082 12.931 2.5 12 2.5s-1.754.582-3.4 1.745L4 7.5"/><path d="M18 6.5v15H6v-15"/><path d="M14 9.5a2 2 0 1 1-4 0a2 2 0 0 1 4 0m5.789 2.894L18 11.5v10c1.886 0 2.828 0 3.414-.586S22 19.386 22 17.5v-1.528c0-1.203 0-1.804-.299-2.287c-.298-.484-.836-.753-1.912-1.29m-15.578-.001L6 11.5v10c-1.886 0-2.828 0-3.414-.586S2 19.386 2 17.5v-1.528c0-1.203 0-1.804.299-2.287c.298-.484.836-.753 1.912-1.29M10 21.5v-4a2 2 0 1 1 4 0v4"/></g>',meeting:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11.5v1H9v-1c0-.932 0-1.398.152-1.765a2 2 0 0 1 1.083-1.083C10.602 8.5 11.068 8.5 12 8.5s1.398 0 1.765.152a2 2 0 0 1 1.083 1.083c.152.367.152.833.152 1.765m-1.5-7a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m7.5 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M15.5 21v-2.25c0-.698 0-1.047.086-1.33a2 2 0 0 1 1.333-1.334C17.203 16 17.552 16 18.25 16s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331V9.977a1.477 1.477 0 0 0-2.86-.519l-.653 1.744c-.236.628-.353.942-.61 1.12s-.593.178-1.263.178H15M8.5 21v-2.25c0-.698 0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C6.797 16 6.448 16 5.75 16s-1.047 0-1.33-.086a2 2 0 0 1-1.334-1.333C3 14.297 3 13.948 3 13.25V9.977a1.477 1.477 0 0 1 2.86-.519l.653 1.744c.236.628.353.942.61 1.12s.593.178 1.263.178H9m-6-8a1.5 1.5 0 1 0 3 0a1.5 1.5 0 0 0-3 0M19 16v5M5 16v5"/>',office:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M2.001 8.5L2 13.997c-.001 3.3-.002 4.951 1.023 5.977S5.698 21 9 21h6c3.3 0 4.949 0 5.974-1.025S22 17.3 22 14.001l.001-5.501m-13.502-2c0-1.404 0-2.107.337-2.611a2 2 0 0 1 .551-.552C9.892 3 10.594 3 12 3c1.404 0 2.106 0 2.61.337a2 2 0 0 1 .553.552c.337.504.337 1.207.337 2.611"/><path d="M3.999 6.5h15.999a2 2 0 0 1 2 2a4 4 0 0 1-4 4H5.999a4 4 0 0 1-4-4a2 2 0 0 1 2-2m6 6v1c0 .465 0 .697.05.888a1.5 1.5 0 0 0 1.061 1.06c.191.052.424.052.889.052s.697 0 .888-.051a1.5 1.5 0 0 0 1.06-1.06c.052-.191.052-.424.052-.889v-1"/></g>',campus:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M1.998 8c0 1.341 8.096 5 9.988 5s9.987-3.659 9.987-5c0-1.343-8.096-5.001-9.987-5.001s-9.988 3.658-9.988 5"/><path d="m5.992 11l1.251 5.8c.086.398.284.769.614 1.005c2.222 1.595 6.034 1.595 8.256 0c.33-.236.527-.607.613-1.005l1.251-5.8m2.5-1.5v7m0 0c-.79 1.447-1.14 2.222-1.496 3.501c-.077.455-.016.684.298.888c.127.083.28.112.431.112h1.519a.8.8 0 0 0 .457-.125c.291-.201.366-.422.287-.875c-.311-1.187-.708-2-1.496-3.5"/></g>',hospital:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M6 9v12h12V9c0-2.828 0-4.243-.879-5.121C16.243 3 14.828 3 12 3s-4.243 0-5.121.879C6 4.757 6 6.172 6 9m-4 4v4c0 1.886 0 2.828.586 3.414S4.114 21 6 21V9c-1.886 0-2.828 0-3.414.586S2 11.114 2 13m16-4v12c1.886 0 2.828 0 3.414-.586S22 18.886 22 17v-4c0-1.886 0-2.828-.586-3.414S19.886 9 18 9"/><path d="M10 18v3h4v-3a2 2 0 1 0-4 0m2-11v4m2.006-2.005h-4"/></g>',clinic:'<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.001 2c1.104 0 2 .931 2 2.08c0 .95.035 1.794-.732 2.492C11.76 8.857 10.503 10 9 10S6.242 8.857 3.731 6.572c-.767-.698-.73-1.543-.73-2.492C3 2.93 3.894 2 4.998 2M9 14v3.5a4.5 4.5 0 0 0 9 0V16"/><path stroke-linecap="round" stroke-linejoin="round" d="m14 7l-1.302 3.256c-.346.865-.52 1.298-.81 1.653c-.29.356-.678.612-1.456 1.126L8.97 14l-1.437-.968c-.76-.512-1.141-.768-1.425-1.12c-.283-.35-.454-.776-.794-1.628L4 7"/><path d="M21 13a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M18.125 13H18m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0"/></g>',factory:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.057 19.874L4.005 4.701C4.183 3.314 4.535 3 5.956 3s1.774.314 1.952 1.7L10 21H3.06c-.535 0-.802 0-.953-.17c-.151-.169-.117-.431-.05-.956M10.154 21H21c.471 0 .707 0 .854-.146C22 20.707 22 20.47 22 20V7l-4.36 3.633c-.71.592-1.064.887-1.352.752S16 10.79 16 9.865V7l-4.448 3.235c-.522.38-.782.569-1.084.667C10.167 11 9.844 11 9.2 11H9M4 6h4m4 9h2m3 0h2"/>',warehouse:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M7 22v-8c0-1.886 0-2.828.586-3.414S9.114 10 11 10h2c1.886 0 2.828 0 3.414.586S17 12.114 17 14v8zm0-8h10M7 18h10"/><path d="m18.129 5.232l-3-1.835C13.606 2.466 12.844 2 12 2s-1.606.466-3.129 1.397l-3 1.835c-1.403.858-2.104 1.287-2.488 1.971S3 8.71 3 10.356v5.64c0 2.83 0 4.245.879 5.125C4.757 22 6.172 22 9 22h6c2.828 0 4.243 0 5.121-.88c.879-.879.879-2.294.879-5.125v-5.64c0-1.645 0-2.468-.383-3.152c-.384-.684-1.085-1.113-2.488-1.971"/></g>',mall:'<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="m8 16l8.72-.727c2.729-.227 3.341-.823 3.643-3.544L21 6M6 6h16"/><circle cx="6" cy="20" r="2"/><circle cx="17" cy="20" r="2"/><path stroke-linecap="round" d="M8 20h7M2 2h.966c.945 0 1.768.625 1.997 1.515L7.94 15.076a1.96 1.96 0 0 1-.35 1.686L6.631 18"/></g>',gym:'<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2s10 4.477 10 10Z"/><path d="M2 12.95C8.145 13.56 13.558 8.116 12.95 2m-1.9 20.001c-.61-6.145 4.837-11.558 10.951-10.95"/><path stroke-linecap="round" d="M17 20c0-7.18-5.82-13-13-13"/></g>',wedding:'<g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"><circle cx="8.5" cy="16.5" r="5.5" stroke-linecap="round"/><circle cx="15.5" cy="16.5" r="5.5" stroke-linecap="round"/><path d="M16 4.139C16 7.147 12 9 12 9S8 7.147 8 4.139C8 2.958 8.842 2 10 2c.947 0 1.579.412 2 1.235C12.421 2.412 13.053 2 14 2c1.158 0 2 .958 2 2.139Z"/></g>',stage:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 6.5a4.5 4.5 0 0 1 9 0v5a4.5 4.5 0 1 1-9 0zM11.5 19h-.417A7.18 7.18 0 0 1 4 13m7.5 6h.417A7.18 7.18 0 0 0 19 13m-7.5 6v3"/>',residence:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.5 2.5h-3c-1.886 0-2.828 0-3.414.586S2.5 4.614 2.5 6.5v11c0 1.886 0 2.828.586 3.414s1.528.586 3.414.586h7v-15c0-1.886 0-2.828-.586-3.414S11.386 2.5 9.5 2.5m-4 3h1m3 0h1m-5 3h1m3 0h1m-5 3h1m3 0h1m-5 3h1m3 0h1m-2.5 7v-3m9.5-11h-4v14h4c1.886 0 2.828 0 3.414-.586s.586-1.528.586-3.414v-6c0-1.886 0-2.828-.586-3.414S19.386 7.5 17.5 7.5m-.5 3h1m-1 3h1m-1 3h1"/>',other:'<path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5" d="M3 6.5c0-.93 0-1.396.122-1.773a2.5 2.5 0 0 1 1.605-1.605C5.104 3 5.57 3 6.5 3s1.396 0 1.773.122a2.5 2.5 0 0 1 1.605 1.605C10 5.104 10 5.57 10 6.5s0 1.396-.122 1.773a2.5 2.5 0 0 1-1.605 1.605C7.896 10 7.43 10 6.5 10s-1.396 0-1.773-.122a2.5 2.5 0 0 1-1.605-1.605C3 7.896 3 7.43 3 6.5Zm11 0c0-.93 0-1.396.122-1.773a2.5 2.5 0 0 1 1.605-1.605C16.104 3 16.57 3 17.5 3s1.396 0 1.773.122a2.5 2.5 0 0 1 1.605 1.605C21 5.104 21 5.57 21 6.5s0 1.396-.122 1.773a2.5 2.5 0 0 1-1.605 1.605C18.896 10 18.43 10 17.5 10s-1.396 0-1.773-.122a2.5 2.5 0 0 1-1.605-1.605C14 7.896 14 7.43 14 6.5Zm-11 11c0-.93 0-1.396.122-1.773a2.5 2.5 0 0 1 1.605-1.605C5.104 14 5.57 14 6.5 14s1.396 0 1.773.122a2.5 2.5 0 0 1 1.605 1.605c.122.377.122.842.122 1.773s0 1.396-.122 1.773a2.5 2.5 0 0 1-1.605 1.605C7.896 21 7.43 21 6.5 21s-1.396 0-1.773-.122a2.5 2.5 0 0 1-1.605-1.605C3 18.896 3 18.43 3 17.5Zm11 0c0-.93 0-1.396.122-1.773a2.5 2.5 0 0 1 1.605-1.605C16.104 14 16.57 14 17.5 14s1.396 0 1.773.122a2.5 2.5 0 0 1 1.605 1.605c.122.377.122.842.122 1.773s0 1.396-.122 1.773a2.5 2.5 0 0 1-1.605 1.605C18.896 21 18.43 21 17.5 21s-1.396 0-1.773-.122a2.5 2.5 0 0 1-1.605-1.605C14 18.896 14 18.43 14 17.5Z"/>'},NI={home:'<path fill="currentColor" d="M224 120v96a8 8 0 0 1-8 8h-56a8 8 0 0 1-8-8v-52a4 4 0 0 0-4-4h-40a4 4 0 0 0-4 4v52a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8v-96a16 16 0 0 1 4.69-11.31l80-80a16 16 0 0 1 22.62 0l80 80A16 16 0 0 1 224 120"/>',find:'<path fill="currentColor" d="M168 112a56 56 0 1 1-56-56a56 56 0 0 1 56 56m61.66 117.66a8 8 0 0 1-11.32 0l-50.06-50.07a88 88 0 1 1 11.32-11.31l50.06 50.06a8 8 0 0 1 0 11.32M112 184a72 72 0 1 0-72-72a72.08 72.08 0 0 0 72 72"/>',project:'<path fill="currentColor" d="M136 120h24v16h-24Zm104-56v136a8 8 0 0 1-8 8H48a32 32 0 0 1-32-32V64a32 32 0 0 1 32-32h16a8 8 0 0 1 8 8v16h160a8 8 0 0 1 8 8M56 48h-8a16 16 0 0 0-16 16v84.29A31.8 31.8 0 0 1 48 144h8Zm120 88v-16h16a8 8 0 0 0 0-16h-16v-8a8 8 0 0 0-16 0v8h-24v-8a8 8 0 0 0-16 0v8h-16a8 8 0 0 0 0 16h16v16h-16a8 8 0 0 0 0 16h16v8a8 8 0 0 0 16 0v-8h24v8a8 8 0 0 0 16 0v-8h16a8 8 0 0 0 0-16Z"/>',compare:'<path fill="currentColor" d="m239.43 133l-32-80a8 8 0 0 0-7.43-5a8.3 8.3 0 0 0-1.73.21L136 62V40a8 8 0 0 0-16 0v25.58L54.27 80.21a8 8 0 0 0-5.7 4.79l-32 80a7.9 7.9 0 0 0-.57 3c0 23.31 24.54 32 40 32s40-8.69 40-32a7.9 7.9 0 0 0-.57-3L66.92 93.77L120 82v126h-16a8 8 0 0 0 0 16h48a8 8 0 0 0 0-16h-16V78.42l51-11.32l-26.43 65.9a7.9 7.9 0 0 0-.57 3c0 23.31 24.54 32 40 32s40-8.69 40-32a7.9 7.9 0 0 0-.57-3m-160 35H32.62L56 109.54Zm97.24-32L200 77.54L223.38 136Z"/>'};
const mk=a=>'<div class="cz-mk">'+a.map(k=>PLACES.find(p=>p[0]===k)).map(p=>'<button type="button" data-act="venue" data-id="'+p[0]+'"><i><svg viewBox="0 0 24 24" aria-hidden="true">'+MI[p[0]]+'</svg></i><span>'+h(p[1])+'</span></button>').join('')+'</div>';
const ni=k=>'<svg class="cz-ni" viewBox="0 0 256 256" aria-hidden="true">'+NI[k]+'</svg>';
const ic=(k,c='')=>'<svg class="cz-i '+c+'" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
function pic(d,c=''){
 if(window.MC_SPRITE){const s=window.MC_SPRITE[String(d.p.img||'').split('?')[0]];return '<span class="cz-pic '+c+'">'+(s?'<span style="background-image:url('+s[0]+');background-position:'+s[1]+'% '+s[2]+'%"></span>':'')+'</span>'}
 return '<span class="cz-pic '+c+'">'+(d.p.img?'<img loading="lazy" alt="" src="img/'+h(d.p.img)+'">':'')+'</span>';
}
const FOY={'15950448':'15950448_esco-d4250ip.pdf','47310402':'47310402_mer-d-an-sp240.pdf','47310600':'47310600_m-stral-04.pdf','47326365':'47326365_sc-tr-bun.pdf'};
const foy=d=>BASE+'datasheet-pdf/'+(FOY[d.p.s]||d.p.s+'_'+String(d.p.m).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.pdf');
const page=d=>BASE+'grup-'+String(d.g).padStart(2,'0')+'.html?urun=p'+d.i+'#p'+d.i;
const lines=d=>[...(d.p.sp||[]),d.p.a].filter(x=>x&&N(x)!==N(d.p.c));
const partsOf=d=>A.accessories(docs.filter(x=>x===d||x.model!==d.model),d.p.m).rows;
docs.forEach(d=>d.parts=(t(d,'driver')||N(d.p.b)==='zenith audio')?partsOf(d).length:0);
function priceTag(d){return d.price==null?'<span class="cz-ask">Fiyat sorunuz</span>':'<span class="cz-price"><b>'+nf(d.price)+'</b><i>'+d.currency+'</i></span>'}
/* Telefon kartı: üç bilgi ikonla, fiyat kutusu ve üç eşit düğme */
const KS={"s":{"shapes":"<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\" /> <rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" /> <circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\" />","lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />","memory-stick":"<path d=\"M12 12v-2\" /> <path d=\"M12 18v-2\" /> <path d=\"M16 12v-2\" /> <path d=\"M16 18v-2\" /> <path d=\"M2 11h1.5\" /> <path d=\"M20 18v-2\" /> <path d=\"M20.5 11H22\" /> <path d=\"M4 18v-2\" /> <path d=\"M8 12v-2\" /> <path d=\"M8 18v-2\" /> <rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\" />","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />","kes1":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"4.3\" fill=\"#0a4cc6\"/>","dmx":"<rect x=\"1.5\" y=\"5.5\" width=\"21\" height=\"13\" rx=\"2.5\"/><path d=\"M8.43 12.66Q8.43 13.45 8.08 14.05Q7.74 14.65 7.1 14.97Q6.47 15.3 5.63 15.3H3.78V10H5.63Q6.47 10 7.1 10.32Q7.74 10.65 8.08 11.25Q8.43 11.86 8.43 12.66ZM7.34 12.66Q7.34 11.83 6.89 11.36Q6.43 10.89 5.59 10.89H4.84V14.4H5.59Q6.43 14.4 6.89 13.94Q7.34 13.48 7.34 12.66ZM15.01 10V15.3H13.95V11.85L12.52 15.3H11.72L10.29 11.85V15.3H9.23V10H10.43L12.12 13.94L13.81 10ZM19.24 15.3 18.09 13.51 17.05 15.3H15.85L17.52 12.62L15.82 10H17.05L18.19 11.77L19.23 10H20.43L18.76 12.66L20.46 15.3Z\" fill=\"#0a4cc6\" stroke=\"none\"/>","davul":"<ellipse cx=\"12\" cy=\"8\" rx=\"9.5\" ry=\"4\"/><path d=\"M2.5 8v8c0 2.2 4.3 4 9.5 4s9.5-1.8 9.5-4V8M7 11.5v8M17 11.5v8\"/>","surucu":"<rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"6.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\" /> <path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\" /> <path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\" />","megaphone":"<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />","volume-x":"<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /> <path d=\"m16.5 14.5 5-5\" /> <path d=\"m16.5 9.5 5 5\" />","sun-dim":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 4h.01\" /> <path d=\"M20 12h.01\" /> <path d=\"M12 20h.01\" /> <path d=\"M4 12h.01\" /> <path d=\"M17.657 6.343h.01\" /> <path d=\"M17.657 17.657h.01\" /> <path d=\"M6.343 17.657h.01\" /> <path d=\"M6.343 6.343h.01\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />","speaker":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /> <path d=\"M12 6h.01\" /> <circle cx=\"12\" cy=\"14\" r=\"4\" /> <path d=\"M12 14h.01\" />","gauge":"<path d=\"m12 14 4-4\" /> <path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />","monitor-cog":"<path d=\"M12 17v4\" /> <path d=\"m14.305 7.53.923-.382\" /> <path d=\"m15.228 4.852-.923-.383\" /> <path d=\"m16.852 3.228-.383-.924\" /> <path d=\"m16.852 8.772-.383.923\" /> <path d=\"m19.148 3.228.383-.924\" /> <path d=\"m19.53 9.696-.382-.924\" /> <path d=\"m20.772 4.852.924-.383\" /> <path d=\"m20.772 7.148.924.383\" /> <path d=\"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7\" /> <path d=\"M8 21h8\" /> <circle cx=\"18\" cy=\"6\" r=\"3\" />","uz":"<path d=\"M2.5 6v12M21.5 6v12M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3\"/>","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"m9 15 6-6\" />","podcast":"<path d=\"M12 17v4\" /> <path d=\"M18 11a6 6 0 0 0-3-5.197\" /> <path d=\"M2 11a10 10 0 0 1 5-8.662\" /> <path d=\"M22 11a10 10 0 0 0-5-8.662\" /> <path d=\"M6 11a6 6 0 0 1 3-5.197\" /> <path d=\"M9 21h6\" /> <rect x=\"10\" y=\"9\" width=\"4\" height=\"8\" rx=\"2\" />","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />","boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\" /> <path d=\"m7 16.5-4.74-2.85\" /> <path d=\"m7 16.5 5-3\" /> <path d=\"M7 16.5v5.17\" /> <path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\" /> <path d=\"m17 16.5-5-3\" /> <path d=\"m17 16.5 4.74-2.85\" /> <path d=\"M17 16.5v5.17\" /> <path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\" /> <path d=\"M12 8 7.26 5.15\" /> <path d=\"m12 8 4.74-2.85\" /> <path d=\"M12 13.5V8\" />","aperture":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m14.31 8 5.74 9.94\" /> <path d=\"M9.69 8h11.48\" /> <path d=\"m7.38 12 5.74-9.94\" /> <path d=\"M9.69 16 3.95 6.06\" /> <path d=\"M14.31 16H2.83\" /> <path d=\"m16.62 12-5.74 9.94\" />","rotate-3d":"<path d=\"m15.194 13.707 3.814 1.86-1.86 3.814\" /> <path d=\"M16.472 7.528A5 10 0 1 0 13 21.798\" /> <path d=\"M21.798 11A10 5 0 1 0 19 15.57\" />","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />","v100":"<rect x=\"1.5\" y=\"5.5\" width=\"21\" height=\"13\" rx=\"2.5\"/><path d=\"M3.52 10.86V9.91H5.3V15.3H4.23V10.86ZM8.32 9.8Q9.39 9.8 9.85 10.53Q10.32 11.25 10.32 12.53Q10.32 13.82 9.85 14.55Q9.39 15.29 8.32 15.29Q7.25 15.29 6.78 14.55Q6.32 13.82 6.32 12.53Q6.32 11.25 6.78 10.53Q7.25 9.8 8.32 9.8ZM8.32 10.76Q7.9 10.76 7.69 11Q7.48 11.24 7.41 11.61Q7.34 11.98 7.34 12.53Q7.34 13.09 7.41 13.48Q7.47 13.86 7.69 14.09Q7.9 14.32 8.32 14.32Q8.73 14.32 8.95 14.09Q9.16 13.86 9.23 13.48Q9.3 13.09 9.3 12.53Q9.3 11.98 9.23 11.61Q9.15 11.24 8.94 11Q8.73 10.76 8.32 10.76ZM13.1 9.8Q14.17 9.8 14.63 10.53Q15.1 11.25 15.1 12.53Q15.1 13.82 14.63 14.55Q14.17 15.29 13.1 15.29Q12.03 15.29 11.56 14.55Q11.1 13.82 11.1 12.53Q11.1 11.25 11.56 10.53Q12.03 9.8 13.1 9.8ZM13.1 10.76Q12.68 10.76 12.47 11Q12.26 11.24 12.19 11.61Q12.12 11.98 12.12 12.53Q12.12 13.09 12.19 13.48Q12.26 13.86 12.47 14.09Q12.68 14.32 13.1 14.32Q13.51 14.32 13.73 14.09Q13.94 13.86 14.01 13.48Q14.08 13.09 14.08 12.53Q14.08 11.98 14.01 11.61Q13.94 11.24 13.72 11Q13.51 10.76 13.1 10.76ZM20.64 10.13 18.75 15.3H17.49L15.59 10.13H16.7L18.12 14.24L19.54 10.13Z\" fill=\"#0a4cc6\" stroke=\"none\"/>","pin5":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10.3 2.8v1.9h3.4V2.8\" stroke-width=\"1.5\"/><path d=\"M7 10.5h.01\" stroke-width=\"3\"/><path d=\"M17 10.5h.01\" stroke-width=\"3\"/><path d=\"M8.8 15.6h.01\" stroke-width=\"3\"/><path d=\"M15.2 15.6h.01\" stroke-width=\"3\"/><path d=\"M12 8.6h.01\" stroke-width=\"3\"/>","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","music":"<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />","aci":"<path d=\"M21 19H3L15.5 5M10.5 19a8 8 0 0 0-2.3-5.7\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />","battery-full":"<path d=\"M10 10v4\" /> <path d=\"M14 10v4\" /> <path d=\"M22 14v-4\" /> <path d=\"M6 10v4\" /> <rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\" />","bidon":"<path d=\"M6 9.5 9.5 6H13V3h4.5v3l1 1.5v12a1.5 1.5 0 0 1-1.5 1.5H7.5A1.5 1.5 0 0 1 6 19.5zM9 13h6.5M9 16.5h6.5\"/>","damar":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"17.4\" cy=\"12.0\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"14.7\" cy=\"16.7\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"9.3\" cy=\"16.7\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"6.6\" cy=\"12.0\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"9.3\" cy=\"7.3\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"14.7\" cy=\"7.3\" r=\"1.25\" fill=\"#0a4cc6\"/><circle cx=\"12\" cy=\"12\" r=\"1.25\" fill=\"#0a4cc6\"/>","plug-zap":"<path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\" /> <path d=\"m2 22 3-3\" /> <path d=\"M7.5 13.5 10 11\" /> <path d=\"M10.5 16.5 13 14\" /> <path d=\"m18 3-4 4h6l-4 4\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","anahtar":"<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2.5\"/><path d=\"M12 6v4\"/><circle cx=\"12\" cy=\"16\" r=\"2.2\"/><path d=\"M5 12.5h14\"/>","pin2":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10.3 2.8v1.9h3.4V2.8\" stroke-width=\"1.5\"/><path d=\"M8.5 12h.01\" stroke-width=\"3\"/><path d=\"M15.5 12h.01\" stroke-width=\"3\"/>","puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />","pin4":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10.3 2.8v1.9h3.4V2.8\" stroke-width=\"1.5\"/><path d=\"M8.5 9h.01\" stroke-width=\"3\"/><path d=\"M15.5 9h.01\" stroke-width=\"3\"/><path d=\"M8.5 15.5h.01\" stroke-width=\"3\"/><path d=\"M15.5 15.5h.01\" stroke-width=\"3\"/>","omega":"<path d=\"M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","yuk":"<path d=\"M6 2.5h12M6 21.5h12M12 6v12M9 9l3-3 3 3M9 15l3 3 3-3\"/>","box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\" /> <path d=\"m3.3 7 8.7 5 8.7-5\" /> <path d=\"M12 22V12\" />","list-checks":"<path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" />","factory":"<path d=\"M12 16h.01\" /> <path d=\"M16 16h.01\" /> <path d=\"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z\" /> <path d=\"M8 16h.01\" />","fan":"<path d=\"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z\" /> <path d=\"M12 12v.01\" />","kes2":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"8.2\" cy=\"12\" r=\"2.1\" fill=\"#0a4cc6\"/><circle cx=\"15.8\" cy=\"12\" r=\"2.1\" fill=\"#0a4cc6\"/>","raf":"<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"1.5\"/><path d=\"M5 10.5v3M19 10.5v3M8.5 12h4M15.5 12h.01\"/>","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"#0a4cc6\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"#0a4cc6\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"#0a4cc6\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"#0a4cc6\" />","kutug":"<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><circle cx=\"7\" cy=\"9.5\" r=\"1.6\"/><circle cx=\"7\" cy=\"14.5\" r=\"1.6\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.6\"/><circle cx=\"12\" cy=\"14.5\" r=\"1.6\"/><circle cx=\"17\" cy=\"9.5\" r=\"1.6\"/><circle cx=\"17\" cy=\"14.5\" r=\"1.6\"/>","circuit-board":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M11 9h4a2 2 0 0 0 2-2V3\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"M7 21v-4a2 2 0 0 1 2-2h4\" /> <circle cx=\"15\" cy=\"15\" r=\"2\" />","messages-square":"<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\" /> <path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\" />","trafo":"<path d=\"M2 5h4a2.3 2.3 0 0 1 0 4.7 2.3 2.3 0 0 1 0 4.6A2.3 2.3 0 0 1 6 19H2M22 5h-4a2.3 2.3 0 0 0 0 4.7 2.3 2.3 0 0 0 0 4.6A2.3 2.3 0 0 0 18 19h4M11 4v16M13 4v16\"/>","sinus":"<path d=\"M2 12c2.8-9.3 6.2-9.3 10 0s7.2 9.3 10 0\"/>","yay":"<path d=\"M2 12h2.5l1.8-5 3 10 3-10 3 10 3-10 1.4 5H22\"/>","audio-lines":"<path d=\"M2 10v3\" /> <path d=\"M6 6v11\" /> <path d=\"M10 3v18\" /> <path d=\"M14 8v7\" /> <path d=\"M18 5v13\" /> <path d=\"M22 10v3\" />","radio-receiver":"<path d=\"M5 16v2\" /> <path d=\"M19 16v2\" /> <rect width=\"20\" height=\"8\" x=\"2\" y=\"8\" rx=\"2\" /> <path d=\"M18 12h.01\" />","klem":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M12 5v14\"/><circle cx=\"7.5\" cy=\"11\" r=\"2\"/><circle cx=\"16.5\" cy=\"11\" r=\"2\"/><path d=\"M6 16h3M15 16h3\"/>","mast":"<circle cx=\"12\" cy=\"8\" r=\"1.8\"/><path d=\"M12 10v11.5M8.5 21.5h7M8.2 11.8a5.5 5.5 0 0 1 0-7.6M15.8 4.2a5.5 5.5 0 0 1 0 7.6M5.3 14.2a9.5 9.5 0 0 1 0-12.4M18.7 1.8a9.5 9.5 0 0 1 0 12.4\"/>","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","languages":"<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />","theater":"<path d=\"M2 10s3-3 3-8\" /> <path d=\"M22 10s-3-3-3-8\" /> <path d=\"M10 2c0 4.4-3.6 8-8 8\" /> <path d=\"M14 2c0 4.4 3.6 8 8 8\" /> <path d=\"M2 10s2 2 2 5\" /> <path d=\"M22 10s-2 2-2 5\" /> <path d=\"M8 15h8\" /> <path d=\"M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1\" /> <path d=\"M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1\" />","mic":"<path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","cloud-sun-rain":"<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24\" /> <path d=\"M11 20v2\" /> <path d=\"M7 19v2\" />","anvil":"<path d=\"M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4\" /> <path d=\"M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z\" /> <path d=\"M9 12v5\" /> <path d=\"M15 12v5\" /> <path d=\"M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1\" />","volume-2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />","jak":"<path d=\"M11 10H4a2 2 0 0 0 0 4h7M6.7 10v4M9 10v4\"/><rect x=\"11\" y=\"7.5\" width=\"7.5\" height=\"9\" rx=\"1.5\"/><path d=\"M18.5 12h4\"/>","headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\" />","sargi":"<path d=\"M2 16.5h2.5c0-9 5-9 5 0 0-9 5-9 5 0 0-9 5-9 5 0H22\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />","usb":"<circle cx=\"10\" cy=\"7\" r=\"1\" /> <circle cx=\"4\" cy=\"20\" r=\"1\" /> <path d=\"M4.7 19.3 19 5\" /> <path d=\"m21 3-3 1 2 2Z\" /> <path d=\"M9.26 7.68 5 12l2 5\" /> <path d=\"m10 14 5 2 3.5-3.5\" /> <path d=\"m18 12 1-1 1 1-1 1Z\" />","plan":"<path d=\"M3 3h18v18H3zM3 11h6M13 11h8M13 3v5M13 11v4M13 18.5V21\"/>","battery-charging":"<path d=\"m11 7-3 5h4l-3 5\" /> <path d=\"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935\" /> <path d=\"M22 14v-4\" /> <path d=\"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936\" />","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />","taban":"<ellipse cx=\"12\" cy=\"9.5\" rx=\"9.5\" ry=\"4\"/><path d=\"M2.5 9.5v5c0 2.2 4.3 4 9.5 4s9.5-1.8 9.5-4v-5\"/>","rca":"<path d=\"M2 12h5M7 8.5h4v7H7z\"/><rect x=\"11\" y=\"7\" width=\"7.5\" height=\"10\" rx=\"1.5\"/><path d=\"M18.5 12h4\"/>","blocks":"<path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\" /> <rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\" />","kabuz":"<circle cx=\"10\" cy=\"9.5\" r=\"8\"/><circle cx=\"10\" cy=\"9.5\" r=\"4.6\"/><path d=\"M10 17.5c0 2.3 1.5 3 3.5 3h2\"/><rect x=\"15.5\" y=\"18.3\" width=\"4.5\" height=\"4.2\" rx=\"1\"/><path d=\"M20 20.4h2.5\"/>","bluetooth":"<path d=\"m7 7 10 10-5 5V2l5 5L7 17\" />","weight":"<circle cx=\"12\" cy=\"5\" r=\"3\" /> <path d=\"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />","pin3":"<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10.3 2.8v1.9h3.4V2.8\" stroke-width=\"1.5\"/><path d=\"M8 11h.01\" stroke-width=\"3\"/><path d=\"M16 11h.01\" stroke-width=\"3\"/><path d=\"M12 16h.01\" stroke-width=\"3\"/>","network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" /> <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" /> <path d=\"M12 12V8\" />","vote":"<path d=\"m9 12 2 2 4-4\" /> <path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z\" /> <path d=\"M22 19H2\" />","thermometer-snowflake":"<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"M10.585 15H10\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h2\" />","log-out":"<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","cpu":"<path d=\"M12 20v2\" /> <path d=\"M12 2v2\" /> <path d=\"M17 20v2\" /> <path d=\"M17 2v2\" /> <path d=\"M2 12h2\" /> <path d=\"M2 17h2\" /> <path d=\"M2 7h2\" /> <path d=\"M20 12h2\" /> <path d=\"M20 17h2\" /> <path d=\"M20 7h2\" /> <path d=\"M7 20v2\" /> <path d=\"M7 2v2\" /> <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\" /> <rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\" />","sliders-vertical":"<path d=\"M10 8h4\" /> <path d=\"M12 21v-9\" /> <path d=\"M12 8V3\" /> <path d=\"M17 16h4\" /> <path d=\"M19 12V3\" /> <path d=\"M19 21v-5\" /> <path d=\"M3 14h4\" /> <path d=\"M5 10V3\" /> <path d=\"M5 21v-7\" />","role":"<circle cx=\"7\" cy=\"14\" r=\"1.7\"/><circle cx=\"17\" cy=\"14\" r=\"1.7\"/><path d=\"M1.5 14h3.8M18.7 14h3.8M8.3 12.9 16 7.5\"/>","eko":"<path d=\"M3 15v3M7.5 9v9M12 5v13M16.5 11v7M21 7.5V18M2 21.5h20\"/>","log-in":"<path d=\"m10 17 5-5-5-5\" /> <path d=\"M15 12H3\" /> <path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\" />","app-window":"<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" /> <path d=\"M14 4v4\" /> <path d=\"M18 4v4\" /> <path d=\"M2 8h20\" />","kesim":"<circle cx=\"12\" cy=\"12\" r=\"9.5\" stroke-dasharray=\"3 2.97\"/><path d=\"M6.5 12h11M9 9.5 6.5 12 9 14.5M15 9.5l2.5 2.5-2.5 2.5\"/>","radio":"<path d=\"M16.247 7.761a6 6 0 0 1 0 8.478\" /> <path d=\"M19.075 4.933a10 10 0 0 1 0 14.134\" /> <path d=\"M4.925 19.067a10 10 0 0 1 0-14.134\" /> <path d=\"M7.753 16.239a6 6 0 0 1 0-8.478\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />","v48":"<rect x=\"1.5\" y=\"5.5\" width=\"21\" height=\"13\" rx=\"2.5\"/><path d=\"M4.12 14.14V13.23L6.81 9.4H8.14V13.14H8.86V14.14H8.14V15.3H6.99V14.14ZM7.07 10.63 5.39 13.14H7.07ZM9.77 10.81Q9.77 10.37 10 10.01Q10.22 9.64 10.68 9.42Q11.13 9.21 11.79 9.21Q12.45 9.21 12.9 9.42Q13.36 9.64 13.58 10.01Q13.81 10.37 13.81 10.81Q13.81 11.27 13.59 11.61Q13.37 11.95 13 12.13Q13.45 12.33 13.7 12.71Q13.96 13.09 13.96 13.6Q13.96 14.16 13.67 14.57Q13.39 14.99 12.9 15.21Q12.41 15.43 11.79 15.43Q11.18 15.43 10.69 15.21Q10.2 14.99 9.92 14.57Q9.63 14.16 9.63 13.6Q9.63 13.09 9.89 12.7Q10.14 12.32 10.59 12.13Q9.77 11.71 9.77 10.81ZM11.79 10.13Q11.38 10.13 11.14 10.36Q10.9 10.58 10.9 10.99Q10.9 11.36 11.15 11.58Q11.4 11.8 11.79 11.8Q12.18 11.8 12.44 11.57Q12.69 11.35 12.69 10.98Q12.69 10.58 12.45 10.36Q12.21 10.13 11.79 10.13ZM10.74 13.55Q10.74 13.96 11.02 14.22Q11.31 14.48 11.79 14.48Q12.27 14.48 12.55 14.22Q12.83 13.96 12.83 13.55Q12.83 13.12 12.55 12.88Q12.26 12.64 11.79 12.64Q11.32 12.64 11.03 12.87Q10.74 13.11 10.74 13.55ZM20.14 9.58 18.04 15.3H16.65L14.55 9.58H15.78L17.35 14.13L18.92 9.58Z\" fill=\"#0a4cc6\" stroke=\"none\"/>","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />","audio-waveform":"<path d=\"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2\" />","activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />","smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />","cap":"<circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path d=\"M4.5 19.5l15-15\"/>","package-check":"<path d=\"M12 22V12\" /> <path d=\"m16 17 2 2 4-4\" /> <path d=\"M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753\" /> <path d=\"M3.29 7 12 12l8.71-5\" /> <path d=\"m7.5 4.27 8.997 5.148\" />","cz-tip":"<path d=\"M12.600 3H5a2 2 0 0 0-2 2v7.600L11.400 21l9.600-9.600z\"/><path d=\"M8 8h.01\" stroke-width=\"2.600\"/>"},"b":{"Güç":"zap","Subbas gücü":"zap","Satellite gücü":"zap","Frekans":"sinus","Crossover frekansı":"sinus","Örnekleme":"sinus","Sinyal":"sinus","Boyut":"ruler","Ölçü":"ruler","Subbas boyut":"ruler","Aktif subbas boyut":"ruler","Pasif subbas boyut":"ruler","Empedans":"omega","Bobin empedansı":"omega","Ölçüm":"gauge","Ölçüm aralıkları":"gauge","Sürücü":"surucu","Tiz":"surucu","Bobin":"sargi","Ses bobini":"sargi","Aktif line array subbas":"surucu","Pasif line array subbas":"surucu","Hoparlör":"speaker","Satellite çıkışı":"speaker","Renk":"palette","Gövde":"box","Malzeme":"layers","Kaplama":"layers","Yapı":"blocks","Ses seviyesi":"volume-2","Ses kontrolü":"volume-2","Ses ayarı":"volume-2","Dahil olanlar":"package-check","Ağırlık":"weight","Birim ağırlık":"weight","Yük kapasitesi":"weight","Yük (25mm gövde)¹":"weight","Yük (30mm gövde)¹":"weight","Beyan edilen yük²":"weight","Kasa":"raf","Uzunluk":"uz","Halat uzunluğu":"uz","Kol":"uz","Yatay":"uz","Gövde genişliği":"uz","Yükseklik":"yuk","Katlı halde yükseklik":"yuk","Gövde yüksekliği":"yuk","Mikrofon":"mic","Mikrofon girişi":"mic","Zil":"davul","Unidirectional":"mic","Özellikler":"list-checks","Fonksiyonlar":"list-checks","Teknoloji":"cpu","100V hat":"v100","70V/100V hat":"v100","Hat gerilimi":"v100","Hat":"v100","Trafo":"trafo","Bağlantı":"link","Protokol":"network","Uç":"jak","Klemens":"klem","Kontak":"role","Çıkış":"log-out","Giriş":"log-in","Hat girişi":"log-in","Kanal":"sliders-vertical","Her kanalda":"sliders-vertical","Fader":"sliders-vertical","Mikser":"sliders-vertical","Sayfa":"files","Pil":"battery-full","Batarya":"battery-full","Çalışma süresi":"clock","Yedekleme":"clock","Şarj":"battery-charging","Şarj süresi":"battery-charging","Pin":"pin3","Çap":"cap","Ağız çapı":"cap","Montaj kesim çapı":"kesim","Boru dış çapı":"cap","Halat çapı":"cap","Taban çapı":"cap","Anten":"mast","Verici":"mast","Menzil":"radio","Kapsama":"aci","Bluetooth":"bluetooth","Bölge":"plan","Üretim yeri":"factory","Kontrol":"sliders-horizontal","Efekt":"audio-waveform","Işık":"lightbulb","İç LED":"lightbulb","Dış LED":"lightbulb","Orta LED":"lightbulb","LED ömrü":"clock","Beam açısı":"aci","Açı":"aci","Açı ayarı":"aci","Spot açısı":"aci","Programlama":"settings","Ayar":"settings","Ekolayzır":"eko","Phantom":"v48","Kesit":"kes1","Koruma":"shield-check","Güvenlik":"lock","İzolasyon":"shield-check","DMX":"dmx","Sahne":"theater","Kapasite":"boxes","Miktar":"bidon","İçerik":"droplet","Yoğunluk":"cloud","Kaynak":"music","Gong":"bell","Modlar":"list-checks","Seçim":"list-checks","Besleme":"plug-zap","Gerilim":"plug-zap","Akım":"plug-zap","Ekran":"monitor","Yazılım":"app-window","Kurulum":"monitor-cog","Video":"video","İzleme":"activity","Uyumluluk":"puzzle","Standart":"badge-check","Çevresel sınıf":"badge-check","Ünite":"surucu","Kullanım":"users","Oylama":"vote","Soğutma":"fan","Montaj":"wrench","Çanta":"briefcase","Kablo":"kabuz","Dimmer":"sun-dim","Taban":"taban","Amplifikatör":"audio-lines","Anahtar":"anahtar","Anons":"megaphone","Susturma":"volume-x","Gösterge":"lightbulb","Hareket":"rotate-3d","Hafıza":"memory-stick","Not":"info","Dil":"languages","Kulaklık":"headphones","İstasyon kaydı":"radio-receiver","Bass davul":"davul","Kick drum":"davul","Tom":"davul","Trampet":"davul","Lens":"aperture","Gobo":"shapes","Yenileme hızı":"timer","Tip":"cz-tip"},"k":[["^Bağlantı$","XLR","","pin3"],["^Bağlantı$","USB","","usb"],["^Bağlantı$","LAN|IP|CAN|RS|Wi|CAT","","network"],["^Kanal$","","Top Kablo","damar"],["^Kanal$","","Stage|Hazır Kablo","kutug"],["^Kanal$","","Kablosuz","mast"],["^Uzunluk$","","Kablo","kabuz"],["^Uç$","RCA","","rca"],["^Pin$","Bakır","","jak"],["^Pin$","^2P","","pin2"],["^Pin$","^4P","","pin4"],["^Pin$","^5P","","pin5"],["^Kesit$","^2×","","kes2"],["^Malzeme$","Metal|[Nn]ikel|Alüm|Sac|Krom|Demir|Çelik|Çinko","","anvil"],["^Gövde$","[Mm]etal","Konnekt","anvil"],["^Gövde$","","oparlör|Subwoofer|PA sist","speaker"],["^Kontak$","Yanmaz","","shield-check"],["^Montaj$","PCB","","circuit-board"],["^Yapı$","yaylı","","yay"],["^Yapı$","kondans","","circuit-board"],["^Kapasite$","kg","","weight"],["^Kapasite$","mikrofon","","mic"],["^Kontrol$","[Ww]eb","","globe"],["^Kontrol$","^DMX","","dmx"],["^Kontrol$","iPad|telefon|ygulama|ndroid","","smartphone"],["^Efekt$","RGB","","sparkles"],["^Soğutma$","Fansız","","thermometer-snowflake"],["^Kullanım$","Dış mek","","cloud-sun-rain"],["^Kullanım$","odcast","","podcast"],["^Kullanım$","yönlü","","messages-square"],["^Besleme$","","","plug-zap"],["^Uzunluk$","","","uz"]]};
const TEL=matchMedia('(max-width:760px)');
const kSvg=(a,v,tip)=>{const k=a.replace(/ seçenekleri$/,'');let i=KS.b[k]||'list-checks';for(const r of KS.k)if(KS.s[r[3]]&&new RegExp(r[0]).test(k)&&(!r[1]||new RegExp(r[1]).test(v))&&(!r[2]||new RegExp(r[2]).test(tip))){i=r[3];break}return '<svg class="cz-ki" viewBox="0 0 24 24" aria-hidden="true">'+KS.s[i]+'</svg>'};
const KO=['Sürücü','Güç','Kanal','Bölge','Çıkış','Giriş','Empedans','Uzunluk','Çap','Frekans','Menzil','Işık','Kapasite','Malzeme'];
function three(d){
 const sp=d.p.sp||[],r=sp.filter(x=>x.slice(0,34).includes(':')).map(x=>{const i=x.indexOf(':'),a=x.slice(0,i).trim(),v=x.slice(i+1).trim();return [a,a==='Güç'?v.replace(/,\s*[^,]*(program|peak|maks)[^,]*$/i,''):v]}),
 rank=q=>{const i=KO.indexOf(q[0]);return i<0?50:i},short=q=>(q[1].length<=16||q[0]==='Güç'&&q[1].length<=30)&&q[0].length<=12,o=r.map((q,i)=>[q,i]).sort((x,y)=>rank(x[0])-rank(y[0])||x[1]-y[1]).map(x=>x[0]),k=o.filter(short).slice(0,3),
 uz=q=>(q[0]+q[1]).length,ac=sp.find(x=>!x.slice(0,34).includes(':')),rn=/^Renk:\s*(.+)$/.exec(String(d.p.a||'').split(/\.\s/)[0]),
 ek=[ac&&['Tip',ac],rn&&!r.some(q=>q[0]==='Renk')&&['Renk',rn[1].replace(/\s*\(\d{7,8}\)/g,'')]].filter(Boolean);
 for(const q of [...[...o,...ek].filter(q=>uz(q)<=44).sort((x,y)=>uz(x)-uz(y)),...(d.p.c?[['Tip',String(d.p.c)]]:[])])if(k.length<3&&!k.some(x=>x[0]===q[0]))k.push(q);
 return k;
}
const favOn=d=>{try{return JSON.parse(localStorage.getItem('mk-fav')||'[]').some(x=>String(x.k)===String(d.p.s||d.p.m))}catch{return false}};
function cardTel(d){
 const on=cmp.includes(d),fv=favOn(d),m=String(d.p.m).replace(/\s+/g,' ');
 return '<article class="cz-k5"><header><div><small>'+h(d.p.b)+'</small><h4'+(m.length>16?' class="uz"':'')+'><a href="'+h(page(d))+'" data-det="'+d.id+'">'+h(m)+'</a></h4></div>'+(d.price==null?'<span class="cz-kf yok">Fiyat sorunuz</span>':'<span class="cz-kf"><b>'+nf(d.price)+'</b><i>'+d.currency+'</i></span>')+'</header>'+
 '<div class="cz-kg">'+pic(d)+'<ul>'+three(d).map(q=>'<li>'+kSvg(q[0],q[1],d.p.c||'')+'<span>'+h(q[0])+'</span><b'+(q[1].length>16?' class="uz"':'')+'>'+h(q[1])+'</b></li>').join('')+'</ul></div>'+
 (d.parts?'<button type="button" class="cz-part" data-act="parts" data-id="'+d.id+'">'+(t(d,'driver')?'Yedek membranını gör':'Uyumlu braketleri gör')+' ('+d.parts+')'+ic('go')+'</button>':'')+
 '<footer><button type="button" class="fav cz-kl'+(fv?' on':'')+'" data-k="'+h(d.p.s||d.p.m)+'" data-g="'+d.g+'" data-i="'+d.i+'" aria-pressed="'+fv+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500S3.500 15.500 3.500 9.300A4.800 4.800 0 0 1 12 6.300a4.800 4.800 0 0 1 8.500 3c0 6.200-8.500 11.200-8.500 11.200z"/></svg><span>Listem</span></button>'+
 '<label class="cz-kc"><input type="checkbox" data-act="cmp" data-id="'+d.id+'"'+(on?' checked':'')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 8H4l4-4M4 16h16l-4 4"/></svg><span>Karşılaştır</span></label>'+
 '<a href="'+h(foy(d))+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l5 5v13H6zM14 3v5h5M9.500 13h6M9.500 17h6"/></svg><span>Föy</span></a></footer></article>';
}
function card(d){
 if(TEL.matches)return cardTel(d);
 const L=lines(d),on=cmp.includes(d);
 return '<article class="cz-card">'+pic(d)+'<div class="cz-main"><div class="cz-tags"><b>'+h(d.p.b)+'</b><span>'+h(d.p.c)+'</span></div><h4>'+h(d.p.m)+'</h4><div class="cz-meta"><button type="button" class="cz-stock" data-act="stock" data-id="'+d.id+'" aria-label="Stok kodunu kopyala"><i>Stok kodu</i><span>'+h(d.p.s)+'</span></button>'+priceTag(d)+'</div></div>'+
 '<ul class="cz-facts">'+L.slice(0,3).map(x=>'<li>'+h(x)+'</li>').join('')+'</ul>'+
 '<div class="cz-more">'+(L.length>3?'<details><summary>Tüm özellikler</summary><ul class="cz-facts">'+L.slice(3).map(x=>'<li>'+h(x)+'</li>').join('')+'</ul></details>':'<span></span>')+'<label class="cz-chk"><input type="checkbox" data-act="cmp" data-id="'+d.id+'"'+(on?' checked':'')+'>Karşılaştır</label></div>'+
 (d.parts?'<button type="button" class="cz-part" data-act="parts" data-id="'+d.id+'">'+(t(d,'driver')?'Yedek membranını gör':'Uyumlu braketleri gör')+' ('+d.parts+')'+ic('go')+'</button>':'')+
 '<div class="cz-acts"><button type="button" data-act="add" data-id="'+d.id+'">Listeme ekle</button><a href="'+h(page(d))+'" target="_blank" rel="noopener">Ürüne git</a><a href="'+h(foy(d))+'" target="_blank" rel="noopener">Föyü aç</a><a href="'+h(foy(d))+'" download target="_blank" rel="noopener">Föyü indir</a></div></article>';
}
function cards(rows){return '<div class="cz-cards">'+rows.slice(0,shown).map(card).join('')+'</div>'+(rows.length>shown?'<button type="button" class="cz-btn cz-wide" data-act="more">Daha fazla göster ('+(rows.length-shown)+' ürün daha)</button>':'')}
const info=(x,c='')=>'<div class="cz-info '+c+'">'+ic('info')+'<div>'+x+'</div></div>';
const opt=(v,l,s)=>'<option value="'+h(v)+'"'+(String(v)===String(s)?' selected':'')+'>'+h(l)+'</option>';
const famTiles=()=>'<div class="cz-fams">'+FAM.map(([id,l,gs,m])=>{const rows=docs.filter(d=>inG(d,gs)),d=rows.find(d=>d.p.m===m&&d.p.img)||rows.find(d=>d.p.img);return '<button type="button" data-act="fam" data-id="'+id+'">'+pic(d,'s')+'<span><b>'+h(l)+'</b><small>'+rows.length+' ürün</small></span></button>'}).join('')+'</div>';

/* ---------- Proje PDF'i (Listem PDF yöntemi) ---------- */
function loadPdfLib(){return new Promise((res,rej)=>{if(window.PDFLib)return res();const sc=document.createElement('script');sc.src='vendor/pdf-lib.min.js';sc.onload=()=>res();sc.onerror=()=>rej(new Error('pdf-lib'));document.head.appendChild(sc)})}
function loadMkFont(url,w){const f=new FontFace('MKPoppins','url('+url+')',{weight:w});return f.load().then(x=>{document.fonts.add(x);return x})}
function loadMkImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=src})}
function mkBytes(u){const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
async function listPdf(rows,btn,title){
 const label=btn?btn.textContent:'';const st=t=>{if(btn)btn.textContent=t};
 st('PDF hazırlanıyor…');
 try{
  const items=rows.map(x=>x.d);
  await loadPdfLib();
  await Promise.all([loadMkFont('fonts/Poppins-Regular.ttf','400'),loadMkFont('fonts/Poppins-Bold.ttf','700')]);
  const lh=await loadMkImg('lh/antetli2x.jpg');
  await Promise.all(items.map(d=>d.p.img?loadMkImg('img/'+encodeURIComponent(String(d.p.img).split('?')[0])).then(im=>{d._im=im},()=>{d._im=null}):null));
  const PL=window.PDFLib;
  const S=2,PW=1190,PH=1684,M=62,RIGHT=1127,THUMB=84,ROW_H=112,TX=M+THUMB+24,TOP_Y=210,BOT_Y=1400,PRICE_W=260;
  const COL_T=RIGHT,COL_U=RIGHT-230,COL_Q=RIGHT-410;const nameMax=COL_Q-40-TX;
  const today=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
  let cv,ctx,y=0;const pages=[];
  const setF=(w,sz,c)=>{ctx.font=w+' '+sz+'px MKPoppins, sans-serif';ctx.fillStyle=c};
  const txt=(s,x,yy,al)=>{ctx.textAlign=al||'left';ctx.textBaseline='alphabetic';ctx.fillText(s,x,yy)};
  const fit=(s,max)=>{s=String(s);if(ctx.measureText(s).width<=max)return s;while(s.length>1&&ctx.measureText(s+'…').width>max)s=s.slice(0,-1);return s+'…'};
  const wrap=(s,max,n)=>{const w=String(s||'').split(/\s+/).filter(Boolean),L=[];let c='';w.forEach(x=>{const t=c?c+' '+x:x;if(ctx.measureText(t).width<=max||!c)c=t;else{L.push(c);c=x}});if(c)L.push(c);const k=L.slice(0,n);if(L.length>n){let last=k[n-1];while(last.includes(' ')&&ctx.measureText(last+'…').width>max)last=last.slice(0,last.lastIndexOf(' '));k[n-1]=last+'…'}return k};
  const rule=yy=>{ctx.fillStyle='#e1e5ec';ctx.fillRect(M,yy,RIGHT-M,2)};
  const newPage=first=>{cv=document.createElement('canvas');cv.width=PW*S;cv.height=PH*S;ctx=cv.getContext('2d');ctx.setTransform(S,0,0,S,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.fillStyle='#fff';ctx.fillRect(0,0,PW,PH);ctx.drawImage(lh,0,0,PW,PH);y=TOP_Y;if(first){y+=30;setF('400',18,'#5b6a80');txt('Tarih: '+today+' · '+items.length+' ürün',RIGHT,y-26,'right');setF('700',22,'#0a1a2f');txt(title,M,y-26);setF('700',16,'#5b6a80');txt('ÜRÜN',TX,y+16);txt('ADET',COL_Q,y+16,'center');txt('BİRİM FİYAT',COL_U,y+16,'center');txt('TUTAR',COL_T,y+16,'right');rule(y+24);y+=34}};
  const finish=()=>{pages.push(cv.toDataURL('image/jpeg',0.92))};
  const ensure=h=>{if(y+h>BOT_Y){finish();newPage(false)}};
  newPage(true);
  rows.forEach(({d,q})=>{
   ensure(ROW_H);
   const cy=y+8+THUMB/2;
   ctx.fillStyle='#fff';ctx.fillRect(M,y+8,THUMB,THUMB);
   ctx.strokeStyle='#e3dfd5';ctx.lineWidth=1;ctx.strokeRect(M+0.5,y+8.5,THUMB-1,THUMB-1);
   if(d._im&&d._im.naturalWidth){const inner=THUMB-10,sc=Math.min(inner/d._im.naturalWidth,inner/d._im.naturalHeight);const dw=d._im.naturalWidth*sc,dh=d._im.naturalHeight*sc;ctx.drawImage(d._im,M+THUMB/2-dw/2,cy-dh/2,dw,dh)}
   setF('700',22,'#0a1a2f');txt(fit(String(d.p.m),nameMax),TX,y+34);
   setF('700',14,'#1d5fae');txt(fit(String(d.p.b||''),nameMax),TX,y+56);
   setF('400',14,'#5b6a80');txt(fit((d.p.sp||[])[0]||'',nameMax),TX,y+76);
   setF('400',22,'#0a1a2f');txt(String(q),COL_Q,cy+8,'center');
   if(d.price!=null){setF('700',18,'#0a1a2f');txt(money(d.price,d.currency),COL_U,cy+8,'center');setF('700',22,'#0a1a2f');txt(money(d.price*q,d.currency),COL_T,cy+8,'right')}
   else{setF('700',16,'#9a5a00');txt('Fiyat sorunuz',COL_U,cy+8,'center');setF('700',22,'#0a1a2f');txt('—',COL_T,cy+8,'right')}
   y+=ROW_H;rule(y-10);
  });
  const tt=totalText(),tl=tt.p.length?tt.p:['Fiyat sorunuz'];ensure(40+tl.length*34+(tt.ask?28:0));y+=30;
  tl.forEach((v,i)=>{setF('700',26,'#1d5fae');txt(v,COL_T,y,'right');if(!i){const w=ctx.measureText(v).width;setF('700',18,'#0a1a2f');txt('Toplam (KDV hariç)',COL_T-w-22,y,'right')}y+=34});
  if(tt.ask){setF('400',16,'#9a5a00');txt(tt.ask+' ürünün fiyatı sorulacak, toplama dahil değil.',RIGHT,y,'right')}
  finish();
  const doc=await PL.PDFDocument.create();
  for(const u of pages){const img=await doc.embedJpg(mkBytes(u));const pg=doc.addPage([595.28,841.89]);pg.drawImage(img,{x:0,y:0,width:595.28,height:841.89})}
  const bytes=await doc.save();
  const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  const a=document.createElement('a');a.href=url;a.download='Mikafon-Proje-Listesi.pdf';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  st(label);
 }catch(err){console.error('pdf',err);st('PDF oluşturulamadı');setTimeout(()=>st(label),2500)}
}


/* ---------- Ekranlar ---------- */
const EX=['6W tavan hoparlörü','240W amfi','Dış mekân hoparlörü','Kablosuz yaka mikrofonu','Restoran müzik sistemi'];
function searchForm(id,v,ph){return '<form class="cz-search" data-form="'+id+'" role="search">'+ic('find')+'<input id="cz-'+id+'" name="q" type="search" autocomplete="off" enterkeyhint="search" aria-label="Ürün ara" placeholder="'+h(ph)+'" value="'+h(v)+'"><button class="cz-btn p">Ara</button></form>'}
function home(){
 const task=(k,t,s,go)=>'<button type="button" class="cz-task" data-act="go" data-id="'+k+'"><span class="cz-ti">'+(k==='compare'?ic(k):ni(k))+'</span><span><b>'+t+'</b><small>'+s+'</small></span><em>'+go+ic('go')+'</em></button>';
 return '<div class="cz-hero"><h2>Ne arıyorsunuz?</h2><p>Ürünü, modeli, stok kodunu veya mekânı yazın.</p><div class="cz-sw">'+searchForm('home','','Örn. 6W tavan hoparlörü')+'<div class="cz-sug" hidden></div></div><div class="cz-ex">'+EX.map(x=>'<button type="button" data-act="ex" data-id="'+h(x)+'">'+h(x)+'</button>').join('')+'</div></div>'+
 '<div class="cz-tasks">'+task('find','Ürün bul','Tip, marka, güç ve fiyata göre süzün.','Ürünlere bak')+task('project','Proje oluştur','Mekânı seçin, bölge bölge ürün ekleyin, toplamı görün.',P.items.length?'Projeye devam et ('+P.items.length+')':'Projeye başla')+task('compare','Ürün karşılaştır','En çok üç ürünü yan yana inceleyin.',cmp.length?'Karşılaştırmaya dön ('+cmp.length+')':'Karşılaştır')+'</div><div class="cz-ark"><button type="button" data-act="arac" data-id="kabin.html"><img src="'+BASE+'img/kabin/kapak.webp" alt=""><span><b>Kabini kur</b><small>Cihazları gerçek U ölçüsüyle dizin</small></span></button><button type="button" data-act="arac" data-id="duvar.html"><img src="'+BASE+'img/olcu/kapak.webp" alt=""><span><b>Gerçek boyut</b><small>Hoparlörü mekânda ölçüsüyle görün</small></span></button></div>'+
 '<h3 class="cz-h3">Ürün ailesine göre bakın</h3>'+famTiles();
}
function find(){
 return '<div class="cz-sw">'+(specMode?'<form class="cz-spec" data-form="spec"><label for="cz-spec">Şartname maddesini yapıştırın</label><textarea id="cz-spec" name="q" rows="3" placeholder="Örn. Tavan hoparlörü 100V hatlı, 6W, EN54-24 sertifikalı ve beyaz renkte olmalıdır.">'+h(F.q)+'</textarea><div><button class="cz-btn p">Ölçütleri oku</button><button type="button" class="cz-btn" data-act="spec">Normal arama</button></div></form>':'<div class="cz-line">'+searchForm('find',F.q,'Model, stok kodu veya ihtiyaç')+'<button type="button" class="cz-btn cz-specb" data-act="spec">'+ic('spec')+'Şartname yapıştır</button></div>')+'</div><div class="cz-find'+(filtersOpen?' open':'')+'"><aside class="cz-side" id="cz-side"></aside><section id="cz-res" aria-live="polite"></section></div>';
}
function drawFind(keepSide){
 const R=ov.querySelector('#cz-res');if(!R)return;
 if(parts){const rows=partsOf(parts),x=A.accessories(docs.filter(y=>y===parts||y.model!==parts.model),parts.p.m);ov.querySelector('.cz-find').classList.add('solo');
  R.innerHTML='<button type="button" class="cz-btn" data-act="back">'+ic('go','back')+'Sonuçlara dön</button><div class="cz-rh"><h3>'+h(parts.p.m)+' için '+(x.part?'yedek membran':'uyumlu braketler')+'</h3><span>'+rows.length+' ürün</span></div>'+info(h(x.series))+cards(rows);return}
 ov.querySelector('.cz-find').classList.remove('solo');
 const mh=F.model?modelHits(F.q):null,S=mh?{rows:sortRows(mh,F),L:[],note:''}:search(F),any=S.L.length||mh;
 if(!keepSide)drawSide();
 const chips=S.L.map((c,i)=>'<button type="button" class="cz-chip'+(S.relaxed&&S.relaxed.includes(i)?' off':'')+'" data-act="drop" data-id="'+i+'" aria-label="'+h(c[1])+' ölçütünü kaldır">'+h(c[1])+ic('x')+'</button>').join('');
 const place=F.q&&!specMode?PLACES.find(p=>p[2].test(F.text||N(F.q))):null;
 let b='';
 if(any)b+='<div class="cz-rh"><h3>'+(mh?'“'+h(F.q)+'” ile eşleşen modeller':S.note?'En yakın ürünler':'Bulunan ürünler')+'</h3><span>'+S.rows.length+' ürün</span><button type="button" class="cz-btn cz-fb" data-act="filters" aria-expanded="'+filtersOpen+'">'+ic('filter')+'Filtrele</button></div>';
 if(chips)b+='<div class="cz-chips"><span>Aranan:</span>'+chips+(S.L.length>1?'<button type="button" class="cz-link" data-act="clear">Tümünü temizle</button>':'')+'</div>';
 if(specMode&&F.q)b+=info(S.L.length?'Metinden yalnızca yukarıdaki ölçütler okundu. Diğer maddeleri ve sertifika belgelerini ürün föyünden ayrıca doğrulayın.':'Bu metinde katalogla eşleşen bir ölçüt bulunamadı. Ürün tipini, gücü veya sertifikayı yazmayı deneyin.');
 if(F.fix&&F.fix.length&&F.q)b+=info(F.fix.map(x=>'“'+h(x[0])+'” yerine “'+h(x[1])+'”').join(', ')+' arandı.');
 if(S.note)b+=info(h(S.note),'w');
 if(place&&any)b+=info('Bu ürünleri '+h(place[1].toLocaleLowerCase('tr'))+' projesi için mi arıyorsunuz? <button type="button" class="cz-link" data-act="venue" data-id="'+place[0]+'">Proje oluştur</button>');
 if(F.max!=null&&any)b+='<p class="cz-small">Fiyatı katalogda yazmayan ve '+(F.cur==='USD'?'EUR':'USD')+' fiyatlı ürünler bu bütçeye dahil edilmez.</p>';
 if(!any)b+=(F.q&&!specMode?'':'<div class="cz-rh"><h3>Ürün ailesi seçin</h3></div>')+famTiles();
 else if(S.rows.length)b+=cards(S.rows);
 else b+='<div class="cz-empty"><b>Katalogda eşleşen ürün yok</b><p>Yazımı kontrol edin, yukarıdaki ölçütlerden birini kaldırın veya bir ürün ailesi seçin.</p></div>'+famTiles();
 R.innerHTML=b;
}
function drawSide(){
 const S=ov.querySelector('#cz-side');if(!S)return;
 const L=F.model?[]:criteria(F),base=key=>docs.filter(d=>L.every(c=>c[0]===key||c[2](d)));
 const kb=F.kind?kindOf(F.kind).fam:'';
 const bb=base('brand'),cb=base('color');const cnt=(rows,f)=>rows.filter(f).length;
 const cols=COLORS.map(c=>[c,cnt(cb,d=>d.color.includes(c.toLocaleLowerCase('tr')))]).filter(c=>c[1]||F.color===c[0]);
 const feats=Object.entries(FEAT).map(([k,v])=>[k,v[0],F.feat.includes(k)?0:cnt(base(k),v[1])]).filter(x=>x[2]||F.feat.includes(x[0]));
 S.innerHTML='<div class="cz-sf"><label for="cz-kind">Ürün tipi</label><select id="cz-kind" data-f="kind"><option value="">Tüm ürünler</option>'+FAM.map(([id,l,gs])=>'<optgroup label="'+h(l)+'">'+opt('fam:'+id,l+', tümü ('+docs.filter(d=>inG(d,gs)).length+')',F.kind)+KIND.filter(k=>k.fam===id&&k.count&&!/^Tüm (?:mikrofonlar|anons|ışık|stand)/.test(k.label)).map(k=>opt(k.id,k.label+' ('+k.count+')',F.kind)).join('')+'</optgroup>').join('')+'</select></div>'+
 '<div class="cz-sf"><label for="cz-brand">Marka</label><select id="cz-brand" data-f="brand"><option value="">Tüm markalar</option>'+brands.map(b=>[b,cnt(bb,d=>d.p.b===b)]).filter(b=>b[1]||b[0]===F.brand).map(b=>opt(b[0],b[0]+' ('+b[1]+')',F.brand)).join('')+'</select></div>'+
 '<div class="cz-sf"><label for="cz-max">En yüksek fiyat</label><div class="cz-two"><input id="cz-max" data-f="max" type="number" inputmode="decimal" min="0" placeholder="Sınırsız" value="'+(F.max??'')+'"><select data-f="cur" aria-label="Para birimi">'+opt('USD','USD',F.cur)+opt('EUR','EUR',F.cur)+'</select></div></div>'+
 (feats.length?'<fieldset class="cz-sf"><legend>Özellik</legend>'+feats.map(x=>'<label class="cz-chk"><input type="checkbox" data-f="feat" value="'+x[0]+'"'+(F.feat.includes(x[0])?' checked':'')+'><span>'+h(x[1])+'</span>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</label>').join('')+'</fieldset>':'')+
 (cols.length?'<fieldset class="cz-sf"><legend>Renk</legend><div class="cz-seg">'+cols.map(c=>'<button type="button" data-act="color" data-id="'+c[0]+'" aria-pressed="'+(F.color===c[0])+'">'+c[0]+'</button>').join('')+'</div></fieldset>':'')+
 '<div class="cz-sf"><label for="cz-sort">Sıralama</label><select id="cz-sort" data-f="sort">'+opt('','Katalog sırası',F.sort)+opt('price','Önce en ucuz',F.sort)+opt('desc','Önce en pahalı',F.sort)+opt('name','Modele göre A-Z',F.sort)+'</select></div><button type="button" class="cz-btn p cz-wide cz-fd" data-act="fdone">Ürünleri göster</button>';
}
const vName=()=>PLACES.find(p=>p[0]===P.venue)?.[1]||'';
function step(id,q){return '<span class="cz-step"><button type="button" data-act="dec" data-id="'+id+'" aria-label="Azalt">−</button><input type="number" inputmode="numeric" min="1" max="9999" value="'+q+'" data-f="qty" data-id="'+id+'" aria-label="Adet"><button type="button" data-act="inc" data-id="'+id+'" aria-label="Artır">+</button></span>'}
function project(){
 const st=P.venue?2:1;
 const steps='<ol class="cz-steps"><li class="'+(st===1?'on':'ok')+'"><i>'+(st>1?ic('check'):'1')+'</i>Mekân</li><li class="'+(st===2?'on':'')+'"><i>2</i>Ürünler</li><li class="'+(P.items.length&&st===2?'on':'')+'"><i>3</i>Özet ve paylaşım</li></ol>';
 if(st===1)return steps+'<h2>Proje nerede kurulacak?</h2><p>Mekânı seçin, o mekânda gereken bölümleri hazır getirelim.</p>'+'<h3 class="cz-mh">Sık seçilenler</h3>'+mk(Object.keys(MI).slice(0,6))+'<h3 class="cz-mh">Diğer mekânlar</h3>'+mk(Object.keys(MI).slice(6));
 return steps+'<div class="cz-ph"><div><h2>'+h(vName())+' projesi</h2><p>Her bölüm için ürün seçin. Gerekmeyen bölümü boş bırakın.</p></div><button type="button" class="cz-btn" data-act="venue0">Mekânı değiştir</button></div><div class="cz-use" role="group" aria-label="Sistem amacı"><span>Sistem <br>amacı</span>'+USES.filter(u=>P.venue!=='mosque'||u[0]==='speech'||u[0]==='emergency').map(u=>'<button type="button" data-act="use" data-id="'+u[0]+'" aria-pressed="'+(P.use===u[0])+'">'+h(u[1])+'</button>').join('')+'</div>'+
 (P.use==='emergency'?info('Acil anons için otomatik sistem önerisi yapılmaz. Aşağıda, katalogda EN54 ibaresi bulunan ürünler listelenir. Birlikte uygunluk ve bina gereksinimleri için uzman proje onayı gerekir.','w'):'')+
 '<div class="cz-proj"><section class="cz-zones">'+Object.entries(zones()).filter(z=>zr(z[0]).length).map(zone).join('')+'</section><aside class="cz-sum" id="cz-sum">'+summary()+'</aside></div>';
}
function zone([k,label]){
 const r={label:ROLE[k].label,rows:zr(k)},its=P.items.filter(x=>x.zone===k),on=openZone===k;
 let b='<div class="cz-zone'+(on?' open':'')+(its.length?' has':'')+'" data-zone="'+k+'"><button type="button" class="cz-zh" data-act="zone" data-id="'+k+'" aria-expanded="'+on+'">'+pic(its[0]?.d||r.rows.find(d=>d.p.img)||r.rows[0],'s')+'<span><b>'+h(label)+'</b><small>'+h(r.label)+'</small></span><em>'+(its.length?ic('check')+its.reduce((a,x)=>a+x.q,0)+' adet seçildi':r.rows.length+' seçenek')+'</em>'+ic('down','ch')+'</button>';
 if(on){
  const bs=[...new Set(r.rows.map(d=>d.p.b))].sort();let rows=r.rows.filter(d=>!zoneBrand||d.p.b===zoneBrand);rows=sortRows(rows,{sort:zoneSort});const lim=zoneAll?rows.length:6;
  b+='<div class="cz-zb"><div class="cz-zf"><select data-f="zbrand" aria-label="Marka"><option value="">Tüm markalar</option>'+bs.map(x=>opt(x,x,zoneBrand)).join('')+'</select><select data-f="zsort" aria-label="Sıralama">'+opt('','Katalog sırası',zoneSort)+opt('price','Önce en ucuz',zoneSort)+'</select></div>'+rows.slice(0,lim).map(d=>{const it=its.find(x=>x.d===d);return '<div class="cz-row'+(it?' sel':'')+'">'+pic(d,'s')+'<div><b>'+h(d.p.m)+'</b><small>'+h(d.p.b)+' · '+h((d.p.sp||[]).slice(0,3).filter(x=>N(x)!==N(d.p.c)).join(', '))+'</small><a href="'+h(foy(d))+'" target="_blank" rel="noopener">Föyü aç</a></div><strong>'+h(money(d.price,d.currency))+'</strong>'+(it?step(k+'|'+d.id,it.q):'<button type="button" class="cz-btn" data-act="pick" data-id="'+k+'|'+d.id+'">Ekle</button>')+'</div>'}).join('')+(rows.length>lim?'<button type="button" class="cz-btn cz-wide" data-act="zall">Tümünü göster ('+rows.length+' ürün)</button>':'')+'</div>';
 }
 return b+'</div>';
}
const spkr=d=>[4,5].includes(d.g)&&!/aksesuar/.test(d.type)&&!t(d,'bell');
function checks(){
 const s=P.items.map(x=>x.d).filter(spkr),am=P.items.map(x=>x.d).filter(isAmp),out=[];
 const pas=s.filter(d=>!/\baktif\b|sarjli/.test(d.txt));
 if(pas.length&&!am.length)out.push('Pasif hoparlör seçtiniz ama amfi seçmediniz.');
 if(am.length&&!s.length&&P.use!=='emergency')out.push('Amfi seçtiniz ama hoparlör seçmediniz.');
 const line=pas.filter(d=>d.v100&&!/\bohm\b|\d+ohm\b/.test(d.txt));
 if(line.length&&am.length&&!am.some(d=>d.v100))out.push(line[0].p.m+' 100V hatlı. Seçtiğiniz amfide katalogda 100V çıkışı yazmıyor.');
 if(P.items.some(x=>t(x.d,'driver'))&&!P.items.some(x=>t(x.d,'bell')))out.push('Driver tek başına hoparlör değildir. Boru bağlantı ölçüsünü kontrol edin.');
 if(P.use==='emergency'){const x=[...new Set(P.items.map(x=>x.d).filter(d=>!/en54/.test(d.txt)).map(d=>d.p.m))];if(x.length)out.push(x.join(', ')+': katalogda EN54 ibaresi yok.')}
 return out;
}
function totals(){const T={USD:0,EUR:0};let ask=0;P.items.forEach(x=>{if(x.d.price==null)ask+=1;else T[x.d.currency]+=x.d.price*x.q});return{T,ask}}
function totalText(){const{T,ask}=totals();const p=['USD','EUR'].filter(c=>T[c]>0).map(c=>money(T[c],c));return{p,ask}}
function shareText(){const{p,ask}=totalText();return 'Mikafon proje listesi: '+vName()+'\n'+P.items.map(x=>x.q+' adet '+x.d.p.m+' ('+x.d.p.b+', '+x.d.p.s+'): '+(x.d.price==null?'Fiyat sorunuz':money(x.d.price*x.q,x.d.currency))).join('\n')+(p.length?'\nToplam: '+p.join(' + ')+' (KDV hariç)':'')+(ask?'\nFiyatı sorulacak ürün: '+ask:'')}
const RACK=["12020072","12020075","12020077","12020080","12020100","12020110","12020112","12020113","12020115","12020116","12020117","12020118","12020120","12020126","12020127","12020190","12020200","12020201","12020202","12020205","12020208","12030105","12030174","12030400","12030512","12030516","12030529","12090190","12500010","12500050","15950101","15950370","15950380","15950385","15950448","15950450","15950451","15950722","16010080","16010083","16010084","16040900","16050010","16050012","16050100","16050105","16050190","16080659","16082592","16082593","16082595","16082596","16082598","16082599","16082705","16817080","16817090","16817095","16817110","16817115","16820110","36060840","36060850","36060860","36060870","39060888","39060890","39060891","39060892"];
const kabinde=()=>P.items.filter(x=>RACK.includes(String(x.d.p.s))).map(x=>x.d.p.s+'*'+x.q);
function summary(){
 if(!P.items.length)return '<h3>Proje özeti</h3><div class="cz-none">Henüz ürün eklemediniz. Bir bölüm açıp “Ekle” düğmesine basın.</div>';
 const{p,ask}=totalText(),tx=encodeURIComponent(shareText()),Z=zones();
 return '<h3>Proje özeti <span>'+P.items.length+' ürün, '+P.items.reduce((a,x)=>a+x.q,0)+' adet</span></h3><div class="cz-items">'+P.items.map(x=>{const id=x.zone+'|'+x.d.id;return '<div class="cz-it">'+pic(x.d,'s')+'<div><b>'+h(x.d.p.m)+'</b><small>'+h(Z[x.zone]||ROLE[x.zone]?.label||'')+'</small></div><button type="button" class="cz-x" data-act="rm" data-id="'+id+'" aria-label="'+h(x.d.p.m)+' ürününü çıkar">'+ic('x')+'</button><div class="cz-iq">'+step(id,x.q)+'<strong>'+(x.d.price==null?'Fiyat sorunuz':money(x.d.price*x.q,x.d.currency))+'</strong></div></div>'}).join('')+'</div>'+
 '<div class="cz-tot"><span>Toplam<i>KDV hariç</i></span><b>'+(p.length?p.map(x=>'<span>'+x+'</span>').join(''):'Fiyat sorunuz')+'</b>'+(ask?'<small>'+ask+' ürünün fiyatı sorulacak, toplama dahil değil.</small>':'')+'</div>'+
 checks().map(x=>info(h(x),'w')).join('')+
 (kabinde().length?'<button type="button" class="cz-btn cz-wide" data-act="arac" data-id="kabin.html?u='+h(kabinde().join(','))+'" style="margin-bottom:8px">Cihazları kabinde gör</button>':'')+'<button type="button" class="cz-btn p cz-wide" data-act="pack">Tümünü listeme ekle</button><div class="cz-share"><a class="cz-btn" href="https://wa.me/?text='+tx+'" target="_blank" rel="noopener">WhatsApp</a><a class="cz-btn" href="mailto:?subject='+encodeURIComponent('Mikafon proje listesi')+'&body='+tx+'">E-posta</a><button type="button" class="cz-btn" data-act="copy">Kopyala</button><button type="button" class="cz-btn" data-act="pdf">PDF kaydet</button></div><button type="button" class="cz-link" data-act="reset">Projeyi sıfırla</button>';
}
/* Karşılaştırma satırları: katalog satırlarını başlıklarına ayırır, tanımadığını olduğu gibi bırakır */
function specs(d){
 const m=new Map(),put=(k,v)=>{if(v)m.set(k,m.has(k)?m.get(k)+'\n'+v:v)};
 put('Fiyat',money(d.price,d.currency));put('Ürün tipi',d.p.c);
 for(const l of d.p.sp||[]){const x=l.trim();if(!x||N(x)===N(d.p.c))continue;
  const lab=x.match(/^([^:]{2,42}):\s*(.+)$/),dr=x.match(/^((?:\d+\s*x\s*)?\d+(?:[.,]\d+)?"(?:\s*&\s*(?:\d+\s*x\s*)?\d+(?:[.,]\d+)?")*)\s*(.*)$/);
  if(lab){const k=lab[1].trim();put(/^(RMS )?gücü?$/i.test(k)||/^RMS/i.test(k)?'Güç ve hat':k,lab[2])}
  else if(dr&&/hoparlor|subwoofer/.test(d.type)){put('Sürücü çapı',dr[1]);const b=dr[2].match(/^([\d.,]+\s*k?Hz\s*[-–]\s*[\d.,]+\s*k?Hz)\s*,?\s*(.*)$/i);if(b){put('Frekans aralığı',b[1]);put('Ses seviyesi',b[2])}else put('Diğer bilgiler',dr[2])}
  else if(/\d\s*W\b/i.test(x)&&/V\b|Ω|RMS/i.test(x)||/^[\d.,/x\s]+W\b/i.test(x)||/100V/i.test(x))put('Güç ve hat',x);
  else if(/gövde|ızgara/i.test(x))put('Gövde',x);else put('Diğer bilgiler',x)}
 if(d.p.a)put(/^Renk:/i.test(d.p.a)?'Renk':'Ek bilgiler',d.p.a.replace(/^Renk:\s*/i,''));
 put('Stok kodu',String(d.p.s));return m}
function compare(){
 const max=3,full=cmp.length>=max;
 let b='<h2>Ürün karşılaştır</h2><p>'+(cmp.length<2?'İki veya üç ürün seçin. Ürün kartlarındaki “Karşılaştır” kutusu da buraya ekler.':'Farklı olan satırlar mavi zeminle işaretlidir.')+'</p>'+
 (full?'':'<div class="cz-sw">'+searchForm('cmp','','Model, stok kodu veya ürün tipi yazın')+'<div class="cz-sug" hidden></div></div>');
 if(cmp.length){
  const M=cmp.map(specs),keys=[...new Set(M.flatMap(m=>[...m.keys()]))],diff=k=>cmp.length>1&&new Set(M.map(m=>m.get(k)||'')).size>1;
  const ks=keys.filter(k=>k!=='Stok kodu').concat('Stok kodu').filter(k=>!onlyDiff||diff(k));
  b+='<div class="cz-tw"><table class="cz-t" style="--c:'+cmp.length+'"><thead><tr><th>'+(cmp.length>1?'<label class="cz-chk"><input type="checkbox" data-act="diff"'+(onlyDiff?' checked':'')+'>Yalnızca farklar</label>':'')+'</th>'+cmp.map(d=>'<th scope="col"><button type="button" class="cz-x" data-act="uncmp" data-id="'+d.id+'" aria-label="'+h(d.p.m)+' ürününü çıkar">'+ic('x')+'</button>'+pic(d)+'<small>'+h(d.p.b)+'</small><b>'+h(d.p.m)+'</b><div class="cz-tb"><button type="button" class="cz-btn" data-act="add" data-id="'+d.id+'">Listeme ekle</button><a class="cz-btn" href="'+h(foy(d))+'" target="_blank" rel="noopener">Föyü aç</a></div></th>').join('')+'</tr></thead><tbody>'+ks.map(k=>'<tr'+(diff(k)?' class="d"':'')+'><th scope="row">'+h(k)+'</th>'+M.map(m=>'<td>'+(m.has(k)?h(m.get(k)):'<i>Belirtilmemiş</i>')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 if(!full){
  const same=cmp.length?docs.filter(d=>!cmp.includes(d)&&d.g===cmp[0].g&&d.p.c===cmp[0].p.c).sort((a,b)=>Math.abs((a.price??1e9)-(cmp[0].price??0))-Math.abs((b.price??1e9)-(cmp[0].price??0))).slice(0,6):['TAV6T','PROJECT 6T','DC100','DC200','VCL-600','OUT-250T'].map(m=>docs.find(d=>d.p.m===m)).filter(Boolean);
  if(same.length)b+='<h3 class="cz-h3">'+(cmp.length?'Aynı tipte, fiyatı yakın ürünler':'Örnek ürünlerle deneyin')+'</h3><div class="cz-fams c3">'+same.map(d=>'<button type="button" data-act="addcmp" data-id="'+d.id+'">'+pic(d,'s')+'<span><b>'+h(d.p.m)+'</b><small>'+h(d.p.c)+' · '+h(money(d.price,d.currency))+'</small></span></button>').join('')+'</div>';
 }
 return b;
}

/* ---------- Panel ---------- */
const mika='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="czM" x2=".4" y2="1"><stop stop-color="#71efff"/><stop offset="1" stop-color="#159ef2"/></linearGradient></defs><path d="M50 24V12" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="9" r="7" fill="#ffd573"/><rect x="3" y="42" width="94" height="26" rx="10" fill="#36caff"/><rect x="12" y="22" width="76" height="66" rx="25" fill="url(#czM)"/><rect x="19" y="31" width="62" height="45" rx="17" fill="#09223e"/><path d="M29 53Q36 41 43 53M57 53Q64 41 71 53" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M45 62Q50 68 55 62" stroke="#36caff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
const launch=document.createElement('button');launch.type='button';launch.className='cz-launch mc-launch';launch.innerHTML=mika+'Çözüm Merkezi';document.body.append(launch);
const ov=document.createElement('div');ov.className='cz-ov';ov.innerHTML='<section class="cz-panel" role="dialog" aria-modal="true" aria-label="Mikafon Çözüm Merkezi"><header class="cz-head"><img src="'+(window.MC_LOGO||'img/logo_white.png')+'" alt="Mikafon"><div>Çözüm Merkezi<span class="cz-beta"><i></i>Beta</span></div><button type="button" class="cz-close" data-act="close" aria-label="Kapat">'+ic('x')+'</button></header><nav class="cz-nav" aria-label="Bölümler"></nav><main class="cz-body" tabindex="-1"></main><div class="cz-bar" hidden></div><footer class="cz-foot"><span>'+window.CATALOG.groups.reduce((a,x)=>a+x.items.length,0)+' ürün kaydı</span><span>Teknik seçimleri üretici belgeleriyle doğrulayın.</span></footer><div class="cz-toast" role="status" hidden></div></section>';document.body.append(ov);
const $=s=>ov.querySelector(s),body=$('.cz-body');let prev=null,ovf='',tt;
function toast(x){const e=$('.cz-toast');e.textContent=x;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)}
function chrome(){
 $('.cz-nav').innerHTML=[['home','Ana ekran',0],['find','Ürün bul',0],['project','Proje oluştur',P.items.length],['compare','Karşılaştır',cmp.length]].map(x=>'<button type="button" data-act="go" data-id="'+x[0]+'"'+(x[0]===view?' aria-current="page"':'')+'>'+ni(x[0])+'<span>'+x[1]+'</span>'+(x[2]?'<i>'+x[2]+'</i>':'')+'</button>').join('');
 const bar=$('.cz-bar');let b='';
 if(view==='find'&&cmp.length)b='<span><b>'+cmp.length+' ürün</b> karşılaştırmada'+(cmp.length<2?', bir tane daha seçin':'')+'</span><button type="button" class="cz-btn" data-act="cmp0">Temizle</button><button type="button" class="cz-btn p" data-act="go" data-id="compare">Karşılaştır</button>';
 else if(view==='project'&&P.venue&&P.items.length){const{p}=totalText();b='<span><b>'+(p.join(' + ')||'Fiyat sorunuz')+'</b> '+P.items.length+' ürün</span><button type="button" class="cz-btn p" data-act="tosum">Özeti gör</button>'}
 bar.className='cz-bar '+view;bar.innerHTML=b;bar.hidden=!b;
}
function go(v,keep){view=v;if(!keep)shown=12;body.innerHTML={home,find,project,compare}[v]();if(v==='find')drawFind();chrome();{const u=$('.cz-use'),a=u&&u.querySelector('[aria-pressed=true]');if(a)u.scrollLeft=Math.max(0,a.offsetLeft-u.offsetLeft-60)}if(!keep)body.scrollTop=0;$('.cz-panel').dataset.view=v}
function redraw(){const y=body.scrollTop;go(view,true);body.scrollTop=y}
function route(q){
 q=q.trim();if(!q)return go('find');const ql=fold(q).toLocaleLowerCase('tr');parts=null;filtersOpen=false;specMode=false;
 const c=ql.replace(/\s*kar[sş][iı]la[sş]t[iı]r\S*\s*/,'').split(/\s+(?:[iı]le|vs\.?|ve)\s+/);
 if(/kar[sş][iı]la[sş]t[iı]r|\bvs\b/.test(ql)&&c.length>1){const d=c.map(x=>modelHits(x)[0]).filter(Boolean);if(d.length>1){cmp=[...new Set(d)].slice(0,3);return go('compare')}}
 const mh=modelHits(q),n=parse(q).text,place=PLACES.find(p=>p[2].test(n));
 if(!mh.length&&place){const rest=parse(n.replace(place[2],' '));
  if(!rest.kind||rest.kind==='speaker'&&!rest.feat.length&&rest.w==null||/acil anons|tahliye/.test(n)||/sistem|seslendirme|muzik/.test(n)&&rest.kind!=='timer'){setVenue(place[0],/acil|tahliye/.test(n)?'emergency':/muzik/.test(n)?'music':'');return}
  if(place[0]==='meeting'&&rest.kind==='mic')rest.kind='desk';F={...rest,q};return go('find')}
 const ac=ql.match(/^(.+?)\s+(?:için\s+|icin\s+)?(?:braket|membran|aksesuar)\S*$/);
 if(ac&&!mh.length){const d=modelHits(ac[1]).find(x=>x.parts);if(d){parts=d;F={...blank(),q};return go('find')}}
 F=mh.length?{...blank(),q,model:true}:smart(q);go('find');
}
function setVenue(v,u){P.venue=v;P.use=u||USE0(v);openZone='';zoneBrand=zoneSort='';zoneAll=false;save();go('project')}
function item(id){const[z,...r]=id.split('|');const d=byId.get(r.join('|'));return[z,d,P.items.find(x=>x.zone===z&&x.d===d)]}
function setQty(id,q){const x=item(id)[2];if(!x)return;if(q<1)P.items=P.items.filter(y=>y!==x);else x.q=Math.min(9999,Math.floor(q));save();redraw()}
function fav(d,q){if(!window.mkFavAdd)return false;try{window.mkFavAdd({k:d.p.s||d.p.m,g:d.g,i:d.i,...(q?{q}:{})});return true}catch{return false}}
const copy=(x,ok)=>{try{navigator.clipboard.writeText(x).then(()=>toast(ok),()=>toast('Kopyalanamadı'))}catch{toast('Kopyalanamadı')}};
function toggleCmp(d,on){if(on&&!cmp.includes(d)){if(cmp.length>=3){toast('En çok üç ürün karşılaştırılabilir');return false}cmp.push(d)}else if(!on)cmp=cmp.filter(x=>x!==d);return true}
/* Araç sayfası Çözüm Merkezi'nin üstünde açılır; düğme, X, Esc ve geri hareketi buraya döner */
let ark=null;
function arac(id){
 if(ark)return;const el=document.createElement('div');el.className='cz-ar';el.innerHTML='<header><button type="button" class="g">'+ic('go','back')+'Çözüm Merkezi</button><button type="button" class="k" aria-label="Kapat">'+ic('x')+'</button></header><iframe title="'+(id.startsWith('kabin')?'Kabini kur':'Gerçek boyutunda gör')+'"></iframe>';
 const kapat=()=>{if(!ark)return;ark=null;removeEventListener('popstate',kapat);el.remove();ov.querySelector('[data-act=arac]')?.focus({preventScroll:true})},geri=()=>history.state&&history.state.czar?history.back():kapat();
 el.querySelectorAll('button').forEach(b=>b.onclick=geri);el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')geri()});
 ark=el;history.pushState({czar:1},'');addEventListener('popstate',kapat);document.body.append(el);const fr=el.querySelector('iframe');fr.onload=()=>{try{fr.contentWindow.addEventListener('keydown',e=>{if(e.key==='Escape')geri()})}catch{}};fr.contentWindow.location.replace(new URL(BASE+id,location.href).href);el.querySelector('.g').focus({preventScroll:true});
}
const ACT={
 arac,close,go:id=>{if(id==='find'&&view!=='find'){F=blank();parts=null;specMode=false}go(id)},ex:route,fam:id=>{F=blank();F.kind='fam:'+id;parts=null;specMode=false;go('find')},
 stock:id=>copy(String(byId.get(id).p.s),'Stok kodu kopyalandı'),more:()=>{shown+=12;const y=body.scrollTop;drawFind(true);body.scrollTop=y},
 parts:id=>{parts=byId.get(id);drawFind();body.scrollTop=0},back:()=>{parts=null;if(modelHits(F.q).length)F.model=true;else if(F.q&&!criteria(F).length)F={...blank()};drawFind()},
 drop:id=>{criteria(F)[+id][3]();F.q='';const i=$('#cz-find');if(i)i.value='';shown=12;drawFind()},clear:()=>{F=blank();shown=12;go('find')},
 filters:()=>{filtersOpen=!filtersOpen;$('.cz-find').classList.toggle('open',filtersOpen);$('.cz-fb')?.setAttribute('aria-expanded',filtersOpen)},spec:()=>{specMode=!specMode;F=blank();parts=null;go('find');$(specMode?'#cz-spec':'#cz-find')?.focus()},
 fdone:()=>{ACT.filters();body.scrollTop=0},
 color:id=>{touch();F.color=F.color===id?'':id;drawFind()},
 venue:id=>setVenue(id),venue0:()=>{P.venue='';go('project')},use:id=>{P.use=id;openZone='';zoneBrand=zoneSort='';zoneAll=false;save();redraw()},
 zone:id=>{const was=openZone===id;openZone=was?'':id;zoneBrand=zoneSort='';zoneAll=false;redraw();if(!was){const e=$('[data-zone="'+id+'"]'),r=e.getBoundingClientRect(),b=body.getBoundingClientRect();if(r.top<b.top||r.top>b.bottom-240)body.scrollTop+=r.top-b.top-12}},zall:()=>{zoneAll=true;redraw()},
 pick:id=>{const[z,d]=item(id);P.items.push({d,q:1,zone:z});save();redraw()},inc:id=>setQty(id,item(id)[2].q+1),dec:id=>setQty(id,item(id)[2].q-1),rm:id=>setQty(id,0),
 tosum:()=>$('#cz-sum').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),
 reset:()=>{const old=P.items;P.items=[];save();redraw();toast(old.length+' ürün projeden çıkarıldı')},
 pack:()=>{const m=new Map();P.items.forEach(x=>m.set(x.d,(m.get(x.d)||0)+x.q));let old=[];try{old=JSON.parse(localStorage.getItem('mk-fav')||'[]').map(x=>String(x.k))}catch{}
  const L=[...m],nw=L.filter(([d])=>!old.includes(String(d.p.s||d.p.m))),had=L.length-nw.length,ok=nw.map(([d,q])=>fav(d,q)).every(Boolean);
  toast(!ok?'Listeye eklenemedi':(nw.length?nw.length+' ürün Listem’e eklendi':'')+(had?(nw.length?', ':'')+had+' ürün zaten listenizdeydi, adedi değişmedi':''))},copy:()=>copy(shareText(),'Proje listesi kopyalandı'),
 pdf:()=>{listPdf(P.items.slice(),$('[data-act=pdf]'),vName()+' projesi')},
 cmp0:()=>{cmp=[];redraw()},uncmp:id=>{toggleCmp(byId.get(id),false);redraw()},addcmp:id=>{toggleCmp(byId.get(id),true);go('compare')}
};
/* Telefon: ürün, Çözüm Merkezi'nin üstünde açılır; kapatınca kalınan yere dönülür */
let dt=null;
function detKapat(){
 if(!dt)return;const x=dt;dt=null;clearTimeout(x.z);x.el.style.display='none';setTimeout(()=>x.el.remove(),400);
 ov.querySelectorAll('.cz-kl').forEach(b=>{const on=favOn({p:{s:b.dataset.k}});b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 ov.querySelectorAll('.cz-kc input').forEach(i=>i.checked=cmp.includes(byId.get(i.dataset.id)));chrome();
 let n=0;try{n=JSON.parse(localStorage.getItem('mk-fav')||'[]').length}catch{}const s=document.getElementById('bnfav');if(s){s.textContent=n;s.className=n?'':'z'}
 x.a.focus({preventScroll:true});
}
function detay(a){
 const d=byId.get(a.dataset.det),url=a.getAttribute('href');if(!d||dt)return;
 const el=document.createElement('div');el.className='cz-det';el.innerHTML='<header><b>Ürün detayı</b><button type="button" aria-label="Kapat">'+ic('x')+'</button></header><p role="status">Ürün açılıyor…</p><iframe title="'+h(d.p.m)+' ürün detayı"></iframe>';
 const fr=el.querySelector('iframe'),x=dt={el,a,z:0};el.querySelector('button').onclick=detKapat;document.body.append(el);el.querySelector('button').focus({preventScroll:true});
 x.z=setTimeout(()=>{if(dt===x&&!el.classList.contains('hazir'))location.href=url},12000);
 fr.addEventListener('load',()=>{
  if(dt!==x)return;let w,pd;try{w=fr.contentWindow;pd=w.document.getElementById('pd')}catch{}
  if(!pd){location.href=url;return}
  const ac=()=>{
   if(dt!==x||el.classList.contains('hazir'))return;clearTimeout(x.z);
   const ti=w.document.getElementById('pd-title');if(ti){const b=w.document.createElement('button');b.type='button';b.textContent='‹ Çözüm Merkezi';b.setAttribute('aria-label',"Çözüm Merkezi'ne dön");b.style.cssText='margin:0;padding:10px 12px 10px 0;border:0;background:none;color:#1064ab;font:inherit;cursor:pointer';b.onclick=()=>pd.close();ti.textContent='';ti.append(b)}
   pd.querySelectorAll('.cmp').forEach(b=>b.classList.toggle('on',cmp.includes(d)));
   el.classList.add('hazir');fr.focus();
  };
  pd.addEventListener('close',()=>{if(dt===x)detKapat()});
  w.document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pd .cmp');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const on=!cmp.includes(d);if(toggleCmp(d,on)){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}else detKapat()},true);
  if(pd.open)ac();else new w.MutationObserver(()=>{if(pd.open)ac()}).observe(pd,{attributes:true,attributeFilter:['open']});
 },{once:true});
 fr.src=url.replace(/#.*$/,'');
}
ov.addEventListener('click',e=>{const a=e.target.closest('a[data-det]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();detay(a)});
function touch(){if(F.model){F=blank();const i=$('#cz-find');if(i)i.value=''}}
ov.addEventListener('click',e=>{
 if(e.target===ov)return close();
 const b=e.target.closest('[data-act]');if(!b||b.type==='checkbox')return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='add'){const ok=fav(byId.get(id));b.textContent=ok?'Listede ✓':'Eklenemedi';b.classList.toggle('done',ok);return}
 const key=b.closest('.cz-body,.cz-nav,.cz-bar')&&['inc','dec','use','zone','color'].includes(a)?'[data-act="'+a+'"][data-id="'+CSS.escape(id)+'"]':'';
 const inSum=!!b.closest('#cz-sum');ACT[a](id);if(key)$((inSum?'#cz-sum ':'')+key)?.focus({preventScroll:true});
});
ov.addEventListener('change',e=>{
 const x=e.target;
 if(x.dataset.act==='cmp'){if(!toggleCmp(byId.get(x.dataset.id),x.checked))x.checked=false;chrome();return}
 if(x.dataset.act==='diff'){onlyDiff=x.checked;redraw();return}
 const f=x.dataset.f;if(!f)return;
 if(f==='qty')return setQty(x.dataset.id,Number(x.value)||1);
 if(f==='zbrand'||f==='zsort'){if(f==='zbrand')zoneBrand=x.value;else zoneSort=x.value;redraw();$('[data-f='+f+']')?.focus({preventScroll:true});return}
 if(f==='sort'){F.sort=x.value;drawFind(true);return}
 touch();parts=null;shown=12;
 if(f==='feat')F.feat=x.checked?[...F.feat,x.value]:F.feat.filter(y=>y!==x.value);
 else if(f==='max')F.max=x.value===''||+x.value<0?null:+x.value;else F[f]=x.value;
 const sel='[data-f="'+f+'"]'+(f==='feat'?'[value="'+x.value+'"]':'');drawFind();$(sel)?.focus({preventScroll:true});
});
let tm;const sug=()=>$('.cz-sug');
function suggest(i){
 const s=sug();if(!s)return;const q=i.value.trim();if(q.length<2){s.hidden=true;return}
 const r=lookup(q),rows=r.note?[]:r.rows;const pl=view==='home'&&!r.model&&PLACES.find(p=>p[2].test(N(q)));
 if(!rows.length&&!pl){s.hidden=true;return}
 s.innerHTML=(pl?'<button type="button" class="pl" data-act="venue" data-id="'+pl[0]+'"><span class="cz-ti">'+ni('project')+'</span><span><b>'+h(pl[1])+' projesi oluştur</b><small>Bölümler hazır gelir, ürünleri siz seçersiniz</small></span></button>':'')+rows.filter(d=>view!=='compare'||!cmp.includes(d)).slice(0,pl?4:5).map(d=>'<button type="button" data-act="'+(view==='compare'?'addcmp':'ex')+'" data-id="'+h(view==='compare'?d.id:String(d.p.s))+'">'+pic(d,'s')+'<span><b>'+h(d.p.m)+'</b><small>'+h(d.p.b)+' · '+h(d.p.c)+'</small></span><strong>'+h(money(d.price,d.currency))+'</strong></button>').join('')+(view==='home'&&rows.length>1?'<button type="button" class="all" data-act="ex" data-id="'+h(q)+'"><span>Tüm '+rows.length+' sonucu gör</span><kbd>Enter ↵</kbd></button>':'');
 s.hidden=false;
}
ov.addEventListener('input',e=>{const i=e.target;if(i.name!=='q'||i.tagName==='TEXTAREA')return;clearTimeout(tm);
 tm=setTimeout(()=>{if(view==='find'){parts=null;const q=i.value.trim(),mh=modelHits(q);F=mh.length?{...blank(),q,model:true}:smart(q);shown=12;drawFind()}else suggest(i)},180)});
ov.addEventListener('focusout',()=>setTimeout(()=>{const s=sug();if(s&&!s.parentNode.contains(document.activeElement))s.hidden=true},120));
ov.addEventListener('submit',e=>{e.preventDefault();clearTimeout(tm);const f=e.target.dataset.form,q=e.target.elements.q.value;
 if(f==='spec'){F=parse(q,true);filtersOpen=false;$('.cz-find').classList.remove('open');shown=12;drawFind();return}
 if(f==='cmp'){const r=lookup(q).rows.filter(d=>!cmp.includes(d));if(r.length){toggleCmp(r[0],true);go('compare');$('#cz-cmp')?.focus()}else toast('Eşleşen ürün yok');return}
 if(f==='find')e.target.elements.q.blur();route(q)});
ov.addEventListener('keydown',e=>{
 const s=sug();
 if(['ArrowDown','ArrowUp'].includes(e.key)&&s&&!s.hidden&&s.parentNode.contains(e.target)){e.preventDefault();const L=[s.parentNode.querySelector('input'),...s.querySelectorAll('button')],i=L.indexOf(document.activeElement);L[(i+(e.key==='ArrowDown'?1:-1)+L.length)%L.length].focus();return}
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(s&&!s.hidden){s.hidden=true;return}close();return}
 if(e.key==='Tab'){const L=[...ov.querySelectorAll('button,input,select,textarea,a[href],summary')].filter(x=>x.offsetWidth);if(e.shiftKey&&document.activeElement===L[0]){e.preventDefault();L.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===L.at(-1)){e.preventDefault();L[0].focus()}}
});
function open(){prev=document.activeElement;ovf=document.body.style.overflow;document.body.style.overflow='hidden';ov.classList.add('open');if(!body.innerHTML)go('home');$('.cz-close').focus({preventScroll:true})}
function close(){ov.classList.remove('open');document.body.style.overflow=ovf;prev?.focus?.()}
launch.addEventListener('click',open);
window.MikafonCozum={open,close,route,lookup,parse,docs,KIND,ROLE,ZONES,FAM,go,state:()=>({view,F,P,cmp})};
})();
