'use strict';
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => Array.from(scope.querySelectorAll(selector));
const app = $('#app'), panel = $('#panel'), notice = $('#notice');
const today = '2026-09-12', now = '16:45', storeKey = 'karakaya.gunluk.1';
const rooms = ['Çam','Ladin','Ardıç','Meşe'];
const meals = ['Yemek yok','Standart','Vejetaryen'];
const states = {late:'Geciken', road:'Yolda', here:'Kulübede', booked:'Beklenen', free:'Boş'};
const pad = n => String(n).padStart(2,'0');
const minutes = t => Number(t.slice(0,2))*60 + Number(t.slice(-2));
const timeStr = n => pad(Math.floor(n/60))+':'+pad(n%60);
const dayObj = d => new Date(d+'T12:00:00');
const iso = v => [v.getFullYear(),pad(v.getMonth()+1),pad(v.getDate())].join('-');
const moveDay = (d, step) => {const v = dayObj(d);v.setDate(v.getDate()+step);return iso(v)};
const fmt = (d,opt) => dayObj(d).toLocaleDateString('tr-TR',opt);
const dayText = d => fmt(d,{day:'numeric',month:'long',weekday:'long'});
const monthText = d => fmt(d,{month:'long',year:'numeric'});
const room = b => rooms[Math.floor((b-1)/8)];
const bedName = b => room(b)+' '+pad(b);
const short = name => name.trim().split(/\s+/).filter((_,i,a)=>!i||i===a.length-1).map(part=>part[0]).join('').toLocaleUpperCase('tr');
const esc = value => String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const phoneLink = tel => 'tel:'+tel.replace(/[^\d+]/g,'');
const idFor = (d,b) => d.replaceAll('-','')+'-'+pad(b);
const selin = idFor(today,12);
const params = new URLSearchParams(location.search);
const validDay = d => /^\d{4}-\d\d-\d\d$/.test(d) && iso(dayObj(d))===d;
let date = validDay(params.get('gun'))?params.get('gun'):today;
let page = params.get('ekran')||(matchMedia('(max-width: 700px)').matches&&!params.has('gun')?'telefon':'defter');
let mobile = ['telefon','saat','bildirim','yemek','konakla'].includes(page);
let activeId = params.get('id') || (page==='misafir'?idFor(today,7):selin);
let section = ['takvim','mutfak'].includes(page)?page:'defter';
let filter='all', search='', menu=false, modal='', month=date.slice(0,7)+'-01';
let toastTimer, undoAction, prevFocus;
const seed = [
  [7,'Ece Yıldız','15:50',2,'','Kavrun’dan çıktım. Sis nedeniyle yavaş ilerliyorum.'],
  [21,'Mert Demir','16:20',1],
  [4,'Aslı Kaya','17:00',1],
  [12,'Selin Aydın','17:15',2],
  [14,'Kerem Aksoy','17:30',0],
  [23,'Nil Şahin','17:40',1],
  [27,'Bora Çelik','18:00',1],
  [28,'İpek Şen','18:00',2],
  [1,'Deniz Aras','13:15',1,'13:10'],
  [2,'Can Eren','14:20',1,'14:14'],
  [3,'Öykü Güneş','13:30',0,'13:34'],
  [6,'Sinan Kurt','13:15',2,'13:50'],
  [8,'Elif Akın','14:00',1,'13:53'],
  [9,'Ali Öz','14:00',1,'14:05'],
  [10,'Pelin Er','14:10',1,'14:08'],
  [11,'Efe Acar','13:10',1,'13:20'],
  [15,'Yağmur Topal','13:30',0,'14:18'],
  [17,'Emre Çetin','14:00',1,'14:01'],
  [18,'Damla Turan','15:00',1,'15:23'],
  [19,'İdil Özcan','15:15',2,'15:21'],
  [20,'Yaren Deniz','15:30',1,'15:32'],
  [25,'Kaan Polat','16:00',1,'15:50'],
  [26,'Ayşe Yalçın','16:00',0,'16:10'],
  [31,'Baran Kiraz','16:10',1,'16:01']
];
function demo(){
  const list=[];
  function make(d, items){
    items.forEach(([bed,name,eta,meal,arrival,note,tel])=>{
      list.push({id:idFor(d,bed),d,bed,name,eta,meal,arrival:d<today?(arrival||eta):d===today?arrival||'':'',
        departed:d===today&&!arrival?timeStr(minutes(eta)-180):'',
        note:d===today?note||'':'',sent:note&&d===today?'15:10':'',tel:tel||'0555 000 10 '+pad(bed),
        diet:name==='Aslı Kaya'?'Fındık alerjisi':name==='İdil Özcan'?'Laktozsuz olsun.':''});
    });
  }
  make(today,seed);
  // Use different guests for each night's ledger, keeping all previews reproducible.
  const first='Cem Özge Nehir Umut Ceren Burak Tuğçe Özgür Esra Orhan Zeynep Yusuf Gökçe Murat Selim Sarp Duru Ziya Ayla Serap Gül Eda Tuna Muratcan Ömer Eylül Cemre Aydın Asuman Yasemin Alper Çağrı Arda Utku Elvan Su'.split(' ');
  const last='Aktaş Yılmaz Bulut Toprak Uzun Koç Avcı Öztürk İnce Özdemir Karaca Dinç Akbaş Duman Sezer Çınar Baş Kaya Demir'.split(' ');
  let k=0;
  for(const [offset,n] of [[-11,14],[-10,8],[-9,10],[-8,19],[-7,23],[-6,15],[-5,11],[-4,17],[-3,16],[-2,8],[-1,21],[1,12],[3,7],[4,3],[5,6],[6,19],[7,24],[8,11],[11,5],[12,9],[13,14],[14,18],[15,10],[18,4]]){
    const guests=Array.from({length:n},(_,i)=>{
      k++;
      const bed=1+(i*7+offset*3+64)%32;
      const name=first[k%first.length]+' '+last[k%last.length];
      const eta=13*60+(k*7%23)*15;
      return [bed,name,timeStr(eta),k%7===0?0:k%4===0?2:1,timeStr(eta+k*11%45-15),'','0555 000 '+pad(20+Math.floor(k/100))+' '+pad(k%100)];
    });
    make(moveDay(today,offset),guests);
  }
  return list;
}
const read = () => {
  try { return JSON.parse(localStorage.getItem(storeKey))||null; } catch { return null; }
};
let records = read()||demo();
const forDay = (d=date) => records.filter(r=>r.d===d);
const find = id => records.find(r=>r.id===id);
function getState(r){
 if(!r)return 'free';
 if(r.arrival)return 'here';
 if(r.d>today)return 'booked';
 if(r.d<today||r.eta<now)return 'late';
 return r.departed?'road':'booked';
}
const statList = () => date>today?['booked']:date<today?['here','late']:
  forDay().some(r=>getState(r)==='booked')?['late','road','booked','here']:['late','road','here'];
