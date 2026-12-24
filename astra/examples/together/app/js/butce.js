(()=>{
const {BUGUN,KALEM,r2,top,say,tl,ay,gun,ayAd,sonGun,oncekiAy,tarih,gunAd,fark,yakin}=H;
const AN='yastikalti-v1',BEN='yastikalti-ben',BU=ay(BUGUN),BG=gun(BUGUN);
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const kac=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kopya=o=>JSON.parse(JSON.stringify(o));
const kimlik=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const kucuk=s=>s.toLocaleLowerCase('tr');

// ---- Kayıt
let V;
const oku=()=>{let ham;try{ham=localStorage.getItem(AN);if(ham){const v=JSON.parse(ham);if(v&&Array.isArray(v.kayitlar)&&Array.isArray(v.odemeler)&&v.plan)return v}}catch(e){}
 if(ham)try{localStorage.setItem(AN+'-bozuk',ham)}catch(e){}
 return kopya(ORNEK)};
const yaz=()=>{try{localStorage.setItem(AN,JSON.stringify(V));return true}catch(e){haber('Tarayıcı kaydetmeye izin vermedi. Bu değişiklik sayfa kapanınca kaybolur.');return false}};
V=oku();
let ben='n';try{ben=localStorage.getItem(BEN)||'n'}catch(e){}
const E={ay:BU,kiyas:oncekiAy(BU),tam:false,kiy:false,hep:false,gunluk:null,f:{ay:BU,k:'',kim:'',ara:''},yeni:null,odendi:new Set()};
const gor=()=>({'#nereye':'nereye','#odemeler':'odeme','#harcamalar':'liste'}[location.hash]||'ay');

// Bir değişiklik: sakla, çiz, haber ver, geri alınabilsin
function degis(is,mesaj){const once=kopya(V);is(V);const ok=yaz();ciz();if(mesaj&&ok)haber(mesaj,()=>{V=once;E.yeni=null;yaz();ciz()})}
let hz;function haber(m,geri){const h=$('#haber');clearTimeout(hz);h.innerHTML=`<div><span>${kac(m)}</span>${geri?'<button type="button" class="geri">Geri al</button>':''}</div>`;h.className='acik';
 if(geri)$('.geri',h).onclick=()=>{geri();haber('Geri alındı.')};hz=setTimeout(()=>h.className='',geri?7000:4500)}

// Faturanın simgesi adından bulunur: su damla, gaz alev; tanınmayan şimşek kalır.
const faturaIk=ad=>{ad=kucuk(ad);return/^su( |$)/.test(ad)?'su':/gaz/.test(ad)?'gaz':/internet/.test(ad)?'net':/telefon/.test(ad)?'tel':'fatura'};
const kareIk=(k,ad='')=>`<span class="kare ${k=='gelir'?'yesil':KALEM[k].renk}">${ikon(k=='fatura'?faturaIk(ad):k)}</span>`;
const basHarf=k=>`<span class="harf ${k}" title="${kac(V.kisiler[k])}"><span aria-hidden="true">${kac((V.kisiler[k]||'?')[0].toLocaleUpperCase('tr'))}</span><span class="gizli">${kac(V.kisiler[k])}</span></span>`;
const veriliAylar=()=>{const s=new Set(H.gider(V).map(h=>ay(h.t)));s.add(BU);return[...s].filter(m=>m<=BU).sort().slice(-6)};
const eks=x=>(x?'−':'')+tl(x);
const isaretli=x=>(x>0?'+':'')+say(x);

// ---- Parçalar
// Gider ve ödeme sorulmadan ay sonu söylenmez. "Yok" cevabı yalnız o ay için geçerlidir.
const eksikler=()=>{if(V.ornek)return[];const y=V.yok||{};return[
 {k:'odeme',s:'Bu ay ne ödenecek?',n:'Kira, kredi, faturalar',is:'odeme-ekle',d:'Ödeme ekle',v:y.odeme==BU||V.odemeler.some(o=>!o.silindi)},
 {k:'harcama',s:'Bugüne kadar ne harcadınız?',n:'Market, ulaşım, dışarıda yemek',is:'ekle',d:'Harcama ekle',v:y.harcama==BU||H.ayda(H.gider(V),BU).some(h=>!h.odeme)}].filter(x=>!x.v)};
function cevap(){const T=H.tahmin(V),d=H.durum(T.sonuc,T.gelen),not=V.ornek?`<p class="ornekn"><span>Uydurma bir örnek ev.</span> <button class="bag" data-is="basla">Kendi evinizi kurun</button></p>`:'';
 const ust=`<header class="yanust"><a class="marka" href="index.html" aria-label="Yastıkaltı ana sayfa">${ikon.marka(38)}<b>Yastıkaltı</b></a>${evDugme()}</header>${/ay|nereye/.test(gor())?`<h1 class="gizli">${ayAd(BU)}</h1>`:''}`;
 if(!T.gelen&&!T.cikan)return`<section class="yan bos" aria-labelledby="cb">${ust}<div class="cevap"><h2 class="buyuk" id="cb">Önce gelen para</h2><p class="et">Bu ay eve ne girdiğini yazın, ay sonunu ondan hesaplayalım.</p><button class="dugme" data-is="gelir-ekle">${ikon('arti')}Gelir ekle</button></div></section>`;
 const ek=T.gelen?eksikler():[],m=say(ek.length?T.gelen:Math.abs(T.sonuc));
 if(ek.length)return`<section class="yan soran" aria-labelledby="cb">${ust}<div class="cevap"><h2 class="et" id="cb">Bu ay gelen</h2><p class="buyuk s" id="sonuc" style="--hane:${m.length}">${m} <i>TL</i></p><p class="hal">Ay sonunu söylemek için ${ek.length} cevap daha lazım</p><ul class="soru">${ek.map(x=>`<li><p><b>${x.s}</b><small>${x.n}</small></p><button class="dugme" data-is="${x.is}">${ikon('arti')}${x.d}</button><button class="bag" data-yok="${x.k}" aria-label="${x.s} Yok">Yok</button></li>`).join('')}</ul></div></section>`;
 const ayr=[T.bek&&`${T.bekleyen.length} ödeme için <span class="s">${tl(T.bek)}</span>`,T.gundelik&&`son ${T.kalanGun} gün için <span class="s">${tl(T.gundelik)}</span>`].filter(Boolean);
 return`<section class="yan ${d.k}" aria-labelledby="cb">${ust}<div class="cevap"><h2 class="et" id="cb">${T.sonuc<0?'Ay sonunda eksik':'Ay sonunda kalması beklenen'}</h2>
 <p class="buyuk s" id="sonuc" style="--hane:${m.length}">${m} <i>TL</i></p>
 <p class="hal">${d.k=='eksi'?ikon('uyari',24):''}${d.ad}</p>${ayr.length?`<p class="ayrilan">${ayr.join(', ')} ayrıldı.</p>`:''}<p class="nasil">Bu bir tahmin. <button class="bag" data-is="hesap">Nasıl hesaplandı?</button></p></div>${not}</section>`}
const evDugme=()=>`<button class="evd" data-is="ev"><span class="gizli">Ev ayarları, ${kac(V.ev)}: </span>${basHarf('n')}${basHarf('s')}</button>`;

// Cevabın altındaki hesap: ekranda değil, bir dokunuş ötede
function hesapPen(){const T=H.tahmin(V),g=E.gunluk??T.ort,D=H.tahmin(V,g),en=Math.max(2500,Math.ceil(T.ort*2/100)*100,Math.ceil(g/100)*100);
 ac(`${pbas('Nasıl hesaplandı?',`Ayın bitmesine ${T.kalanGun} gün var`)}<div class="ic"><ul class="hesap">
 <li><button data-is="gelenler">Gelen</button><span class="s">${tl(T.gelen)}</span></li>
 <li><button data-git="#harcamalar">Harcanan</button><span class="s">${eks(T.cikan)}</span></li>
 <li><button data-git="#odemeler">Ödenecek<small>${T.bekleyen.length} ödeme</small></button><span class="s">${eks(T.bek)}</span></li>
 <li><span>Gündelik<small>${T.kalanGun} gün × ${tl(T.ort)}</small></span><span class="s">${eks(T.gundelik)}</span></li>
 <li class="son"><span>${T.sonuc<0?'Eksik':'Kalan'}</span><span class="s ${T.sonuc<0?'eksi':''}">${tl(Math.abs(T.sonuc))}</span></li></ul>
 <p class="not">${T.gunSayi?`Gündelik, 1–${T.ortGun} ${ayAd(BU)} arası market, ulaşım ve dışarıda ortalaması. Giyim, sağlık gibi seyrek harcamalar tahminde yok.`:'Bu ay gündelik harcama girilmemiş; tahmin yalnız yazdıklarınıza dayanıyor.'}</p>
 <div class="dene"><label for="gunluk">Günde <b class="s" id="dg">${tl(g)}</b> harcarsak</label><output class="s ${D.sonuc<0?'eksi':''}" id="ds" for="gunluk">${D.sonuc<0?tl(-D.sonuc)+' eksik':tl(D.sonuc)+' kalır'}</output>
 <input type="range" id="gunluk" min="0" max="${en}" step="10" value="${g}" style="--dol:${g/en*100}%"><p class="not" id="sinir">${T.sinir>0?`Günde en çok <b class="s">${tl(T.sinir)}</b> harcarsanız ay sonu çıkar.`:'Kalan ödemeler elinizdeki paradan fazla. Gündelik harcamaya yer kalmadı.'}</p></div></div>`,'hesapp');$('#pb').focus()}

// Yalnız telefonda: kalem listesi orada başka bölümde durur
function uyari(){return H.asim(V).slice(0,2).map(a=>`<button class="uyari" data-kalem="${a.k}">${kareIk(a.k)}<span class="ad"><b>${KALEM[a.k].ad}</b><small>Planı <span class="s">${tl(a.fazla)}</span> aştı</small></span><em>Çözelim</em></button>`).join('')}

function kalemDurum(k,s){const p=V.plan[k]||0,bek=top(V.odemeler.filter(o=>!o.harcama&&!o.silindi&&ay(o.vade)<=BU&&o.k==k));
 if(!p)return{ad:'Plan yok',c:''};if(s>p)return{ad:`Planı ${tl(r2(s-p))} aştı`,c:'as'};if(r2(s+bek)>p)return{ad:`Ödemelerle planı ${tl(r2(s+bek-p))} aşar`,c:'as'};
 if(bek)return{ad:`${tl(bek)} daha ödenecek`,c:''};if(s==p)return{ad:'Plan tamam',c:''};return{ad:`${tl(r2(p-s))} yer var`,c:'',yer:r2(p-s)}}

const nbas=(b,sag)=>`<header class="pbas"><h2 id="nb">${b}</h2>${sag}</header>`;
function nereye(){return E.kiy?kiyas():sakin()}
// Sakin hâl: bu ay, en büyükten küçüğe. Söz yalnız bir şey ters gittiğinde.
function sakin(){const A=H.kalemTop(V,BU),ks=Object.keys(KALEM).filter(k=>A[k]).sort((a,b)=>A[b]-A[a]),D=Object.fromEntries(ks.map(k=>[k,kalemDurum(k,A[k])]));
 const yk=V.kayitlar.find(h=>h.id==E.yeni)?.k,cok=ks.length>8,on=ks.filter((k,i)=>!cok||i<6||D[k].c),ar=ks.filter(k=>!on.includes(k)),art=r2(ar.reduce((x,k)=>x+A[k],0)),enb=Math.max(1,...ks.map(k=>A[k]),art);
 const sat=k=>`<li class="${k==yk?'yeni':''}"><button data-kalem="${k}" class="${D[k].c}">${kareIk(k)}<span class="ad"><b>${KALEM[k].ad}</b>${D[k].c?`<small>${D[k].ad}<em>Çözelim</em></small>`:''}</span><span class="cb" aria-hidden="true"><i style="width:${A[k]/enb*100}%">${A[k]>V.plan[k]&&V.plan[k]?`<u style="width:${(A[k]-V.plan[k])/A[k]*100}%"></u>`:''}</i></span><span class="s tu">${say(A[k])}</span></button></li>`;
 return`<section class="nereye" aria-labelledby="nb">${nbas('Para nereye gitti?',veriliAylar().length>1?`<button class="dugme" data-is="kiyasla">${ikon('cubuk')}Kıyasla</button>`:'')}
 ${ks.length?`<div class="panel tablo"><ul>${on.map(sat).join('')}${ar.length?(E.hep?ar.map(sat).join(''):'')+`<li class="${!E.hep&&ar.includes(yk)?'yeni':''}"><button class="diger" data-is="diger" aria-expanded="${E.hep}"><span class="kare bosk">${ikon('liste')}</span><span class="ad"><b>${E.hep?'Daha az göster':`Diğer ${ar.length} kalem`}</b></span>${E.hep?'':`<span class="cb" aria-hidden="true"><i style="width:${art/enb*100}%"></i></span><span class="s tu">${say(art)}</span>`}</button></li>`:''}</ul>
 <p class="topl"><span>${ayAd(BU)} toplamı</span><b class="s">${tl(top(Object.values(A).map(tutar=>({tutar}))))}</b></p></div>`:`<div class="panel bosluk"><p>Bu ay harcama yok.</p><button class="dugme" data-is="ekle">${ikon('arti')}İlk harcamayı ekle</button></div>`}</section>`}

const biten=()=>veriliAylar().filter(m=>m<BU),kiyasAylari=()=>E.tam?biten():veriliAylar();
function kiyas(){const L=kiyasAylari(),m=E.ay,c=L.includes(E.kiyas)&&E.kiyas!=m?E.kiyas:null,g=E.tam?31:BG;
 const tum=L.map(x=>({m:x,t:top(H.ayda(H.gider(V),x)),g:top(H.ayda(H.gider(V),x,BG))})),ust=Math.max(1,...tum.map(x=>E.tam?x.t:x.g));
 const A=H.kalemTop(V,m,g),B=c?H.kalemTop(V,c,g):{},ks=Object.keys(KALEM).filter(k=>A[k]||B[k]||(m==BU&&V.plan[k])).sort((a,b)=>A[b]-A[a]);
 const enb=Math.max(1,...ks.flatMap(k=>[A[k],B[k]||0])),ta=r2(ks.reduce((x,k)=>x+A[k],0)),tb=c?r2(ks.reduce((x,k)=>x+B[k],0)):0;
 const ara=E.tam?'':`1–${BG} `;
 return`<section class="nereye kiyasli" aria-labelledby="nb">${nbas('Para nereye gitti?',`<div class="sec" role="group" aria-label="Hangi günler"><button aria-pressed="${!E.tam}" data-is="kismi">1–${BG} arası</button>${biten().length>1?`<button aria-pressed="${E.tam}" data-is="tam">Biten aylar</button>`:''}</div><button class="dugme" data-is="kiyasla" aria-label="Kapat: kıyas">${ikon('kapat')}Kapat</button>`)}
 <div class="panel">
 <div class="aylar" role="group" aria-label="Ay seçin">${tum.map(x=>{const v=E.tam?x.t:x.g;return`<button data-ay="${x.m}" aria-pressed="${x.m==m}" class="${x.m==c?'kiy':''}"><span class="s">${say(v)}</span><span class="kap"><i style="height:${v/ust*100}%"></i></span><b>${ayAd(x.m)}</b></button>`}).join('')}</div>
 ${ks.length?`<div class="tablo iki"><div class="bas"><span>Kalem</span><span></span><span class="sag">${ara}${ayAd(m)}</span><span class="sag kiyasay">${L.length>1?`<label class="gizli" for="kiyas">Kıyaslanan ay</label><select id="kiyas">${L.filter(x=>x!=m).map(x=>`<option value="${x}" ${x==c?'selected':''}>${ara}${ayAd(x)}</option>`).join('')}</select>`:''}</span><span class="sag">Fark</span></div>
 <ul>${ks.map(k=>{const d=m==BU?kalemDurum(k,H.kalemTop(V,BU)[k]):null,f=c?r2(A[k]-B[k]):null,asim=d&&d.c&&m==BU?Math.max(0,A[k]-V.plan[k]):0;
  return`<li><button data-kalem="${k}" class="${d?.c||''}">${kareIk(k)}<span class="ad"><b>${KALEM[k].ad}</b>${d?`<small>${d.ad}</small>`:''}</span>
  <span class="cb" aria-hidden="true"><i style="width:${A[k]/enb*100}%">${asim?`<u style="width:${asim/A[k]*100}%"></u>`:''}</i>${c?`<i class="k" style="width:${B[k]/enb*100}%"></i>`:''}</span>
  <span class="s tu">${say(A[k])}</span><span class="s tk">${c?`<span class="mob">${ayAd(c)} </span>${say(B[k])}`:''}</span><span class="s fa">${f==null?'':f==0?'aynı':isaretli(f)}</span></button></li>`}).join('')}</ul>
 <div class="topl"><span>Toplam</span><span></span><span class="s tu">${tl(ta)}</span><span class="s tk">${c?`<span class="mob">${ayAd(c)} </span>${tl(tb)}`:''}</span><span class="s fa">${c?(ta==tb?'aynı':isaretli(r2(ta-tb))):''}</span></div></div>`:`<div class="bosluk"><p>Bu ay harcama yok.</p></div>`}</div></section>`}

const odSira=o=>{const f=fark(o.vade,BUGUN);return f<0?{y:`${-f} gün gecikti`,c:'gec'}:f==0?{y:'Bugün',c:'bugun'}:f==1?{y:'Yarın, '+gunAd(o.vade),c:''}:{y:tarih(o.vade)+' '+gunAd(o.vade),c:''}};
function odSatir(o){const od=o.harcama,h=od&&V.kayitlar.find(x=>x.id==o.harcama),s=odSira(o);
 return`<li class="${od?'odendi':s.c}"><button class="gv" data-odeme="${o.id}">${kareIk(o.k,o.ad)}<span class="ad"><b>${kac(o.ad)}</b><small>${od?'Ödendi, '+kucuk(yakin(h?.t||o.vade)):s.y}</small></span><span class="s tu">${tl(h?h.tutar:o.tutar)}</span></button><button class="isle" data-${od?'odemedi':'ode'}="${o.id}" aria-label="${kac(o.ad)}: ${od?'ödenmedi yap':'ödedim, kaydet'}"><span>${od?'Geri al':'Ödedim'}</span></button></li>`}
function odemeler(){const L=V.odemeler.filter(o=>!o.silindi).sort((a,b)=>a.vade<b.vade?-1:1),sn=ay(BUGUN);
 const bu=L.filter(o=>ay(o.vade)<=sn&&(!o.harcama||E.odendi.has(o.id))),ode=L.filter(o=>o.harcama&&!E.odendi.has(o.id)&&ay(o.vade)==sn),son=L.filter(o=>ay(o.vade)>sn);
 const bek=bu.filter(o=>!o.harcama),n=bek.length;
 return`<section class="odemeler" aria-labelledby="ob"><header class="pbas"><h1 id="ob">Ödemeler</h1><button class="dugme" data-is="odeme-ekle">${ikon('arti')}Ödeme ekle</button></header>
 <div class="panel">${bu.length?`<ul class="satirlar">${bu.map(odSatir).join('')}</ul>`:`<p class="bosluk">${L.length?'Bu ayın bütün ödemeleri tamam.':'Kira, fatura, kurs: düzenli ödemeleri ekleyin, ay sonundan şimdiden düşülsün.'}</p>`}
 ${n?`<p class="ozet"><span>Bu ay ${n} ödeme kaldı</span><b class="s">${tl(top(bek))}</b></p>`:''}
 ${son.length?`<details ${E.ocak?'open':''} data-d="ocak"><summary><span>${ayAd(son[0].vade)} başı, ${son.length} ödeme</span><b class="s">${tl(top(son))}</b></summary><p class="not">${ayAd(BU)} hesabına girmez.</p><ul class="satirlar">${son.map(odSatir).join('')}</ul></details>`:''}${ode.length?`<details ${E.odenen?'open':''} data-d="odenen"><summary><span>Ödenenler, ${ode.length}</span><b class="s">${tl(top(ode.map(o=>V.kayitlar.find(h=>h.id==o.harcama)||o)))}</b></summary><ul class="satirlar">${ode.map(odSatir).join('')}</ul></details>`:''}</div></section>`}
// İlk ekranda yalnız geciken ve bugünkü ödeme; hiçbiri yoksa sıradaki tek ödeme.
// Az önce ödenen satır yerinde kalır: parmağın altına başka bir ödeme kaymaz, "Geri al" oradadır.
function siradaki(){const L=V.odemeler.filter(o=>!o.silindi&&ay(o.vade)<=BU).sort((a,b)=>a.vade<b.vade?-1:1),bek=L.filter(o=>!o.harcama),ac=bek.filter(o=>o.vade<=BUGUN);
 const g=new Set([...L.filter(o=>o.harcama&&E.odendi.has(o.id)),...ac.slice(0,3)]);if(!g.size&&bek[0])g.add(bek[0]);
 const S=L.filter(o=>g.has(o));if(!S.length&&!V.odemeler.some(o=>!o.silindi))return`<section class="siradaki" aria-labelledby="ob"><header><h2 id="ob">Sıradaki ödemeler</h2></header><div class="panel bosluk"><p>Kira ve faturaları ekleyin, ay sonundan şimdiden düşülsün.</p><button class="dugme" data-is="odeme-ekle">${ikon('arti')}Ödeme ekle</button></div></section>`;if(!S.length)return'';
 return`<section class="siradaki" aria-labelledby="ob"><header><h2 id="ob">${ac.length?'Bekleyen ödemeler':'Sıradaki ödeme'}</h2>${bek.length?`<button class="bag" data-git="#odemeler">${bek.length} ödeme kaldı</button>`:''}</header><div class="panel"><ul class="satirlar">${S.map(odSatir).join('')}</ul></div></section>`}

const hSatir=(h,g)=>`<li class="${E.yeni==h.id?'yeni':''}"><button class="gv" data-kayit="${h.id}">${kareIk(h.k,h.ad)}<span class="ad"><b>${kac(h.ad||(h.k=='gelir'?'Gelir':KALEM[h.k].ad))}</b><small>${g?yakin(h.t)+', ':''}${h.k=='gelir'?'Gelir':KALEM[h.k].ad}</small></span>${basHarf(h.kim)}<span class="s tu ${h.k=='gelir'?'arti':''}">${h.k=='gelir'?'+':''}${tl(h.tutar)}</span></button></li>`;
const sirala=L=>L.slice().sort((a,b)=>a.t!=b.t?(a.t<b.t?1:-1):(b.d||0)-(a.d||0));

function suz(){const f=E.f,a=kucuk(f.ara.trim());return sirala(V.kayitlar.filter(h=>!h.silindi&&(!f.ay||ay(h.t)==f.ay)&&(!f.k||h.k==f.k)&&(!f.kim||h.kim==f.kim)&&(!a||kucuk(h.ad+' '+(KALEM[h.k]?.ad||'gelir')+' '+say(h.tutar)+' '+h.tutar).includes(a))))}
function listeIc(){const L=suz(),gd=L.filter(h=>h.k!='gelir'),gl=L.filter(h=>h.k=='gelir');const G={};for(const h of L)(G[h.t]??=[]).push(h);
 return`<p class="ozet"><span>${gd.length} harcama${gl.length?`, ${gl.length} gelir`:''}</span><b class="s">${tl(top(gd))}</b></p>${L.length?Object.entries(G).map(([t,x])=>{const g=x.filter(h=>h.k!='gelir');return`<div class="gun"><h2><span>${fark(t,BUGUN)>=-1?yakin(t)+', ':''}${tarih(t)} ${gunAd(t)}</span>${g.length>1?`<span class="s">${tl(top(g))}</span>`:''}</h2><ul class="satirlar">${x.map(h=>hSatir(h)).join('')}</ul></div>`}).join(''):`<div class="bosluk"><p>Buna uyan kayıt yok.</p><button class="dugme" data-is="suz-temizle">Süzgeci temizle</button></div>`}`}
function liste(){const f=E.f,L=veriliAylar().reverse();
 const sec=(ad,v,o)=>`<select data-f="${ad}" aria-label="${v}">${o}</select>`;
 return`<section class="tumu" aria-labelledby="lb"><header class="pbas"><h1 id="lb">Harcamalar</h1></header><div class="suzgec"><div class="ara">${ikon('ara',18)}<input id="ara" type="search" placeholder="Yer, kalem ya da tutar" aria-label="Harcamalarda ara" value="${kac(f.ara)}"></div>
 ${sec('ay','Ay',L.map(m=>`<option value="${m}" ${f.ay==m?'selected':''}>${ayAd(m)}</option>`).join(''))}${sec('k','Kalem',`<option value="">Her kalem</option>`+Object.keys(KALEM).map(k=>`<option value="${k}" ${f.k==k?'selected':''}>${KALEM[k].ad}</option>`).join('')+`<option value="gelir" ${f.k=='gelir'?'selected':''}>Gelir</option>`)}${sec('kim','Kim',`<option value="">İkisi de</option>`+['n','s'].map(k=>`<option value="${k}" ${f.kim==k?'selected':''}>${kac(V.kisiler[k])}</option>`).join(''))}</div><div class="panel" id="listeic">${listeIc()}</div></section>`}

const imzaOf=e=>e&&$('#kok').contains(e)?(e.id?'#'+e.id:[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${a.value}"]`).join('')):'';
const odakla=i=>{if(i)try{$$('#kok '+i).find(e=>e.offsetParent)?.focus({preventScroll:true})}catch(e){}};
// Günü gelen ödeme varsa önce o görünür; o oturumda ödenen satır yerinden oynamaz.
const vadeli=()=>!E.kiy&&V.odemeler.some(o=>!o.silindi&&o.vade<=BUGUN&&(!o.harcama||E.odendi.has(o.id)));
const para=()=>`${nereye()}<div class="uyarilar">${uyari()}</div>`;
function ciz(){const g=gor(),imza=imzaOf(document.activeElement),y=scrollY;
 const alt=(h,ad,ik,k)=>`<a href="${h}" ${g==k?'aria-current="page"':''}>${ikon(ik,24)}<span>${ad}</span></a>`,ust=(h,ad,s)=>`<a href="${h}" ${s?'aria-current="page"':''}>${ad}</a>`;
 document.body.dataset.gor=g;
 $('#kok').innerHTML=`<div class="bolu">${cevap()}<div class="sagk"><header class="tepe"><nav class="ustnav" aria-label="Bölümler">${ust('#ay','Bu ay',g=='ay'||g=='nereye')}${ust('#odemeler','Ödemeler',g=='odeme')}${ust('#harcamalar','Harcamalar',g=='liste')}</nav>
 <p class="tgun">${tarih(BUGUN)} ${gunAd(BUGUN)}</p>${evDugme()}<button class="dugme dolu ekle" data-is="ekle">${ikon('arti')}Harcama ekle</button></header>
 <main>${g=='liste'?liste():g=='odeme'?odemeler():vadeli()?siradaki()+para():para()+siradaki()}</main></div></div>
 <nav class="altnav" aria-label="Bölümler">${alt('#ay','Bu ay','ev','ay')}${alt('#nereye','Nereye gitti','cubuk','nereye')}<button data-is="ekle"><span>${ikon('arti',28)}</span>Ekle</button>${alt('#odemeler','Ödemeler','takvim','odeme')}${alt('#harcamalar','Harcamalar','liste','liste')}</nav>`;
 document.title=({ay:ayAd(BU),nereye:'Nereye gitti',odeme:'Ödemeler',liste:'Harcamalar'})[g]+' · Yastıkaltı';
 odakla(imza);scrollTo(0,y)}

// ---- Pencere (telefonda alttan gelen sayfa)
const pen=$('#pencere');let donus=null,donusI='';
function ac(ic,sinif=''){pen.className=sinif;pen.innerHTML=ic;if(!pen.open){donus=document.activeElement;donusI=imzaOf(donus);history.pushState({pen:1},'');pen.showModal()}pen.scrollTop=0;olc()}
function kapat(){if(!pen.open)return;if(history.state?.pen)history.back();else pen.close()}
addEventListener('popstate',()=>{if(pen.open)pen.close()});
pen.addEventListener('cancel',e=>{e.preventDefault();kapat()});pen.addEventListener('click',e=>{if(e.target==pen)kapat()});
pen.addEventListener('close',()=>{if(donus?.isConnected)donus.focus();else odakla(donusI);donus=null});
const olc=()=>{const v=visualViewport;if(v){pen.style.setProperty('--alt',Math.max(0,innerHeight-v.height-v.offsetTop)+'px');pen.style.setProperty('--boy',v.height+'px')}};visualViewport?.addEventListener('resize',olc);
const pbas=(b,alt='')=>`<div class="pb"><div><h2 id="pb" tabindex="-1">${b}</h2>${alt?`<p>${alt}</p>`:''}</div><button type="button" class="x" data-kapat aria-label="Kapat">${ikon('kapat',22)}</button></div>`;

// Nokta da virgül de kuruş ayracı olabilir: son ayraçtan sonra bir ya da iki rakam varsa kuruştur, üç rakam varsa binliktir.
const coz=s=>{const m=/^(\d[\d.,]*?)(?:[.,](\d{1,2}))?$/.exec(String(s).replace(/\s|TL/g,''));return m?r2(+(m[1].replace(/[.,]/g,'')+'.'+(m[2]||0))):NaN};
const bicim=s=>{s=s.replace(/[^\d,]/g,'');let [a,...b]=s.split(',');a=a.replace(/^0+(?=\d)/,'').slice(0,8).replace(/\B(?=(\d{3})+$)/g,'.');return b.length?(a||'0')+','+b.join('').slice(0,2):a};

// Harcama, gelir ve ödeme için tek form
function form(tur,x){const yeni=!x,h=x||{t:BUGUN,k:tur=='gelir'?'gelir':tur=='odeme'?'fatura':'market',ad:'',tutar:'',kim:ben,vade:BUGUN};const F={k:h.k,kim:h.kim,t:h.t||h.vade};const dun=new Date(BUGUN+'T12:00');dun.setDate(dun.getDate()-1);const DUN=dun.toISOString().slice(0,10);
 const ad={harcama:yeni?'Harcama ekle':'Harcamayı düzelt',gelir:yeni?'Gelir ekle':'Geliri düzelt',odeme:yeni?'Ödeme ekle':'Ödemeyi düzelt'}[tur];
 const katla=yeni&&tur=='harcama'&&matchMedia('(max-width:759px)').matches;
 ac(`<form novalidate>${pbas(ad)}
 <div class="alan tutar"><label for="ftutar">Tutar</label><div class="kutu"><input id="ftutar" inputmode="decimal" autocomplete="off" placeholder="0" value="${h.tutar?say(h.tutar):''}" aria-describedby="ht"><span>TL</span></div><p class="hata" id="ht"></p></div>
 ${tur=='gelir'?'':`<fieldset class="alan"><legend>Kalem</legend><div class="kalemler">${Object.entries(KALEM).map(([k,v])=>`<button type="button" data-fkal="${k}" aria-pressed="${F.k==k}">${ikon(k,22)}<span>${v.ad}</span></button>`).join('')}</div></fieldset>`}
 ${katla?`<button type="button" class="katla" data-ac aria-expanded="false"><span class="kozet"></span><span class="bag">Yer ya da gün yaz</span></button>`:''}<div class="ek" ${katla?'hidden':''}><div class="alan"><label for="fad">${tur=='odeme'?'Adı':tur=='gelir'?'Nereden':'Nerede, ne için?'} ${tur=='odeme'?'':'<small>isterseniz</small>'}</label><input id="fad" maxlength="60" autocomplete="off" value="${kac(h.ad)}"><div class="oneri"></div></div>
 <div class="ikili">${tur=='odeme'?'':`<fieldset class="alan"><legend>Kim?</legend><div class="sec">${['n','s'].map(k=>`<button type="button" data-fkim="${k}" aria-pressed="${F.kim==k}">${kac(V.kisiler[k])}</button>`).join('')}</div></fieldset>`}
 <fieldset class="alan"><legend>${tur=='odeme'?'Son gün':'Ne zaman?'}</legend><div class="sec gunler">${tur=='odeme'?'':`<button type="button" data-fgun="${BUGUN}">Bugün</button><button type="button" data-fgun="${DUN}">Dün</button>`}<label class="gunsec"><span></span><input type="date" id="fgun" value="${F.t}" ${tur=='odeme'?'':`max="${BUGUN}"`} aria-label="Gün seçin"></label></div></fieldset></div></div>
 <div class="kaydet"><p class="etki" aria-live="polite"></p><div>${yeni?'':`<button type="button" class="dugme kirmizi" data-sil>${ikon('cop')}Sil</button>`}<button class="dugme dolu buyukd">Kaydet</button></div></div></form>`,katla?'form katli':'form');
 const f=$('form',pen),tu=$('#ftutar'),et=$('.etki',f);
 const gunCiz=()=>{$$('[data-fgun]',f).forEach(b=>b.setAttribute('aria-pressed',b.dataset.fgun==F.t));const d=$('.gunsec',f),bas=tur!='odeme'&&(F.t==BUGUN||F.t==DUN);d.classList.toggle('sec1',!bas);$('span',d).innerHTML=bas?'Başka gün':tarih(F.t)};
 const oner=()=>{if(tur!='harcama'||!yeni)return;const say_={};for(const y of sirala(H.gider(V)).filter(y=>y.k==F.k&&!y.odeme).slice(0,25))if(y.ad)say_[y.ad]=(say_[y.ad]||0)+1;$('.oneri',f).innerHTML=Object.entries(say_).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([a])=>`<button type="button" data-oner="${kac(a)}">${kac(a)}</button>`).join('')};
 const dene=()=>{const v=coz(tu.value);$('.buyukd',f).textContent=v>0?`Kaydet · ${tl(v)}`:'Kaydet';if(!(v>0)||tur=='odeme'){et.innerHTML='';return}const W=kopya(V);if(!yeni)W.kayitlar=W.kayitlar.filter(y=>y.id!=h.id);W.kayitlar.push({id:'_',t:F.t,k:F.k,ad:'',tutar:v,kim:F.kim,odeme:h.odeme});
  const T=H.tahmin(W),as=H.asim(W).find(a=>a.k==F.k);if(ay(F.t)!=BU){et.innerHTML=`Bu kayıt ${ayAd(F.t)} ayına yazılır.`;return}
  et.innerHTML=`<span>${T.sonuc<0?'Ay sonunda eksik':'Ay sonuna kalır'} <b class="s ${T.sonuc<0?'eksi':''}">${tl(Math.abs(T.sonuc))}</b></span>${as?`<span class="eksi">${KALEM[F.k].ad} planı <span class="s">${tl(as.fazla)}</span> aşılır</span>`:V.plan[F.k]?`<span>${KALEM[F.k].ad} planında <span class="s">${tl(r2(V.plan[F.k]-H.kalemTop(W,BU)[F.k]))}</span> yer kalır</span>`:''}`};
 // Yazarken tutara dokunulmaz, nasıl okunduğu düğmede görünür; alandan çıkınca biçimlenir.
 tu.oninput=()=>{const r=tu.value.replace(/[^\d.,]/g,'');if(r!=tu.value)tu.value=r;$('#ht').textContent='';tu.removeAttribute('aria-invalid');dene()};
 tu.onblur=()=>{const v=coz(tu.value);if(v>0)tu.value=say(v)};
 f.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('ac'in d){$('.ek',f).hidden=false;pen.classList.remove('katli');b.remove();$('#fad').focus();return}
  if(d.fkal){F.k=d.fkal;$$('[data-fkal]',f).forEach(y=>y.setAttribute('aria-pressed',y==b));oner();dene()}
  if(d.fkim){F.kim=d.fkim;$$('[data-fkim]',f).forEach(y=>y.setAttribute('aria-pressed',y==b))}
  if(d.fgun){F.t=d.fgun;$('#fgun').value=F.t;gunCiz();dene()}
  if(d.oner)$('#fad').value=d.oner;
  if('sil'in d){if(tur=='odeme')degis(V=>{const o=V.odemeler.find(y=>y.id==h.id);o.silindi=true;o.d=Date.now()},`${h.ad} ödemesi silindi.`);else degis(V=>{const y=V.kayitlar.find(y=>y.id==h.id);y.silindi=true;y.d=Date.now();const o=V.odemeler.find(o=>o.harcama==h.id);if(o){o.harcama=null;o.d=Date.now()}},`${h.ad||'Kayıt'}, ${tl(h.tutar)} silindi.`);kapat()}};
 $('#fgun').onchange=e=>{const v=e.target.value;if(v&&(tur=='odeme'||v<=BUGUN)){F.t=v;gunCiz();dene()}else e.target.value=F.t};
 f.onsubmit=e=>{e.preventDefault();const v=coz(tu.value),a=$('#fad').value.trim();
  if(!(v>0)){$('#ht').textContent=tu.value?'Tutarı rakamla yazın, örneğin 1.240,50':'Tutarı yazın';tu.setAttribute('aria-invalid','true');tu.focus();return}
  if(tur=='odeme'){const id=h.id||kimlik();degis(V=>{const o={id,vade:F.t,k:F.k,ad:a||KALEM[F.k].ad,tutar:v,kim:h.kim,harcama:h.harcama||null,d:Date.now()};const i=V.odemeler.findIndex(y=>y.id==id);i<0?V.odemeler.push(o):V.odemeler[i]=o},yeni?`${a||KALEM[F.k].ad} ödemesi eklendi.`:'Ödeme düzeltildi.')}
  else{const id=h.id||kimlik();E.yeni=id;if(yeni){ben=F.kim;try{localStorage.setItem(BEN,ben)}catch(e){}}
   const ne=a||(tur=='gelir'?'Gelir':KALEM[F.k].ad);
   degis(V=>{const y={...h,id,t:F.t,k:F.k,ad:a||(tur=='gelir'?'Gelir':''),tutar:v,kim:F.kim,d:Date.now()};delete y.vade;const i=V.kayitlar.findIndex(z=>z.id==id);i<0?V.kayitlar.push(y):V.kayitlar[i]=y},yeni?`${ne}, ${tl(v)} eklendi.`:`${ne} düzeltildi.`);
   setTimeout(()=>{E.yeni=null},3200)}
  kapat()};
 const kozet=()=>{const e=$('.kozet',f);if(e)e.textContent=`${V.kisiler[F.kim]}, ${kucuk(yakin(F.t))}`};
 gunCiz();oner();dene();kozet();if(yeni)tu.focus();else $('#pb').focus()}

function kalemPen(k,duzenle){const m=E.ay,kisa=E.kiy&&!E.tam&&m!=BU,bekl=top(V.odemeler.filter(o=>!o.harcama&&!o.silindi&&ay(o.vade)<=BU&&o.k==k)),L=sirala(H.ayda(H.gider(V),m,kisa?BG:31).filter(h=>h.k==k)),s=top(L),p=V.plan[k]||0,bu=m==BU,faz=r2(s-p);
 const bos=bu&&p&&faz>0?Object.keys(KALEM).filter(x=>x!=k).map(x=>({k:x,yer:kalemDurum(x,H.kalemTop(V,BU)[x]).yer||0})).filter(x=>x.yer>=faz).sort((a,b)=>b.yer-a.yer).slice(0,3):[];
 ac(`${pbas(KALEM[k].ad,(kisa?`1–${BG} `:'')+ayAd(m)+(bu?', bugüne kadar':''))}
 <dl class="uc"><div><dt>Harcanan</dt><dd class="s">${tl(s)}</dd></div>${bu?`<div><dt>Plan</dt><dd class="s">${p?tl(p):'Yok'}</dd></div><div class="${faz>0&&p?'as':''}"><dt>${faz>0&&p?'Aşım':'Yer'}</dt><dd class="s">${p?tl(Math.abs(faz)):'–'}</dd></div>`:''}</dl>${bu&&!duzenle&&bekl?`<p class="not durum">${tl(bekl)} daha ödenecek.</p>`:''}
 ${bos.length&&!duzenle?`<div class="aktar"><h3>Başka kalemden yer açın</h3><p>Planların toplamı değişmez.</p><ul>${bos.map((b,i)=>`<li>${kareIk(b.k)}<span class="ad"><b>${KALEM[b.k].ad}</b><small class="s">${tl(b.yer)} yer var</small></span><button class="dugme ${i?'':'dolu'}" data-aktar="${b.k}">${tl(faz)} aktar</button></li>`).join('')}</ul></div>`:''}
 ${bu?(duzenle?`<form class="planf" novalidate><label for="fplan">Aylık plan</label><div class="kutu"><input id="fplan" inputmode="decimal" autocomplete="off" value="${p?say(p):''}"><span>TL</span></div><button class="dugme dolu">Planı kaydet</button><p class="hata" id="hp"></p></form>`:`<button class="bag plan" data-planla>${ikon('kalem',17)}${p?'Planı değiştir':'Plan koy'}</button>`):''}
 <h3 class="ara2">Kayıtlar <small>${L.length}</small></h3>${L.length?`<ul class="satirlar">${L.map(h=>hSatir(h,1)).join('')}</ul>`:`<p class="bosluk">${kisa?'Bu günlerde':'Bu ay'} kayıt yok.</p>`}`,'kalemp');
 if(duzenle){const i=$('#fplan');i.focus();i.select();i.oninput=()=>i.value=bicim(i.value);$('.planf').onsubmit=e=>{e.preventDefault();const v=i.value.trim()?coz(i.value):0;if(!(v>=0)){$('#hp').textContent='Planı rakamla yazın.';return}degis(V=>{V.plan[k]=v;V.planD=Date.now()},`${KALEM[k].ad} planı ${tl(v)} oldu.`);kapat()}}else $('#pb').focus();
 pen.onclick=null;
 $$('[data-aktar]',pen).forEach(b=>b.onclick=()=>{const x=b.dataset.aktar;degis(V=>{V.plan[x]=r2(V.plan[x]-faz);V.plan[k]=r2(V.plan[k]+faz);V.planD=Date.now()},`${tl(faz)} yer açıldı: ${KALEM[x].ad} planı ${tl(r2(V.plan[x]-faz))}, ${KALEM[k].ad} planı ${tl(r2(V.plan[k]+faz))}.`);kapat()});
 const pl=$('[data-planla]',pen);if(pl)pl.onclick=()=>kalemPen(k,1)}

function gelirPen(){const L=sirala(H.ayda(H.gelir(V),BU));ac(`${pbas('Gelen para',ayAd(BU))}<ul class="satirlar">${L.map(h=>hSatir(h,1)).join('')}</ul><p class="ozet"><span>Toplam</span><b class="s">${tl(top(L))}</b></p><p class="not">Önceki aydan artan para otomatik eklenmez. Hesaba katmak isterseniz gelir olarak yazın.</p><button class="dugme" data-is="gelir-ekle">${ikon('arti')}Gelir ekle</button>`);$('#pb').focus()}

function evPen(){ac(`${pbas(kac(V.ev),V.ornek?'Kişiler ve tutarlar uydurma':'')}
 <form class="kisif"><div class="ikili"><div class="alan"><label for="k1">Birinci yetişkin</label><input id="k1" maxlength="20" value="${kac(V.kisiler.n)}"></div><div class="alan"><label for="k2">İkinci yetişkin</label><input id="k2" maxlength="20" value="${kac(V.kisiler.s)}"></div></div><button class="dugme">Adları kaydet</button></form>
 <h3>Öbür cihaza taşıyın</h3><p>Kayıtlar yalnız bu tarayıcıda durur, telefonla bilgisayar kendiliğinden eşitlenmez. Dosyayı indirin, öbür cihazda ekleyin: iki taraftaki kayıtlar birleşir, aynı kayıt iki kez yazılmaz.</p>
 <div class="yanyana"><button class="dugme" data-is="indir">${ikon('indir')}Dosyayı indir</button><label class="dugme">${ikon('yukle')}Dosyadan ekle<input type="file" accept="application/json,.json" id="dosya" class="gizli"></label></div><p class="hata" id="hd"></p>
 <h3>Baştan başlayın</h3><div class="yanyana"><button class="dugme" data-is="basla">Kendi evimizi kuralım</button>${V.ornek?'':`<button class="dugme" data-is="ornek">Örnek eve dön</button>`}</div>`,'evp');$('#pb').focus();
 $('.kisif').onsubmit=e=>{e.preventDefault();const a=$('#k1').value.trim(),b=$('#k2').value.trim();degis(V=>{V.kisiler={n:a||V.kisiler.n,s:b||V.kisiler.s}},'Adlar kaydedildi.');kapat()};
 $('#dosya').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const y=JSON.parse(await f.text());if(!gecerli(y))throw 0;const n=birlestir(y);kapat();haber(n?`${n} kayıt eklendi ya da güncellendi.`:'Dosyadaki her şey zaten burada.')}catch(e){$('#hd').textContent='Bu dosya okunamadı. Yastıkaltı’dan indirilmiş dosyayı seçin; buradaki kayıtlara dokunulmadı.'}}}
