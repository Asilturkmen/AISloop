(()=>{
const {KALEM,BUGUN,tl,say,ay,ayAd,oncekiAy,gun,r2}=H,$=s=>document.querySelector(s);
document.querySelectorAll('[data-marka]').forEach(e=>e.innerHTML=ikon.marka(38));
// Bütçe ekranındaki hesabın aynısı, örnek evin kayıtlarıyla.
const S=[{ad:'Haftalık alışveriş',k:'market',tutar:2740},{ad:'Ela’ya spor ayakkabı',k:'giyim',tutar:1950},{ad:'Dördümüze pide',k:'disari',tutar:860},{ad:'Günde 300 TL az harcamak',k:null}];
const ac=new Set();
$('#secim').innerHTML=S.map((s,i)=>`<li><button data-i="${i}" aria-pressed="false"><span class="kare ${s.k?KALEM[s.k].renk:'yesil'}">${ikon(s.k||'gelir',24)}</span><b>${s.ad}</b><span class="s">${s.k?'−'+tl(s.tutar):''}</span><i>${ikon('tik',18)}</i></button></li>`).join('');
function hesap(){const W={...ORNEK,kayitlar:ORNEK.kayitlar.concat(S.filter((s,i)=>s.k&&ac.has(i)).map((s,i)=>({id:'s'+i,t:BUGUN,k:s.k,ad:s.ad,tutar:s.tutar,kim:'n'})))};
 const T0=H.tahmin(ORNEK),T=H.tahmin(W,ac.has(3)?T0.ort-300:null),d=H.durum(T.sonuc,T.gelen);
 $('[data-i="3"] .s').textContent='+'+tl(300*T0.kalanGun);
 const as=H.asim(W).map(a=>`${KALEM[a.k].ad} planı ${tl(a.fazla)} aşıldı`);
 $('#hesapk').innerHTML=`<div class="bant"><div class="et"><span>${T.sonuc<0?'Ay sonunda eksik':'Ay sonunda kalması beklenen'}</span><span class="hal ${d.k}">${d.ad}</span></div><p class="buyuk s">${say(Math.abs(T.sonuc))} <i>TL</i></p><p>Tahmin, ayın bitmesine ${T.kalanGun} gün var</p></div>
 <ul class="hesap"><li><span>Gelen</span><span class="s">${tl(T.gelen)}</span></li><li><span>Harcanan</span><span class="s">−${tl(T.cikan)}</span></li><li><span>Ödenecek<small>${T.bekleyen.length} ödeme</small></span><span class="s">−${tl(T.bek)}</span></li><li><span>Gündelik<small>${T.kalanGun} gün × ${tl(T.gunluk)}</small></span><span class="s">−${tl(T.gundelik)}</span></li><li class="son"><span>${T.sonuc<0?'Eksik':'Kalan'}</span><span class="s ${T.sonuc<0?'eksi':''}">${tl(Math.abs(T.sonuc))}</span></li></ul>
 <p class="plan">${ikon('uyari',19)}<span>${as.join('<br>')}</span></p>`}
$('#secim').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;ac.has(i)?ac.delete(i):ac.add(i);b.setAttribute('aria-pressed',ac.has(i));hesap()};
hesap();
const BU=ay(BUGUN),G=gun(BUGUN),A=H.kalemTop(ORNEK,BU,G),aylar=[5,4,3,2,1].map(n=>oncekiAy(BU,n));let c=aylar[4];
function tablo(){const B=H.kalemTop(ORNEK,c,G),ks=Object.keys(KALEM).sort((a,b)=>A[b]-A[a]).slice(0,7),enb=Math.max(...ks.flatMap(k=>[A[k],B[k]]));
 const art=Object.keys(KALEM).map(k=>[k,r2(A[k]-B[k])]).sort((a,b)=>b[1]-a[1])[0],top=o=>r2(Object.values(o).reduce((a,b)=>a+b));
 const dk=Object.keys(KALEM).filter(k=>!ks.includes(k)),dt=o=>r2(dk.reduce((a,k)=>a+o[k],0));
 $('#cevap').innerHTML=`En çok ${KALEM[art[0]].ad.toLocaleLowerCase('tr')} arttı: ${ayAd(c)} ayının aynı günlerine göre <b class="s">${tl(art[1])}</b> fazla.`;
 $('.ayse').innerHTML=aylar.map(m=>`<button data-m="${m}" aria-pressed="${m==c}">${ayAd(m)}</button>`).join('');
 const sat=(ad,ik,a,b,cl='')=>`<tr class="${cl}"><th scope="row">${ik}<span>${ad}</span></th><td class="cb" aria-hidden="true"><i style="width:${a/enb*100}%"></i><i class="k" style="width:${b/enb*100}%"></i></td><td class="s tu">${say(a)}</td><td class="s tk">${say(b)}</td></tr>`;
 $('#tab').innerHTML=`<table><thead><tr><th scope="col">Kalem</th><td></td><th scope="col" class="tu">1–${G} Aralık</th><th scope="col" class="tk">1–${G} ${ayAd(c)}</th></tr></thead><tbody>${ks.map(k=>sat(KALEM[k].ad,`<span class="kare ${KALEM[k].renk}">${ikon(k,22)}</span>`,A[k],B[k],k==art[0]?'cok':'')).join('')}${sat('Diğer',`<span class="kare bosk">${ikon('liste',22)}</span>`,dt(A),dt(B))}</tbody><tfoot><tr><th scope="row">Toplam</th><td></td><td class="s tu">${tl(top(A))}</td><td class="s tk">${tl(top(B))}</td></tr></tfoot></table>`}
$('.ayse').onclick=e=>{const b=e.target.closest('button');if(b){c=b.dataset.m;tablo();$(`[data-m="${c}"]`).focus()}};
tablo();
})();