const count = (list,s) => list.filter(r=>getState(r)===s).length;
function mutate(update, done){
  function work(){
    const fresh = read()||records;
    records = fresh;
    const next = fresh.map(r=>({...r}));
    const error = update(next);
    if(error){showError(error);return}
    const keys=new Set();
    for(const r of next){
      const key=idFor(r.d,r.bed);
      if(keys.has(key)||r.bed<1||r.bed>32||!Number.isInteger(r.bed)){
        showError('Bu yatak az önce ayrıldı. Lütfen başka bir yatak seç.');return;
      }
      keys.add(key);
    }
    try {localStorage.setItem(storeKey,JSON.stringify(next))}
    catch {showError('Kayıt yapılamadı. Tarayıcıda yerel depolamaya izin ver.');return}
    records=next;
    done();
  }
  if(navigator.locks) navigator.locks.request(storeKey,work);
  else work();
}
function edit(id,update,done){
  mutate(next=>{
    const r=next.find(r=>r.id===id);
    if(!r)return 'Bu rezervasyon artık mevcut değil.';
    return update(r);
  },done);
}
const link = (screen,extra={}) => 'index.html?'+new URLSearchParams({ekran:screen,...extra});
function setURL(screen,extra={}){
  page=screen;
  try{ history.replaceState(null,'',link(screen,extra)) }catch{}
}
function tell(text,undo){
  clearTimeout(toastTimer);undoAction=undo;
  notice.innerHTML=`${icon('check',20)} <span>${esc(text)}</span>${undo?'<button data-act="undo">Geri al</button>':''}
  <button class="bare" data-act="dismiss" aria-label="Kapat">${icon('x')}</button>`;
  notice.className='on';
  toastTimer=setTimeout(()=>notice.className='',undo?8000:4200);
}
function showError(message){
  const area = panel.open?$('.error',panel):$('.error',app);
  if(!area){tell(message);return}
  area.textContent=message;
  area.scrollIntoView({block:'nearest'});
}
const logo = `<div class="brand"><img alt="" src="assets/dag.svg"><div>Karakaya<small>DAĞ EVİ</small></div></div>`;
const avatar = r => `<span class="avatar av${r.bed%7}" aria-hidden="true">${esc(short(r.name))}</span>`;
const arrowBtn = (a,name,i,extra='')=> `<button class="bare" type="button" data-act="${a}" aria-label="${name}" title="${name}" ${extra}>${icon(i,19)}</button>`;
const addBtn = word => `<button data-act="new" class="btn primary">${icon('plus',20)}${word}</button>`;
function nav(){
 return `<header class="head"><div class="wrap bar">
  <a href="${link('defter')}" title="Bugüne dön">${logo}</a>
  <nav>${[['defter','book','Günlük'],['takvim','calendar','Takvim'],['mutfak','pot','Mutfak']].map(([s,i,label])=>`<a href="${link(s,{gun:date})}" ${section===s?'aria-current="page"':''}>${icon(i,20)}${label}</a>`).join('')}</nav>
  <div class="rightnav">${addBtn('Yeni rezervasyon')}
  <div class="profile"><button data-act="menu" class="bare" aria-expanded="false"><span class="avatar">D</span><b>Derya</b>${icon('down',16)}</button>
  <div class="menu" hidden><b>Derya · Görevli</b>
  <a href="${link('telefon',{id:selin})}">${icon('cell')}Yürüyüşçü ekranı</a>
  <button data-act="reset">${icon('undo')}Örneği sıfırla</button>
  </div></div></div>
 </div></header>`;
}
function weather(){
 return `<div class="weather"><span>${icon('cloud',22)}<b>8°C</b> Parçalı bulutlu</span><i></i><span>${icon('sunset',22)}Gün batımı <b>18:32</b></span></div>`;
}
function hero(){
 const cal=section==='takvim', isToday=date===today;
 const dayLabel=isToday?'Bugün':date===moveDay(today,1)?'Yarın':date===moveDay(today,-1)?'Dün':date.slice(0,4);
 return `<div role="region" aria-label="Tarih" class="landscape"><div class="scenery"></div><div class="wrap hero">
  <div class="eyebrow">${cal?icon('calendar',16)+' Rezervasyon takvimi':`<span class="dot"></span>${dayLabel}${isToday?'<em></em>'+now:''}`}</div>
  <div class="dateLine"><h1>${cal?monthText(month):dayText(date)}</h1>
  <div class="step">${arrowBtn('prev','Önceki '+(cal?'ay':'gün'),'left')}${arrowBtn('next','Sonraki '+(cal?'ay':'gün'),'right')}</div></div>
  ${cal||!isToday?`<div class="weather">${!cal?`<span>${icon('bed',19)}${32-forDay().length} boş yatak</span><i></i>`:''}<button class="textbtn" data-act="today">${icon('undo',16)}Bugüne dön</button></div>`:weather()}
 </div></div>`;
}
function badge(r){
 const state=getState(r);
 let label=mobile&&state==='booked'?'Rezerve':states[state];
 if(state==='late')label=r.d<today?'Gelmedi':(minutes(now)-minutes(r.eta))+' dk gecikti';
 return `<span class="badge ${state}">${icon(({late:'alert',road:'walk',here:'check',booked:'calendar'})[state],16)}${label}</span>`;
}
function foodIcon(meal,withText=false){
 const ic=meal===2?'leaf':meal?'fork':'minus';
 return `<span role="img" class="food food${meal}" title="${meals[meal]}" aria-label="${meals[meal]}">${icon(ic,18)}${withText?meals[meal]:''}</span>`;
}
function guestRow(r){
 return `<div class="rosterRow">
  <button class="dataRow" data-act="detail" data-id="${r.id}">
   <span class="person">${avatar(r)}<b>${esc(r.name)}</b>${r.note?`<span class="noted" role="img" title="${esc(r.note)}" aria-label="Yol notu var">${icon('note',15)}</span>`:''}</span>
   <span class="where">${bedName(r.bed)}</span>
   <span class="time">${r.arrival||r.eta}</span>
   ${foodIcon(r.meal)}${badge(r)}
   ${icon('right',18,'more')}
  </button>
  ${!r.arrival&&date===today?`<button class="btn small" data-act="arrive" data-id="${r.id}" aria-label="${esc(r.name)} geldi">${icon('check',16)}Geldi</button>`:''}
 </div>`;
}
function emptyList(){
 if(!forDay().length)return `<div class="empty"><div class="emptyArt">${icon('trees',52)}</div><h3>Bu gece defter boş</h3><p>${dayText(date)} için rezervasyon yok.</p>${date>=today?addBtn('İlk rezervasyonu ekle'):''}</div>`;
 return `<div class="empty">${icon(search?'search':'check',32)}<h3>${search?'Misafir bulunamadı':'Bu grupta kimse yok'}</h3><button data-act="clear" class="textbtn">Tüm misafirleri göster</button></div>`;
}
const normalize = s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function rows(){
 const list=forDay().filter(r=>(filter==='all'||getState(r)===filter) && normalize(r.name+' '+bedName(r.bed)+' '+r.tel).includes(normalize(search.trim())));
 const priority = r=>({late:0,road:1,booked:1,here:2})[getState(r)];
 list.sort((a,b)=>priority(a)-priority(b) || (a.arrival ? minutes(b.arrival)-minutes(a.arrival):minutes(a.eta)-minutes(b.eta)));
 return list.length?`<div class="columnNames"><span>Misafir</span><span>Yatak</span><span>Varış</span><span>Yemek</span><span>Durum</span></div>${list.map(guestRow).join('')}`:emptyList();
}
function roster(){
 const list=forDay();
 return `<section class="card roster">
 <div class="rosterTop"><h2>Misafirler</h2>${list.length?`<label class="search">${icon('search',18)}<input type="search" placeholder="Misafir ara" aria-label="Misafir ara" value="${esc(search)}"></label>`:''}</div>
 ${list.length?`<div class="filters">${['all',...statList()].map(s=>`<button class="filter ${s}" data-act="filter" data-filter="${s}" aria-pressed="${filter===s}">${s==='all'?'Tümü':states[s]} <span>${s==='all'?list.length:count(list,s)}</span></button>`).join('')}</div>`:''}
 <div id="rows">${rows()}</div>
 </section>`;
}
function bedGrid(list,form=false,selected=0){
 return `<div class="bedGrid">${rooms.map((name,idx)=>`<div class="bedRow"><span>${name}</span>
 ${Array.from({length:8},(_,i)=>{
   const b=idx*8+i+1,guest=list.find(r=>r.bed===b);
   const label=bedName(b)+' · '+(guest?esc(guest.name)+' · '+states[getState(guest)]:(form?'Seç':'Boş'));
   const hint=guest?esc(guest.name)+' · '+(guest.arrival||guest.eta):bedName(b)+' · Yatak ayır';
   return `<button type="button" class="bed ${getState(guest)}" ${form?'title="'+label+'"':'data-hint="'+hint+'"'} aria-label="${label}"
    data-act="${form?'select-bed':guest?'detail':'new'}" data-bed="${b}" data-id="${guest?.id||''}"
    ${form?`aria-pressed="${b===selected}"`:''} ${(form&&guest)||(!form&&!guest&&date<today)?'disabled':''}>${pad(b)}</button>`;
 }).join('')}</div>`).join('')}</div>`;
}
function beds(){
 const list=forDay();
 return `<section class="card beds"><div class="titleRow"><h2>${icon('bed',25)}Yatak planı</h2><span class="occupancy">${list.length} / 32 <span>·</span> ${32-list.length} boş</span></div>
 ${bedGrid(list)}
 <div class="legend">${[...statList().reverse(),'free'].map(s=>`<span><i class="${s}"></i>${states[s]}</span>`).join('')}</div>
 </section>`;
}
function dinner(list){
 const regular=list.filter(r=>r.meal===1).length,veg=list.filter(r=>r.meal===2).length;
 return `<div class="dinnerBody"><div class="mealCount"><strong>${regular+veg}</strong> kişilik</div>
 <div class="counts"><span>${icon('fork',17)}${regular} standart</span><span>${icon('leaf',17)}${veg} vejetaryen</span></div></div>`;
}
function mealCard(){
 const info=section==='mutfak';
 const tag=info?'section':'a';
 return `<${tag} class="card mealCard" ${info?'':'href="'+link('mutfak',{gun:date})+'"'}>
  <div class="titleRow"><h2>Akşam yemeği</h2><span class="mealTime">${icon('clock',16)}19:00</span>${info?'':icon('out',19,'linkArrow')}</div>
  <img alt="" src="assets/corba.webp">
  ${dinner(forDay())}
 </${tag}>`;
}
function diary(){
 return `<main class="wrap desk">${roster()}<aside>${beds()}${mealCard()}</aside></main>`;
}
function calendar(){
 const start=moveDay(month,-((dayObj(month).getDay()+6)%7));
 const length=moveDay(start,35).slice(0,7)===month.slice(0,7)?42:35;
 return `<main class="wrap"><section class="card calendar">
  <div class="titleRow"><h2>Geceleme takvimi</h2><span>${icon('bed',20)} Ayrılan yatak / 32</span></div>
  <div class="monthGrid">${['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(s=>`<b>${s}</b>`).join('')}
  ${Array.from({length},(_,i)=>{
    const d=moveDay(start,i),n=forDay(d).length;
    return `<a href="${link('defter',{gun:d})}" class="day ${d<today?'past':''} ${d===today?'current':''} ${d.slice(0,7)!==month.slice(0,7)?'off':''}" aria-label="${dayText(d)}, ${n} rezervasyon"><b>${dayObj(d).getDate()}</b><span>${n===32?'Dolu':n?n+' / 32':'Boş'}</span><div><div style="width:${n*100/32}%"></div></div></a>`;
  }).join('')}</div>
 </section></main>`;
}
function kitchen(){
 const all=forDay(),list=all.filter(r=>r.meal),notes=list.filter(r=>r.diet);
 return `<main class="wrap desk kitchen"><section class="card"><div class="titleRow"><h2>Yemek listesi</h2>
 <button class="btn" data-act="print">${icon('print')}Yazdır</button></div>
 ${list.length?[1,2].map(m=>{
   const group=list.filter(r=>r.meal===m);
   return `<h3>${foodIcon(m,true)} · ${group.length} kişi</h3><div class="klist">
   ${group.map(r=>`<button data-act="detail" data-id="${r.id}"><b>${esc(r.name)}</b>${bedName(r.bed)}${r.diet?icon('note',16):''}</button>`).join('')}</div>`;
 }).join(''):`<div class="empty">${icon('soup',42)}<h3>Yemek isteyen yok</h3><a href="${link('defter',{gun:date})}" class="textbtn">Günlüğe dön</a></div>`}
 </section><aside>${mealCard()}<section class="card notes"><h2>${icon('note',23)}Mutfak notları</h2>
 ${notes.map(r=>`<button data-act="detail" data-id="${r.id}"><b>${esc(r.name)} · ${bedName(r.bed)} ${icon('right',16)}</b><span>${esc(r.diet)}</span></button>`).join('')||'<p>Bu akşam için not yok.</p>'}
 </section></aside></main>`;
}
function render(){
 const titles={defter:'Günlük',takvim:'Takvim',mutfak:'Mutfak'};
 document.title=(mobile?'Konaklamam':titles[section])+' · Karakaya Dağ Evi';
 document.body.classList.toggle('walker',mobile);
 if(mobile){app.innerHTML=phoneView();return}
 if(filter!=='all'&&!statList().includes(filter))filter='all';
 app.innerHTML=nav()+hero()+({takvim:calendar,mutfak:kitchen,defter:diary})[section]();
 menu=false;
}

