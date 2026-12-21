/* Mikafon Çözüm Merkezi — katalogla çalışan rehberli arayüz. */
(function(){
'use strict';
const A=window.MikafonAdvisor;
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,c)=>n==null?'Fiyat sorunuz':new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n)+' '+(c==='EUR'?'EUR':'USD');
const styles=`
.mc-launch{position:fixed;right:16px;box-sizing:border-box;height:40px;bottom:18px;z-index:89;display:flex;align-items:center;gap:10px;background:#0f2a4a;color:white;border:1px solid #34618b;border-radius:999px;padding:0 16px;font:700 13px/1 Poppins,Arial;box-shadow:0 8px 25px #0f2a4a35;cursor:pointer}.mc-launch svg{width:20px;height:20px}.mc-launch:hover{background:#1d5fae}
.mc-overlay{position:fixed;inset:0;background:#08172dbb;z-index:400;display:none;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;backdrop-filter:blur(3px)}.mc-overlay.open{display:flex}.mc-panel{width:min(1120px,100%);height:min(810px,93vh);display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:#f4f2ed;color:#14243b;font:14px/1.5 Poppins,Arial;box-shadow:0 24px 80px #0006;box-sizing:border-box}.mc-panel *{box-sizing:border-box}.mc-head{background:#0f2a4a;color:white;padding:19px 24px;display:flex;align-items:center;gap:15px}.mc-head img{width:104px;object-fit:contain}.mc-head .mc-title{flex:1;border-left:1px solid #ffffff38;padding-left:16px;font-size:18px;font-weight:700}.mc-head small{display:block;font-weight:400;font-size:11px;color:#c4d9ee}.mc-close{border:1px solid #ffffff40;background:#ffffff12;color:#fff;border-radius:12px;min-width:42px;height:42px;font-size:24px;cursor:pointer}.mc-nav{display:flex;gap:8px;overflow:auto;padding:12px 22px;background:white;border-bottom:1px solid #ddd8cc;flex-shrink:0}.mc-nav button{white-space:nowrap;border:1px solid transparent;background:#f1f3f6;color:#40506a;font:600 12px Poppins,Arial;padding:8px 13px;border-radius:9px;cursor:pointer}.mc-nav button.active{background:#dceefa;color:#0f4878;border-color:#bdd9ed}.mc-body{flex:1;overflow:auto;padding:26px;overscroll-behavior:contain}.mc-body h2{font-size:26px;line-height:1.18;letter-spacing:-.6px;margin:0 0 8px;color:#0f2a4a}.mc-body h3{font-size:17px;margin:0 0 8px;color:#0f2a4a}.mc-body p{margin:6px 0 16px;color:#52627a}.mc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:20px 0}.mc-mode{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:8px;min-height:146px;padding:18px;border:1px solid #dfdbd2;border-radius:15px;background:#fff;color:#0f2a4a;cursor:pointer;font:inherit;transition:transform .15s,border .15s}.mc-mode:hover{border-color:#1d5fae;transform:translateY(-2px)}.mc-mode svg{width:25px;height:25px;color:#1d5fae}.mc-mode strong{font-size:15px}.mc-mode span{font-size:12px;color:#5b6a80}.mc-form{background:#fff;border:1px solid #e0dbd0;border-radius:16px;padding:17px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:end;margin:17px 0}.mc-field{display:flex;flex-direction:column;gap:5px;min-width:0}.mc-field label{font-size:12px;font-weight:700;color:#1c354f}.mc-field input,.mc-field select,.mc-field textarea{width:100%;background:#fff;border:1px solid #cdd5df;border-radius:9px;padding:11px 10px;font:14px Poppins,Arial;color:#152b44;min-height:43px}.mc-field textarea{resize:vertical;min-height:90px}.mc-field input:focus,.mc-field select:focus,.mc-field textarea:focus{outline:2px solid #19b4e6;outline-offset:1px}.mc-wide{grid-column:1/-1}.mc-half{grid-column:span 2}.mc-submit,.mc-secondary{border:0;border-radius:10px;background:#1d5fae;color:#fff;padding:11px 17px;font:700 13px Poppins,Arial;cursor:pointer;min-height:43px}.mc-secondary{background:#eef4fa;color:#124675;border:1px solid #c7d9e8}.mc-submit:hover{background:#12477f}.mc-actions{display:flex;gap:8px;flex-wrap:wrap}.mc-results-head{display:flex;justify-content:space-between;align-items:center;margin:20px 0 10px;gap:8px}.mc-results-head h3{margin:0}.mc-results-head span{font-size:12px;color:#52627a}.mc-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mc-card{background:#fff;border:1px solid #dedbd2;border-radius:14px;padding:14px;display:grid;grid-template-columns:88px minmax(0,1fr);gap:12px}.mc-photo{width:88px;height:88px;background:white;border:1px solid #e9e7e2;border-radius:10px;display:flex;align-items:center;justify-content:center}.mc-photo img{max-width:100%;max-height:100%;object-fit:contain}.mc-model{font-size:16px;font-weight:700;color:#0f2a4a;overflow-wrap:anywhere}.mc-sub{font-size:11px;color:#5b6a80;overflow-wrap:anywhere}.mc-price{color:#1d5fae;font-weight:700;margin:5px 0;font-size:15px}.mc-card ul{padding-left:16px;margin:5px 0 10px;font-size:12px;color:#344456}.mc-card li{margin:3px 0}.mc-card .mc-actions a,.mc-card .mc-actions button{background:#f3f7fa;border:1px solid #d4e0ea;border-radius:7px;padding:6px 9px;color:#164a79;font:600 11px Poppins,Arial;text-decoration:none;cursor:pointer}.mc-card button.done{background:#e1f3e8;color:#1d6b36}.mc-info,.mc-empty{background:#fff;border:1px solid #dcd8cf;border-radius:12px;padding:15px;color:#42546d;margin:12px 0;font-size:13px}.mc-info{border-left:4px solid #1d5fae}.mc-metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:13px 0}.mc-metric{padding:16px;background:#0f2a4a;color:#fff;border-radius:12px}.mc-metric span{font-size:11px;color:#bbd6ed;display:block}.mc-metric b{display:block;font-size:25px;margin-top:5px}.mc-table-wrap{overflow:auto}.mc-table{width:100%;border-collapse:collapse;background:white;border:1px solid #ddd;font-size:12px}.mc-table th,.mc-table td{border:1px solid #e4dfd3;padding:10px;text-align:left;vertical-align:top}.mc-table th{background:#eaf2f8;color:#0f2a4a}.mc-table td{min-width:120px}.mc-foot{padding:10px 22px;background:#fff;border-top:1px solid #e0dbd0;font-size:11px;color:#69768a;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.mc-examples{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.mc-examples button{border:1px solid #d0d8e0;border-radius:8px;background:white;padding:7px 10px;color:#1c4f7b;font:600 11px Poppins,Arial;cursor:pointer}.mc-more{margin:14px auto;display:block}.mc-check{display:flex;align-items:center;gap:7px;font-size:12px}.mc-check input{width:16px;min-height:auto}.mc-body button:focus-visible,.mc-nav button:focus-visible,.mc-close:focus-visible{outline:2px solid #19b4e6;outline-offset:2px}
@media(max-width:760px){.mc-launch{bottom:88px;right:12px;font-size:12px;padding:0 12px}.mc-overlay{padding:0}.mc-panel{height:100dvh;width:100%;border-radius:0}.mc-head{padding:12px 14px}.mc-head img{width:78px}.mc-head .mc-title{font-size:15px;padding-left:9px}.mc-nav{padding:9px 12px}.mc-body{padding:17px 12px}.mc-body h2{font-size:22px}.mc-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.mc-mode{padding:12px;min-height:133px}.mc-mode strong{font-size:13px}.mc-mode span{font-size:11px}.mc-form{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px;gap:9px}.mc-field input,.mc-field select,.mc-field textarea{font-size:16px}.mc-cards{grid-template-columns:1fr}.mc-card{grid-template-columns:70px minmax(0,1fr)}.mc-photo{width:70px;height:70px}.mc-metrics{gap:6px}.mc-metric{padding:10px}.mc-metric b{font-size:19px}.mc-metric span{font-size:10px}.mc-foot{padding:7px 12px}.mc-head small{font-size:10px}}
body .mc-panel{background:#f3f6fa;height:min(840px,94dvh);box-shadow:0 32px 110px #03182c70}
.mc-panel{isolation:isolate;-webkit-mask-image:-webkit-radial-gradient(white,black);transform:translateZ(0)}
body .mc-head{padding:16px 24px;background:linear-gradient(105deg,#0b223c,#154b79)}
body .mc-nav{background:#fff;border-color:#dde6ef;scrollbar-width:thin}
body .mc-nav button{background:none;color:#465c73;font-weight:400}
body .mc-nav button.active{background:#e5f3ff;color:#0c477d;font-weight:700;border-color:transparent}.mc-nav{gap:8px;padding:12px 16px}.mc-nav button{background:#fff!important;border:1px solid #cfdbe7!important;border-radius:8px!important;color:#1d5fae!important;font-weight:600!important;padding:8px 16px!important;box-shadow:0 1px 2px rgba(18,45,71,.06)}.mc-nav button:hover{border-color:#1064ab!important;background:#f0f7fd!important}.mc-nav button.active{background:#1064ab!important;color:#fff!important;border-color:#1064ab!important}
body .mc-panel[data-view=home] .mc-nav{display:none}
body .mc-panel[data-view=home] .mc-body{display:flex;flex-direction:column;justify-content:safe center;padding:24px 38px}
body .mc-body h2{font-size:29px;letter-spacing:-1px}
body .mc-body p{font-size:13px;margin:0 0 10px}
body .mc-form,body .mc-card,body .mc-mode{border-color:#dce5ee;box-shadow:0 3px 10px #12365a05}
body .mc-form[data-form=quick]{display:flex;align-items:center;padding:6px 7px 6px 14px;border-radius:14px;margin:10px 0 3px;flex-shrink:0}
.mc-form[data-form=quick] .mc-field{flex:1}
.mc-form[data-form=quick] label{position:absolute;clip-path:inset(100%);width:1px;height:1px;overflow:hidden}
body .mc-form[data-form=quick] input{border:0;padding:0 4px;height:44px;min-height:0;line-height:44px;outline:none}
.mc-form[data-form=quick]:focus-within{box-shadow:0 0 0 3px #28b8ee55}
body .mc-submit{background:#105fa8}
body .mc-mode{position:relative;min-height:148px;gap:6px;overflow:hidden;padding:18px}
.mc-mode:after{content:"↗";position:absolute;right:18px;top:15px;font-size:18px;color:#5c7896}
body .mc-mode svg{color:#126698;background:#e5f5fc;padding:9px;width:40px;height:40px;border-radius:12px}
body .mc-mode strong{font-size:16px}
body .mc-mode:hover{border-color:#4aaad4;background:#fafdff}
body .mc-mode:hover:after{color:#105fa8}
body .mc-card .mc-actions :is(button,a){font-size:12px;padding:9px 12px}
body .mc-card .mc-actions button:not(.done){color:white;background:#125c9f}
body .mc-foot{border-color:#dce5ee}
body .mc-card ul{font-size:13px}
.mc-card details summary{cursor:pointer;color:#125c9f;font-size:12px;margin:7px 0}
body .mc-results-head{scroll-margin-top:12px}
body .mc-form input,body .mc-form select{font-family:inherit}
@media(max-width:760px){
body .mc-panel{height:100dvh}
body .mc-head{padding:12px;gap:10px}
body .mc-head .mc-title small{display:none}
body .mc-panel[data-view=home] .mc-body{padding:18px 14px}
body .mc-panel .mc-body h2{font-size:21px}
body .mc-mode{min-height:118px;padding:12px;gap:5px}
body .mc-mode strong{font-size:13px}
body .mc-mode svg{width:32px;height:32px;padding:6px}
body .mc-examples button:nth-child(n+3){display:none}
body .mc-grid{margin:9px 0}
body .mc-form[data-form=quick]{padding:5px;gap:3px}
body .mc-form[data-form=quick] .mc-submit{padding-inline:12px}
body .mc-foot{font-size:10px}
body .mc-foot span:first-child{display:none}
body .mc-results-head{flex-wrap:wrap}
body .mc-body .mc-form:not([data-form=quick]) .mc-submit{grid-column:1/-1}
body .mc-nav{padding:7px;gap:2px}
body .mc-card{padding:10px;gap:8px}
}
body .mc-mode:after{content:"";width:7px;height:7px;border:solid #7190ad;border-width:2px 2px 0 0;transform:rotate(45deg);top:22px}
body .mc-body .mc-results-head{padding-top:10px}

.mc-panel .mc-field:has(.mc-choices){position:relative}
.mc-panel .mc-form[data-form=quick]{position:relative}
.mc-panel .mc-form[data-form=quick] .mc-field{position:static}
.mc-panel .mc-choices{position:absolute;z-index:8;top:calc(100% + 5px);left:0;right:0;max-height:min(300px,38dvh);overflow:auto;overscroll-behavior:contain;background:white;border:1px solid #c9dae9;border-radius:12px;box-shadow:0 10px 28px #0a294027;padding:4px}
.mc-choices .mc-hint{font-size:12px;color:#52677e;padding:6px 10px}
.mc-choices [role=option]{display:grid;grid-template-columns:44px 1fr;gap:12px;padding:9px;align-items:center;cursor:pointer;border-radius:8px;overflow-wrap:anywhere}
.mc-choices [role=option]:hover,.mc-choices [aria-selected=true]{background:#e8f5ff;color:#094f8a}
.mc-choices img{height:42px;width:44px;object-fit:contain;background:white;border-radius:6px}
.mc-choices small{display:block;color:#51657e;font-size:12px}
@media(max-width:760px){.mc-panel .mc-field:has(.mc-choices) input{font-size:16px}.mc-panel .mc-choices{max-height:32dvh}}
.mc-panel .mc-versus,.mc-panel .mc-product{background:white;border:1px solid #d7e3ee;border-radius:18px;overflow:hidden;box-shadow:0 5px 18px #17355608;margin:8px 0;overflow-wrap:anywhere}
.mc-versus .mc-table{table-layout:fixed;border:0;font-size:13px;color:#183453}
.mc-versus .mc-table :is(td,th){border:0;border-bottom:1px solid #e4ecf3;padding:13px 18px;vertical-align:middle;background:white;white-space:pre-line;min-width:0}
.mc-versus .mc-table tr>:nth-child(3){border-left:1px solid #e4ecf3}
.mc-versus .mc-table thead th{padding:22px 18px;vertical-align:top}
.mc-versus .mc-table .mc-summary{background:linear-gradient(140deg,#102a49,#125680);color:white;width:24%;vertical-align:middle}
.mc-summary small,.mc-cover small{font:600 11px Poppins,Arial;letter-spacing:1px;color:#476883}
.mc-summary small{color:#8fe3ff}
.mc-summary strong,.mc-cover strong{display:block;font-size:22px;letter-spacing:-.5px;line-height:1.3;margin:4px 0}
.mc-summary label{display:flex;gap:7px;align-items:center;font-weight:500;cursor:pointer;margin-top:18px}
.mc-summary input{accent-color:#079eda;width:18px;height:18px;margin:0}
.mc-versus:has(input:checked) .mc-same{display:none}
.mc-versus .mc-table .mc-diff>*{background:#eff8ff}
.mc-versus .mc-table .mc-diff th{box-shadow:inset 4px 0 #1684cb;color:#075788}
.mc-na{color:#65788d;font-size:12px}
.mc-cover{display:flex;align-items:center;gap:16px;min-height:105px}
.mc-cover img{width:35%;height:110px;object-fit:contain}
.mc-cover b{color:#056cb0;font-size:18px;font-weight:600}
.mc-tools{display:flex;gap:8px;padding-top:15px}
.mc-tools :is(a,button){flex:1;border-radius:10px;font:600 12px Poppins,Arial;text-align:center;cursor:pointer;padding:10px 3px;text-decoration:none;border:1px solid #caddf0;background:#f5faff;color:#104e84}
.mc-tools button{background:#115f9f;border-color:#115f9f;color:white}.mc-share button{background:#f5faff;border-color:#caddf0;color:#104e84}.mc-foy{padding-top:8px}.mc-share{padding:0 0 12px}
.mc-tools button.done{background:#107356;border-color:#107356}
.mc-tools :is(a,button):hover{filter:brightness(.93)}
.mc-panel .mc-product{display:flex;flex-direction:column;padding:18px;gap:10px;margin:0}
.mc-product .mc-caption{color:#496480;font-size:12px;border-bottom:1px solid #e3ebf4;padding-bottom:10px}
.mc-product .mc-tools{margin-top:auto;padding-top:3px}
.mc-product details,.mc-facts{font-size:13px;color:#354f66}
.mc-product summary{cursor:pointer;font-weight:600;color:#105f9f}.mc-cards .mc-product{border:1px solid #e3dfd5;border-radius:12px;box-shadow:0 1px 2px rgba(10,26,47,.05),0 10px 30px rgba(10,26,47,.07);padding:16px 18px 14px;box-sizing:border-box}.mc-cards .mc-cover{align-items:flex-start;gap:12px}.mc-cards .mc-cover img{border-radius:8px}.mc-cards .mc-cover>div{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.mc-cards .mc-cover small{display:inline-flex;align-items:center;background:#1d5fae;color:#fff;font:700 11px/1.2 Poppins,Arial;letter-spacing:.1em;text-transform:uppercase;border-radius:6px;padding:4px 9px}.mc-cards .mc-cover strong{font:700 21px/1.15 Poppins,Arial;color:#0a1a2f}.mc-cards .mc-cover b{display:inline-flex;align-items:center;background:#19b4e6;color:#fff;font:800 19px/1 Poppins,Arial;border-radius:8px;padding:6px 12px}.mc-cards .mc-caption{color:#5b6a80;font-size:13px;border-bottom:1px solid #e3dfd5;padding-bottom:10px}.mc-cards .mc-facts{display:grid;gap:4px;font-size:14px;color:#26324a}.mc-cards .mc-facts span{display:flex;align-items:center;padding-left:0}.mc-cards .mc-facts span::before{content:'';flex:none;width:6px;height:6px;margin-right:10px;border-radius:50%;background:#19b4e6}.mc-cards .mc-tools :is(a,button){height:38px;box-sizing:border-box;border-radius:999px;font:600 12px/1 Poppins,Arial;padding:0 12px;display:inline-flex;align-items:center;justify-content:center}.mc-cards .mc-tools button{background:#fff;border:1px solid #e3dfd5;color:#1d5fae}.mc-cards .mc-tools button:hover,.mc-cards .mc-tools a:hover{border-color:#19b4e6;color:#1d5fae}.mc-cards .mc-tools a{background:#fff;border:1px solid #e3dfd5;color:#1d5fae}.mc-cards .mc-cover{align-items:flex-start;gap:14px}.mc-cards .mc-cover img{width:150px;height:150px;flex:none;object-fit:contain;background:#fff;border:1px solid #e3dfd5;border-radius:8px;padding:8px;box-sizing:border-box}.mc-cards .mc-cover>div{min-width:0;flex:1}.mc-cards .mc-tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mc-cards .mc-tools :is(a,button){width:100%}.mc-cards .mc-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.mc-cards .mc-type{display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:0 9px;border:1px solid #1d5fae;border-radius:6px;background:#eef4fb;color:#0a1a2f;font:400 14px/1.2 Poppins,Arial}.mc-cards .mc-stock{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;background:#faf9f6;border:1px dashed #cfd7e3;border-radius:10px;padding:6px 10px;font:400 14px Poppins,Arial;color:#0a1a2f;cursor:pointer}.mc-cards .mc-stock .k{font-size:10px;line-height:1.2;letter-spacing:.1em;text-transform:uppercase;color:#5b6a80}.mc-cards .mc-price{display:flex;align-items:stretch;height:38px;box-sizing:border-box;border:1px solid #19b4e6;border-radius:8px;overflow:hidden;background:#fff}.mc-cards .mc-price .amt{display:flex;align-items:center;padding:0 12px;font:800 19px/1 Poppins,Arial;background:#19b4e6;color:#fff}.mc-cards .mc-price .cur{display:flex;align-items:center;padding:0 12px;font:700 12px/1 Poppins,Arial;letter-spacing:.08em;color:#19b4e6}
.mc-cards .mc-cover small,.mc-cards .mc-type{height:26px;box-sizing:border-box;display:inline-flex;align-items:center;line-height:1;padding:0 9px;margin:0}
.mc-cards .mc-stock{height:26px;box-sizing:border-box;padding:0 10px;display:inline-flex;align-items:center}
.mc-cards .mc-price{height:30px}
.mc-cards .mc-price .amt{font-size:17px}
.mc-cards .mc-price .cur{font-size:11px}
.mc-cards .mc-tools:not(.mc-foy) a{background:#f5fbfe;border-color:#c4e4f4;color:#2a5f8f}
.mc-cards .mc-tools:not(.mc-foy) button{background:#f5fbfe;border-color:#c4e4f4;color:#2a5f8f}
.mc-cards .mc-foy a:first-child{background:#f5fbfe;border-color:#c4e4f4;color:#2a5f8f}
.mc-cards .mc-foy a:last-child{background:#f5fbfe;border-color:#c4e4f4;color:#2a5f8f}
.mc-cards .mc-cover small,.mc-cards .mc-type,.mc-cards .mc-stock,.mc-cards .mc-price,.mc-cards .mc-tools :is(a,button){height:32px;box-sizing:border-box;border-radius:8px}
.mc-cards .mc-cover small,.mc-cards .mc-type,.mc-cards .mc-stock{padding-top:0;padding-bottom:0}
[data-form=project]{align-items:start}.mc-panel select{-webkit-appearance:none;appearance:none;height:46px;box-sizing:border-box;padding-right:44px;background-color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231d5fae' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 18px center;background-size:15px 15px}
.mc-purpose select{box-shadow:inset 0 0 0 1px #1d5fae;background-color:#f5fbfe;font-weight:600;-webkit-appearance:none;appearance:none;height:46px;box-sizing:border-box;padding-right:44px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231d5fae' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 20px center;background-size:16px 16px}.mc-purpose-note{display:block;margin-top:6px;color:#4a5d72;font-size:12px;line-height:1.4}
.mc-facts{display:grid;gap:4px}
.mc-cards details>div{font:400 14px/1.35 Poppins,Arial;color:#26324a;display:flex;align-items:center;padding:4px 0 0 0}.mc-cards details>div::before{content:'';flex:none;width:6px;height:6px;margin-right:10px;border-radius:50%;background:#19b4e6}
.mc-panel .mc-results-head{margin:12px 0}
@media(max-width:800px){
.mc-versus .mc-table,.mc-versus .mc-table :is(thead,tbody){display:block;width:100%}
.mc-versus .mc-table tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.mc-versus .mc-table tr>:first-child{grid-column:1/-1;width:100%;font-size:12px;padding:7px 10px}
.mc-versus .mc-table :is(td,th),.mc-versus .mc-table thead th{padding:10px;font-size:12px}
.mc-versus .mc-summary{display:flex;align-items:center;justify-content:space-between;gap:6px}
.mc-summary small{display:none}
.mc-summary label{margin:0;font-size:11px}
.mc-versus .mc-cover{display:block;text-align:center}
.mc-versus .mc-cover img{display:block;width:100%;height:82px;margin-bottom:6px}
.mc-versus .mc-tools{flex-direction:column;padding-top:8px;gap:4px}
.mc-versus .mc-tools :is(a,button){font-size:11px;padding:8px 0}
.mc-summary strong,.mc-cover strong,.mc-cover b{font-size:16px}
.mc-versus .mc-table .mc-diff td{background:#fff}
}
@media(min-width:761px){.mc-panel [data-form=project]{grid-template-columns:repeat(6,minmax(0,1fr))}.mc-panel [data-form=project] .mc-half{grid-column:span 2}.mc-panel [data-form=project] .mc-field:has(#mc-install){grid-column:span 2}.mc-panel [data-form=project] .mc-field:has(#mc-maker){grid-column:span 2}.mc-panel [data-form=project] .mc-field:has(#mc-imp){grid-column:span 2}.mc-panel [data-form=project] .mc-field:has(#mc-max){grid-column:span 3}.mc-panel [data-form=project] .mc-field:has(#mc-currency){grid-column:span 2}}
@media(min-width:761px){
.mc-panel [data-form=project]:has(#mc-imp:disabled) .mc-field:has(#mc-count){grid-column:span 2}
.mc-panel [data-form=project]:has(#mc-imp:disabled) .mc-field:has(#mc-max){grid-column:span 4}
}
.mc-panel .mk-zones:not([hidden]){display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.mc-panel .mk-zones button,.mc-panel .mk-part{cursor:pointer;border:1px solid #cfdfed;background:#f5faff;color:#10365c;border-radius:12px;padding:12px;text-align:left;font:600 13px Poppins,Arial}
.mc-panel .mk-zones button[aria-pressed=true]{background:#103e69;color:white;border-color:#103e69}
.mk-zones small{display:block;font-size:11px;font-weight:400;margin-bottom:4px}
.mk-zones b{margin-left:3px;color:#0864a1;background:#e2f4ff;border-radius:6px;padding:1px 5px}
.mc-panel .mk-part{color:#07558c;padding:9px 12px}
@media(max-width:760px){.mc-panel .mk-zones:not([hidden]){grid-template-columns:1fr 1fr}.mc-panel .mk-zones button{padding:9px;font-size:12px}}
`;
const icons={find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',power:'<path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z"/>',accessory:'<path d="m9 7-3 3a4 4 0 0 0 6 6l3-3m0 4 3-3a4 4 0 0 0-6-6l-3 3"/>',compare:'<path d="M20 8H5M9 4L5 8l4 4"/><path d="M4 16h15M15 12l4 4-4 4"/>',spec:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 9 2 2 5-5M8 15h8"/>',project:'<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[k]||icons.find)+'</svg>';
const lineCalculatorEnabled=false;
const modes=[['find','Ürün bul','Model, stok kodu, marka, teknik özellik ve fiyatla ara.'],['project','Proje oluştur','Hoparlör ve amfi maliyetini birlikte hesapla.'],['power','100V hat hesabı','Hoparlör yükünü hesapla, kapasitesi yeterli adayları gör.'],['accessory','Aksesuar bul','Modele göre seri ve montaj bilgilerini gör.'],['compare','Ürün karşılaştır','İki modelin özelliklerini yan yana incele.'],['spec','Şartname sorgula','Teknik kriterlere göre adayları incele.']].filter(([id])=>lineCalculatorEnabled||id!=='power');
if(!lineCalculatorEnabled)modes.find(m=>m[0]==='project')[2]='Mekâna, ürün grubuna ve bütçeye göre seçenekleri incele.';
function mount(){
if(!A||!window.CATALOG||document.querySelector('.mc-launch'))return;
const docs=A.build(window.CATALOG), byId=new Map(docs.map(d=>[d.id,d])), brands=[...new Set(docs.map(d=>d.p.b))].sort((a,b)=>a.localeCompare(b,'tr'));let current='home',shown=12,lastRows=[],previousFocus=null,bodyOverflow='',draft='',moreContext=null;
const st=document.createElement('style');st.textContent=styles;document.head.append(st);
const launch=document.createElement('button');launch.type='button';launch.className='mc-launch';launch.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Mika\"><defs><linearGradient id=\"mcMikaBlue\" x2=\"0.4\" y2=\"1\"><stop stop-color=\"#71efff\"/><stop offset=\"1\" stop-color=\"#159ef2\"/></linearGradient></defs><path d=\"M50 24V12\" stroke=\"#ffffff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><circle cx=\"50\" cy=\"9\" r=\"7\" fill=\"#ffd573\"/><rect x=\"3\" y=\"42\" width=\"94\" height=\"26\" rx=\"10\" fill=\"#36caff\"/><rect x=\"12\" y=\"22\" width=\"76\" height=\"66\" rx=\"25\" fill=\"url(#mcMikaBlue)\"/><rect x=\"19\" y=\"31\" width=\"62\" height=\"45\" rx=\"17\" fill=\"#09223e\"/><path d=\"M29 53Q36 41 43 53M57 53Q64 41 71 53\" stroke=\"#ffffff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><path d=\"M45 62Q50 68 55 62\" stroke=\"#36caff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>"+' Çözüm Merkezi';document.body.append(launch);
const ov=document.createElement('div');ov.className='mc-overlay';ov.innerHTML='<section class="mc-panel" role="dialog" aria-modal="true" aria-label="Mikafon Çözüm Merkezi"><header class="mc-head"><img src="img/logo_white.png" alt="Mikafon"><div class="mc-title">Çözüm Merkezi<small>Ürün seçimi ve proje araçları</small></div><button class="mc-close" aria-label="Kapat" type="button">×</button></header><nav class="mc-nav" aria-label="Çözüm araçları"></nav><main class="mc-body"></main><footer class="mc-foot"><span>'+docs.length+' ürün kaydı</span><span>Teknik seçimleri üretici belgeleriyle doğrulayın.</span></footer></section>';document.body.append(ov);
const body=ov.querySelector('.mc-body'),nav=ov.querySelector('.mc-nav');
const field=(name,label,control,cls='')=>'<div class="mc-field '+cls+'"><label for="mc-'+name+'">'+h(label)+'</label>'+control+'</div>';
const input=(name,placeholder='',type='text',value='',attr='')=>'<input id="mc-'+name+'" name="'+name+'" type="'+type+'" placeholder="'+h(placeholder)+'" value="'+h(value)+'" '+attr+'>';
const select=(name,values,sel='')=>'<select id="mc-'+name+'" name="'+name+'">'+values.map(([v,l])=>'<option value="'+h(v)+'" '+(String(v)===String(sel)?'selected':'')+'>'+h(l)+'</option>').join('')+'</select>';
const category=[['','Tüm ürünler'],['driver','Driver ünitesi'],['horn','Borulu hoparlör'],['bell','Horn kasası / boru'],['membrane','Yedek membran'],['pulpit','Kürsü mikrofonu'],['mic','Mikrofon'],['ceiling','Tavan hoparlörü'],['wall','Duvar hoparlörü'],['column','Sütun hoparlörü'],['speaker','Hoparlör'],['amp','Amplifikatör'],['mixer','Mikser'],['light','Işık'],['cable','Kablo'],['connector','Konnektör'],['conference','Konferans'],['alert','Anons'],['accessory','Aksesuar']];
const brandOptions=[['','Tüm markalar'],...brands.map(b=>[b,b])], currencies=[['USD','USD'],['EUR','EUR']];
const examples=['100V 6W tavan hoparlörü','Kablosuz mikrofon','Toplantı salonu sistemi','Restoran tavan hoparlörü','EN54 acil anons'].filter(x=>lineCalculatorEnabled||A.intent(x).mode!=='power');
function formGet(f,n){return f.elements[n]?.value||''}
function result(){return body.querySelector('#mc-result')}
function heading(k){const x=modes.find(m=>m[0]===k);return '<h2>'+h(x[1])+'</h2><p>'+h(x[2])+'</p>'}
function setMode(k,values={}){ov.querySelector('.mc-panel').dataset.view=k;current=k;shown=12;lastRows=[];moreContext=null;nav.innerHTML=[['home','Ana ekran'],...modes.map(m=>[m[0],m[1]])].map(([id,title])=>'<button type="button" data-mode="'+id+'" class="'+(id===k?'active':'')+'">'+h(title)+'</button>').join('');body.scrollTop=0;nav.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'});
if(k==='home'){body.innerHTML='<h2>Ne yapmak istiyorsunuz?</h2><p>Bir araç seçin veya aradığınız ürünü yazın.</p><form class="mc-form" data-form="quick">'+field('quick','İhtiyacınız',input('quick','Örn. 6W tavan hoparlörü','search',draft),'mc-wide')+'<button class="mc-submit mc-wide">Başla</button></form><div class="mc-examples">'+examples.map(x=>'<button type="button" data-example="'+h(x)+'">'+h(x)+'</button>').join('')+'</div><div class="mc-grid">'+modes.map(([id,t,desc])=>'<button class="mc-mode" data-mode="'+id+'" type="button">'+icon(id)+'<strong>'+h(t)+'</strong><span>'+h(desc)+'</span></button>').join('')+'</div>';picker(body.querySelector('#mc-quick'));return}
if(k==='find'||k==='spec'){body.innerHTML=heading(k)+'<form class="mc-form" data-form="'+k+'">'+field('query',k==='spec'?'Teknik gereksinimler':'Arama',k==='spec'?'<textarea id="mc-query" name="query" placeholder="Örn. 100V 6W EN54-24 tavan hoparlörü">'+h(values.query||'')+'</textarea>':input('query','Model, stok kodu veya ihtiyaç','search',values.query||''),'mc-wide')+field('category','Ürün tipi',select('category',category,values.category))+field('brand','Marka',select('brand',brandOptions,values.brand))+field('max','Azami ürün fiyatı',input('max','Sınırsız','number',values.max??'','min="0" step="0.01"'))+field('currency','Para birimi',select('currency',currencies,values.currency||'USD'))+field('group','Katalog grubu',select('group',[['','Tümü'],...window.CATALOG.groups.map(g=>[g.n,g.title])]),'mc-half')+field('sort','Sıralama',select('sort',[['match','Katalog sırası / uygunluk'],['price','En düşük fiyat']]),'mc-half')+'<button class="mc-submit mc-wide">Uygun ürünleri göster</button></form><div id="mc-result" aria-live="polite"></div>';picker(body.querySelector('#mc-query'));if(values.run)run(body.querySelector('form'));return}
if(lineCalculatorEnabled&&k==='power'){body.innerHTML=heading(k)+'<form class="mc-form" data-form="power">'+field('count','Hoparlör adedi',input('count','20','number',values.count||'','min="1" step="1" required'))+field('tap','Hoparlör başına 100V tap gücü (W)',input('tap','6','number',values.tap||'','min="0.1" step="0.1" required'))+field('reserve','Ek kapasite (%)',input('reserve','20','number','20','min="0" max="100" required'))+field('max','Amfi için azami fiyat',input('max','Sınırsız','number','','min="0" step="0.01"'))+field('currency','Para birimi',select('currency',currencies))+'<button class="mc-submit mc-half">Hesapla ve adayları göster</button></form><div class="mc-info">Yalnızca 100V çıkışı ve tekil RMS güç değeri katalogda açıkça belirtilen amplifikatörler listelenir. Çok kanallı konfigürasyonlar, gerçek tap ayarı, kablo kayıpları ve acil anons uygunluğu ayrıca doğrulanmalıdır.</div><div id="mc-result" aria-live="polite"></div>';if(values.run)run(body.querySelector('form'));return}
if(k==='project'){body.innerHTML=heading(k)+'<form class="mc-form" data-form="project">'+field('venue','Kullanım alanı',select('venue',[['restaurant','Restoran / kafe'],['shop','Mağaza'],['hotel','Otel'],['office','Ofis'],['school','Okul'],['stage','Sahne'],...places.slice(0,-6).map(([id,label])=>[id,label]),['other','Diğer']],values.venue),'mc-half')+field('area','Alan (m²)',input('area','200','number',values.area||'','min="1" step="1"'),'mc-half')+field('use','Sistem amacı',select('use',[['music','Fon müziği / genel seslendirme'],['speech','Konuşma / normal anons'],['meeting','Toplantı / konferans'],['live','Canlı sahne'],['emergency','Acil anons']],values.use)+'<small class="mc-purpose-note" id="mc-use-note">'+h(USE_NOTE[values.use||'music']||'')+'</small>','mc-half mc-purpose')+field('install','Hoparlör tipi',select('install',[['ceiling','Tavan'],['wall','Duvar'],['speaker','Diğer / kabin']]),'mc-half')+field('count','Planlanan hoparlör adedi',input('count','Henüz belli değil','number','','min="1" step="1"'))+(lineCalculatorEnabled?field('tap','100V tap gücü (W)',input('tap','Henüz belli değil','number','','min="0.1" step="0.1"')):'')+field('max',lineCalculatorEnabled?'Toplam ekipman bütçesi':'Hoparlör bütçesi',input('max','Sınırsız','number','','min="0" step="0.01"'))+field('currency','Para birimi',select('currency',currencies))+'<button class="mc-submit mc-wide">Proje ön değerlendirmesi</button></form><div id="mc-result" aria-live="polite"></div>';project(body.querySelector('form'),values);return}
if(k==='accessory'||k==='compare'){
 const pair=k==='compare';
 const entry=(n,label,v,ph)=>field(n,label,input(n,ph,'text',v||'','autocomplete="off" spellcheck="false" required'),pair?'mc-half':'mc-wide');
 body.innerHTML=heading(k)+'<form class="mc-form" data-form="'+k+'">'+entry('a',pair?'Birinci ürün':'Ürün ara',values.a||values.model,'Model, stok kodu veya ürün tipi…')+(pair?entry('b','İkinci ürün',values.b,'Örn. OUT veya TAV'):'')+'<button class="mc-submit mc-wide">'+(pair?'Karşılaştır':'Aksesuarları göster')+'</button></form><div id="mc-result" aria-live="polite"></div>';
 body.querySelectorAll('input').forEach(picker);
 if(values.run)run(body.querySelector('form'))
}
}
function specs(d){
 const map=new Map();
 function put(k,v){if(v)map.set(k,map.has(k)?map.get(k)+'\n'+v:v)}
 put('Ürün tipi',d.p.c);
 for(const line of d.p.sp||[]){
  const t=line.trim();if(!t||A.norm(t)===A.norm(d.p.c))continue;
  const label=t.match(/^([^:]{2,42}):\s*(.+)$/);
  const driver=t.match(/^(\d+(?:[.,]\d+)?"(?:\s*&\s*\d+(?:[.,]\d+)?")*)\s*(.*)$/);
  if(label)put(label[1],label[2]);
  else if(driver&&/hoparlor/.test(d.type)){
   put('Sürücü çapı',driver[1]);
   const band=driver[2].match(/^([\d.,]+\s*k?Hz\s*[-–]\s*[\d.,]+\s*k?Hz)(?:,?\s*(.*))?$/i);
   if(band){put('Frekans aralığı',band[1]);put('Ses seviyesi',band[2])}
   else put('Diğer teknik bilgiler',driver[2]);
  }else if(/\d\s*W\b/i.test(t)&&/\b100V\b/i.test(t))put('Güç ve hat',t);
  else if(/gövde|ızgara/i.test(t))put('Gövde',t);
  else put('Teknik bilgiler',t);
 }
 if(d.p.a)put(/^Renk:/i.test(d.p.a)?'Renk':'Ek bilgiler',d.p.a.replace(/^Renk:\s*/i,''));
 put('Stok kodu',String(d.p.s));
 return map;
}
const FOY_EXCEPT={'15950448':'15950448_esco-d4250ip.pdf','47310402':'47310402_mer-d-an-sp240.pdf','47310600':'47310600_m-stral-04.pdf','47326365':'47326365_sc-tr-bun.pdf'};
function foyFile(d){
 const s=d.p.s;
 return FOY_EXCEPT[s]||(s+'_'+String(d.p.m).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.pdf');
}
function actions(d){
 const foy='datasheet-pdf/'+foyFile(d);
 return '<div class="mc-tools"><a href="grup-'+String(d.g).padStart(2,'0')+'.html?urun=p'+d.i+'#p'+d.i+'" target="_blank" rel="noopener">Ürüne git</a><button type="button" data-add="'+d.id+'">Listeme ekle</button></div><div class="mc-tools mc-foy"><a href="'+h(foy)+'" target="_blank" rel="noopener">Föyü aç</a><a href="'+h(foy)+'" download>Föyü indir</a></div>';
}
function shareBar(rows){
 const shown=rows.slice(0,20);
 const lines=shown.map(d=>d.p.c+' · '+d.p.m+' · '+d.p.s+(d.price!=null?' · '+money(d.price,d.currency):'')).join('\n')+(rows.length>shown.length?'\n… ve '+(rows.length-shown.length)+' ürün daha':'');
 const text='Mikafon ürün listesi\n'+lines;
 const enc=encodeURIComponent(text);
 return '<div class="mc-tools mc-share"><a href="https://wa.me/?text='+enc+'" target="_blank" rel="noopener">WhatsApp ile paylaş</a><a href="mailto:?subject='+encodeURIComponent('Mikafon ürün listesi')+'&body='+enc+'">E-posta gönder</a><button type="button" data-listcopy="'+enc+'">Listeyi kopyala</button><button type="button" data-pdf="1">PDF olarak kaydet</button><button type="button" data-pack="'+rows.map(d=>d.id).join(',')+'" data-count="1">Tümünü listeme ekle</button></div>';
}
function loadPdfLib(){return new Promise((res,rej)=>{if(window.PDFLib)return res();const sc=document.createElement('script');sc.src='vendor/pdf-lib.min.js';sc.onload=()=>res();sc.onerror=()=>rej(new Error('pdf-lib'));document.head.appendChild(sc)})}
function loadMkFont(url,w){const f=new FontFace('MKPoppins','url('+url+')',{weight:w});return f.load().then(x=>{document.fonts.add(x);return x})}
function loadMkImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=src})}
function mkBytes(u){const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
async function listPdf(rows,btn){
 const label=btn?btn.textContent:'';const st=t=>{if(btn)btn.textContent=t};
 st('PDF hazırlanıyor…');
 try{
  const items=rows.slice(0,200);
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
  const newPage=first=>{cv=document.createElement('canvas');cv.width=PW*S;cv.height=PH*S;ctx=cv.getContext('2d');ctx.setTransform(S,0,0,S,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.fillStyle='#fff';ctx.fillRect(0,0,PW,PH);ctx.drawImage(lh,0,0,PW,PH);y=TOP_Y;if(first){setF('400',18,'#5b6a80');txt('Tarih: '+today+' · '+items.length+' ürün',RIGHT,y-26,'right');setF('700',16,'#5b6a80');txt('ÜRÜN',TX,y+16);txt('ADET',COL_Q,y+16,'center');txt('BİRİM FİYAT',COL_U,y+16,'center');txt('TUTAR',COL_T,y+16,'right');rule(y+24);y+=34}};
  const finish=()=>{pages.push(cv.toDataURL('image/jpeg',0.92))};
  const ensure=h=>{if(y+h>BOT_Y){finish();newPage(false)}};
  newPage(true);
  items.forEach(d=>{
   ensure(ROW_H);
   const cy=y+8+THUMB/2;
   ctx.fillStyle='#fff';ctx.fillRect(M,y+8,THUMB,THUMB);
   ctx.strokeStyle='#e3dfd5';ctx.lineWidth=1;ctx.strokeRect(M+0.5,y+8.5,THUMB-1,THUMB-1);
   if(d._im&&d._im.naturalWidth){const inner=THUMB-10,sc=Math.min(inner/d._im.naturalWidth,inner/d._im.naturalHeight);const dw=d._im.naturalWidth*sc,dh=d._im.naturalHeight*sc;ctx.drawImage(d._im,M+THUMB/2-dw/2,cy-dh/2,dw,dh)}
   setF('700',22,'#0a1a2f');txt(fit(String(d.p.m),nameMax),TX,y+34);
   setF('700',14,'#1d5fae');txt(fit(String(d.p.b||''),nameMax),TX,y+56);
   setF('400',14,'#5b6a80');txt(fit((d.p.sp||[])[0]||'',nameMax),TX,y+76);
   setF('400',22,'#0a1a2f');txt('1',COL_Q,cy+8,'center');
   if(d.price!=null){setF('700',18,'#0a1a2f');txt(money(d.price,d.currency),COL_U,cy+8,'center');setF('700',22,'#0a1a2f');txt(money(d.price,d.currency),COL_T,cy+8,'right')}
   else{setF('700',16,'#9a5a00');txt('Fiyat sorunuz',COL_U,cy+8,'center');setF('700',22,'#0a1a2f');txt('—',COL_T,cy+8,'right')}
   y+=ROW_H;rule(y-10);
  });
  finish();
  const doc=await PL.PDFDocument.create();
  for(const u of pages){const img=await doc.embedJpg(mkBytes(u));const pg=doc.addPage([595.28,841.89]);pg.drawImage(img,{x:0,y:0,width:595.28,height:841.89})}
  const bytes=await doc.save();
  const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  const a=document.createElement('a');a.href=url;a.download='Mikafon-Urun-Listesi.pdf';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  st(label);
 }catch(err){console.error('pdf',err);st('PDF oluşturulamadı');setTimeout(()=>st(label),2500)}
}

function cover(d){
 return '<div class="mc-cover">'+(d.p.img?'<img loading="lazy" alt="" src="img/'+h(d.p.img)+'">':'')+'<div><small>'+h(d.p.b)+'</small><strong>'+h(d.p.m)+'</strong><b>'+h(money(d.price,d.currency))+'</b></div></div>';
}
function comparison(a,b){
 const x=specs(a),y=specs(b);
 const keys=[...new Set([...x.keys(),...y.keys()])].sort((i,j)=>Number(x.get(i)===y.get(i))-Number(x.get(j)===y.get(j)));
 const delta=a.price!=null&&b.price!=null&&a.currency===b.currency?Math.abs(a.price-b.price):null;
 const summary=delta==null?'Fiyat karşılaştırması yapılamıyor':delta===0?'Fiyatlar eşit':h(money(delta,a.currency))+' fark';
 const hero=d=>'<th scope="col">'+cover(d)+actions(d)+'</th>';
 const val=v=>v?h(v):'<span class="mc-na">Belirtilmemiş</span>';
 return '<div class="mc-versus"><table class="mc-table"><thead><tr><th class="mc-summary"><small>FİYAT KARŞILAŞTIRMASI</small><strong>'+summary+'</strong><label><input type="checkbox"> Yalnızca farklar</label></th>'+hero(a)+hero(b)+'</tr></thead><tbody>'+
 keys.map(k=>'<tr class="'+(x.get(k)===y.get(k)?'mc-same':'mc-diff')+'"><th scope="row">'+h(k)+'</th><td>'+val(x.get(k))+'</td><td>'+val(y.get(k))+'</td></tr>').join('')+'</tbody></table></div>';
}
function card(d,extra=''){
 const details=[...(d.p.sp||[]),d.p.a].filter(t=>t&&A.norm(t)!==A.norm(d.p.c));
 const m=money(d.price,d.currency),k=m.lastIndexOf(' ');const head='<div class="mc-cover">'+(d.p.img?'<img loading="lazy" alt="" src="img/'+h(d.p.img)+'">':'')+'<div><div class="mc-top"><small>'+h(d.p.b)+'</small><span class="mc-type">'+h(d.p.c)+'</span></div><strong>'+h(d.p.m)+'</strong>'+'<button class="mc-stock" type="button" data-stock="'+h(d.p.s)+'" aria-label="Stok kodunu kopyala"><span class="k">Stok kodu</span><span>'+h(d.p.s)+'</span></button>'+(d.price!=null?'<span class="mc-price"><span class="amt">'+h(money(d.price,d.currency).slice(0,money(d.price,d.currency).lastIndexOf(' ')))+'</span><span class="cur">'+h(money(d.price,d.currency).slice(money(d.price,d.currency).lastIndexOf(' ')+1))+'</span></span>':'<span class="stag">Fiyat sorunuz</span>')+'</div></div>';return '<article class="mc-product">'+head+extra+
 '<div class="mc-facts">'+details.slice(0,3).map(t=>'<span>'+h(t)+'</span>').join('')+'</div>'+
 (details.length>3?'<details><summary>Tüm özellikler</summary>'+details.slice(3).map(t=>'<div>'+h(t)+'</div>').join('')+'</details>':'')+(current!=='accessory'&&A.types(d,'driver')&&A.accessories(products,d.p.m).rows.length?'<button class="mk-part" type="button" data-part="'+h(d.p.m)+'">Membran adayını incele →</button>':'')+actions(d)+'</article>';
}

function listHTML(rows,title='Uygun ürünler',extra=null){lastRows=rows;moreContext={title,extra};return '<div class="mc-results-head"><h3>'+h(title)+'</h3><span>'+rows.length+' sonuç</span></div>'+(rows.length?'<div class="mc-cards">'+rows.slice(0,shown).map(d=>card(d,extra?extra(d):'')).join('')+'</div>'+(rows.length>shown?'<button class="mc-secondary mc-more" data-more type="button">Daha fazla göster ('+(rows.length-shown)+')</button>':''):'<div class="mc-empty">Tüm kriterleri karşılayan ürün bulunamadı. Kriterlerden birini değiştirin; uygun olmayan ürünler otomatik olarak önerilmez.</div>')}
const USE_NOTE={music:'Arka plan müziği; düşük seviye, genelde az hoparlör.',speech:'Günlük konuşma ve normal anonslar için.',meeting:'Toplantı ve konferans: katılımcı masaları, kürsü ve tavan hoparlörü.',live:'Sahne ve performans; daha yüksek güç gerekebilir.',emergency:'Acil anons: otomatik paket oluşturulmaz, EN54 adayları listelenir ve uzman onayı gerekir.'};
const roles={
 driver:['Driver ünitesi','Minare / dış ses','Mevcut boru için bağlantı ölçüsü, empedans ve güç değerlerini kontrol edin. Driver tek başına komple hoparlör değildir.'],
 horn:['Borulu hoparlör','Minare / avlu','Komple horn modelleri. Dış mekân koruması ve yönlülük bilgilerini ürün belgesinden doğrulayın.'],
 bell:['Horn kasası / boru','Minare / parça','Bunlar ayrı parçalardır. Driver bağlantı ölçüsünü ve montaj tipini teyit edin.'],
 membrane:['Yedek membran','Bakım / onarım','Mevcut driver modelini ve empedansı kontrol edin. Driver kartındaki membran bağlantısı ile ilgili parçayı inceleyebilirsiniz.'],
 column:['Sütun hoparlör','İç mekân','Kapsama açısını ve konuşma anlaşılabilirliğini mekânın akustiğiyle birlikte değerlendirin.'],
 pulpit:['Kürsü mikrofonu','Kürsü / mihrap','Kürsü ve gooseneck mikrofonlar. Bağlantı ve besleme türünü kontrol edin.'],wiredmic:['Kablolu mikrofon','Öğretmen / sunum','Kablolu mikrofonlar. Kablo bağlantısı, ses girişi ve kullanım yerine göre uygunluğu kontrol edin.'],
 mixamp:['Mikser amfi','Ses sistemi','Giriş, çıkış ve bölge gereksinimlerini karşılaştırın. Otomatik güç eşleştirmesi yapılmaz.'],
 wall:['Duvar hoparlörü','İç mekân'],ceiling:['Tavan hoparlörü','İç mekân'],cabinet:['Kabin hoparlörü','Salon'],projector:['Projektör hoparlör','Geçiş alanları'],mic:['Mikrofon','Konuşma'],mixer:['Mikser','Ses sistemi'],amp:['Amplifikatör','Ses sistemi'],conference:['Konferans sistemi','Toplantı'],alert:['Anons sistemi','Genel anons']
};
const projectGroups={
 media:['Medya oynatıcı',d=>d.g===8&&d.type==='medya oynatici'],
 matrix:['Matriks işlemci',d=>d.g===8&&d.type.includes('matriks')],
 dsp:['DSP işlemci',d=>d.g===8&&d.type==='dsp prosesor'],
 wireless:['Kablosuz mikrofon',d=>d.g===9&&d.type==='kablosuz'],wiredmic:['Kablolu mikrofon',d=>d.p.c==='Kablolu'&&d.g===9],
 sub:['Subwoofer',d=>d.g===4&&d.type.startsWith('subwoofer')],
 monitor:['Sahne monitörü',d=>d.g===4&&d.type==='monitor hoparlor'],
 array:['Line array',d=>d.g===4&&d.type.startsWith('line array')],
 timer:['Zaman saati',d=>d.g===1&&d.type.includes('zaman saati')],
 desk:['Ses mikseri',d=>d.g===2&&d.type.includes('mikser')&&!d.type.includes('amplifikator')],
 light:['Sahne ışığı',d=>d.g===10&&/moving head|led par|tiyatro spot/.test(d.type)],
 pa:['Anons ekipmanı',d=>d.g===1&&/genel acil anons|tcp ip/.test(d.type)]
};
for(const [key,[title]] of Object.entries(projectGroups))roles[key]=[title];
const groupRows=Object.fromEntries(Object.keys(roles).map(k=>[k,A.unique(docs).filter(projectGroups[k]?.[1]||((d)=>A.types(d,k)))]));
const profiles={
 mosque:{driver:'Minare / dış ses',horn:'Minare / avlu',bell:'Minare / parça',membrane:'Bakım / onarım',column:'İç mekân',pulpit:'Kürsü / mihrap',mixamp:'Ses sistemi',wall:'İç mekân'},
 hospital:{ceiling:'Bekleme salonu',projector:'Koridor',wall:'Poliklinik girişi',pulpit:'Danışma',pa:'Genel anons',matrix:'Katlar / bölgeler',mixamp:'Ses merkezi',conference:'Toplantı salonu'},
 clinic:{ceiling:'Bekleme alanı',wall:'Hasta kabul',pulpit:'Danışma',projector:'Geçiş alanı',mixamp:'Ses merkezi',media:'Fon müziği',matrix:'Bölge yönetimi',pa:'Hasta çağrı anonsu'},
 factory:{horn:'Üretim alanı',projector:'Geçiş yolları',wall:'Yemekhane',ceiling:'İdari ofis',pulpit:'Güvenlik noktası',pa:'Vardiya anonsu',timer:'Vardiya saatleri',matrix:'Üretim bölümleri'},
 warehouse:{projector:'Raf koridorları',horn:'Yükleme alanı',wall:'Sevkiyat ofisi',pulpit:'Kontrol masası',pa:'Depo anonsu',matrix:'Depo bölgeleri',mixamp:'Ses merkezi',timer:'Mesai saatleri'},
 school:{wall:'Derslik',ceiling:'Öğretmenler odası',projector:'Koridor',horn:'Okul bahçesi',timer:'Ders saatleri',pulpit:'Müdürlük',pa:'Okul anonsu',wireless:'Tören / etkinlik',wiredmic:'Öğretmen / sunum'},
 campus:{column:'Amfi / derslik',pulpit:'Ders kürsüsü',conference:'Senato salonu',wireless:'Seminer',projector:'Koridor',horn:'Kampüs meydanı',pa:'Kampüs anonsu',matrix:'Bina yönetimi'},
 gym:{wall:'Antrenman alanı',cabinet:'Grup dersleri',column:'Tribün',wireless:'Eğitmen',sub:'Bas desteği',desk:'Ses kontrolü',media:'Müzik yayını',ceiling:'Soyunma alanı'},
 meeting:{conference:'Katılımcı masaları',pulpit:'Konuşmacı kürsüsü',wireless:'Soru / cevap',column:'Salon önü',ceiling:'Oturma alanı',desk:'Ses kontrolü',dsp:'Ses işleme',amp:'Güç katı'},
 wedding:{cabinet:'Ana salon',sub:'Dans pisti',wireless:'Sunucu / vokal',monitor:'Orkestra',desk:'Ses masası',light:'Sahne aydınlatması',amp:'Güç katı',ceiling:'Fuaye'},
 stage:{cabinet:'Ana ses',array:'Seyirci alanı',monitor:'Sanatçı',sub:'Alt frekanslar',wireless:'Vokal / sunucu',desk:'Ses masası',dsp:'Ses işleme',light:'Sahne aydınlatması'},
 mall:{ceiling:'Mağaza geçişleri',projector:'Koridor',column:'Atrium',wall:'Yemek katı',pa:'Genel anons',matrix:'Katlar / bölgeler',media:'Fon müziği',wireless:'Etkinlik alanı'},
 residence:{wall:'Sosyal tesis',ceiling:'Bina girişi',horn:'Ortak açık alan',projector:'Otopark',pulpit:'Güvenlik noktası',pa:'Site anonsu',matrix:'Bloklar',mixamp:'Yönetim ofisi'},
 office:{ceiling:'Açık ofis',conference:'Toplantı odası',wall:'Ortak alan',pulpit:'Resepsiyon',wireless:'Sunum',media:'Fon müziği',matrix:'Katlar / bölümler',mixamp:'Ses merkezi'},
 hotel:{ceiling:'Lobi',projector:'Kat koridorları',wall:'Restoran',column:'Balo salonu',conference:'Toplantı salonu',media:'Fon müziği',matrix:'Ortak alanlar',pulpit:'Resepsiyon'},
 restaurant:{ceiling:'Yemek alanı',wall:'Oturma bölümü',media:'Fon müziği',mixamp:'Ses merkezi',matrix:'Salon / bölümler',cabinet:'Canlı müzik',wireless:'Vokal',desk:'Ses masası'},
 shop:{ceiling:'Satış alanı',wall:'Teşhir bölümü',media:'Fon müziği',mixamp:'Ses merkezi',pulpit:'Kasa / danışma',pa:'Mağaza anonsu',matrix:'Katlar / bölümler',wireless:'Ürün tanıtımı'},
 other:{ceiling:'Tavan montajı',wall:'Duvar montajı',column:'Konuşma alanı',cabinet:'Salon',mic:'Konuşmacı',mixamp:'Ses merkezi',media:'Müzik yayını',pa:'Genel anons'}
};
function project(f,initial){
 const el=f.elements, venue=()=>el.venue.value;
 const wrap=name=>el[name].closest('.mc-field');
 const extra=document.createElement('div');
 extra.className='mc-wide mk-zones';wrap('install').before(extra);
 wrap('count').insertAdjacentHTML('beforebegin',field('maker','Marka',select('maker',[['','Tümü']]))+field('imp','Empedans',select('imp',[['','Tümü'],['8','8 Ω'],['16','16 Ω']])));
 wrap('install').querySelector('label').textContent='Ürün grubu';
 wrap('count').querySelector('label').textContent='Adet';
 wrap('max').querySelector('label').textContent='Seçilen grup için toplam bütçe';
 f.querySelector('.mc-submit').textContent='Ürünleri göster';
 function refresh(){
  const role=el.install.value,special=el.use.value==='emergency';
  const pool=groupRows[role];
  const prev=el.maker.value;
  el.maker.innerHTML='<option value="">Tüm markalar</option>'+[...new Set(pool.map(d=>d.p.b))].sort().map(b=>'<option>'+h(b)+'</option>').join('');
  if(pool.some(d=>d.p.b===prev))el.maker.value=prev;
  const z=['driver','horn','membrane'].includes(role);
  if(!z)el.imp.value='';
  for(const name of ['install','maker','imp','count']){
   const off=special||name==='imp'&&!z;
   wrap(name).style.display=off?'none':'';
   el[name].disabled=off;
  }
  extra.hidden=special;
  extra.style.display=special?'none':'';
  extra.innerHTML=Object.entries(activeZones()).map(([k,zone])=>'<button type="button" aria-pressed="'+(role===k)+'" data-role="'+k+'"><small>'+h(zone)+'</small>'+h(roles[k][0])+' <b>'+groupRows[k].length+'</b></button>').join('');
  f.querySelector('.mc-submit').textContent=special?'Proje bilgisini göster':'Ürünleri göster';
  preview();
 }
 function preview(){
  result().replaceChildren();
  if(f.checkValidity())perform(f);
 }
 function activeZones(){
  if(el.use.value==='meeting')return profiles.meeting;return el.use.value==='live'&&!['wedding','stage'].includes(venue())?profiles.stage:profiles[venue()];
 }
 function options(){
  const order=Object.keys(activeZones());
  el.install.innerHTML=[...new Set([...order,...Object.keys(roles)])].filter(k=>groupRows[k].length).map(k=>'<option value="'+k+'">'+h(roles[k][0])+'</option>').join('');
 }
 function configure(first){
  el.use.value=first&&initial.use?initial.use:venue()==='stage'?'live':['mosque','hospital','school','clinic','factory','meeting','warehouse','campus','residence'].includes(venue())?'speech':'music';
  options();if(first&&initial.role&&groupRows[initial.role])el.install.value=initial.role;
  el.maker.value='';el.imp.value='';
  refresh();
 }
 extra.addEventListener('click',e=>{
  const btn=e.target.closest('[data-role]');if(!btn)return;
  el.install.value=btn.dataset.role;el.imp.value='';refresh();extra.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 });
 f.addEventListener('change',e=>{
  if(e.target===el.venue)configure(false);
  else if(e.target===el.use){options();el.imp.value='';el.maker.value='';refresh()}
  else if(e.target===el.install){el.imp.value='';refresh()}
  else preview();
 });
 configure(true);
}
function projectRows(f,max,cur,summary){
 const role=f.elements.install.value, brand=f.elements.maker.value,imp=f.elements.imp.value,qty=Number(f.elements.count.value)||1;
 const rows=groupRows[role].filter(d=>(!brand||brand===d.p.b)&&(!imp||d.txt.split(' ').includes(imp+'ohm'))&&(max==null||d.currency===cur&&d.price!=null&&d.price*qty<=max));
 if(f.elements.venue.value==='mosque'&&['horn','driver','bell','membrane'].includes(role))rows.sort((a,b)=>Number(b.brand==='sammi')-Number(a.brand==='sammi'));
 const note=roles[role][2]||'Ürün grubu üzerinden ön seçim yapılır. Alan bilgisi tek başına ürün adedini veya uygunluğu belirlemez.';
 const details=d=>qty>1&&d.price!=null?'<strong>'+qty+' adet · '+h(money(qty*d.price,d.currency))+'</strong>':'';
 result().innerHTML=summary+'<div class="mc-info">'+h(note)+'</div>'+(rows.length?shareBar(rows):'')+'<div id="mc-list">'+listHTML(rows,roles[role][0],details)+'</div>';
}

const places=[
 ['mosque','Cami / mescit',/\b(?:cami|mescit|mescid)\w*/],
 ['hospital','Hastane',/\bhastane\w*/],
 ['clinic','Klinik / sağlık merkezi',/\b(?:poliklinik|klinik|saglik merkezi)\w*/],
 ['factory','Fabrika / atölye',/\b(?:fabrika|atolye)\w*/],
 ['warehouse','Depo / lojistik merkezi',/\b(?:depo|lojistik merkezi)\w*/],
 ['mall','AVM / alışveriş merkezi',/\b(?:avm|alisveris merkezi)\w*/],
 ['gym','Spor salonu',/\b(?:spor salon|fitness)\w*/],
 ['meeting','Toplantı / konferans salonu',/\b(?:toplanti|konferans) salon\w*/],
 ['wedding','Düğün salonu',/\bdugun salon\w*/],
 ['campus','Üniversite / kampüs',/\b(?:universite|kampus)\w*/],
 ['residence','Konut sitesi',/\bkonut site\w*/],
 ['restaurant','Restoran / kafe',/\b(?:restoran|restaurant|kafe)\w*/],
 ['shop','Mağaza',/\bmagaza\w*/],
 ['hotel','Otel',/\botel\w*/],
 ['school','Okul',/\bokul\w*/],
 ['office','Ofis',/\bofis\w*/],['stage','Sahne',/\bsahne\w*/]
];
function projectIntent(q){
 const base=A.intent(q);
 if(!['find','project'].includes(base.mode))return base;
 const n=A.norm(q.replace(/²/g,'2'));
 if(/acil anons|tahliye/.test(n)&&/cami|mescit|minare/.test(n))return {mode:'project',venue:'mosque',use:'emergency'};
 const parsed=A.query(q,docs);
 if(/\b(?:driver|horn|bell|membrane)\b/.test(parsed.category))return {mode:'find'};
 if(/\b(?:cami\w*|mescit\w*|minare\w*|ezan\w*|mihrap\w*)\b/.test(n)&&!/acil anons|tahliye/.test(n)){
  if(parsed.brand||parsed.tech.w.length||parsed.tech.ohm.length||/\b(?:nsu|su)\d/.test(n))return {mode:'find'};
  const role=/mikrofon|kursu|mihrap/.test(n)?'pulpit':/amplifikator/.test(n)?'mixamp':/tavan/.test(n)?'ceiling':/duvar/.test(n)?'wall':/sutun|ic mekan|ic ses|cami ici/.test(n)?'column':/avlu|borulu/.test(n)?'horn':'driver';
  return {mode:'project',venue:'mosque',role,use:'speech',area:Number(n.match(/(\d+)\s*(?:metrekare|m2)\b/)?.[1])||''};
 }
 const place=places.find(row=>row[2].test(n));
 if(!place||(!/seslendirme|anons|sistem|muzik|proje|hoparlor/.test(n)&&n.replace(place[2],'').replace(/\b(?:icin|bir)\b|\d+\s*(?:metrekare|m2)/g,'').trim()))return base;
 return {mode:'project',venue:place[0],area:Number(n.match(/(\d+)\s*(?:metrekare|m2)\b/)?.[1])||'',use:/acil anons|tahliye/.test(n)?'emergency':/anons|konusma/.test(n)?'speech':/muzik/.test(n)?'music':undefined};
}
function route(q){draft=q;const i=projectIntent(q);if(lineCalculatorEnabled&&i.mode==='power')setMode('power',{...i,run:true});else if(i.mode==='accessory'||i.mode==='compare')setMode(i.mode,{...i,run:true});else if(i.mode==='project')setMode('project',i);else setMode('find',{query:q,run:true})}
const products=A.unique(docs);
function resolveProduct(el){
 const item=byId.get(el.dataset.item);
 return item&&el.value===item.p.m?[item]:A.exact(products,el.value);
}
function suggestions(value,other){
 if(value&&['driver','membrane','bell','horn','mosque'].includes(A.query(value,docs).category))return A.find(docs,value).rows.filter(d=>d!==other);
 const key=A.compact(value),terms=A.norm(value).split(' ').filter(Boolean);
 if(!key&&!other)return [];
 const ranked=[];
 for(const d of products){
  if(d===other)continue;
  const codes=d.codes.filter(x=>/\d/.test(x));
  let rank=0;
  if(!key)rank=d.type===other.type?1:0;
  else if(d.model===key||codes.includes(key))rank=100;
  else if(d.model.startsWith(key))rank=90;
  else if(codes.some(c=>c.startsWith(key)))rank=80;
  else if(key.length>=2&&d.model.includes(key))rank=70;
  else if(key.length>=3&&codes.some(c=>c.includes(key)))rank=60;
  else if(key.length>=3&&terms.every(t=>[d.type,d.brand,d.model].some(x=>x.includes(t))))rank=40;
  if(rank)ranked.push({d,rank:rank+(other&&d.type===other.type?3:0)});
 }
 return ranked.sort((a,b)=>b.rank-a.rank||a.d.p.m.localeCompare(b.d.p.m,'tr',{numeric:true})).map(x=>x.d);
}
function searchRows(q,options,data=A.find(docs,q,options)){
 if(!q||data.exact||['driver','membrane','bell','horn','mosque'].includes(data.query.category))return data.rows;
 const partial=suggestions(q,null).filter(d=>A.testCriteria(d,options).every(t=>t.ok));
 const rows=partial.some(d=>d.model.startsWith(A.compact(q)))?partial:A.unique([...partial,...data.rows]);
 if(options.sort==='price'||options.max!=null||data.query.max!=null)rows.sort((a,b)=>a.currency.localeCompare(b.currency)||(a.price??Infinity)-(b.price??Infinity));
 return rows;
}
function filters(f){
 const value=k=>formGet(f,k);
 return {category:value('category'),brand:value('brand'),group:value('group'),sort:value('sort'),max:value('max')===''?null:Number(value('max')),currency:value('currency')||'USD'};
}
function picker(el){
 const free=['quick','query'].includes(el.name);
 el.autocomplete='off';
 const form=el.form,box=document.createElement('div');
 box.id=el.id+'-choices';box.className='mc-choices';box.hidden=true;box.setAttribute('role','listbox');
 el.after(box);el.setAttribute('role','combobox');el.setAttribute('aria-controls',box.id);
 el.setAttribute('aria-autocomplete','list');el.setAttribute('aria-expanded','false');
 let rows=[],active=-1;
 function hide(){box.hidden=true;el.setAttribute('aria-expanded','false');el.removeAttribute('aria-activedescendant');active=-1}
 function show(){
  hide();
  const peer=form.elements[el.name==='a'?'b':'a'];
  const match=peer?resolveProduct(peer):[];
  const other=match.length===1?match[0]:null;
  const q=el.value.trim();
  if(!q&&!other)return;
  if(free&&(!A.compact(q)||el.name==='quick'&&projectIntent(q).mode!=='find'))return;
  rows=free?searchRows(q,filters(form)):suggestions(q,other);
  if(free&&!rows.length)return;
  if(!q&&!rows.length)return;
  const title=!q?'Benzer ürünler':rows.length?rows.length+' ürün':'Eşleşme yok. Modelin bir bölümünü veya stok kodunu deneyin.';
  box.innerHTML='<div class="mc-hint">'+h(title)+'</div>'+rows.map((d,i)=>
   '<div role="option" aria-selected="false" id="'+box.id+'-'+i+'" data-index="'+i+'">'+
   (d.p.img?'<img loading="lazy" alt="" src="img/'+h(d.p.img)+'">':'<span></span>')+
   '<span><strong>'+h(d.p.m)+'</strong><small>'+h(d.p.c)+' · '+h(d.p.s)+'</small></span></div>').join('');
  box.hidden=false;box.scrollTop=0;el.setAttribute('aria-expanded','true');
 }
 function choose(i){
  const d=rows[i];if(!d)return;
  el.value=d.p.m;el.dataset.item=d.id;hide();result()?.replaceChildren();
  if(free){
   if(A.exact(products,d.p.m).length>1)el.value=d.p.s;
   el.blur();form.requestSubmit();
  }else if(form.dataset.form==='accessory')form.requestSubmit();
  else if(el.name==='a'&&!form.elements.b.value)form.elements.b.focus();
 }
 el.addEventListener('focus',show);
 el.addEventListener('click',()=>{if(box.hidden)show()});
 el.addEventListener('input',()=>{delete el.dataset.item;result()?.replaceChildren();show()});
 el.addEventListener('blur',hide);
 box.addEventListener('mousedown',e=>e.preventDefault());
 box.addEventListener('click',e=>{const opt=e.target.closest('[data-index]');if(opt)choose(+opt.dataset.index)});
 el.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&!box.hidden){e.stopPropagation();e.preventDefault();hide();return}
  if(['ArrowDown','ArrowUp'].includes(e.key)&&!(el.tagName==='TEXTAREA'&&el.value.includes('\n')&&active<0)){
   if(box.hidden)show();if(box.hidden||!rows.length)return;
   e.preventDefault();
   if(active>=0)box.children[active+1].setAttribute('aria-selected','false');
   active=e.key==='ArrowDown'?(active+1)%rows.length:active<=0?rows.length-1:active-1;
   const opt=box.children[active+1];opt.setAttribute('aria-selected','true');
   el.setAttribute('aria-activedescendant',opt.id);opt.scrollIntoView({block:'nearest'});
  }else if(e.key==='Enter'&&!box.hidden&&rows.length&&(!free||active>=0)){
   e.preventDefault();choose(active<0?0:active);
  }
 });
 form.addEventListener('submit',hide);
 el.showChoices=show;
}

