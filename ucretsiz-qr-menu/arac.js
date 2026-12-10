(function(){
'use strict';
const $=s=>document.querySelector(s);
const ORNEK={a:'Köşe Kahve',s:'Tunalı Hilmi Cad. · Her gün 08.00–23.00',w:'',i:'',c:0,k:[
 {ad:'Sıcak İçecekler',u:[{ad:'Türk Kahvesi',f:'90',d:'Lokum ile'},{ad:'Latte',f:'130',d:''},{ad:'Cappuccino',f:'130',d:''},{ad:'Demleme Çay',f:'35',d:''}]},
 {ad:'Soğuk İçecekler',u:[{ad:'Ice Latte',f:'140',d:''},{ad:'Ev Yapımı Limonata',f:'110',d:'Taze limon ve nane'}]},
 {ad:'Tatlılar',u:[{ad:'San Sebastian Cheesecake',f:'190',d:''},{ad:'Brownie',f:'150',d:'Sıcak servis, dondurma ile'}]}]};
let m;try{m=JSON.parse(localStorage.getItem('tsqrmenu'))}catch(e){}
if(!m||!m.k)m=JSON.parse(JSON.stringify(ORNEK));
const kaydet=()=>{try{localStorage.setItem('tsqrmenu',JSON.stringify(m))}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function tost(t){const e=$('#tost');e.textContent=t;e.classList.add('on');clearTimeout(tost.t);tost.t=setTimeout(()=>e.classList.remove('on'),1800)}

// --- işletme alanları
[['fa','a'],['fs','s'],['fw','w'],['fi','i']].forEach(([id,k])=>{const el=$('#'+id);el.value=m[k]||'';el.addEventListener('input',()=>{m[k]=el.value;degisti()})});
function renkler(){$('#renkler').innerHTML=TSMenu.RENK.map(([ad,r],i)=>`<button type="button" title="${ad}" aria-label="${ad}" style="background:${r}" class="${m.c===i?'on':''}" data-r="${i}"></button>`).join('')}
$('#renkler').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;m.c=+b.dataset.r;renkler();degisti()});

// --- kategoriler
function cizKat(){
  $('#katlar').innerHTML=m.k.map((k,ki)=>`<div class="kat">
    <div class="kat-ust"><input class="g" data-k="${ki}" data-f="kad" value="${esc(k.ad)}" placeholder="Kategori adı" maxlength="30"><button class="sil" data-sil-k="${ki}" title="Kategoriyi sil" aria-label="Kategoriyi sil">×</button></div>
    ${k.u.map((u,ui)=>`<div class="ur"><input class="g" data-k="${ki}" data-u="${ui}" data-f="ad" value="${esc(u.ad)}" placeholder="Ürün adı" maxlength="40"><input class="g" data-k="${ki}" data-u="${ui}" data-f="f" value="${esc(u.f)}" placeholder="Fiyat" inputmode="decimal" maxlength="12"><button class="foto" type="button" data-tsac="1" title="Fotoğraf ekle" aria-label="Fotoğraf ekle">📷</button><button class="sil" data-sil-k="${ki}" data-sil-u="${ui}" title="Ürünü sil" aria-label="Ürünü sil">×</button>
      <input class="g d" data-k="${ki}" data-u="${ui}" data-f="d" value="${esc(u.d)}" placeholder="Kısa açıklama (isteğe bağlı)" maxlength="80"></div>`).join('')}
    <div class="dugmeler"><button class="btn" data-ekle="${ki}">+ Ürün</button><button class="btn" data-toplu="${ki}">Toplu ekle</button></div>
    <div class="toplu" id="toplu${ki}"><small>Her satıra bir ürün: <b>Ürün adı fiyat</b> ya da <b>Ürün adı; fiyat; açıklama</b></small><textarea class="g" rows="4" placeholder="Latte 130&#10;Filtre Kahve 110&#10;Cheesecake; 190; Frambuaz soslu"></textarea><div class="dugmeler"><button class="btn b" data-topluekle="${ki}">Listeye ekle</button></div></div>
  </div>`).join('');
}
$('#katlar').addEventListener('input',e=>{const t=e.target;if(!t.dataset.f)return;const k=m.k[+t.dataset.k];if(t.dataset.f==='kad')k.ad=t.value;else k.u[+t.dataset.u][t.dataset.f]=t.value;degisti()});
$('#katlar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.silK!=null){if(d.silU!=null)m.k[+d.silK].u.splice(+d.silU,1);else m.k.splice(+d.silK,1);cizKat();degisti()}
  else if(d.ekle!=null){m.k[+d.ekle].u.push({ad:'',f:'',d:''});cizKat();const ins=document.querySelectorAll(`[data-k="${d.ekle}"][data-f="ad"]`);ins[ins.length-1].focus();degisti()}
  else if(d.toplu!=null){$('#toplu'+d.toplu).classList.toggle('acik')}
  else if(d.topluekle!=null){const ki=+d.topluekle,ta=$('#toplu'+ki+' textarea');let n=0;
    ta.value.split('\n').map(s=>s.trim()).filter(Boolean).forEach(s=>{let ad,f='',ds='';
      if(s.includes(';')||s.includes('\t')){[ad,f,ds]=s.split(/;|\t/).map(x=>(x||'').trim())}
      else{const r=s.match(/^(.*?)[\s\-–:]+(\d+(?:[.,]\d{1,2})?)\s*(?:₺|tl)?\s*$/i);if(r){ad=r[1];f=r[2]}else ad=s}
      if(ad){m.k[ki].u.push({ad:ad.slice(0,40),f:(f||'').slice(0,12),d:(ds||'').slice(0,80)});n++}});
    m.k[ki].u=m.k[ki].u.filter(u=>u.ad||u.f);cizKat();degisti();tost(n+' ürün eklendi')}
});
$('#katEkle').onclick=()=>{m.k.push({ad:'',u:[{ad:'',f:'',d:''}]});cizKat();const ins=document.querySelectorAll('[data-f="kad"]');ins[ins.length-1].focus();degisti()};
$('#temizle').onclick=()=>{m={a:m.a===ORNEK.a?'':m.a,s:m.s===ORNEK.s?'':m.s,w:'',i:'',c:m.c,k:[{ad:'',u:[{ad:'',f:'',d:''}]}]};['fa','fs','fw','fi'].forEach((id,j)=>$('#'+id).value=m['aswi'[j]]||'');cizKat();degisti();$('#fa').focus()};

