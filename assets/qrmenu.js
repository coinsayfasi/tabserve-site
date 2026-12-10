/* TabServe ücretsiz QR menü — veri linkin içinde taşınır, sunucuda saklanmaz. */
(function(g){
'use strict';
const RENK=[['Lacivert','#234386'],['Terracotta','#c4532f'],['Zeytin','#4d6b3c'],['Kahve','#6b4a2b'],['Gece','#1d1f24'],['Bordo','#8a2846']];
const b64u={enc:u8=>{let s='';u8.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  dec:s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s);return Uint8Array.from(b,c=>c.charCodeAt(0))}};
async function akis(u8,T){const st=new Blob([u8]).stream().pipeThrough(new T('deflate-raw'));return new Uint8Array(await new Response(st).arrayBuffer())}
function sikistir(m){return [m.a||'',m.s||'',m.w||'',m.i||'',m.c|0,(m.k||[]).map(k=>[k.ad||'',(k.u||[]).map(u=>{const r=[u.ad||'',u.f||''];if(u.d)r.push(u.d);return r})])]}
function ac(a){return {a:a[0],s:a[1],w:a[2],i:a[3],c:a[4]|0,k:(a[5]||[]).map(k=>({ad:k[0],u:k[1].map(u=>({ad:u[0],f:u[1],d:u[2]||''}))}))}}
async function kodla(m){const u8=new TextEncoder().encode(JSON.stringify(sikistir(m)));
  if(typeof CompressionStream!=='undefined'){try{return 'z'+b64u.enc(await akis(u8,CompressionStream))}catch(e){}}return 'j'+b64u.enc(u8)}
async function coz(s){if(!s)return null;const t=s[0],u8=b64u.dec(s.slice(1));const raw=t==='z'?await akis(u8,DecompressionStream):u8;return ac(JSON.parse(new TextDecoder().decode(raw)))}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fiyat(f){f=String(f||'').trim();if(!f)return'';return /^\d+([.,]\d{1,2})?$/.test(f)?f+' ₺':f}
function sayi(f){const n=parseFloat(String(f||'').replace(/\s|₺|tl/gi,'').replace(',','.'));return isFinite(n)?n:0}
function tabserveJson(m){const o={};(m.k||[]).forEach(k=>{if(!k.ad)return;o[k.ad]=(k.u||[]).filter(u=>u.ad).map(u=>{const r={isim:u.ad,fiyat:sayi(u.f)};if(u.d)r.icerik=u.d;return r})});return o}
function html(m,opt){opt=opt||{};const r=(RENK[m.c]||RENK[0])[1];const koyu=m.c===4;const ks=(m.k||[]).filter(k=>k.ad&&(k.u||[]).some(u=>u.ad));
  const harf=(m.a||'M').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toLocaleUpperCase('tr');
  const ig=String(m.i||'').replace(/^@/,'');
  return `<div class="tsm${koyu?' koyu':''}" style="--r:${r}">
  <header class="tsm-h"><div class="tsm-desen"></div>
    <div class="tsm-mono">${esc(harf)}</div>
    <h1>${esc(m.a||'Menü')}</h1>${m.s?`<p>${esc(m.s)}</p>`:''}
    ${m.w||ig?`<div class="tsm-b">${m.w?`<span><svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg>${esc(m.w)}</span>`:''}${ig?`<span><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg>@${esc(ig)}</span>`:''}</div>`:''}
  </header>
  ${ks.reduce((a,k)=>a+k.u.filter(u=>u.ad).length,0)>8?`<div class="tsm-ara"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Menüde ara" aria-label="Menüde ara"></div>`:''}
  ${ks.length>1?`<nav class="tsm-n">${ks.map((k,i)=>`<a href="#tsk${i}" data-i="${i}">${esc(k.ad)}</a>`).join('')}</nav>`:''}
  <main>${ks.map((k,i)=>{const us=k.u.filter(u=>u.ad);return `<section id="tsk${i}" data-i="${i}"><div class="tsm-sb"><h2>${esc(k.ad)}</h2><small>${us.length} ürün</small></div><div class="tsm-kart">${us.map(u=>`<div class="tsm-u" data-ara="${esc((u.ad+' '+(u.d||'')).toLocaleLowerCase('tr'))}"><div class="tsm-t"><b>${esc(u.ad)}</b>${u.d?`<p>${esc(u.d)}</p>`:''}</div>${u.f?`<span class="tsm-f">${esc(fiyat(u.f))}</span>`:''}</div>`).join('')}</div></section>`}).join('')||'<p class="tsm-bos">Menüye ürün ekleyin.</p>'}
  <p class="tsm-yok">Aradığınız ürün bulunamadı.</p></main>
  <footer class="tsm-ft"><div class="tsm-ao">Afiyet olsun</div><p>Fiyatlara KDV dahildir. Alerjen ve içerik bilgisi için personelimize danışabilirsiniz. QR kodu okutamayan misafirlerimiz menüyü personelimizden isteyebilir.</p>
  <a href="https://www.tabserve.com.tr/ucretsiz-qr-menu/?ref=menu" target="_blank" rel="noopener"><i></i>TabServe ile ücretsiz oluşturuldu · <u>Siz de oluşturun</u></a></footer></div>`}
function bagla(kok){const el=kok.querySelector('.tsm');if(!el)return;
  const nav=el.querySelector('.tsm-n'),ss=[...el.querySelectorAll('section')];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('gor');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});ss.forEach(s=>io.observe(s));
  if(nav){const f=()=>{const lim=(nav.getBoundingClientRect().bottom||0)+40;let a=ss[0];ss.forEach(s=>{if(s.style.display!=='none'&&s.getBoundingClientRect().top<lim)a=s});nav.querySelectorAll('a').forEach(x=>x.classList.toggle('on',a&&x.dataset.i===a.dataset.i));const on=nav.querySelector('.on');if(on)nav.scrollTo({left:on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})};
    addEventListener('scroll',()=>{clearTimeout(bagla.t);bagla.t=setTimeout(f,40)},{passive:true});f();
    nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const s=el.querySelector(a.getAttribute('href'));if(s)scrollTo({top:s.getBoundingClientRect().top+scrollY-nav.offsetHeight-8,behavior:'smooth'})})}
  const inp=el.querySelector('.tsm-ara input');if(inp)inp.addEventListener('input',()=>{const q=inp.value.trim().toLocaleLowerCase('tr');let top=0;
    ss.forEach(s=>{let n=0;s.querySelectorAll('.tsm-u').forEach(u=>{const g=!q||u.dataset.ara.includes(q);u.style.display=g?'':'none';if(g)n++});s.style.display=n?'':'none';s.classList.add('gor');top+=n});
    el.querySelector('.tsm-yok').style.display=top?'none':'block';if(nav)nav.style.display=q?'none':''})}
const CSS=`.tsm{--r:#234386;--bg:color-mix(in srgb,var(--r) 6%,#f8f6f2);--kart:#fff;--ink:#17181b;--mut:#6f6f73;--cz:rgba(0,0,0,.07);font-family:Inter,-apple-system,sans-serif;color:var(--ink);background:var(--bg);min-height:100vh;max-width:640px;margin:0 auto;-webkit-font-smoothing:antialiased}
.tsm.koyu{--bg:#111215;--kart:#1b1c20;--ink:#f3f1ec;--mut:#9c9ca3;--cz:rgba(255,255,255,.08);--r2:#e8b36a}
.tsm-h{position:relative;overflow:hidden;color:#fff;text-align:center;padding:46px 24px 58px;background:radial-gradient(120% 90% at 100% 0%,rgba(255,255,255,.18),transparent 55%),radial-gradient(90% 80% at 0% 100%,rgba(0,0,0,.28),transparent 60%),var(--r);border-radius:0 0 34px 34px}
.tsm-desen{position:absolute;inset:0;opacity:.09;background-image:radial-gradient(circle at 1px 1px,#fff 1.2px,transparent 0);background-size:18px 18px;mask-image:linear-gradient(180deg,#000,transparent 85%);-webkit-mask-image:linear-gradient(180deg,#000,transparent 85%)}
.tsm-mono{position:relative;width:68px;height:68px;margin:0 auto 16px;border-radius:22px;background:rgba(255,255,255,.95);color:var(--r);display:flex;align-items:center;justify-content:center;font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:28px;letter-spacing:.04em;box-shadow:0 14px 30px -12px rgba(0,0,0,.45);animation:tsmA .7s cubic-bezier(.2,.9,.2,1) both}
.tsm.koyu .tsm-mono{color:#111}
.tsm-h h1{position:relative;font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:40px;letter-spacing:.03em;line-height:1.08;margin:0;color:#fff;animation:tsmA .7s .08s cubic-bezier(.2,.9,.2,1) both}
.tsm-h p{position:relative;opacity:.86;margin:9px 0 0;font-size:14.5px;animation:tsmA .7s .14s both}
.tsm-b{position:relative;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:18px;animation:tsmA .7s .2s both}
.tsm-b span{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);padding:7px 13px;border-radius:999px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.tsm svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.tsm-ara{position:relative;z-index:6;margin:-25px 18px 0;display:flex;align-items:center;gap:10px;background:var(--kart);border-radius:16px;padding:0 16px;color:var(--mut);box-shadow:0 16px 34px -18px rgba(0,0,0,.35);border:1px solid var(--cz)}
.tsm-ara input{flex:1;border:0;background:none;outline:none;font:inherit;font-size:15px;color:var(--ink);padding:15px 0;-webkit-appearance:none}
.tsm-n{position:sticky;top:0;z-index:5;display:flex;gap:7px;overflow-x:auto;padding:14px 18px 12px;margin-top:8px;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);scrollbar-width:none}
.tsm-ara+.tsm-n{margin-top:6px}
.tsm-h+.tsm-n{margin-top:10px}
.tsm-n::-webkit-scrollbar{display:none}
.tsm-n a{flex-shrink:0;text-decoration:none;color:var(--mut);font-weight:600;font-size:14px;padding:9px 16px;border-radius:999px;background:var(--kart);border:1px solid var(--cz);transition:all .25s}
.tsm-n a.on{background:var(--r);border-color:var(--r);color:#fff;box-shadow:0 8px 18px -10px var(--r)}
.tsm.koyu .tsm-n a.on{background:#f3f1ec;border-color:#f3f1ec;color:#111}
.tsm main{padding:4px 18px 8px}
.tsm section{padding-top:22px;scroll-margin-top:70px;opacity:0;transform:translateY(14px);transition:opacity .6s cubic-bezier(.2,.8,.2,1),transform .6s cubic-bezier(.2,.8,.2,1)}
.tsm section.gor{opacity:1;transform:none}
.tsm-sb{display:flex;align-items:baseline;justify-content:space-between;padding:0 4px 10px}
.tsm h2{font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:25px;color:var(--r);margin:0;letter-spacing:.02em}
.tsm.koyu h2{color:var(--r2)}
.tsm-sb small{font-size:12px;color:var(--mut);font-weight:600}
.tsm-kart{background:var(--kart);border-radius:22px;border:1px solid var(--cz);box-shadow:0 18px 36px -30px rgba(0,0,0,.4);padding:4px 18px}
.tsm-u{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--cz)}
.tsm-u:last-child{border-bottom:0}
.tsm-t{min-width:0}
.tsm-t b{display:block;font-size:16px;font-weight:650;line-height:1.35}
.tsm-t p{margin:4px 0 0;font-size:13.5px;color:var(--mut);line-height:1.5}
.tsm-f{flex-shrink:0;font-family:Oswald,Inter,sans-serif;font-weight:500;font-size:16.5px;color:var(--r);background:color-mix(in srgb,var(--r) 9%,transparent);padding:5px 12px;border-radius:999px;white-space:nowrap}
.tsm.koyu .tsm-f{color:var(--r2);background:rgba(232,179,106,.12)}
.tsm-bos,.tsm-yok{color:var(--mut);text-align:center;padding:40px 0}.tsm-yok{display:none}
.tsm-ft{text-align:center;padding:34px 26px 44px;color:var(--mut);font-size:12px;line-height:1.65}
.tsm-ao{font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:22px;letter-spacing:.06em;color:var(--ink);margin-bottom:8px;text-transform:uppercase}
.tsm-ft p{margin:0 auto;max-width:400px}
.tsm-ft a{display:inline-flex;align-items:center;gap:8px;margin-top:18px;color:var(--mut);text-decoration:none;font-weight:600;font-size:12px;border:1px solid var(--cz);padding:8px 14px;border-radius:999px;background:var(--kart)}
.tsm-ft a i{width:14px;height:14px;border-radius:4px;background:linear-gradient(135deg,#5b8def,#7c5cff)}
.tsm-ft u{color:var(--ink)}
@keyframes tsmA{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tsm *{animation:none!important;transition:none!important}.tsm section{opacity:1;transform:none}}`;
g.TSMenu={RENK,kodla,coz,html,bagla,CSS,tabserveJson,fiyat,URL:'https://www.tabserve.com.tr/m/#'};
})(window);