const closeBtn = ()=> arrowBtn('close','Kapat','x');
function openPanel(kind,title,body,footer=''){
  notice.className='';
  if(!panel.open)prevFocus=document.activeElement;
  modal=kind;
  panel.className=kind;
  panel.innerHTML=`<div class="panelHead"><h2 id="panel-title" tabindex="-1" autofocus>${title}</h2>${closeBtn()}</div>
  <div class="panelBody">${body}<div role="alert" class="error"></div></div>${footer}`;
  if(!panel.open)panel.showModal();
  $('#panel-title').focus({preventScroll:true});
  panel.scrollTop=0;
}
function closePanel(){
  panel.close();
  modal='';
  if(prevFocus?.isConnected)prevFocus.focus({preventScroll:true});
  if(mobile)setURL('telefon',{id:activeId});
  else setURL(section,{gun:date});
}
function guestDetail(id){
  const r=find(id);
  if(!r){tell('Bu rezervasyon artık mevcut değil.');return}
  activeId=id;
  const late=getState(r)==='late';
  const editable=r.d>=today;
  openPanel('detail','Misafir kaydı',`
  <div class="profileLine">${avatar(r)}<div><h3>${esc(r.name)}</h3><span>${dayText(r.d)} · 1 gece</span></div></div>
  <div class="situation ${getState(r)}">
    <div>${badge(r)}<small>${r.arrival?'Giriş':'Beklenen varış'} <b>${r.arrival||r.eta}</b></small></div>
    ${!r.arrival&&r.d===today?`<small>${r.departed?'Yola çıkış · '+r.departed:'Henüz yola çıkış bildirilmedi.'}</small>`:''}
    ${r.note?`<p>“${esc(r.note)}”</p><small>${r.sent?'Son mesaj · '+r.sent:'Yol notu'}</small>`:r.sent?`<small>Varış saati güncellendi · ${r.sent}</small>`:late?'<p>Henüz bir yol notu yok.</p>':''}
  </div>
  <a href="${phoneLink(r.tel)}" class="call">${icon('phone',19)}${esc(r.tel)}<b>Ara ${icon('out',16)}</b></a>
  <div class="pair">${icon('bed',21)}Yatak<b>${room(r.bed)} odası · ${pad(r.bed)}</b></div>
  <div class="pair">${icon('soup',21)}Akşam yemeği<b>${meals[r.meal]}</b></div>
  ${r.diet?`<div class="dietNote">${icon('note',17)}${esc(r.diet)}</div>`:''}
  <div class="detailLinks"><a class="textbtn" href="${link('telefon',{id:r.id})}">${icon('cell',16)}Yürüyüşçü ekranı</a>
   ${editable&&!r.arrival?'<button class="textbtn danger" data-act="cancel">İptal et</button>':''}</div>`,
  editable?`<div class="panelFoot"><button class="btn" data-act="edit">${icon('edit')}Düzenle</button>
  ${r.d===today?r.arrival?`<button data-act="unarrive" class="btn">${icon('undo')}Girişi geri al</button>`:`<button data-act="arrive" data-id="${id}" class="btn primary">${icon('check')}Geldi olarak işaretle</button>`:''}</div>`:'');
  setURL('misafir',{id,gun:r.d});
}
function mealChoice(meal,note){
 return `<fieldset class="mealChoice"><legend>Akşam yemeği · 19:00</legend>
 <div>${[1,2,0].map(m=>`<label><input type="radio" name="meal" value="${m}" ${m===meal?'checked':''}><span>${foodIcon(m,true)}</span></label>`).join('')}</div>
 </fieldset><label class="field" id="diet" ${meal?'':'hidden'}>Mutfak notu <span>(isteğe bağlı)</span>
 <input name="diet" value="${esc(note)}" maxlength="140" placeholder="Alerji veya özel bir istek"></label>`;
}
const dateLabel = d => validDay(d)?fmt(d,{day:'numeric',month:'long',year:'numeric'}):'Tarih seç';
const validTime = time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
function fields(r){
 return `<div class="two">
 <label class="field">Ad soyad<input name="guest" placeholder="Ad soyad" autocomplete="name" value="${esc(r?.name)}" required maxlength="60"></label>
 <label class="field">Telefon<input type="tel" name="tel" placeholder="05__ ___ __ __" autocomplete="tel" required maxlength="24" value="${esc(r?.tel)}"></label>
 </div>
 <div class="two"><label class="field">Geceleme tarihi<span class="dateField"><span>${dateLabel(r?.d||date)}</span>${icon("calendar",17)}<input name="day" type="date" required min="${today}" value="${r?.d||date}" ${r?.arrival?'readonly':''}></span></label>
 <label class="field">Tahmini varış<span class="timeField">${icon('clock',17)}<input name="eta" type="text" inputmode="numeric" maxlength="5" placeholder="SS:DD" required value="${r?.eta||'18:00'}" ${r?.arrival?'readonly':''}></span></label></div>`;
}
let picking=0, editing=null, original=null;
function bedPicker(){
 const d=$('[name=day]',panel).value;
 const list=forDay(d).filter(r=>r.id!==editing);
 if(list.some(r=>r.bed===picking)) picking=0;
 $('#picker').innerHTML=`<div><b>Yatak ${picking?'· '+bedName(picking):'seç'}</b>
  <span>${list.length===32?'Bu gece tüm yataklar dolu':(32-list.length)+' boş'}</span></div>${bedGrid(list,true,picking)}`;
}
function reservation(id=null,b=0){
 editing=id;
 const r=find(id);
 original=JSON.stringify(r);
 picking=r?.bed||b;
 openPanel('reservation',r?'Rezervasyonu düzenle':'Yeni rezervasyon',
 `<form id="booking">${fields(r)}<div id="picker"></div>${mealChoice(r?.meal??1,r?.diet)}</form>`,
 `<div class="panelFoot"><button data-act="close" class="btn">Vazgeç</button>
 <button form="booking" type="submit" class="btn primary">${icon('check')}${r?'Değişiklikleri kaydet':'Rezervasyonu kaydet'}</button></div>`);
 bedPicker();
 if(!r)setURL('yeni',{gun:date,...(b?{yatak:b}:{})});
}
function readBooking(form){
 const data = Object.fromEntries(new FormData(form));
 const {guest,tel,day:d,meal,eta,diet} = data;
 if(!guest.trim())return showError('Misafirin adını gir.');
 if(!/^[\d\s+().-]+$/.test(tel)||!(/^\d{7,15}$/.test(tel.replace(/\D/g,''))))return showError('Geçerli bir telefon numarası gir.');
 if(!validDay(d)||d<today)return showError('Bugünü veya ileri bir tarihi seç.');
 if(!validTime(eta))return showError('Saat ve dakikayı 17:30 gibi gir.');
 if(mobile && d===today && eta<=now)return showError('Tahmini varış için 16:45’ten sonrasını seç.');
 return {name:guest.trim(),tel:tel.trim(),d,eta,meal:+meal,diet:+meal?diet.trim():''};
}
function saveBooking(form){
 const item=readBooking(form);
 if(!item)return;
 const id=editing||'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const requested=picking;
 if(!requested&&!mobile)return showError(forDay(item.d).length>=32&&!editing?'Bu gece tüm yataklar dolu. Başka bir tarih seç.':'Lütfen boş bir yatak seç.');
 mutate(next=>{
   const list=next.filter(r=>r.d===item.d&&r.id!==editing);
   const bed=mobile?Array.from({length:32},(_,i)=>i+1).find(b=>!list.some(r=>r.bed===b)):requested;
   if(!bed)return 'Bu gece tüm yataklar dolu. Başka bir tarih seç.';
   if(list.some(r=>r.bed===bed)){
     bedPicker();
     return 'Bu yatak ayrıldı. Lütfen başka bir yatak seç.';
   }
   if(list.some(r=>normalize(r.name)===normalize(item.name)&&r.tel.replace(/\D/g,'')===item.tel.replace(/\D/g,'')))return 'Bu isim ve telefonla o gece için kayıt var.';
   if(editing){
     const r=next.find(r=>r.id===editing);
     if(!r)return 'Kayıt artık mevcut değil.';
     if(original!==JSON.stringify(r))return 'Misafir kaydı başka bir sekmede değişti. Son bilgileri görmek için formu kapatıp kaydı yeniden aç.';
     if(r.d!==item.d){r.note='';r.sent='';r.departed=''}
     Object.assign(r,item,{bed});
   }else next.push({...item,id,bed,arrival:'',departed:'',sent:'',note:''});
 },()=>{
   const r=find(id);
   activeId=id;
   date=r.d;month=date.slice(0,7)+'-01';
   if(mobile){
     setURL('telefon',{id});
     render();scrollTo(0,0);tell('Rezervasyonun oluşturuldu.');return;
   }
   section='defter';search='';filter='all';
   closePanel();render();scrollTo(0,0);
   tell(`${r.name} · ${bedName(r.bed)} ${editing?'güncellendi.':'ayrıldı.'}`);
 });
}
function markArrival(id,undo=false){
 const r=find(id);
 if(!r||r.d!==today)return;
 edit(id,g=>{g.arrival=undo?'':now},()=>{
   if(panel.open)closePanel();
   render();
   tell(r.name+(undo?' için giriş geri alındı.':' kulübede · '+bedName(r.bed)),undo?null:()=>markArrival(id,true));
 });
}
function confirmCancel(){
 const r=find(activeId);
 if(!r||r.arrival)return;
 openPanel('confirm','Rezervasyon iptal edilsin mi?',`<p><b>${esc(r.name)}</b><br>${dayText(r.d)} · ${bedName(r.bed)}</p>
 <p>Yatak yeniden boş görünecek${r.meal?' ve yemek sayısı bir azalacak':''}.</p>`,
 `<div class="panelFoot"><button data-act="close" class="btn">Vazgeç</button><button data-act="remove" class="btn red">Rezervasyonu iptal et</button></div>`);
}
function removeBooking(){
 mutate(next=>{
   const i=next.findIndex(r=>r.id===activeId);
   if(i<0||next[i].arrival)return 'Rezervasyon artık iptal edilemiyor.';
   next.splice(i,1);
 },()=>{
   closePanel(); render();
   tell('Rezervasyon iptal edildi.');
 });
}