const gecerli=y=>y&&Array.isArray(y.kayitlar)&&Array.isArray(y.odemeler)&&y.plan&&y.kisiler&&y.kayitlar.every(h=>h&&typeof h.id=='string'&&/^[\w-]+$/.test(h.id)&&/^\d{4}-\d\d-\d\d$/.test(h.t)&&(h.k=='gelir'||KALEM[h.k])&&typeof h.tutar=='number'&&(h.kim=='n'||h.kim=='s'))&&y.odemeler.every(o=>o&&typeof o.id=='string'&&/^[\w-]+$/.test(o.id)&&/^\d{4}-\d\d-\d\d$/.test(o.vade)&&KALEM[o.k]&&typeof o.tutar=='number');
function birlestir(y){let n=0;if(!!y.ornek!=!!V.ornek){if(V.ornek){V=y;yaz();ciz();return y.kayitlar.length}throw 0}
 for(const ad of['kayitlar','odemeler']){const M=new Map(V[ad].map(x=>[x.id,x]));for(const x of y[ad]){const b=M.get(x.id);if(!b||(x.d||0)>(b.d||0)){M.set(x.id,x);n++}}V[ad]=[...M.values()]}
 // Aynı ödeme iki cihazda da işaretlendiyse tek harcama kalsın.
 for(const o of V.odemeler){const es=V.kayitlar.filter(h=>h.odeme==o.id&&!h.silindi);es.filter(h=>h.id!=o.harcama).forEach((h,i)=>{if(!o.harcama&&i==0)o.harcama=h.id;else{h.silindi=true;h.d=Date.now()}})}
 if((y.planD||0)>(V.planD||0)){V.plan=y.plan;V.planD=y.planD}yaz();ciz();return n}
