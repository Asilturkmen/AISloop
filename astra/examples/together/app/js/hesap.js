// Yastıkaltı: bütün sayıların tek kaynağı. Ana sayfa da bütçe ekranı da buradan hesaplar.
window.H=(()=>{
const BUGUN='2026-12-24'; // Örnek sürümde gün sabit. Gerçek üründe bugünün tarihi gelir.
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const KALEM={
 kira:{ad:'Kira',renk:'gul'},kredi:{ad:'Kredi',renk:'mor'},market:{ad:'Market',renk:'yesil'},fatura:{ad:'Faturalar',renk:'sari'},
 cocuk:{ad:'Çocuklar',renk:'mavi'},ulasim:{ad:'Ulaşım',renk:'mor'},disari:{ad:'Dışarıda',renk:'gul'},giyim:{ad:'Giyim',renk:'mavi'},ev:{ad:'Ev eşyası',renk:'sari'},saglik:{ad:'Sağlık',renk:'yesil'}};
const GUNDELIK=['market','ulasim','disari'];
const r2=x=>Math.round(x*100)/100;
const top=L=>r2(L.reduce((a,x)=>a+x.tutar,0));
const nf0=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:0}),nf2=new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
const say=x=>{x=r2(x)||0;return(x<0?'−':'')+(Number.isInteger(x)?nf0:nf2).format(Math.abs(x))};
const tl=x=>say(x)+' TL';
const ay=t=>t.slice(0,7),gun=t=>+t.slice(8);
const ayAd=m=>AY[+m.slice(5,7)-1];
const D=t=>new Date(t+'T12:00:00');
const sonGun=m=>new Date(+m.slice(0,4),+m.slice(5,7),0).getDate();
const oncekiAy=(m,n=1)=>{const d=new Date(+m.slice(0,4),+m.slice(5,7)-1-n,15);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const tarih=t=>gun(t)+' '+ayAd(t);
const gunAd=t=>GUN[D(t).getDay()];
const fark=(a,b)=>Math.round((D(a)-D(b))/864e5);
const yakin=t=>{const f=fark(t,BUGUN);return f==0?'Bugün':f==-1?'Dün':f==1?'Yarın':tarih(t)};
const gider=V=>V.kayitlar.filter(h=>h.k!='gelir'&&!h.silindi);
const gelir=V=>V.kayitlar.filter(h=>h.k=='gelir'&&!h.silindi);
const ayda=(L,m,g=31)=>L.filter(h=>ay(h.t)==m&&gun(h.t)<=g);

// Ay sonu tahmini. Her satır ekranda da görünür, toplamı elle tutar.
function tahmin(V,gunluk){
 const m=ay(BUGUN),bugun=gun(BUGUN),kalanGun=sonGun(m)-bugun;
 const gelen=top(ayda(gelir(V),m)),cikan=top(ayda(gider(V),m));
 const bekleyen=V.odemeler.filter(o=>!o.harcama&&!o.silindi&&ay(o.vade)<=m);
 const bek=top(bekleyen);
 // Bugün dahil edilmez: bugün girilen harcama tahmini tam tutarı kadar değiştirsin.
 const G=ayda(gider(V),m,bugun-1).filter(h=>GUNDELIK.includes(h.k)&&!h.odeme);
 const ort=Math.round(top(G)/Math.max(1,bugun-1));
 const g=gunluk??ort;
 const pay=r2(gelen-cikan-bek);
 return{gelen,cikan,elde:r2(gelen-cikan),bekleyen,bek,kalanGun,ortGun:bugun-1,gunSayi:G.length,ort,gunluk:g,gundelik:g*kalanGun,sonuc:r2(pay-g*kalanGun),pay,sinir:Math.floor(pay/Math.max(1,kalanGun))};
}
function durum(x,gelen){return x<0?{k:'eksi',ad:'Bu gidişle çıkmaz'}:x<gelen*.05?{k:'az',ad:'Ucu ucuna çıkar'}:{k:'iyi',ad:'Rahat çıkar'}}
const kalemTop=(V,m,g)=>{const o={};for(const k in KALEM)o[k]=0;for(const h of ayda(gider(V),m,g))o[h.k]=r2((o[h.k]||0)+h.tutar);return o};
const asim=V=>{const s=kalemTop(V,ay(BUGUN));return Object.keys(KALEM).filter(k=>V.plan[k]>0&&s[k]>V.plan[k]).map(k=>({k,fazla:r2(s[k]-V.plan[k]),harcanan:s[k],plan:V.plan[k]})).sort((a,b)=>b.fazla-a.fazla)};
return{BUGUN,AY,KALEM,GUNDELIK,r2,top,say,tl,ay,gun,ayAd,sonGun,oncekiAy,tarih,gunAd,fark,yakin,gider,gelir,ayda,tahmin,durum,kalemTop,asim};
})();