// The walker's pass opens directly with a reservation-specific link.
function phoneView(){
 const r=find(activeId);
 const top=`<header class="phoneHead">${logo}<a href="tel:04640000000" class="btn">${icon('phone',16)}Kulübeyi ara</a></header>
 <div class="ridge"></div>`;
 if(page==='konakla')return `<main class="phone bookingView">${top}<div class="phoneContent">
 <form id="booking" class="card phoneBook"><h1>Yeni rezervasyon</h1><p>1 kişi · 1 gece</p>${fields()}<small id="availability"></small>${mealChoice(1,'')}
 <div class="error" role="alert"></div><button class="btn primary">Yatak ayır ${icon('arrow')}</button></form>
 ${r?`<a class="quiet" href="${link('telefon',{id:activeId})}">Kaydıma dön</a>`:''}</div></main>`;
 if(!r)return `<main class="phone">${top}<div class="phoneContent"><div class="card empty"><h1>Aktif kaydın yok</h1><p>Başka bir gece için yatak ayırabilirsin.</p>
 <a class="btn primary" href="${link('konakla')}">Yeni rezervasyon</a></div></div></main>`;
 const state=getState(r), canChange=!r.arrival&&r.d>=today;
 const success=page==='bildirim'&&canChange;
 const settingOff=canChange&&r.d===today&&!r.departed;
 return `<main class="phone">${top}<div class="phoneContent">
 <section class="card pass">
  <div class="passTop">
   <div><h1>${r.arrival?'Hoş geldin':'Merhaba'}, ${esc(r.name.split(' ')[0])}!</h1>${state==='late'? '' : badge(r)}</div>
   <p>${dayText(r.d)} <span>·</span> 1 gece</p>
  </div>
  <div class="tear"></div>
  <div class="passBody">
   ${success?`<div class="saved">${icon('check',18)}${r.justStarted&&r.d===today?'Yola çıktığını bildirdin':'Varış saatin güncellendi'}</div>`:''}
   ${state==='late'?`<div class="saved late">${icon('alert',18)}Planladığın saat geçti.</div>`:''}
   <div class="passRow"><span>${icon('clock',21)}${r.arrival?'Giriş saatin':'Tahmini varışın'}</span><strong>${r.arrival||r.eta}</strong></div>
   ${canChange?`<button class="btn primary update" data-act="eta">${settingOff?'Yola çıktım':'Varış saatimi güncelle'} ${icon('arrow',20)}</button>`:''}
   ${r.sent&&canChange?`<p class="lastSent">${r.note?'“'+esc(r.note)+'”<br>':''}Son güncelleme · ${r.sent}</p>`:''}
   <div class="passRow bedInfo"><span>${icon('bed',22)}Yatağın</span><b>${room(r.bed)} odası <i>·</i> ${pad(r.bed)}</b></div>
  </div>
 </section>
 <section class="card phoneMeal">
   <img src="assets/corba.webp" alt="">
   <h2>Akşam yemeği</h2>
   <p>19:00 <i>·</i> ${r.meal?meals[r.meal]:'Katılmıyorum'}</p>
   ${r.d>=today?`<button data-act="meal" class="textbtn">${r.meal?'Değiştir':'Yemek ekle'} ${icon('right',16)}</button>`:''}
 </section>
 ${r.d===today?weather():''}
 <div class="footlinks"><a href="${link('konakla',{id:r.id})}" class="quiet">Yeni rezervasyon</a>
 ${canChange?'<button data-act="cancel" class="quiet">Rezervasyonu iptal et</button>':''}</div>
 </div></main>`;
}
function etaSheet(){
 const r=find(activeId);
 if(!r||r.arrival)return;
 const eta=r.d===today&&r.eta<=now?'17:15':r.eta;
 openPanel('sheet','Ne zaman varırsın?',`<form id="etaForm">
  <p>Beklenen varış saatin ${r.eta}.</p>
  <div class="timePick">${arrowBtn('less','15 dakika çıkar','minus')}<input type="text" inputmode="numeric" maxlength="5" placeholder="SS:DD" aria-label="Yeni varış saati" name="eta" value="${eta}" required>${arrowBtn('more','15 dakika ekle','plus')}</div>
  <label class="field">Yol notu <span>(isteğe bağlı)</span><textarea name="note" placeholder="Örn. Son köprüyü geçtim." maxlength="240" rows="3">${esc(r.note)}</textarea></label>
  <button class="btn primary">Kulübeye bildir ${icon('arrow',20)}</button>
 </form>`);
 setURL('saat',{id:activeId});
}
function saveEta(form){
 const {eta,note} = Object.fromEntries(new FormData(form));
 if(!validTime(eta))return showError('Saat ve dakikayı 17:30 gibi gir.');
 edit(activeId,r=>{
   if(r.arrival)return 'Kulübeye girişin zaten kaydedildi.';
   if(r.d===today&&eta<=now)return 'Saat şu an 16:45. Daha ileri bir saat seç.';
   r.justStarted=!r.departed&&r.d===today;
   if(r.justStarted)r.departed=now;
   Object.assign(r,{eta,note:note.trim(),sent:now});
 },()=>{closePanel();setURL('bildirim',{id:activeId});render();scrollTo(0,0)});
}
function mealSheet(){
 const r=find(activeId);
 if(!r)return;
 openPanel('sheet','Yemek tercihin',`<form id="mealForm">${mealChoice(r.meal,r.diet)}<button class="btn primary">${icon('check')}Tercihimi kaydet</button></form>`);
 setURL('yemek',{id:r.id});
}
function saveMeal(form){
 const {meal,diet}=Object.fromEntries(new FormData(form));
 edit(activeId,r=>{r.meal=+meal;r.diet=+meal?diet.trim():''},()=>{closePanel();render();tell('Yemek tercihin kaydedildi.')});
}
function availability(){
 const day=$('[name=day]',app)?.value;
 if(!$('#availability'))return;
 const total=32-forDay(day).length;
 $('#availability').textContent=total?total+' boş yatak · Numaran otomatik atanır.':'Bu gece tüm yataklar dolu.';
}

