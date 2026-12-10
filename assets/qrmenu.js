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
function html(m,opt){opt=opt||{};const r=(RENK[m.c]||RENK[0])[1];const ks=(m.k||[]).filter(k=>k.ad&&(k.u||[]).some(u=>u.ad));
  return `<div class="tsm" style="--r:${r}">
  <header class="tsm-h"><h1>${esc(m.a||'Menü')}</h1>${m.s?`<p>${esc(m.s)}</p>`:''}
  ${m.w||m.i?`<div class="tsm-b">${m.w?`<span>Wi-Fi: <b>${esc(m.w)}</b></span>`:''}${m.i?`<span>Instagram: <b>@${esc(String(m.i).replace(/^@/,''))}</b></span>`:''}</div>`:''}</header>
  ${ks.length>1?`<nav class="tsm-n">${ks.map((k,i)=>`<a href="#tsk${i}">${esc(k.ad)}</a>`).join('')}</nav>`:''}
  <main>${ks.map((k,i)=>`<section id="tsk${i}"><h2>${esc(k.ad)}</h2>${k.u.filter(u=>u.ad).map(u=>`<div class="tsm-u"><div class="tsm-s"><b>${esc(u.ad)}</b><i></i><span>${esc(fiyat(u.f))}</span></div>${u.d?`<p>${esc(u.d)}</p>`:''}</div>`).join('')}</section>`).join('')||'<p class="tsm-bos">Menüye ürün ekleyin.</p>'}</main>
  <footer class="tsm-f">QR kodu okutamayan misafirlerimiz menüyü personelimizden isteyebilir.<a href="https://www.tabserve.com.tr/ucretsiz-qr-menu/?ref=menu" target="_blank" rel="noopener">Bu menü TabServe ile ücretsiz oluşturuldu · <u>Siz de oluşturun</u></a></footer></div>`}
const CSS=`.tsm{--r:#234386;font-family:Inter,-apple-system,sans-serif;color:#1b1c1f;background:#faf8f5;min-height:100vh;max-width:620px;margin:0 auto}
.tsm-h{background:var(--r);color:#fff;padding:44px 22px 30px;text-align:center;position:relative;overflow:hidden}
.tsm-h::after{content:"";position:absolute;inset:auto -30% -60% auto;width:280px;height:280px;border-radius:50%;background:rgba(255,255,255,.08)}
.tsm-h h1{font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:38px;letter-spacing:.03em;line-height:1.1;position:relative;color:#fff;margin:0}
.tsm-h p{opacity:.85;margin:8px 0 0;font-size:15px;position:relative}
.tsm-b{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px;position:relative}
.tsm-b span{font-size:12.5px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);padding:6px 12px;border-radius:999px}
.tsm-n{position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;padding:10px 14px;background:rgba(250,248,245,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(0,0,0,.08);scrollbar-width:none}
.tsm-n::-webkit-scrollbar{display:none}
.tsm-n a{flex-shrink:0;text-decoration:none;color:#444;font-weight:600;font-size:14px;padding:8px 14px;border-radius:999px;border:1px solid rgba(0,0,0,.1);background:#fff}
.tsm-n a:active{background:var(--r);color:#fff}
.tsm main{padding:6px 20px 10px}
.tsm section{padding-top:26px;scroll-margin-top:62px}
.tsm h2{font-family:Oswald,Inter,sans-serif;font-weight:700;font-size:24px;color:var(--r);margin:0 0 4px;letter-spacing:.02em}
.tsm-u{padding:13px 0;border-bottom:1px solid rgba(0,0,0,.07)}
.tsm-u:last-child{border-bottom:0}
.tsm-s{display:flex;align-items:baseline;gap:8px}
.tsm-s b{font-size:16px;font-weight:700}
.tsm-s i{flex:1;border-bottom:1.5px dotted rgba(0,0,0,.22);transform:translateY(-4px);min-width:12px}
.tsm-s span{font-family:Oswald,Inter,sans-serif;font-weight:500;font-size:17px;color:var(--r);white-space:nowrap}
.tsm-u p{margin:4px 0 0;font-size:13.5px;color:#6a6a6a;line-height:1.5}
.tsm-bos{color:#888;text-align:center;padding:40px 0}
.tsm-f{text-align:center;font-size:12px;color:#888;padding:34px 20px 40px;line-height:1.6}
.tsm-f a{display:block;margin-top:14px;color:#555;text-decoration:none;font-weight:600}.tsm-f u{color:var(--r)}`;
g.TSMenu={RENK,kodla,coz,html,CSS,tabserveJson,fiyat,URL:'https://www.tabserve.com.tr/m/#'};
})(window);