function run(f){
 if(['compare','accessory'].includes(f.dataset.form)){
  for(const el of f.querySelectorAll('input')){
   if(resolveProduct(el).length!==1){
    const matches=suggestions(el.value,null);
    if(matches.length===1){el.value=matches[0].p.m;el.dataset.item=matches[0].id}
    else{el.focus();el.showChoices();return}
   }
   el.blur();
  }
 }
 perform(f);if(f.dataset.form!=='quick')result()?.scrollIntoView({block:'start'})}
function perform(f){let k=f.dataset.form;if(k==='quick'){route(formGet(f,'quick').trim());return}let r=result();let max=formGet(f,'max')===''?null:Number(formGet(f,'max')),cur=formGet(f,'currency')||'USD';shown=12;
if(k==='find'||k==='spec'){let q=formGet(f,'query').trim(),options={category:formGet(f,'category'),brand:formGet(f,'brand'),group:formGet(f,'group'),sort:formGet(f,'sort'),max,currency:max===null?undefined:cur};if(k==='spec'&&!q){r.innerHTML='<div class="mc-empty">Teknik gereksinimlerinizi yazın.</div>';return}let data=A.find(docs,q,options);data.rows=searchRows(q,options,data);if(data.query.max!=null&&!data.query.tech.w.length&&!data.query.tech.v100&&!data.query.category&&!data.query.brand&&!data.query.words.length&&!options.category&&!options.group&&!options.brand){r.innerHTML='<div class="mc-info">Bütçenizi anladım. Hangi ürünü arıyorsunuz? Yukarıdan ürün tipini seçin; yalnızca bütçe içinde kalan ürünleri göstereceğim.</div>';return}r.innerHTML=(k==='spec'?'<div class="mc-info">Katalog metnindeki açık ifadeler üzerinden eşleşme yapılır. Sertifika belgelerini ve teknik şartnamenin tamamını ayrıca doğrulayın.</div>':'')+'<div id="mc-list">'+listHTML(data.rows,data.exact?'Tam model / stok eşleşmesi':'Uygun ürünler',k==='spec'?d=>'<div class="mc-sub">'+h(A.testCriteria(d,{...options,query:data.query}).filter(x=>x.ok).map(x=>x.name).join(' · '))+'</div>':null)+'</div>';return}
if(lineCalculatorEnabled&&k==='power'){let p=A.power(docs,formGet(f,'count'),formGet(f,'tap'),formGet(f,'reserve'),max,cur);if(!p){r.innerHTML='<div class="mc-empty">Geçerli adet, watt ve kapasite payı girin.</div>';return}r.innerHTML='<div class="mc-metrics"><div class="mc-metric"><span>100V hat yükü</span><b>'+p.total.toLocaleString('tr-TR')+' W</b></div><div class="mc-metric"><span>Ek kapasite</span><b>%'+p.reserve+'</b></div><div class="mc-metric"><span>Hedef en az güç</span><b>'+Math.ceil(p.minimum)+' W</b></div></div><div id="mc-list">'+listHTML(p.rows.map(x=>x.d),'100V amplifikatör adayları',d=>'<div class="mc-sub">Katalog RMS gücü: '+p.rows.find(x=>x.d===d).cap+' W</div>')+'</div>';return}
if(k==='project'){let use=formGet(f,'use'),count=Number(formGet(f,'count')),tap=Number(formGet(f,'tap')),install=formGet(f,'install');const area=Number(formGet(f,'area')),place=f.elements.venue.selectedOptions[0].textContent;
const summary='<div class="mc-info">'+h(place)+(area?' · '+area+' m²':'')+' · '+h(f.elements.use.selectedOptions[0].textContent)+(area&&count&&['ceiling','wall','column','cabinet'].includes(install)?' · Hoparlör başına '+(area/count).toLocaleString('tr-TR',{maximumFractionDigits:1})+' m² (aritmetik ortalama, kapsama tahmini değildir)':'')+'</div>';
if(use==='emergency'){const en=products.filter(d=>/en54/i.test([d.p.m,d.p.c,(d.p.sp||[]).join(' '),d.p.a].join(' ')));r.innerHTML=summary+'<div class="mc-info">Acil anons sistemi: Otomatik paket oluşturulmuyor. Aşağıdaki ürünler katalogda EN54 olarak işaretli adaylardır; birlikte uygunluk, binaya özgü gereksinimler ve uzman proje onayı gerekir. <button type="button" class="mc-secondary" data-mode="spec">Şartname sorgula</button></div><div id="mc-list">'+listHTML(en,'EN54 sertifikalı adaylar')+'</div>';return}
projectRows(f,max,cur,summary);return}
if(k==='accessory'){const selected=resolveProduct(f.elements.a)[0];let x=A.accessories(products.filter(d=>d===selected||d.model!==selected.model),selected.p.m);if(x.found.length!==1){r.innerHTML='<div class="mc-empty">Tek bir kesin model bulunamadı. Model veya stok kodunu seçin.</div>';return}r.innerHTML='<div class="mc-results-head"><h3>Seçilen ürün</h3></div>'+'<div class="mc-cards" style="grid-template-columns:1fr">'+card(x.found[0])+'</div>'+(x.notes?'<div class="mc-info">Katalog ek bilgisi: '+h(x.notes)+'</div>':'')+'<div class="mc-info">'+h(x.series||'Bu model için ayrı bir aksesuar eşleşmesi katalogda doğrulanamadı.')+'</div><div id="mc-list">'+(x.rows.length?listHTML(x.rows,x.part?'Katalogdaki membran adayı':'Katalogda belirtilen seri braketleri'):'')+'</div>';return}
if(k==='compare'){let aa=resolveProduct(f.elements.a),bb=resolveProduct(f.elements.b);if(aa.length===1&&aa[0]===bb[0]){r.innerHTML='<div class="mc-empty">Karşılaştırmak için iki farklı model seçin.</div>';return}if(aa.length!==1||bb.length!==1){r.innerHTML='<div class="mc-empty">İki kesin ve tekil model / stok kodu seçin.</div>';return}let [a,b]=[aa[0],bb[0]];r.innerHTML=comparison(a,b);return}
}