function navigate(step){
 if(section==='takvim'){
   const v=dayObj(month);
   if(step)v.setMonth(v.getMonth()+step);
   date=step?iso(v):today;
 }else date=step?moveDay(date,step):today;
 month=date.slice(0,7)+'-01';
 filter='all';search='';
 setURL(section,{gun:date});render();
}
function toggleMenu(open){
 menu=open;
 $('.menu').hidden=!open;
 $('[data-act=menu]').setAttribute('aria-expanded',String(open));
}
function resetDialog(){
 openPanel('confirm','Örnek veriler geri yüklensin mi?','<p>Bu tarayıcıda yaptığın tüm değişiklikler silinecek.</p>',
 '<div class="panelFoot"><button class="btn" data-act="close">Vazgeç</button><button class="btn red" data-act="reset-ok">Sıfırla</button></div>');
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');
 if(menu&&!e.target.closest('[data-act=menu]'))toggleMenu(false);
 if(e.target===panel){
   const {x,y,right,bottom}=panel.getBoundingClientRect();
   if(e.clientX<x||e.clientY<y||e.clientX>right||e.clientY>bottom)closePanel();
 }
 if(e.target.name==='day'&&!e.target.readOnly&&e.target.showPicker){
   try{e.target.showPicker()}catch{}
 }
 if(!btn)return;
 const {act,id,bed}=btn.dataset;
 switch(act){
   case 'menu':toggleMenu(!menu);break;
   case 'reset':resetDialog();break;
   case 'reset-ok':mutate(list=>{list.splice(0,list.length,...demo())},()=>{closePanel();navigate(0);tell('Örnek veriler geri yüklendi.')});break;
   case 'today':navigate(0);break;
   case 'prev':navigate(-1);break;
   case 'next':navigate(1);break;
   case 'clear':search='';filter='all';render();break;
   case 'filter':
     filter=btn.dataset.filter;
     $$('.filter').forEach(el=>el.setAttribute('aria-pressed',el===btn));
     $('#rows').innerHTML=rows();break;
   case 'print':window.print();break;
   case 'detail':guestDetail(id);break;
   case 'edit':reservation(activeId);break;
   case 'new':if(date<today)navigate(0);reservation(null,+bed||0);break;
   case 'select-bed':
     picking=+bed;bedPicker();$('#picker [aria-pressed=true]')?.focus({preventScroll:true});break;
   case 'arrive':markArrival(id);break;
   case 'unarrive':markArrival(activeId,true);break;
   case 'undo':notice.className='';undoAction?.();break;
   case 'dismiss':notice.className='';break;
   case 'cancel':confirmCancel();break;
   case 'remove':removeBooking();break;
   case 'close':closePanel();break;
   case 'eta':etaSheet();break;
   case 'more':case 'less':{
    const input=$('[name=eta]',panel);
    input.value=timeStr(Math.max(0,Math.min(1439,minutes(validTime(input.value)?input.value:now)+(act==='more'?15:-15))));
    input.setCustomValidity('');
    break;
   }
   case 'meal':mealSheet();break;
 }
});
document.addEventListener('invalid',e=>{
 const v=e.target;
 const hints={guest:'Misafirin adını gir.',tel:'Telefon numarası gir.',day:'Bugünü veya ileri bir tarihi seç.',eta:'Varış saatini gir.'};
 if(hints[v.name])v.setCustomValidity(hints[v.name]);
},true);
document.addEventListener('input',e=>{
 e.target.setCustomValidity?.('');
 if(e.target.name==='day')$('.dateField>span').textContent=dateLabel(e.target.value);
 if(e.target.name==='eta'){
   const digits=e.target.value.replace(/\D/g,'').slice(0,4);
   const formatted=digits.length>2?digits.slice(0,2)+':'+digits.slice(2):digits;
   if(e.target.value!==formatted&&e.target.value!==formatted+':')e.target.value=formatted;
 }
 if(e.target.matches('.search input')){
   search=e.target.value;
   $('#rows').innerHTML=rows();
 }
});
document.addEventListener('change',e=>{
 if(e.target.name==='day')mobile?availability():bedPicker();
 if(e.target.name==='meal')$('#diet').hidden=e.target.value==='0';
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 ({booking:saveBooking,etaForm:saveEta,mealForm:saveMeal})[e.target.id](e.target);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu)toggleMenu(false)});
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
window.addEventListener('storage',e=>{
 if(e.key!==storeKey)return;
 const before=records;
 records=read()||demo();
 const byId=new Map(before.map(r=>[r.id,r]));
 const changed=records.filter(r=>r.d===date&&JSON.stringify(r)!==JSON.stringify(byId.get(r.id)));
 if(modal==='reservation'){
   const was=picking;
   render();
   bedPicker();
   if(was&&!picking)showError('Seçtiğin yatak az önce ayrıldı. Lütfen boş bir yatak seç.');
   return;
 }
 if(page==='konakla'){availability();return}
 if(modal==='detail'){
   if(find(activeId))guestDetail(activeId);else closePanel();
 }
 if(!modal&&page==='bildirim')setURL('telefon',{id:activeId});
 render();
 if(!mobile&&!modal&&changed.length===1){
   const r=changed[0], old=byId.get(r.id);
   if(!old)tell(r.name+' · '+bedName(r.bed)+' ayrıldı.');
   else if(r.departed&&!old.departed)tell(r.name+' yola çıktı · Tahmini varış '+r.eta);
   else if(r.eta!==old.eta||r.note!==old.note)tell(r.name+' · Yeni varış bilgisi '+r.eta);
   else if(r.meal!==old.meal||r.diet!==old.diet)tell(r.name+' · Yemek bilgisi güncellendi.');
 }else if(!mobile&&!modal&&before.length===records.length+1){
   const gone=before.find(r=>r.d===date&&!find(r.id));
   if(gone)tell(gone.name+' · Rezervasyon iptal edildi.');
 }
});

