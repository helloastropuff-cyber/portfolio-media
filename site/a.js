(function(){
var W='https://s3.amazonaws.com/webflow-prod-assets/6b17f5ec656118015080a24c/';
var V='https://cdn.jsdelivr.net/gh/helloastropuff-cyber/portfolio-media@369deda0c0186e1abb832b28d6d033c5d14fc4d7/videos/';
var G={hero:W+'6b17f9620ab93e2ac7731aad_gc-1-hero.jpg',early:W+'6b17f962b9ca7e0888db736c_gc-2-early.jpg',product:W+'6b17f962d45cae7e627d5162_gc-3-product.jpg',onboarding:W+'6b17f9624991e2571965ac65_gc-4-onboarding.jpg',billboard:W+'6b17f962cd3daa902db150fe_gc-5-billboard.jpg',redhouse:W+'6b17f96208ff82289a4ba07b_gc-6-redhouse.jpg',team:W+'6b17f96208ff82289a4ba082_gc-6-team.jpg',seriesc:W+'6b17f962400fc9aecc168ed3_gc-7-seriesc.jpg',productVideo:V+'workloads.mp4',installVideo:'https://cdn.jsdelivr.net/gh/helloastropuff-cyber/portfolio-media@50ce555863f8b887ba95dbf81233584c4319422e/videos/terminal-deploy.mp4'};
var ACC='#C6613F',INK='#17171C',BLACK='#050509';
var P=[
{id:'groundcover',title:'groundcover',role:'Lead product designer',dates:'2021 \u2013 2024',kpis:[['Joined','Seed stage'],['Tenure','3 years'],['Latest round','$100M'],['Team','9 \u2192 100']],slides:[
{bg:'#C6DBF5',imgs:[{src:G.hero,alt:'groundcover wordmark on a sky-blue illustration with green hills'}],t:'The beginning',d:'Joined at seed, right after a $3M round.'},
{bg:'#DDD8CF',imgs:[{src:G.early,alt:'The early team in a small office with a good luck plant',pos:'50% 35%'}],t:'Early days',d:'Six people, one room, zero customers.'},
{bg:BLACK,hold:9.2,imgs:[{src:G.installVideo,video:1,poster:G.onboarding,alt:'groundcover install: one command in the terminal, up and running in five minutes'}],t:'5-minute install',d:'One command, and every log, metric and trace starts flowing.'},
{bg:BLACK,hold:11,imgs:[{src:G.productVideo,video:1,poster:G.product,alt:'groundcover network map showing connected services'}],t:'The product',d:'Observability for engineers and, now, agents.'},
{bg:'#D9DEE5',pad:'28px',rad:'16px',imgs:[{src:G.billboard,alt:'Billboard reading Not for everyone, built for teams that think differently',fit:'contain'}],t:'Brand',d:'\u201cNot for everyone.\u201d at KubeCon Europe 2026.'},
{bg:'#EFEFE9',pad:'20px',rad:'16px',imgs:[{src:G.team,alt:'The groundcover team in black t-shirts in a park',flex:1.6},{src:G.redhouse,alt:'The red groundcover office building in Tel Aviv',flex:.65}],t:'The team',d:'From a single room to a red house in Tel Aviv.'},
{bg:'#C6DBF5',pad:'28px',rad:'16px',imgs:[{src:G.seriesc,alt:'groundcover raises $100 million Series C announcement graphic',fit:'contain'}],t:'Today',d:'A $100M Series C, from a $3M seed.'}]},
{id:'beach',title:'Beach Bum Games',role:'Design lead',dates:'[Add dates]',kpis:[['Built','First game'],['Tenure','1 year'],['Outcome','Acquired'],['Deal','$500M']],slides:[
{ph:'Key art: the first game',bg:'#F3DFBE',t:'The game',d:'Leading design on the first game, sketch to launch.'},
{ph:'Core gameplay and UI',bg:'#D2E7E3',t:'[Design challenge]',d:'[One line about the hardest design problem]'},
{ph:'Launch',bg:'#F6D5CA',t:'[Launch]',d:'[One line about what launch looked like]'},
{stat:['$500M','Company sold, 2021'],bg:INK,t:'The outcome',d:'Sold in 2021 for $500M.'}]},
{id:'cannabis',title:'[Brand name]',role:'Founding team',dates:'[Add dates]',kpis:[['Stage','0 \u2192 1'],['Time','3 years'],['Products','90+'],['Latest','Dispensary']],slides:[
{ph:'Brand lineup',bg:'#D5E3D0',t:'Zero to one',d:'Helping found a medical cannabis house of brands.'},
{ph:'Packaging and brand system',bg:'#E8DACB',t:'[Naming and packaging]',d:'[One line about the system behind 90+ products]'},
{stat:['90+','New products released in three years'],bg:INK,t:'The range',d:'Over 90 new products in three years.'},
{ph:'Online dispensary',bg:'#DDD9EE',t:'What\u2019s next',d:'A pharmacy and an online dispensary, in a regulated market.'}]}];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ic(p,w){w=w||18;return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">'+p+'</svg>'}
var PAL='<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.5-1.9-.3-1 .4-2.1 1.5-2.1H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="7.5" cy="12" r=".6" fill="currentColor"/><circle cx="10" cy="7.5" r=".6" fill="currentColor"/><circle cx="15" cy="7.5" r=".6" fill="currentColor"/>';
var css='#pfa,#pfa *{box-sizing:border-box}#pfa{position:fixed;inset:0;z-index:50;padding:clamp(12px,2.8vw,40px);background:#EAEAE7;font-family:Inter,system-ui,sans-serif;color:#17171C;-webkit-font-smoothing:antialiased}'
+'#pfa .win{width:100%;height:100%;display:flex;flex-wrap:wrap;align-items:stretch;border-radius:16px;overflow:hidden;background:#262624;box-shadow:0 0 0 1px rgba(0,0,0,.14),0 2px 6px rgba(0,0,0,.08),0 28px 70px rgba(0,0,0,.22)}'
+'#pfa button{font:inherit;cursor:pointer}'
+'#pfa aside{flex:1 1 380px;max-width:480px;min-width:0;min-height:0;display:flex;flex-direction:column;background:#1F1E1D;border-right:1px solid #363532;color:#C2C0B6}'
+'#pfa .bar{flex:none;height:52px;padding:0 12px 0 16px;display:flex;align-items:center;gap:4px;border-bottom:1px solid #363532}'
+'#pfa .dots{display:flex;gap:8px;margin-right:12px}#pfa .dots i{width:12px;height:12px;border-radius:50%}'
+'#pfa .ib{min-width:32px;min-height:32px;padding:0 8px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;border:0;background:transparent;color:#C2C0B6}'
+'#pfa .pm{position:relative;flex:1;min-width:0;padding-left:4px}'
+'#pfa .pmb{max-width:100%;min-height:32px;padding:0 8px;border:0;border-radius:8px;background:transparent;display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#FAF9F5}'
+'#pfa .menu{position:absolute;left:4px;top:40px;z-index:5;min-width:220px;padding:4px;border-radius:12px;background:#2A2927;border:1px solid #363532;box-shadow:0 12px 32px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:2px}'
+'#pfa .menu[hidden]{display:none}'
+'#pfa .menu button{width:100%;min-height:36px;padding:6px 10px;border:0;border-radius:8px;background:transparent;text-align:left;font-size:14px;color:#C2C0B6}#pfa .menu button.on{background:rgba(250,249,245,.08);color:#FAF9F5}'
+'#pfa .side{flex:1 1 0;min-height:160px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#3A3935 transparent;padding:16px 16px 12px;display:flex;flex-direction:column;gap:18px}'
+'#pfa .card{padding:12px;border-radius:12px;background:rgba(250,249,245,.05);display:flex;align-items:center;gap:12px}'
+'#pfa .card .ico{flex:none;width:36px;height:36px;border-radius:8px;background:rgba(250,249,245,.07);display:flex;align-items:center;justify-content:center;color:'+ACC+'}'
+'#pfa .pill{display:flex;align-items:center;gap:10px}#pfa .pill span.p{padding:4px 10px;border-radius:999px;background:rgba(198,97,63,.16);font-size:13px;color:#F0A787}'
+'#pfa .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:10px 12px}#pfa .kpis div div:first-child{font-size:12px;color:#9C9A92}#pfa .kpis div div+div{font-size:15px;color:#FAF9F5}'
+'#pfa .ol{flex:1 1 280px;min-height:240px;display:flex;flex-direction:column;gap:10px}#pfa .olh{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:15px;color:#FAF9F5}'
+'#pfa .skip{min-height:32px;padding:0 12px;border:0;border-radius:8px;background:rgba(250,249,245,.12);color:#FAF9F5;font-size:13px}'
+'#pfa .opts{position:relative;flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:8px}'
+'#pfa .opt{flex:none;width:100%;height:76px;padding:0;border:1px solid transparent;border-radius:12px;overflow:hidden;background:rgba(250,249,245,.05);display:flex;align-items:stretch;text-align:left;color:#FAF9F5}'
+'#pfa .opt.on{background:rgba(250,249,245,.1);border-color:'+ACC+'}'
+'#pfa .th{position:relative;flex:none;width:74px;display:flex;align-items:center;justify-content:center;font-size:13px}#pfa .th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+'#pfa .tx{flex:1 1 0;min-width:0;padding:0 10px 0 12px;display:flex;flex-direction:column;justify-content:center;gap:2px}#pfa .tx b{font-size:15px;line-height:1.35;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pfa .tx span{font-size:13px;line-height:1.4;max-height:37px;overflow:hidden;color:#9C9A92}'
+'#pfa .foot{flex:none;padding:0 16px 12px;display:flex;flex-direction:column;gap:8px}#pfa .inp{min-height:48px;padding:0 14px;display:flex;align-items:center;gap:8px;border-radius:14px;background:rgba(250,249,245,.05);border:1px solid #363532}#pfa .inp input{flex:1;min-width:0;border:0;background:transparent;color:#FAF9F5;font:inherit;font-size:15px;outline:none}'
+'#pfa .who{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;font-size:13px;color:#9C9A92}#pfa .who b{font-weight:400;color:#FAF9F5}'
+'#pfa main{flex:999 1 560px;min-width:0;display:flex;flex-direction:column;background:#191918;min-height:0}'
+'#pfa header{flex:none;background:#1F1E1D;color:#FAF9F5}#pfa header .bar{justify-content:space-between}#pfa header .t{display:flex;align-items:center;gap:8px;font-size:14px}'
+'#pfa .stage{position:relative;flex:1 1 0;min-height:0;overflow-y:auto;padding:clamp(12px,2vw,24px) clamp(20px,4vw,56px) clamp(20px,3vw,32px);display:flex;flex-direction:column;gap:10px}'
+'#pfa .wrap{flex:none;width:100%;max-width:max(560px,calc((100vh - 420px)*1.687));margin:0 auto;display:flex;flex-direction:column;gap:14px}'
+'#pfa .lbl{display:flex;justify-content:space-between;font-size:13px;color:#9C9A92}'
+'#pfa section{position:relative;width:100%;aspect-ratio:1.687/1;border-radius:20px;overflow:hidden;background:#050509;box-shadow:0 0 0 1px rgba(250,249,245,.08)}'
+'#pfa .sc{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none}#pfa .sc::-webkit-scrollbar{display:none}'
+'#pfa .sl{position:relative;width:100%;height:100%;display:flex;gap:12px;overflow:hidden}#pfa .sl img,#pfa .sl video{display:block;min-width:0;height:100%}'
+'#pfa .ct{position:absolute;inset:0;padding:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}'
+'#pfa .ct small{font-size:13px;color:#6B6A64}#pfa .ct h3{margin:0;font:400 36px/1.2 "Source Serif 4",Georgia,serif;letter-spacing:-.01em;color:#17171C}'
+'#pfa .ct.st{gap:8px}#pfa .ct.st h3{font-size:clamp(56px,12vw,190px);line-height:1;letter-spacing:-.03em;color:#fff}#pfa .ct.st p{margin:0;font-size:20px;color:#C9C9D2}'
+'#pfa .cap{display:flex;flex-direction:column;gap:8px;padding:6px 2px 0}#pfa .cap div:nth-child(1){font-size:clamp(16px,1.6vw,22px);line-height:1.3;color:#9C9A92}#pfa .cap div:nth-child(2){font-size:clamp(20px,2.1vw,30px);line-height:1.25;font-weight:600;color:#FAF9F5}#pfa .cap div:nth-child(3){font-size:clamp(14px,1.3vw,18px);line-height:1.5;color:#9C9A92}'
+'#pfa .tool{margin-top:auto;padding-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 12px}#pfa .tb{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:4px;border-radius:14px;background:#2A2927;border:1px solid #363532;box-shadow:0 6px 20px rgba(0,0,0,.35)}'
+'#pfa .tb .ib{min-width:40px;min-height:40px}#pfa .tb .sep{width:1px;height:20px;background:#363532;margin:0 4px}#pfa .tb .gt{padding:0 14px;background:rgba(250,249,245,.1);color:#FAF9F5}'
+'#pfa .cnt{min-height:40px;padding:0 12px;display:flex;align-items:center;border-radius:12px;background:#2A2927;border:1px solid #363532;font-size:13px;color:#C2C0B6;font-variant-numeric:tabular-nums}'
+'#pfa button:focus-visible{outline:2px solid '+ACC+';outline-offset:2px}'
+'@media(max-width:767px){#pfa{padding:0;overflow-y:auto}#pfa .win{border-radius:0;height:auto;display:block}#pfa aside{max-width:none}#pfa .side{max-height:420px}#pfa .stage{overflow:visible}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var root=document.getElementById('pfa');if(!root)return;
var pi=0,idx=0,playing=true,clock=0,last=null,menu=false,k0=-1;
function $(s){return root.querySelector(s)}
root.innerHTML='<div class="win"><aside><div class="bar"><div class="dots" aria-hidden="true"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i></div><button class="ib" type="button" aria-label="Toggle sidebar">'+ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M9 5v14"/>')+'</button><div class="pm"><button class="pmb" id="pf-pm" type="button" aria-expanded="false" aria-label="Switch project"><span id="pf-pt"></span>'+ic('<path d="M6 9l6 6 6-6"/>',14)+'</button><div class="menu" id="pf-menu" role="menu" hidden></div></div></div><div class="side"><div class="card"><div class="ico">'+ic(PAL,20)+'</div><div><div style="font-size:14px;line-height:1.4;color:#FAF9F5" id="pf-ct"></div><div style="font-size:13px;line-height:1.4;color:#9C9A92" id="pf-cr"></div></div></div><div class="pill"><span style="width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.5px '+ACC+';display:flex;align-items:center;justify-content:center"><span id="pf-pulse" style="width:12px;height:12px;border-radius:50%;background:'+ACC+'"></span></span><span class="p">Asking a question</span></div><div class="kpis" id="pf-kpis"></div><div class="ol"><div class="olh"><span>What would you like me to show you?</span><button class="skip" id="pf-skip" type="button">Skip</button></div><div class="opts" id="pf-opts"></div></div></div><div class="foot"><div class="inp"><input type="text" aria-label="Message Moriel" placeholder="Or reply directly\u2026"></div><div class="who"><span><b>Moriel Drouianov</b> Product designer</span><span>Tel Aviv</span></div></div></aside><main><header><div class="bar"><div class="t"><span style="color:'+ACC+'">'+ic(PAL)+'</span><span>Portfolio 2026</span></div></div></header><div class="stage"><div class="wrap"><div class="lbl"><span id="pf-al"></span></div><section aria-label="Story"><div class="sc" id="pf-sc" tabindex="0"></div></section><div class="cap"><div id="pf-cl"></div><div id="pf-h"></div><div id="pf-b"></div></div></div><div class="tool"><div class="tb"><button class="ib" id="pf-prev" type="button" aria-label="Previous artboard">'+ic('<path d="M6 15l6-6 6 6"/>')+'</button><button class="ib" id="pf-next" type="button" aria-label="Next artboard">'+ic('<path d="M6 9l6 6 6-6"/>')+'</button><span class="sep"></span><button class="ib" type="button" aria-label="About">'+ic('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>')+'</button><button class="ib" type="button" aria-label="Resume">'+ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>')+'</button><span class="sep"></span><button class="ib gt" type="button">Get in touch</button></div><div class="cnt" id="pf-cnt"></div></div></div></main></div>';
var sc=$('#pf-sc');
function buildProject(){
var p=P[pi];$('#pf-pt').textContent=p.title;$('#pf-ct').textContent=p.title;$('#pf-cr').textContent=p.role+' \u00b7 '+p.dates;
$('#pf-kpis').innerHTML=p.kpis.map(function(k){return '<div><div>'+esc(k[0])+'</div><div>'+esc(k[1])+'</div></div>'}).join('');
sc.innerHTML=p.slides.map(function(s){var h='<div class="sl" style="background:'+s.bg+';padding:'+(s.pad||'0')+'">';
(s.imgs||[]).forEach(function(im){var sty='flex:'+(im.flex||1)+' 1 0;object-fit:'+(im.fit||'cover')+';object-position:'+(im.pos||'50% 50%')+';border-radius:'+(s.rad||'0');
if(im.video)h+='<video src="'+im.src+'" poster="'+(im.poster||'')+'" aria-label="'+esc(im.alt)+'" muted loop playsinline preload="metadata" style="'+sty+'"></video>';
else h+='<img src="'+im.src+'" alt="'+esc(im.alt)+'" loading="lazy" decoding="async" style="'+sty+'">'});
if(s.ph)h+='<div class="ct" style="padding-bottom:140px"><small>Image placeholder</small><h3>'+esc(s.ph)+'</h3></div>';
if(s.stat)h+='<div class="ct st"><h3>'+esc(s.stat[0])+'</h3><p>'+esc(s.stat[1])+'</p></div>';
return h+'</div>'}).join('');
$('#pf-opts').innerHTML=p.slides.map(function(s,k){var im=(s.imgs||[])[0];var th=im?(im.video?im.poster:im.src):'';
return '<button class="opt" type="button" data-k="'+k+'"><span class="th" aria-hidden="true" style="background:'+s.bg+'">'+(s.stat?esc(s.stat[0]):'')+(th?'<img src="'+th+'" alt="" loading="lazy">':'')+'</span><span class="tx"><b>'+esc(s.t)+'</b><span>'+esc(s.d)+'</span></span></button>'}).join('');
$('#pf-menu').innerHTML=P.map(function(q,k){return '<button type="button" role="menuitem" class="'+(k===pi?'on':'')+'" data-p="'+k+'">'+esc(q.title)+'</button>'}).join('');
idx=0;clock=0;k0=-1;sc.scrollTop=0;label();
}
function label(){var p=P[pi],s=p.slides[idx],n=p.slides.length;
$('#pf-al').textContent='Artboard '+(idx+1);$('#pf-cl').textContent='Chapter '+(idx+1);$('#pf-h').textContent=s.t;$('#pf-b').textContent=s.d;
$('#pf-cnt').textContent=(idx+1<10?'0':'')+(idx+1)+' / '+(n<10?'0':'')+n;
[].forEach.call(root.querySelectorAll('.opt'),function(b,k){b.className='opt'+(k===idx?' on':'');b.setAttribute('aria-pressed',k===idx)});}
function holds(){return P[pi].slides.map(function(s){return s.hold||3.6})}
function startOf(k){var h=holds(),a=0;for(var j=0;j<k;j++)a+=h[j]+1.4;return a}
function goto(k,instant){var n=P[pi].slides.length;k=Math.max(0,Math.min(n-1,k));clock=startOf(k);sc.scrollTop=k*sc.clientHeight;idx=k;k0=-1;label();reveal(k)}
function reveal(k){var l=$('#pf-opts'),el=l.children[k];if(!el)return;var t=el.offsetTop,b=t+el.offsetHeight;if(t<l.scrollTop)l.scrollTo({top:t,behavior:'smooth'});else if(b>l.scrollTop+l.clientHeight)l.scrollTo({top:b-l.clientHeight,behavior:'smooth'})}
function playVideo(k){[].forEach.call(sc.querySelectorAll('video'),function(v){var at=Math.round(v.parentNode.offsetTop/(sc.clientHeight||1));if(at===k){try{v.currentTime=0;var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}}else v.pause()})}
function tick(ts){requestAnimationFrame(tick);if(last==null)last=ts;var dt=Math.min(.1,(ts-last)/1000);last=ts;
$('#pf-pulse').style.transform='scale('+(.6+.4*(.5+.5*Math.sin(ts/200))).toFixed(3)+')';
if(!playing||document.hidden)return;
var h=holds(),n=h.length,T=1.4;clock+=dt;var k=0,a=0;while(k<n-1&&clock>=a+h[k]+T){a+=h[k]+T;k++}
var local=clock-a;if(k===n-1&&local>=h[k]){clock=0;k=0;sc.scrollTop=0;k0=-1;if(idx!==0){idx=0;label();reveal(0)}return}
if(k0!==k){k0=k;playVideo(k)}
var t=k;if(local>h[k]){var u=Math.min(1,(local-h[k])/T);t=k+u*u*(3-2*u)}
sc.scrollTop=t*sc.clientHeight;var ni=Math.round(t);if(ni!==idx){idx=ni;label();reveal(idx)}}
buildProject();
root.addEventListener('click',function(e){var b=e.target.closest('button');
if(b&&b.id==='pf-pm'){menu=!menu;$('#pf-menu').hidden=!menu;b.setAttribute('aria-expanded',menu);return}
if(b&&b.dataset.p!=null){pi=+b.dataset.p;menu=false;$('#pf-menu').hidden=true;buildProject();return}
if(b&&b.classList.contains('opt')){goto(+b.dataset.k);return}
if(b&&(b.id==='pf-next'||b.id==='pf-skip')){goto(idx+1);return}
if(b&&b.id==='pf-prev'){goto(idx-1);return}});
sc.addEventListener('wheel',function(){playing=false},{passive:true});sc.addEventListener('touchstart',function(){playing=false},{passive:true});
sc.addEventListener('scroll',function(){if(playing)return;var ni=Math.max(0,Math.round(sc.scrollTop/(sc.clientHeight||1)));if(ni!==idx){idx=ni;label();reveal(idx)}});
requestAnimationFrame(tick);
})();