function baslaPen(){ac(`<form novalidate class="baslaf">${pbas('Kendi evinizi kurun','İki ad, iki maaş. Gerisi harcadıkça dolar.')}
 ${[['1','Birinci yetişkin'],['2','İkinci yetişkin']].map(([i,l])=>`<div class="ikili"><div class="alan"><label for="b${i}">${l}</label><input id="b${i}" maxlength="20" autocomplete="off" placeholder="Adı"></div><div class="alan"><label for="m${i}">Bu ay eve getirdiği</label><div class="kutu kk"><input id="m${i}" inputmode="decimal" autocomplete="off" placeholder="0"><span>TL</span></div></div></div>`).join('')}
 <p class="hata" id="hb"></p><p class="not">${V.ornek?'Örnek evin kayıtları ekrandan kalkar, istediğinizde geri gelir.':'Şu anki kayıtlarınız silinir. Önce dosyayı indirip saklayabilirsiniz.'}</p><div class="kaydet"><div><button class="dugme dolu buyukd">${V.ornek?'Evimizi kur':'Kayıtları sil ve yeniden kur'}</button></div></div></form>`,'form');
 $$('.kk input',pen).forEach(i=>i.oninput=()=>i.value=bicim(i.value));$('#b1').focus();
 $('.baslaf').onsubmit=e=>{e.preventDefault();const a=$('#b1').value.trim(),b=$('#b2').value.trim(),x=coz($('#m1').value)||0,y=coz($('#m2').value)||0;
  if(!a||!b){$('#hb').textContent='İki adı da yazın.';$(a?'#b2':'#b1').focus();return}if(!x&&!y){$('#hb').textContent='En az bir maaş yazın; ay sonu ondan hesaplanır.';$('#m1').focus();return}
  const G=[];if(x)G.push({id:kimlik(),t:BU+'-01',k:'gelir',ad:a+', maaş',tutar:x,kim:'n',d:Date.now()});if(y)G.push({id:kimlik(),t:BU+'-01',k:'gelir',ad:b+', maaş',tutar:y,kim:'s',d:Date.now()});
  const plan={};for(const k in KALEM)plan[k]=0;E.odendi.clear();E.f={ay:BU,k:'',kim:'',ara:''};E.ay=BU;
  degis(()=>{V={surum:1,ornek:false,ev:'Evimiz',kisiler:{n:a,s:b},plan,odemeler:[],kayitlar:G}},'Eviniz hazır. Şimdi kira ve faturaları ekleyebilirsiniz.');kapat()}}

