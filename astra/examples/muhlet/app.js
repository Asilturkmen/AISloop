const $=s=>document.querySelector(s)
const app=$('#app'), modal=$('#modal')
const mobile=matchMedia('(max-width: 760px)')
const page=new URLSearchParams(location.search).get('ornek')
const KEY='muhlet.v1'
const esc=str=>String(str??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
let tasks=seed(), db=files.slice(), actor=mobile.matches?1:0
let localSnapshot='', storageBlocked=false
let pendingUpdate=null
try {
 localSnapshot=page?'':localStorage.getItem(KEY)||''
 const saved=localSnapshot?JSON.parse(localSnapshot):null
 if(saved){tasks=saved.tasks;db=saved.db}
} catch {storageBlocked=true}
if(page&&!['detay','avukat','ustlenildi'].includes(page))actor=0
let selected=TODAY, focus=1, owner=actor||-1, status='', tab='agenda', detailOpen=false, notified=false
let monthCursor=selected, toastTimer, editId, followRecord=false
const chosen=()=>tasks.find(t=>t.id===focus)
const fileFor=t=>db[t.file]
const avatar=id=>`<span class="face user${id}" aria-hidden="true">${users[id].split(' ').map(v=>v[0]).join('')}</span>`
const iconButton=(act,label,ic,size=19,extra='')=>`<button type="button" data-act="${act}" class="icbtn ${extra}" aria-label="${label}" title="${label}">${icon(ic,size)}</button>`
const pill=t=>`<span class="pill ${t.state}">${t.state==='done'?icon('check',14):'<i></i>'}${statuses[t.state]}</span>`
const urgent=t=>t.state!=='done'&&delta(t)<=60
const filtered=day=>tasks.filter(t=>t.due===day&&(owner<0||t.owner===owner)&&(!status||status===t.state)).sort(sortTasks)
const dateLine=()=>`<div class="date-line">${dateText(TODAY)}, ${weekdays[dayIndex(TODAY)]} <i></i> ${icon('clock',16)} ${NOW}</div>`
const tabs={agenda:['calendar','Ajanda'],files:['folder','Dosyalar'],team:['team','Ekip']}
function nav(){
 return `<nav>${Object.entries(tabs).map(([id,[ic,title]])=>`<button data-act="tab" data-key="${id}" class="${tab===id?'current':''}" ${tab===id?'aria-current="page"':''}>${icon(ic)}${title}</button>`).join('')}</nav>`
}
function header(){
 return `<header>
 <div class="bar"><div class="wrap barinner">
 <button class="brand" data-act="home"><img src="assets/isaret.svg" width="37" height="37" alt="">Mühlet</button>
 ${nav()}
 <div class="tools">${iconButton('search','Ara (⌘ K)','search',22)}
 ${iconButton('notices','Bildirimler','bell',22,notified?'':'unread')}
 <span class="separator"></span><button class="profile" data-act="profiles" aria-label="Kullanıcı değiştir, ${users[actor]}">${avatar(actor)}<span>${users[actor]}</span>${icon('down',16)}</button></div>
 </div></div>
 <div class="wrap hero">
 <div class="engraving"></div>
 <div><h1>${tab==='agenda'?'Süre ajandası':tabs[tab][1]}</h1>${dateLine()}</div>
 <button data-act="add" class="gold">${icon('plus',21)}Yeni süre</button>
 </div></header>`
}
function dots(items){
 return `<div class="dots">${items.slice(0,5).map(t=>`<i class="${urgent(t)?'red':t.state==='done'?'faint':''}"></i>`).join('')}</div>`
}
function calendarHint(date,list){
 const all=dateText(date)+' '+weekdays[dayIndex(date)]
 if(!list.length)return all+' · Süre yok'
 const complete=list.filter(t=>t.state==='done').length
 const critical=list.filter(urgent).length
 return [all,(list.length-complete)+' açık süre',critical?critical+' acil':'',complete?complete+' tamamlandı':''].filter(Boolean).join(' · ')
}
function calendar(){
 const monday=addDays(selected,-dayIndex(selected))
 return `<section class="week paper" aria-label="Haftalık takvim"><div class="weeknav">
 <button data-act="calendar" class="month">${month(selected)} ${selected.slice(0,4)} ${icon('down',16)}</button>
 <div class="move">${iconButton('prev','Önceki hafta','left',17)}<button data-act="today">Bugün</button>${iconButton('next','Sonraki hafta','right',17)}</div></div>
 <div class="days">${Array.from({length:7},(_,i)=>{
 const date=addDays(monday,i), list=filtered(date)
 return `<button data-act="day" data-key="${date}" class="day ${date===selected?'selected':''} ${date===TODAY?'today':''}" aria-pressed="${date===selected}" aria-label="${calendarHint(date,list)}" title="${calendarHint(date,list)}" tabindex="${date===selected?'0':'-1'}">
 <span><b>${dayNumber(date)}</b>${shortDays[i]}</span>${dots(list)}</button>`
 }).join('')}</div></section>`
}
function duration(t){
 const str=leftText(t)
 return str.length>11&&str.endsWith(' kaldı')?str.slice(0,-6)+'<span class="suffix"> kaldı</span>':str
}
function coming(list){
 if(!list.length||list.length>2||status||owner<0)return ''
 const next=tasks.filter(t=>t.state!=='done'&&t.due>selected&&t.owner===owner).sort(sortTasks)[0]
 if(!next)return ''
 return `<button class="upcoming" data-act="jump" data-key="${next.id}">${icon('calendar',21)}<span>${next.due===addDays(TODAY,1)?'Yarın':dateText(next.due,false)} · ${next.time}</span><strong>${esc(next.title)} <i>·</i> ${esc(fileFor(next)[1])}</strong>${icon('right',17)}</button>`
}
function dayTitle(){
 return selected===TODAY?'Bugün':selected===addDays(TODAY,1)?'Yarın':selected===addDays(TODAY,-1)?'Dün':dateText(selected,false)
}
function taskRow(t) {
 const [id,name]=fileFor(t)
 return `<button data-act="task" data-key="${t.id}" aria-pressed="${!mobile.matches&&focus===t.id}" class="task paper ${focus===t.id?'chosen':''} ${urgent(t)?'urgent':''} ${t.state==='done'?'done':''}">
 <span class="timing"><b>${t.time}</b><small>${t.state==='done'?icon('checked',16):t.due===TODAY?duration(t):t.due<TODAY?leftText(t):dateText(t.due,false,true)}</small></span>
 <span class="desc"><strong>${esc(t.title)}</strong><span>${esc(name)} <i>·</i> ${esc(id)}</span></span>
 <span class="who">${avatar(t.owner)}<span>${users[t.owner]}</span></span>
 ${pill(t)}${icon('right',17)}</button>`
}
function lateTasks(){
 return tasks.filter(t=>delta(t)<0&&t.state!=='done'&&(owner<0||t.owner===owner)).sort(sortTasks)
}
function pastWarning(){
 const late=lateTasks()
 if(!late.length)return ''
 return `<button class="past-warning" data-act="late">${icon('alert',18)}<strong>${late.length} işin süresi geçti.</strong>Görüntüle ${icon('right',16)}</button>`
}
function day(){
 const list=filtered(selected)
 if(!list.some(t=>t.id===focus))focus=list[0]?.id
 const t=chosen()
 return `${calendar()}${pastWarning()}<div class="workspace ${list.length?'':'blank'}">
 <section class="list"><div class="list-head">
 <h2>${dayTitle()}<span>${list.length}</span></h2>
 <div class="filters">
 <button class="outline ${owner>-1?'set':''}" data-act="owners">${icon('team',17)}${owner<0?'Tüm ekip':users[owner]}${icon('down',15)}</button>
 <button class="outline ${status?'set':''}" data-act="filters" aria-label="Duruma göre filtrele">${icon('filter',17)}<span>${statuses[status]||'Filtrele'}</span></button></div>
 </div>
 ${status?`<button class="clear-filter" data-act="resetStatus">${statuses[status]} ${icon('close',13)}</button>`:''}
 <div class="rows ${owner>=0?'personal':''}">${list.map(taskRow).join('')}</div>${coming(list)}
 </section>
 ${t?detail(t):empty()}</div>`
}
function empty(){
 const none=tasks.every(t=>t.due!==selected)
 const next=tasks.filter(t=>t.due>selected&&(owner<0||owner===t.owner)&&(!status||status===t.state)&&t.state!=='done').sort(sortTasks)[0]
 return `<section class="empty paper"><div class="empty-ill"><div>${shortDays[dayIndex(selected)]}<b>${dayNumber(selected)}</b></div>${icon('check',32)}</div>
 <h2>${none?'Süre kaydı yok':'Eşleşen süre yok'}</h2>
 <p>${none?(next?'Sıradaki iş '+dateText(next.due,false)+' '+weekdays[dayIndex(next.due)]+', saat '+next.time+' için kayıtlı.':'Henüz bir son gün eklenmedi.'):'Seçtiğiniz filtrelerle gösterilecek bir işlem bulunamadı.'}</p>
 ${none&&next?`<button class="outline" data-act="jump" data-key="${next.id}">Sıradaki işe git ${icon('arrow',18)}</button>`:`<button class="outline" data-act="${none?'add':'clear'}">${none?icon('plus',18)+'Yeni süre ekle':'Filtreleri temizle'}</button>`}</section>`
}
function detail(t) {
 const [id,name,court]=fileFor(t)
 const review=t.state==='review', done=t.state==='done'
 const action={review:'Hesabı kontrol et',active:'İşi tamamla',assigned:t.owner===actor?'İşi üstlen':'Sorumluyu görüntüle',done:'Yeniden aç'}[t.state]
 return `<aside class="detail paper ${done?'finished':''} ${detailOpen?'show':''}" aria-label="Süre ayrıntıları">
 <div class="mobile-bar">${iconButton('back','Geri','left',24)}Süre detayı${done?'<span class="icbtn"></span>':iconButton('edit','Düzenle','edit')}</div>
 <div class="file-head">
 <button class="file-id" data-act="file" data-key="${t.file}">${icon('folder',18)} ${esc(id)}</button>
 ${!done?iconButton('edit','Süreyi düzenle','edit',18):''}${pill(t)}
 </div>
 <h2>${esc(t.title)}</h2>
 <div class="case-name">${esc(name)}</div>
 <div class="court">${esc(court)}</div>
 <div class="calc-card">
 <button data-act="calculation" class="calc-title">Süre hesabı ${icon('info',16)}</button>
 ${timeline(t)}
 <div class="verified ${review?'wait':''}">${icon(review?'clock':'shield',17)}${review?'İkinci kişi kontrolü bekleniyor':'Hesabı '+users[t.verifier]+' doğruladı'}</div>
 </div>
 <div class="responsible">${avatar(t.owner)}<div><small>Sorumlu avukat</small>${users[t.owner]}</div>
 ${done?'':'<button class="link" data-act="assign">Değiştir</button>'}</div>
 ${done?`<div class="outcome">${icon('checked',18)}${users[t.history.at(-1)[1]]} tamamladı <time>${t.history.at(-1)[0]}</time></div>`:''}
 <div class="recent">
 <div><b>Son işlemler</b><button class="link" data-act="history">Tüm geçmiş ${icon('right',14)}</button></div>
 ${t.history.slice(-2).reverse().map(([when,u,action])=>`<div class="event"><span><b>${users[u]}</b> · ${esc(action)}</span><small>${when}</small></div>`).join('')}
 </div>
 <div class="message-slot"></div>
 <div class="mobile-time ${urgent(t)?'urgent':''}">${icon('clock',17)}${leftText(t)}</div>
 <div class="actions">${iconButton('history','İşlem geçmişi','history',21,'outline')}
 <button class="primary" data-act="${t.state}">${icon(review?'shield':done?'undo':t.state==='assigned'?'person':'check',20)}${action}</button></div>
 </aside>`
}
function timeline(t) {
 return `<div class="timeline">
 <div>Tebliğ tarihi<strong>${dateText(t.date,true,true)}</strong></div>
 <div class="span"><span>${t.n} ${t.work?'iş ':''}gün</span></div>
 <div class="end ${urgent(t)?'urgent':''}">Son gün · ${t.time}<strong>${dateText(t.due,true,true)}</strong></div>
 </div>`
}
function render(){
 const before=document.activeElement
 const lastFocus=app.contains(before)?before.dataset:{}
 const closingDetail=before?.closest('.detail.show')&&!detailOpen
 if($('#notice').parentElement!==document.body){
 const n=$('#notice')
 n.classList.remove('visible')
 document.body.append(n)
 }
 app.innerHTML=header()+`<main class="wrap">${tab==='agenda'?day():directory()}</main><footer class="wrap">Mühlet <i>·</i> Örnek büro verileri <i>·</i> 22 Aralık 2026, 13:20</footer><div class="bottom">${nav()}</div>`
 const full=detailOpen&&mobile.matches&&$('.detail.show')
 if(!full)detailOpen=false
 document.body.classList.toggle('lock',!!full)
 if(full){
  app.querySelectorAll('header,.bottom,footer,.week,.list,.past-warning').forEach(node=>node.inert=true)
  full.setAttribute('role','dialog')
  full.setAttribute('aria-modal','true')
 }
 if(modal.open)return
 let target
 if(full&&lastFocus.act){
  target=full.querySelector('[data-act="'+lastFocus.act+'"]')||full.querySelector('[data-act="back"]')
 }else if(closingDetail){
  target=$('.task.chosen')
 }else if(lastFocus.act==='day'){
  target=$('.days .selected')
 }else if(lastFocus.act){
  target=[...app.querySelectorAll('[data-act="'+lastFocus.act+'"]')].find(n=>n.offsetWidth&&n.dataset.key===lastFocus.key)
 }
 if(target?.offsetWidth)target.focus({preventScroll:true})
}
function save(){
 if(page||storageBlocked)return
 try {
  localSnapshot=JSON.stringify({tasks,db})
  localStorage.setItem(KEY,localSnapshot)
 } catch {storageBlocked=true}
}
// Aynı tarayıcıdaki diğer sekmelerden gelen kayıtları izle.
// Kullanıcı bir formu dolduruyorsa, üzerinde çalıştığı kaydı sessizce değiştirme.
function syncFromStorage(){
 if(page||storageBlocked)return
 try {
  const raw=localStorage.getItem(KEY)||''
  if(raw===localSnapshot)return
  const fresh=raw?JSON.parse(raw):{tasks:seed(),db:files.slice()}
  const id=$('#editor')&&modal.open?editId:focus
  const changed=id&&JSON.stringify(tasks.find(t=>t.id===id))!==JSON.stringify(fresh.tasks.find(t=>t.id===id))
  if(modal.open&&changed){
   pendingUpdate={id}
   if(!$('#stale')){
    const tip=document.createElement('div')
    tip.id='stale'
    tip.innerHTML=`<p>Bu kayıt başka bir sekmede değişti. Eski verilerle işlem yapmamak için güncel kaydı açın.</p><button class="link" data-act="reloadRecord">Güncel kaydı aç ${icon('right',16)}</button>`
    modal.prepend(tip)
    modal.scrollTop=0
    modal.querySelectorAll('button:not([data-act="close"]):not([data-act="reloadRecord"])').forEach(b=>b.disabled=true)
   }
   return
  }
  tasks=fresh.tasks;db=fresh.db;localSnapshot=raw
  notified=false
  if(detailOpen&&!filtered(selected).some(t=>t.id===focus))detailOpen=false
  render()
 } catch {storageBlocked=true}
}
window.addEventListener('storage',e=>{if(e.key===KEY)syncFromStorage()})
modal.addEventListener('close',()=>{
 if(pendingUpdate){pendingUpdate=null;syncFromStorage()}
})
function notify(text){
 clearTimeout(toastTimer)
 const n=$('#notice')
 if(detailOpen&&mobile.matches&&$('.message-slot'))$('.message-slot').append(n)
 n.innerHTML=icon('checked',21)+`<span>${esc(text)}</span>`+iconButton('hide','Kapat','close',16)
 n.inert=false
 n.classList.add('visible')
 toastTimer=setTimeout(hideNotice,4800)
}

const workFor=id=>tasks.filter(t=>t.owner===id&&t.state!=='done').sort(sortTasks)
function teamItem(t){
 return rowLink(t,fileFor(t)[1],true)
}
function hideNotice(){
 const n=$('#notice')
 n.inert=true
 n.classList.remove('visible')
}
function directory(){
 if(tab==='team'){
 return `<section class="directory team-list">${users.slice(1).map((name,i)=>{
 const id=i+1,work=workFor(id),todayCount=work.filter(t=>t.due===TODAY).length
 return `<article class="paper member"><button class="member-head" data-act="member" data-key="${id}">${avatar(id)}<div><h2>${name}</h2><p>Bugün ${todayCount?todayCount+' iş':'işi yok'} · ${work.length} açık süre</p></div><span class="link">Tümü ${icon('right',16)}</span></button>
 <div class="member-tasks">${work.slice(0,2).map(teamItem).join('')||'Açık süre yok.'}</div></article>`
 }).join('')}</section>`
 }
 return `<section class="directory file-list">${db.map(([id,name,court],index)=>{
 const list=tasks.filter(t=>t.file===index&&t.state!=='done').sort(sortTasks)
 return `<button data-act="file" data-key="${index}" class="paper file-card"><span class="file-id">${icon('folder',19)} ${esc(id)}</span><h2>${esc(name)}</h2><p>${esc(court)}</p><div>${list.length} açık süre ${icon('right',17)}</div></button>`
 }).join('')}</section>`
}
function rowLink(t,caption,withStatus=false){
 const next=caption||fileFor(t)[1]+' · '+users[t.owner]
 return `<button class="item" data-act="jump" data-key="${t.id}">
 <div>${esc(t.title)}<small>${esc(next)}</small></div>${withStatus?pill(t):''}
 <span class="mini-time ${urgent(t)?'urgent':''}">${t.state==='done'?'Tamamlandı':stamp(t.due,t.time)}</span>${icon('right',16)}</button>`
}
function dialog(title,html,kind=''){
 modal.className=kind
 modal.setAttribute('aria-labelledby','dialog-title')
 modal.innerHTML=`<div class="dialog-header"><h2 id="dialog-title">${title}</h2>${iconButton('close','Kapat','close',21)}</div>${html}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 modal.querySelector('[autofocus]')?.focus()
}
function close(){if(modal.open)modal.close()}
function buttonRow(act,label,disabled=false,cancel='Vazgeç'){
 return `<div class="buttons"><button type="button" data-act="close" class="outline">${cancel}</button><button type="button" class="primary" data-act="${act}" ${disabled?'disabled':''}>${label}</button></div>`
}
function picker(kind){
 const labels={profiles:'Kullanıcı değiştir',owners:'Sorumlu avukat',assign:'Sorumluyu değiştir',filters:'Durum filtresi'}
 const active={profiles:actor,owners:owner,assign:chosen()?.owner,filters:status}[kind]
 let items=users.map((name,id)=>[id,avatar(id),name,kind==='profiles'?(id?'Avukat':'Büro yöneticisi'):''])
 if(kind!=='profiles')items=items.slice(1)
 if(kind==='owners')items.unshift([-1,icon('team'),'Tüm ekip'])
 if(kind==='filters')items=[['','','Tüm durumlar'],...Object.entries(statuses).map(([k,v])=>[k,'',v])]
 dialog(labels[kind],(kind==='assign'?'<p class="intro">Yeni sorumlunun işi üstlenmesi gerekir. Yapılmış süre kontrolü korunur.</p>':'')+
 items.map(([id,graphic,title,sub])=>`<button class="item ${id===active?'picked':''}" data-act="select-${kind}" data-key="${id}">${graphic}<div>${title}${sub?`<small>${sub}</small>`:''}</div>${id===active?icon('check'):''}</button>`).join('')+(kind==='profiles'?'<p class="fine">Örnek büro verileri · 22 Aralık 2026, 13:20<br>Bu oturumda zamanı sabit tutuyoruz. Farklı görevleri denemek için profil seçebilirsiniz.</p>':''),'picker')
}
function monthGrid(){
 const first=monthCursor.slice(0,7)+'-01',start=addDays(first,-dayIndex(first))
 dialog(`${month(first)} ${first.slice(0,4)}`,`<div class="month-tools">${iconButton('prevMonth','Önceki ay','left')}<button data-act="today">Bugün</button>${iconButton('nextMonth','Sonraki ay','right')}</div>
 <div class="month-grid">${shortDays.map(d=>'<b>'+d+'</b>').join('')}
 ${Array.from({length:42},(_,i)=>{
 const d=addDays(start,i)
 return `<button data-act="day" data-key="${d}" class="day ${d===selected?'selected':''} ${d===TODAY?'today':''} ${month(d)===month(first)?'':'different'}">${dayNumber(d)}${dots(filtered(d))}</button>`
 }).join('')}</div>`)
}
function historyView(){
 const t=chosen()
 dialog('İşlem geçmişi',`<p class="intro">${esc(t.title)} · ${esc(fileFor(t)[0])}</p><div class="log">${t.history.slice().reverse().map(([when,u,action])=>`<div><b>${users[u]}</b><time>${when}</time><p>${esc(action)}</p></div>`).join('')}</div>`)
}
function infoView(id){
 const [nr,name,court]=db[id], all=tasks.filter(t=>t.file===id).sort(sortTasks)
 dialog(esc(name),`<p class="intro">${esc(nr)} · ${esc(court)}</p>${all.map(t=>rowLink(t,users[t.owner]+' · '+statuses[t.state])).join('')}
 <div class="buttons"><button class="primary" data-act="fileAdd" data-key="${id}">${icon('plus',18)}Yeni süre</button></div>`)
}
function showSearch(){
 dialog('Ajandada ara',`<input type="search" id="search" placeholder="Dosya no, müvekkil, süre veya avukat" aria-label="Ara" autofocus>
 <div id="results"></div>`)
 const filter=()=>{
 const query=$('#search').value.trim().toLocaleLowerCase('tr')
 const hits=tasks.filter(t=>[t.title,...fileFor(t),users[t.owner]].join(' ').toLocaleLowerCase('tr').includes(query)).sort(sortTasks)
 $('#results').innerHTML=hits.map(t=>rowLink(t)).join('')||'<p class="intro">Bu aramayla eşleşen kayıt yok.</p>'
 }
 $('#search').oninput=filter
 filter()
}
function notices(){
 notified=true
 $('.unread')?.classList.remove('unread')
 const hits=tasks.filter(t=>(urgent(t)||t.state==='review'||t.state==='assigned')&&(!actor||t.owner===actor||t.state==='review')).sort(sortTasks)
 dialog('Bildirimler',hits.map(t=>rowLink(t,(urgent(t)?leftText(t):t.state==='review'?statuses.review:'Henüz üstlenilmedi')+' · '+users[t.owner])).join('')||'<p class="intro">Bekleyen bildirim yok.</p>')
}
function formula(t){
 return `<p class="fine">Tebliğ günü sayılmaz. ${t.work?'Cumartesi ve pazar günleri atlanır.':'Hafta sonları dahildir.'} Başka tatil veya erteleme uygulanmaz. Bu örnek kural yalnızca kurgusal büroya aittir.</p>`
}
function countGrid(t){
 const first=addDays(t.date,-dayIndex(t.date))
 const last=addDays(t.due,6-dayIndex(t.due))
 let days='',count=0,previousMonth
 for(let d=first;d<=last;d=addDays(d,1)){
 const start=d===t.date,end=d===t.due
 const outside=d<t.date||d>t.due,skipped=t.work&&dayIndex(d)>4
 const included=!(start||outside||skipped)
 if(included)count++
 const label=start?'Tebliğ':included?count+'. gün':!outside&&skipped?'—':''
 const mark=month(d)!==previousMonth&&t.date.slice(0,7)!==t.due.slice(0,7)
 const caption=start?'Tebliğ tarihi':end?'Son gün':skipped?'Hafta sonu':label
 days+=`<div class="count-date ${start?'start':end?'last':included?'included':outside?'outside':'skipped'}" title="${dateText(d)} ${caption}">
 ${dayNumber(d)}${mark?' '+month(d).slice(0,3):''}<small>${label}</small></div>`
 previousMonth=month(d)
 }
 const range=t.date.slice(0,7)===t.due.slice(0,7)?month(t.date)+' '+t.date.slice(0,4):month(t.date)+' '+t.date.slice(0,4)+' – '+month(t.due)+' '+t.due.slice(0,4)
 return `<div class="count-head"><strong>${range}</strong><span>${t.n} ${t.work?'iş':'takvim'} günü</span></div>
 <div class="count-grid">${shortDays.map(x=>'<b>'+x+'</b>').join('')}</div>
 <div class="count-grid count-days">${days}</div>`
}
function calculation(){
 const t=chosen(), needs=t.state==='review',self=t.creator===actor
 dialog(needs?'Süre kontrolü':'Süre hesabı',`<p class="intro">${esc(t.title)} · ${esc(fileFor(t)[1])}</p>
 <div class="calc-card">${timeline(t)}</div>
 ${countGrid(t)}
 ${formula(t)}
 <div class="reviewer">${avatar(t.creator)}<span><b>${users[t.creator]} kaydetti.</b>${needs?(self?'Hesabı bir başka kişi doğrulamalı.':'Tebliğ tarihini, gün sayısını ve saati tebligatla karşılaştırın.'):users[t.verifier]+' hesabı doğruladı.'}</span></div>
 ${needs?`<div class="buttons"><button data-act="edit" class="outline">${icon('edit',16)}Düzenle</button>
 <button data-act="${self?'profiles':'verify'}" class="primary">${icon(self?'team':'shield',18)}${self?'Kullanıcı değiştir':'Hesabı doğrula'}</button></div>`:buttonRow('history','İşlem geçmişi',false,'Kapat')}`,'count-dialog')
}
function actionDialog(action){
 const t=chosen()
 const options={
 active:['İşi tamamla','İşlem yapıldı mı? Tamamlandığında açık süreler arasından çıkar ve işlem geçmişine kaydedilir.','complete','Tamamlandı olarak kaydet'],
 done:['İşi yeniden aç','Kayıt, aynı sorumlu ve son gün ile tekrar açık süreler arasına alınacak.','reopen','Yeniden aç'],
 assigned:['İşi üstlen',users[actor]+' olarak bu sürenin takibini üstleniyorsunuz.','take','İşi üstlen']
 }
 if(action==='assigned'&&actor!==t.owner){
 dialog('Sorumlu avukat',`<p class="intro">${users[t.owner]} bu işi henüz üstlenmedi. İşi yalnızca atanan avukat üstlenebilir.</p>
 <div class="buttons"><button data-act="assign" class="outline">Değiştir</button><button data-act="profiles" class="primary">Kullanıcı değiştir</button></div>`)
 return
 }
 if(action==='active'&&actor&&actor!==t.owner){
 dialog('İşi tamamla',`<p class="intro">Bu işi sorumlu avukat ${users[t.owner]} veya büro yöneticisi tamamlayabilir.</p>${buttonRow('profiles','Kullanıcı değiştir')}`)
 return
 }
 const [title,body,act,button]=options[action]
 dialog(title,`<div class="confirm-card"><div>${icon('folder',18)} ${esc(fileFor(t)[0])}</div><h3>${esc(t.title)}</h3>${esc(fileFor(t)[1])} · ${users[t.owner]}<br>${dateText(t.due)}, ${t.time}</div>
 <p class="intro">${body}</p>${action==='active'?'<label>İşlem notu (isteğe bağlı)<input id="note" maxlength="140" placeholder="Örn. teslim numarası"></label>':''}${buttonRow(act,button)}`)
}
function commit(t,action,message){
 t.history.push([stamp(TODAY,NOW),actor,action])
 save()
 close()
 selected=t.due;focus=t.id;tab='agenda'
 if(status&&status!==t.state)status=''
 if(owner>=0&&owner!==t.owner)owner=-1
 render()
 if(storageBlocked)notify('Tarayıcı verileri saklayamadı. Değişiklikler yalnızca bu sekmede görünür.')
 else if(!mobile.matches&&t.state==='done')hideNotice()
 else notify(message)
}
function transition(act,k){
 const t=chosen()
 if(!t)return
 switch(act){
 case 'select-assign':
   if(t.owner===+k||t.state==='done')return close()
   t.owner=+k
   if(t.state!=='review')t.state='assigned'
   return commit(t,users[k]+' adlı avukata atadı.','Yeni sorumlu avukat '+users[k]+'.')
 case 'verify':
   if(t.state!=='review'||t.creator===actor)return
   t.verifier=actor;t.state='assigned'
   return commit(t,'Süre hesabını doğruladı.','Hesap doğrulandı. '+users[t.owner]+' işi üstlenebilir.')
 case 'take':
   if(t.state!=='assigned'||t.owner!==actor)return
   t.state='active'
   return commit(t,'İşi üstlendi.','İşi üstlendiniz.')
 case 'complete':
   if(t.state!=='active'||(actor&&actor!==t.owner))return
   t.state='done';detailOpen=false
   return commit(t,'İşi tamamladı. '+($('#note')?.value.trim()||''),t.title+' tamamlandı.')
 case 'reopen':
   if(t.state!=='done')return
   t.state='active'
   return commit(t,'İşi yeniden açtı.','İş yeniden açıldı.')
 }
}

const option=(v,name,selected=false)=>`<option value="${v}" ${selected?'selected':''}>${esc(name)}</option>`
function formattedDate(d){
 return d?d.split('-').reverse().join('.'):''
}
function readDate(k){
 const value=$('#'+k).value.trim()
 if(!/^\d{2}\.\d{2}\.\d{4}$/.test(value))return ''
 const d=value.split('.').reverse().join('-')
 return !isNaN(local(d))&&iso(local(d))===d&&d>='2000-01-01'&&d<=(k==='date'?'2099-12-31':'2100-12-31')?d:''
}
function dateField(id,value,title,required){
 return `<div class="date-field"><label for="${id}">${title}</label>
 <div class="field-box"><input id="${id}" value="${formattedDate(value)}" type="text" maxlength="10" inputmode="numeric" placeholder="GG.AA.YYYY" ${required?'required':''} autocomplete="off">
 <span class="field-icon">${icon('date',18)}<input type="date" data-target="${id}" aria-label="Takvimden seç" value="${value}" min="2000-01-01" max="${required?'2099':'2100'}-12-31"></span></div></div>`
}
function markValidity(el,valid,msg){
 el.setCustomValidity(valid?'':msg)
 if(valid||el===document.activeElement||!el.value)el.removeAttribute('aria-invalid')
 else el.setAttribute('aria-invalid','true')
}
function checkFields(){
 for(const key of ['date','expected']){
 const el=$('#'+key),d=readDate(key)
 markValidity(el,d||(!el.required&&!el.value),'Geçerli bir tarih girin. Örnek 22.12.2026')
 if(d)modal.querySelector('[data-target="'+key+'"]').value=d
 }
 markValidity($('#time'),/^([01]\d|2[0-3]):[0-5]\d$/.test($('#time').value),'Saati 00:00 ile 23:59 arasında girin.')
}
function formatKey(e){
 const el=e.target
 if(el.dataset.target)$('#'+el.dataset.target).value=formattedDate(el.value)
 if(!['time','date','expected'].includes(el.id)||e.inputType?.startsWith('delete')||el.selectionStart!==el.value.length)return
 const digits=el.value.replace(/\D/g,'')
 el.value=el.id==='time'?digits.slice(0,4).replace(/^(\d{2})(\d)/,'$1:$2'):digits.slice(0,8).replace(/^(\d{2})(\d)/,'$1.$2').replace(/^(\d{2}\.\d{2})(\d)/,'$1.$2')
}
function editor(t=null,file='',example=false){
 editId=t?.id
 const initial=t||{rule:0,file:example?5:file,owner:example?4:actor||'',n:7,time:'17:00',date:example?'2026-12-18':TODAY,work:false}
 dialog(t?'Süreyi düzenle':'Yeni süre',`<form id="editor" novalidate>
 <div class="editor-grid">
 <div class="form-col">
 <label>Dosya<select id="file" required>${option('','Dosya seçin')+db.map(([nr,name],i)=>option(i,nr+' · '+name,initial.file===i)).join('')+option('new','+ Yeni dosya oluştur')}</select></label>
 <div class="new-file" hidden><div class="pair"><label>Dosya no<input id="number" maxlength="25" placeholder="2026/…"></label><label>Müvekkil<input id="client" maxlength="45"></label></div><label>Kurum<input id="court" maxlength="64"></label></div>
 <div class="pair">
 <label>İşlem türü<select id="rule">${rules.map(([name],i)=>option(i,name,initial.rule===i)).join('')}</select></label>
 <label>Sorumlu avukat<select id="owner" required>${option('','Avukat seçin')+users.slice(1).map((name,i)=>option(i+1,name,initial.owner===i+1)).join('')}</select></label>
 </div>
 <label id="extra" hidden>İşlem adı<input id="custom" value="${esc(t?.title)}" maxlength="56"></label>
 <div class="pair">${dateField('date',initial.date,'Tebliğ tarihi',true)}
 <label>Bitiş saati<div class="field-box"><input id="time" type="text" inputmode="numeric" placeholder="SS:DD" maxlength="5" required value="${initial.time}"><span class="field-icon">${icon('clock',18)}</span></div></label></div>
 <div class="pair rule-pair">
 <label>Gün sayısı<input type="number" id="n" min="1" max="365" required value="${initial.n}"></label>
 <label>Sayım yöntemi<select id="work">${option(0,'Takvim günü')+option(1,'İş günü',initial.work)}</select></label></div>
 ${dateField('expected',example?'2026-12-24':'','<span>Elle hesaplanan son gün <em>(isteğe bağlı)</em></span>',false)}
 <div id="conflict" role="alert"></div>
 </div>
 <section class="summary" aria-live="polite"></section>
 </div>
 <div class="buttons"><button type="button" class="outline" data-act="close">Vazgeç</button><button type="submit" class="primary" id="submit">${icon('shield',18)}Kontrole gönder</button></div>
 </form>`,'editor-modal')
 const form=$('#editor')
 form.oninput=e=>{
 formatKey(e)
 if(e.target.id==='rule'){
 $('#n').value=rules[+e.target.value][1]
 $('#work').value='0'
 }
 e.target.setCustomValidity?.('')
 const field=e.target.dataset.target?$('#'+e.target.dataset.target):e.target
 if(field.id){
 $('#error-'+field.id)?.remove()
 field.removeAttribute('aria-invalid')
 field.removeAttribute('aria-describedby')
 }
 preview()
 }
 form.addEventListener('focusout',e=>{
 if(e.target.validity&&!e.target.validity.valid)e.target.setAttribute('aria-invalid','true')
})
 form.onsubmit=e=>{e.preventDefault();submitEditor()}
 preview()
}
function preview(){
 const val=id=>$('#'+id).value
 const create=val('file')==='new'
 $('.new-file').hidden=!create
 for(const id of ['number','client','court']){
 $('#'+id).required=create
 if(!create)$('#'+id).setCustomValidity('')
 }
 const rule=+val('rule'),other=rule===rules.length-1
 $('#extra').hidden=!other
 $('#custom').required=other
 if(!other)$('#custom').setCustomValidity('')
 checkFields()
 const n=+val('n'), date=readDate('date'),time=val('time'),work=val('work')==='1'
 const valid=date&&time&&$('#time').validity.valid&&$('#n').validity.valid&&$('#date').validity.valid
 const due=valid?calculate(date,n,work):''
 const expected=readDate('expected')
 const conflict=due&&expected&&expected!==due
 $('#submit').disabled=!!conflict||!!pendingUpdate
 if(conflict)$('#expected').setAttribute('aria-invalid','true')
 $('#conflict').innerHTML=conflict?`<div class="error">${icon('alert',19)}<div><b>Tarihler uyuşmuyor</b>
 <p>Girdiğiniz tarih ${dateText(expected)}. Hesaplanan tarih ${dateText(due)}. Tebliğ tarihini ve gün sayısını kontrol edin.</p><button type="button" class="link" data-act="correct">${dateText(due)} tarihini kullan</button></div></div>`:''
 const first=valid?calculate(date,1,work):''
 $('.summary').innerHTML=valid?`<div class="result-date"><div>${icon('calendar',17)} Hesaplanan son gün</div>
 <h3>${dateText(due)}</h3>${weekdays[dayIndex(due)]} · ${time}</div>
 <div class="sum-body"><b>Süre hesabı</b>
 <div class="steps">
 <div>Tebliğ<strong>${dateText(date,true,true)}</strong></div>
 <div>İlk gün<strong>${dateText(first,true,true)}</strong></div>
 <div>Süre<strong>${n} ${work?'iş':'takvim'} günü</strong></div>
 </div>${formula({work})}
 ${due+' '+time<=TODAY+' '+NOW?`<p class="warning">${icon('alert',18)} Bu süre geçmiş. Kayıt gecikmiş olarak görünecek.</p>`:''}
 <div class="review-hint">${icon('shield',20)}${editId?'Değişiklikten sonra süre yeniden kontrol bekler.':'Kaydın ardından ikinci bir kişi bu hesabı doğrulamalı.'}</div>
 </div>`:'<div class="sum-body">Hesaplama için geçerli bir tarih, saat ve gün sayısı girin.</div>'
 if(!valid||conflict||!$('#expected').validity.valid)return
 return {due,date,time,n,work,owner:+val('owner'),file:+val('file'),rule,title:other?val('custom').trim():rules[rule][0],creator:actor,verifier:null,state:'review'}
}
function validateForm(){
 const form=$('#editor')
 form.querySelectorAll('.input-error').forEach(el=>el.remove())
 let first=null
 for(const el of form.querySelectorAll('input,select')){
 if(!el.offsetWidth||el.type==='date')continue
 let msg=''
 if(!el.value&&el.required)msg=el.tagName==='SELECT'?'Bir seçim yapın.':'Bu alanı doldurun.'
 else if(!el.validity.valid)msg=el.id==='n'?'1 ile 365 arasında tam gün girin.':el.validationMessage
 if(msg){
 if(!first)first=el
 el.setAttribute('aria-invalid','true')
 el.setAttribute('aria-describedby','error-'+el.id)
 const block=document.createElement('small')
 block.className='input-error'
 block.id='error-'+el.id
 block.textContent=msg
 ;(el.closest('.date-field')||el.closest('label')).append(block)
 }else{
 el.removeAttribute('aria-describedby')
 if(el.id!=='expected'||!$('#conflict').innerText)el.removeAttribute('aria-invalid')
 }
 }
 if(first)first.focus()
 return !first
}
function submitEditor(){
 syncFromStorage()
 if(pendingUpdate)return
 const t=preview()
 if(!validateForm())return
 if(!t)return
 const create=$('#file').value==='new'
 for(const el of modal.querySelectorAll('input:not([type])')){
 if(el.required&&!el.value.trim()){el.setCustomValidity('Bu alanı doldurun.');validateForm();return}
 }
 const old=tasks.find(t=>t.id===editId)
 if(create){
 const added=['number','client','court'].map(k=>$('#'+k).value.trim())
 if(db.some(d=>d[0].toLowerCase()===added[0].toLowerCase())){
 $('#number').setCustomValidity('Bu dosya numarası kayıtlı. Listeden seçebilirsiniz.')
 validateForm()
 return
 }
 t.file=db.push(added)-1
 }
 t.id=editId||Math.max(...tasks.map(x=>x.id))+1
 t.history=old?old.history.slice():[]
 if(old) tasks[tasks.indexOf(old)]=t
 else tasks.push(t)
 const changed=old?'Kaydı düzenledi. Önceki son gün '+stamp(old.due,old.time)+'.':'Yeni süre kaydetti.'
 detailOpen=false
 commit(t,changed+' Kontrole gönderdi.','Süre kaydedildi. İkinci kişi kontrolü bekleniyor.')
 window.scrollTo(0,0)
}
function jump(id){
 const t=tasks.find(t=>t.id===+id)
 tab='agenda'; selected=t.due;focus=t.id;status=''
 if(t.owner!==owner)owner=-1
 detailOpen=mobile.matches
 window.scrollTo(0,0)
}
function chooseDay(d){
 tab='agenda';selected=d;focus=null;detailOpen=false
}
function run(act,key){
 if(['select-assign','complete','take','reopen','verify'].includes(act))syncFromStorage()
 if(pendingUpdate&&!['close','reloadRecord'].includes(act))return
 switch(act){
 case 'reloadRecord':{
   const id=pendingUpdate?.id
   close();pendingUpdate=null;syncFromStorage()
   if(tasks.some(t=>t.id===id))jump(id)
   render()
   return
 }
 case 'hide':return hideNotice()
 case 'close':return close()
 case 'home':case 'tab':tab=key||'agenda';detailOpen=false;status='';owner=actor||-1;selected=TODAY;focus=null;window.scrollTo(0,0);break
 case 'today':chooseDay(TODAY);break
 case 'prev':case 'next':chooseDay(addDays(selected,act==='prev'?-7:7));break
 case 'calendar':monthCursor=selected;return monthGrid()
 case 'prevMonth':case 'nextMonth':{
 const d=local(monthCursor.slice(0,7)+'-01')
 d.setUTCMonth(d.getUTCMonth()+(act==='nextMonth'?1:-1))
 monthCursor=iso(d)
 return monthGrid()
 }
 case 'day':chooseDay(key);break
 case 'task':focus=+key;detailOpen=mobile.matches;break
 case 'back':detailOpen=false;break
 case 'profiles':followRecord=modal.open&&!!chosen()&&tab==='agenda';return picker(act)
 case 'owners':case 'filters':case 'assign':return picker(act)
 case 'select-profiles':
   actor=+key;notified=false;owner=actor||-1;status='';detailOpen=false
   if(followRecord&&chosen())jump(focus)
   followRecord=false
   break
 case 'select-owners':owner=+key;break
 case 'select-filters':status=key;break
 case 'resetStatus':status='';break
 case 'clear':owner=-1;status='';break
 case 'jump':jump(key);break
 case 'file':return infoView(+key)
 case 'member':return dialog(users[key],workFor(+key).map(teamItem).join('')||'<p class="intro">Açık süre yok.</p>','all-assignments')
 case 'notices':return notices()
 case 'late':return dialog('Geçen süreler',lateTasks().map(t=>rowLink(t,users[t.owner]+' · '+leftText(t))).join(''))
 case 'search':return showSearch()
 case 'history':return historyView()
 case 'calculation':case 'review':return calculation()
 case 'active':case 'assigned':case 'done':return actionDialog(act)
 case 'verify':case 'select-assign':case 'complete':case 'take':case 'reopen':return transition(act,key)
 case 'add':return editor()
 case 'fileAdd':return editor(null,+key)
 case 'edit':return editor(chosen())
 case 'correct':{
 const el=$('#expected')
 el.value=''
 const result=preview()
 if(result)el.value=formattedDate(result.due)
 preview();el.focus();return
 }
 default:return
 }
 close()
 render()
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('button[data-act]')
 if(trigger)run(trigger.dataset.act,trigger.dataset.key)
 else if(e.target===modal&&!modal.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)){
 const rect=modal.getBoundingClientRect()
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close()
 }
})
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!modal.open){e.preventDefault();showSearch()}
 if(e.key==='Escape'&&!modal.open&&detailOpen)run('back')
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return
 const isDay=e.target.closest('.days .day')
 const isRow=e.target.closest('.rows .task')
 if(isDay){
  const offset={ArrowRight:1,ArrowLeft:-1,ArrowUp:-7,ArrowDown:7,Home:-dayIndex(selected),End:6-dayIndex(selected)}[e.key]
  if(offset===undefined)return
  e.preventDefault()
  chooseDay(addDays(selected,offset))
  render()
 }else if(isRow&&['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault()
  const next=e.key==='ArrowDown'?isRow.nextElementSibling:isRow.previousElementSibling
  if(next){
   next.focus()
   if(!mobile.matches)run('task',next.dataset.key)
  }
 }
})
mobile.addEventListener('change',()=>{detailOpen=false;render()})
if(page==='bos')chooseDay('2026-12-27')
if(page==='ekip')tab='team'
if(page==='dosyalar')tab='files'
if(page==='kontrol'){focus=2;detailOpen=mobile.matches}
if(page==='avukat'||page==='detay'||page==='ustlenildi'){
 actor=1;owner=1;focus=page==='detay'||page==='ustlenildi'?4:1;detailOpen=page==='detay'||page==='ustlenildi'
}
render()
if(page==='hata')editor(null,'',true)
if(page==='yeni')editor()
if(page==='ustlenildi')transition('take')
if(page==='tamamlandi')transition('complete')
if(page==='kontrol')calculation()