// Link a guest row to its bed without scrolling the register out of place.
function highlight(target){
 const source=target?.closest?.('.rosterRow, .beds .bed');
 $$('.linked').forEach(el=>el.classList.remove('linked'));
 if(!source)return;
 const id=source.dataset.id||$('.dataRow',source)?.dataset.id;
 if(!id)return;
 const matches=$$('.beds .bed, .dataRow').filter(el=>el.dataset.id===id);
 matches.forEach(el=>(el.closest('.rosterRow')||el).classList.add('linked'));
}
for(const [enter,leave] of [['pointerover','pointerout'],['focusin','focusout']]){
 document.addEventListener(enter,e=>{if(!mobile&&!modal&&e.pointerType!=='touch')highlight(e.target)});
 document.addEventListener(leave,e=>{if(!mobile&&!modal&&e.pointerType!=='touch')highlight(e.relatedTarget)});
}
if(page==='bildirim'&&find(activeId)&&!find(activeId).sent&&!find(activeId).arrival){
 // Reproducible receipt for a fresh preview. Opening a URL never writes to storage.
 Object.assign(find(activeId),{eta:'18:00',sent:now,note:'Son köprüyü geçtim, biraz yavaş ilerliyorum.'});
}
render();
if(page==='yeni')reservation(null,Math.max(0,Math.min(32,parseInt(params.get('yatak'),10)||0)));
if(page==='misafir')guestDetail(activeId);
if(page==='saat')etaSheet();
if(page==='yemek')mealSheet();
if(page==='konakla')availability();