const isler={ekle:()=>form('harcama'),'gelir-ekle':()=>form('gelir'),'odeme-ekle':()=>form('odeme'),gelenler:gelirPen,ev:evPen,basla:baslaPen,
 hesap:hesapPen,kiyasla:()=>{E.kiy=!E.kiy;E.ay=BU;E.kiyas=oncekiAy(BU);E.tam=false;ciz()},diger:()=>{E.hep=!E.hep;ciz()},
 kismi:()=>{E.tam=false;E.ay=BU;E.kiyas=oncekiAy(BU);ciz()},tam:()=>{const B=biten();E.tam=true;E.ay=B.at(-1);E.kiyas=B.at(-2);ciz()},'suz-temizle':()=>{E.f={...E.f,k:'',kim:'',ara:''};ciz()},
 ornek:()=>{E.odendi.clear();degis(()=>{V=kopya(ORNEK)},'Örnek ev geri geldi.');kapat()},
 indir:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(V)],{type:'application/json'}));a.download=`yastikalti-${BUGUN}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}};
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-kapat]');if(!b)return;const d=b.dataset;
 if('kapat'in d)return kapat();if(d.is)return isler[d.is]();
 if(d.git){const git=()=>{location.hash=d.git;scrollTo(0,0)};if(pen.open){addEventListener('popstate',()=>setTimeout(git),{once:true});kapat()}else git();return}
 if(d.kalem)return kalemPen(d.kalem);if(d.kayit){const h=V.kayitlar.find(h=>h.id==d.kayit);return h&&form(h.k=='gelir'?'gelir':'harcama',h)}
 if(d.yok)return degis(V=>{V.yok={...V.yok,[d.yok]:BU}},d.yok=='odeme'?'Bu ay ödeme yok diye yazıldı.':'Bu ay henüz harcama yok diye yazıldı.');
 if(d.odeme)return odemeAc(d.odeme);
 if(d.ode){const o=V.odemeler.find(o=>o.id==d.ode);if(!o||o.harcama)return;const id=kimlik();E.odendi.add(o.id);return degis(V=>{const o=V.odemeler.find(o=>o.id==d.ode);o.harcama=id;o.d=Date.now();V.kayitlar.push({id,t:BUGUN,k:o.k,ad:o.ad,tutar:o.tutar,kim:o.kim,odeme:o.id,d:Date.now()})},ay(o.vade)>BU?`${o.ad} erken ödendi, Aralık harcamasına yazıldı.`:`${o.ad} ödendi. Ay sonu değişmedi, bu para zaten ayrılmıştı.`)}
 if(d.odemedi){const o=V.odemeler.find(o=>o.id==d.odemedi);return degis(V=>{const o=V.odemeler.find(o=>o.id==d.odemedi);const h=V.kayitlar.find(h=>h.id==o.harcama);if(h){h.silindi=true;h.d=Date.now()}o.harcama=null;o.d=Date.now()},`${o.ad} yeniden ödenecekler arasında.`)}
 if(d.ay){E.ay=d.ay;if(E.kiyas==d.ay||E.kiyas>d.ay){const L=kiyasAylari();E.kiyas=L[L.indexOf(d.ay)-1]||L.find(x=>x!=d.ay)}ciz();return}
});
function odemeAc(id){const o=V.odemeler.find(o=>o.id==id);if(o.harcama){const h=V.kayitlar.find(h=>h.id==o.harcama);if(h)return form('harcama',h)}form('odeme',o)}
document.addEventListener('change',e=>{const t=e.target;if(t.id=='kiyas'){E.kiyas=t.value;ciz()}if(t.dataset.f){E.f[t.dataset.f]=t.value;ciz()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='ara'){E.f.ara=t.value;$('#listeic').innerHTML=listeIc()}
 if(t.id=='gunluk'){E.gunluk=+t.value;const D=H.tahmin(V,E.gunluk);t.style.setProperty('--dol',t.value/t.max*100+'%');$('#dg').textContent=tl(E.gunluk);const o=$('#ds');o.textContent=D.sonuc<0?tl(-D.sonuc)+' eksik':tl(D.sonuc)+' kalır';o.classList.toggle('eksi',D.sonuc<0)}});
document.addEventListener('toggle',e=>{const d=e.target.dataset?.d;if(d)E[d]=e.target.open},true);
document.addEventListener('keydown',e=>{if(e.key=='/'&&!pen.open&&!/INPUT|SELECT/.test(e.target.tagName)&&gor()=='liste'){e.preventDefault();$('#ara').focus()}});
addEventListener('hashchange',()=>{ciz();scrollTo(0,0)});
addEventListener('storage',e=>{if(e.key==AN){V=oku();ciz()}});
ciz();if(location.hash=='#ekle'){history.replaceState(null,'','#ay');form('harcama')}
})();