function open(){previousFocus=document.activeElement;bodyOverflow=document.body.style.overflow;document.body.style.overflow='hidden';ov.classList.add('open');if(!body.innerHTML)setMode('home');ov.querySelector('.mc-close').focus()}
function close(){ov.querySelector('input:focus,textarea:focus')?.blur();ov.classList.remove('open');document.body.style.overflow=bodyOverflow;previousFocus?.focus()}
function addItem(item){
 try{
 window.mkFavAdd(item);
 const found=JSON.parse(localStorage.getItem('mk-fav')||'[]').find(x=>x.k===item.k);
 return !!found&&(!item.q||Number(found.q||1)===item.q);
 }catch{return false}
}
launch.addEventListener('click',open);ov.querySelector('.mc-close').addEventListener('click',close);ov.addEventListener('click',e=>{if(e.target===ov){close();return}let b=e.target.closest('button');if(!b)return;if(b.dataset.stock){try{navigator.clipboard.writeText(b.dataset.stock)}catch{}return}if(b.dataset.listcopy){try{navigator.clipboard.writeText(decodeURIComponent(b.dataset.listcopy));b.textContent='Kopyalandı';}catch{}return}if(b.dataset.pdf){listPdf(lastRows,b);return}if(b.dataset.pack){const ok=b.dataset.pack.split(',').map((key,i)=>{const d=byId.get(key);return addItem({k:d.p.s||d.p.m,g:d.g,i:d.i,q:i?1:Number(b.dataset.count)})}).every(Boolean);b.textContent=ok?'Paket listede ✓':'Listeyi ve mevcut adetleri kontrol edin';return}if(b.dataset.part)setMode('accessory',{a:b.dataset.part,run:true});else if(b.dataset.mode)setMode(b.dataset.mode);else if(b.dataset.example)route(b.dataset.example);else if(b.dataset.add){let d=byId.get(b.dataset.add);if(d&&window.mkFavAdd){if(!addItem({k:d.p.s||d.p.m,g:d.g,i:d.i})){b.textContent='Kaydedilemedi';return}b.textContent='Listede ✓';b.classList.add('done')}}else if(b.hasAttribute('data-more')){let y=body.scrollTop;shown+=12;let l=body.querySelector('#mc-list');if(l&&moreContext)l.innerHTML=listHTML(lastRows,moreContext.title,moreContext.extra);body.scrollTop=y}});
ov.addEventListener('submit',e=>{e.preventDefault();run(e.target)});ov.addEventListener('change',e=>{if(e.target.name==='use'){const n=ov.querySelector('#mc-use-note');if(n)n.textContent=USE_NOTE[e.target.value]||''}});document.addEventListener('keydown',e=>{if(!ov.classList.contains('open'))return;if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Tab'){let list=[...ov.querySelectorAll('button:not([disabled]),input,select,textarea,a[href]')].filter(x=>x.offsetWidth||x.offsetHeight);if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0]?.focus()}}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