// --- çıktı
let link='',qr=null;
function degisti(){kaydet();clearTimeout(degisti.t);degisti.t=setTimeout(guncelle,250)}
async function guncelle(){
  const kod=await TSMenu.kodla(m);link=TSMenu.URL+kod;qr=TSQR.encode(link,1,40);
  $('#onizle').src='../m/index.html#'+kod;$('#linkAc').href=link;
  const y=$('#yog'),a=$('#yogAcik');
  if(!qr){$('#qrKutu').innerHTML='<p style="padding:14px;font-size:12.5px;color:#c23f1f;text-align:center">Menü bir QR koda sığmayacak kadar uzun.</p>';y.className='yog kotu';y.textContent='Çok uzun';a.textContent='Açıklamaları kısaltın ya da menüyü TabServe’e taşıyın; orada ürün sayısı sınırı yok.';return}
  $('#qrKutu').innerHTML=TSQR.svg(qr,{border:2});$('#qrMini').innerHTML=TSQR.svg(qr,{border:1});
  if(qr.version<=15){y.className='yog iyi';y.textContent='Rahat okunur';a.textContent='QR kodu kartta en az 3 cm basmanız yeterli.'}
  else if(qr.version<=25){y.className='yog orta';y.textContent='Orta yoğunluk';a.textContent='QR kodu en az 4,5 cm basın. Açıklamaları kısaltırsanız kod sadeleşir.'}
  else{y.className='yog kotu';y.textContent='Yoğun';a.textContent='QR kodu en az 6 cm basın ya da açıklamaları kısaltın. Uzun menüler için TabServe’de sınır yok.'}
}
const dosyaAdi=()=>(m.a||'menu').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'menu';
function indir(blob,ad){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=ad;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
$('#qrIndir').onclick=()=>{if(!qr)return;const px=Math.floor(1200/(qr.size+8)),n=(qr.size+8)*px,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);TSQR.draw(x,qr,4*px,4*px,px,'#000');c.toBlob(b=>indir(b,dosyaAdi()+'-qr.png'))};
function sigdir(x,t,maxW,boy,font){let s=boy;do{x.font=`${font} ${s}px ${font.includes('700')?'Oswald':'Inter'}, sans-serif`;s-=4}while(x.measureText(t).width>maxW&&s>30);return s}
$('#kartIndir').onclick=async()=>{if(!qr)return;
  try{await Promise.all([document.fonts.load('700 100px Oswald'),document.fonts.load('500 40px Inter'),document.fonts.load('700 40px Inter')])}catch(e){}
  const W=1240,H=1748,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),r=TSMenu.RENK[m.c][1];
  x.fillStyle=r;x.fillRect(0,0,W,H);
  const rr=(X,Y,w,h,R)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+w,Y,X+w,Y+h,R);x.arcTo(X+w,Y+h,X,Y+h,R);x.arcTo(X,Y+h,X,Y,R);x.arcTo(X,Y,X+w,Y,R);x.closePath()};
  x.fillStyle='#fff';rr(70,70,W-140,H-140,48);x.fill();
  x.textAlign='center';x.fillStyle='#17191c';const ad=(m.a||'Menü').toLocaleUpperCase('tr');sigdir(x,ad,W-260,120,'700');x.fillText(ad,W/2,270);
  x.fillStyle=r;x.font='700 34px Inter, sans-serif';x.letterSpacing='12px';x.fillText('DİJİTAL MENÜ',W/2+6,345);x.letterSpacing='0px';
  const q=820,px=Math.floor(q/qr.size),qs=px*qr.size,qx=(W-qs)/2,qy=420;
  TSQR.draw(x,qr,qx,qy,px,'#111');
  x.fillStyle='#17191c';x.font='700 46px Inter, sans-serif';x.fillText('Kameranızla okutun, menü açılsın',W/2,qy+qs+110);
  let yy=qy+qs+180;x.fillStyle='#555';x.font='500 32px Inter, sans-serif';
  if(m.w){x.fillText('Wi-Fi şifresi: '+m.w,W/2,yy);yy+=56}
  if(m.i){x.fillText('Instagram: @'+String(m.i).replace(/^@/,''),W/2,yy)}
  x.fillStyle='#888';x.font='500 25px Inter, sans-serif';x.fillText('QR kodu okutamayan misafirlerimiz menüyü personelimizden isteyebilir.',W/2,H-175);
  x.fillStyle='#aaa';x.font='500 23px Inter, sans-serif';x.fillText('tabserve.com.tr ile ücretsiz oluşturuldu',W/2,H-125);
  c.toBlob(b=>indir(b,dosyaAdi()+'-masa-karti.png'))};
$('#kartIndir2').onclick=()=>$('#kartIndir').click();
$('#linkKopyala').onclick=async()=>{try{await navigator.clipboard.writeText(link);tost('Link kopyalandı')}catch(e){prompt('Linki kopyalayın:',link)}};
$('#jsonIndir').onclick=()=>{indir(new Blob([JSON.stringify(TSMenu.tabserveJson(m),null,1)],{type:'application/json'}),dosyaAdi()+'-tabserve-menu.json');tost('Dosya indirildi: TabServe panelinde Menü yükle ile içe aktarın')};

function modalAc(){$('#tsModal').classList.add('acik');document.body.style.overflow='hidden';try{window.gtag&&gtag('event','qr_foto_tabserve')}catch(e){}}
function modalKapat(){$('#tsModal').classList.remove('acik');document.body.style.overflow=''}
document.addEventListener('click',e=>{if(e.target.closest('[data-tsac]')){e.preventDefault();modalAc()}else if(e.target.closest('[data-tskapat]')||e.target.id==='tsModal')modalKapat();else if(e.target.closest('[data-tsjson]'))$('#jsonIndir').click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modalKapat()});
renkler();cizKat();guncelle();
})();
