const $=q=>document.querySelector(q)
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
const paths={
 plus:"M12 5v14M5 12h14",down:"m6 9 6 6 6-6",right:"m9 6 6 6-6 6",back:"m10 5-7 7 7 7M3 12h18",
 close:"m6 6 12 12M6 18 18 6",check:"m4 12 5 5L20 6",
 search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
 edit:"M15 5l4 4m-3-5 1.5-1.5a2.8 2.8 0 0 1 4 4L8 20l-6 2 2-6Z",
 alert:"M10.4 4a1.85 1.85 0 0 1 3.2 0l8.3 14A1.95 1.95 0 0 1 20.2 21H3.8a1.95 1.95 0 0 1-1.7-3ZM12 9v4m0 3.5v.25",
 fire:"M12 2C13 8 4 9 4 15a8 8 0 0 0 16 0c0-3-1.5-6-4-8 0 2-1 3-2 3.5C15 7 14 4 12 2ZM12 22c-5-1-3-5 0-8 3 3 5 7 0 8Z",
 wind:"M2 8h11a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M5 16h8a3 3 0 1 1-3 3",
 sort:"M4 6h16M4 12h11M4 18h6",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4",
 shop:"M3 10l2-7h14l2 7a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 13v8h14v-8m-9 8v-5h4v5",
 layers:"m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5",
 time:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
 user:"M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 5 0 0 1 16 0v2",
 piece:"M5 5q7 3 14 0l-1 4c6 6 1 12-6 12S-1 15 6 9ZM6 10h12",list:"M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",
 note:"M4 4h16v12l-5 5H4ZM15 21v-5h5M8 9h8M8 13h3",
}
const icon=(name,s=18)=>`<svg class="icon" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
const btn=(action,text,cls="",label="")=>`<button type="button" data-do="${action}" class="${cls}" ${/^(filter|membertab|kiln|view):/.test(action)?`aria-pressed="${cls.includes("selected")}"`:""} ${label?`title="${esc(label)}" aria-label="${esc(label)}"`:""}>${text}</button>`
const closeBtn=btn("close",icon("close",20),"round dismiss","Close")
const params=new URLSearchParams(location.search), scene=params.get("state")
let view=["pieces","log","member"].includes(params.get("view"))?params.get("view"):"board"
let current=params.get("kiln")==="2"?2:1, category="All", query="", sorting="old", memberTab="active", menu="", searching=false
const app=$("#app"), dialog=$("#overlay"), paper=material()
// This prototype is set on Wednesday, 17 June. Cone codes are identifiers.
// Each material has a list of permitted studio firing programmes.
const programmes={
  g6:{name:"Glaze",cone:"6",clay:"Stoneware",date:"Wed, Jun 17",pickup:"Sat, Jun 20"},
  b04:{name:"Bisque",cone:"04",clay:"Stoneware",date:"Fri, Jun 19",pickup:"Mon, Jun 22"},
  g06:{name:"Glaze",cone:"06",clay:"Earthenware",date:"Mon, Jun 22",pickup:"Thu, Jun 25"}
}
const displayDay=date=>new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"}).format(date)
function isoDay(date){
  const [,month,day]=date.split(" ")
  return new Date(Date.UTC(2026,"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(month),Number(day))).toISOString().slice(0,10)
}
const nextWeek=date=>displayDay(new Date(Date.parse(isoDay(date))+7*86400000))
function shiftSlot(k){
  const plan=programmes[k.type]
  if(k.date===plan.date){
    plan.date=nextWeek(plan.date)
    plan.pickup=nextWeek(plan.pickup)
  }
}
const stock={
  white:{name:"White stoneware",allow:["b04","g6"]},
  buff:{name:"Buff stoneware",allow:["b04","g6"]},
  red:{name:"Red earthenware",allow:["g06"]},
  unknown:{name:"Unknown clay",allow:[]}
}
const kilns=[null,
 {mode:"loading",type:"g6",date:"Wed, Jun 17",pickup:"Sat, Jun 20",number:48},
 {mode:"cooling",type:"b04",date:"Mon, Jun 15",pickup:"Thu, Jun 18",number:47}]
const names=["Nora Lee","Eli Tan","June Park","Ben Flores","Ada Stone","Sam Rivera","Ivy Chen","Leo Grant","Eva Soto","Finn Bell","Jo Kim","Cam Reed","Lia Brooks","Kai Moore","Tess Shah","Otis Cole","Sol Davis","Bea Hill","Alex Reed","Mae Ford"]
const people=names.concat(["Arlo","Hana","Kit","Val","Remy","Rae","Will","Wren"].flatMap(a=>["Hale","Costa","Abbott","Patel","Singh"].map(b=>a+" "+b)))
let who=scene==="first"||scene==="empty"?19:0
if(params.has("owner")&&people[Number(params.get("owner"))]) who=Number(params.get("owner"))
const pieces=[
 ["Tide bowl",0,"bowl","cream","tide"],
 ["Moss mug",1,"mug","moss","speckle"],
 ["Honey vase",2,"vase","honey","arc"],
 ["Tulip cup",3,"tumbler","cream","flowers","g6","red"],
 ["Water jug",4,"jug","blush","ridges","b04"],
 ["Dusk bottle",5,"bottle","blue","fluted"],
 ["Ripple bowl",6,"bowl","rust","waves"],
 ["Olive jar",7,"pot","cream","leaves"],
 ["Bud vase",8,"bud","oat","ridges","b04"],
 ["Salt dish",9,"dish","pool","speckle"],
 ["Tea cup",10,"cup","blush","ridges","b04"],
 ["Small planter",11,"pot","oat","speckle","b04"],
 ["Speckled mug",12,"mug","oat","speckle","g6","buff",1],
 ["Fern bottle",0,"bottle","cream","leaves","g6","white",1],
 ["Lagoon bowl",13,"bowl","pool","dipped","g6","white",1],
 ["Clay bud vase",14,"bud","rust","speckle","g6","buff",1],
 ["Breakfast bowl",15,"bowl","blush","ridges","b04","buff",2],
 ["Small jug",16,"jug","oat","ridges","b04","white",2],
 ["Large planter",17,"pot","blush","plain","b04","buff",2],
 ["Tea bowl",18,"bowl","oat","speckle","b04","white",2],
 ["Ochre cup",0,"cup","honey","speckle","g6","buff","ready"],
 ["Blue pitcher",1,"jug","blue","waves","g6","white","ready"],
 ["Palm vase",6,"vase","moss","plain","g6","buff","collected"]
].map(([name,owner,shape,color,pattern,type="g6",stockId="white",place="shelf"],id)=>({id,name,owner,shape,color,pattern,type,stockId,place,day:place==="shelf"?12+Math.floor(id/2):place===1?11:place===2?10:7}))
const completed=[{number:46,type:"g6",kiln:1,ids:[20,21,22],date:"Sun, Jun 14",shelf:"B"}]
let loadSerial=0
const unit=()=>kilns[current], load=(n=current)=>pieces.filter(p=>p.place===n).sort((a,b)=>(b.serial||0)-(a.serial||0))
const blocked=p=>!stock[p.stockId].allow.includes(p.type)
const status=p=>blocked(p)?"hold":typeof p.place==="number"?kilns[p.place].mode==="loading"?"loaded":kilns[p.place].mode:p.place
const statusNames={shelf:"Waiting",loaded:"Loaded",firing:"Firing",cooling:"Cooling",ready:"Ready for pickup",collected:"Collected",hold:"On hold"}
const shortName=p=>people[p.owner].replace(/ (.).*$/," $1.")
const label=t=>`${programmes[t].name} · Cone ${programmes[t].cone}`
const record=p=>completed.find(h=>h.ids.includes(p.id))
const atShelf=p=>p.place==="shelf"
const counter=n=>`<span class="count">${n}</span>`
const photo=(member=false)=>member?`<span class="avatar">${people[who].split(' ').map(x=>x[0]).join("")}</span>`:`<img class="avatar" src="assets/mina.svg" alt="">`
const selected=b=>b?" selected":""
const switchButton=(v,txt)=>btn("view:"+v,txt,selected(view===v))
const openAdd=()=>btn("new",icon("plus",18)+"Add piece","button dark")
function header(){
  const member=view==="member"
  return `<header class="${member?"personal":""}"><div class="wrap head">
    <div class="brand"><img src="assets/mark.svg" alt="">Kilnbook</div>
    ${member?"":`<nav>${switchButton("board","Firing board")}${switchButton("pieces","All pieces")}${switchButton("log","Firing log")}</nav>`}
    <div class="studio">${icon("shop",17)}Willow Studio</div>
    <div class="pop-parent">${btn("menu:profile",`${photo(member)}<span>${member?people[who]:"Mina Park"}</span>${icon("down",15)}`,"profile","Switch view")}
    ${menu==="profile"?`<div class="popup profile-menu"><small>Willow Studio</small>${member?btn("view:board",icon("layers")+"Mina’s firing board"):btn("view:member",icon("user")+"Member view")}
      ${btn("choose",icon("list")+"View as a member…")}</div>`:""}</div>
  </div></header>`
}
function toolbar(){
  const tabs=view==="board"?["All","Glaze","Bisque","On hold"]:["All","Waiting","In kiln","Ready","Collected"]
  const held=pieces.filter(blocked).length
  return `<div class="tools">
    ${searching?`<label class="search">${icon("search")}<input id="search" type="search" placeholder="Find a piece or member" aria-label="Find a piece or member" value="${esc(query)}">${btn("search",icon("close"),"round","Close search")}</label>`:
    `<div class="filters">${tabs.map(t=>btn("filter:"+t,t+(t==="On hold"&&held?`<span class="hold-count">${held}</span>`:""),"chip"+selected(t===category))).join("")}</div>
    <div class="actions">${btn("search",icon("search",20),"round","Search pieces or members")}<span class="sep"></span>
    <div class="pop-parent">${btn("menu:sort",icon("sort",17)+`<span>${{old:"Oldest first",new:"Newest first",name:"Member A–Z"}[sorting]}</span>`+icon("down",14),"sort","Sort pieces")}
    ${menu==="sort"?`<div class="popup">${[["old","Oldest first"],["new","Newest first"],["name","Member A–Z"]].map(([val,name])=>btn("sort:"+val,name+(sorting===val?icon("check",16):""))).join("")}</div>`:""}</div></div>`}
  </div>`
}
function results(){
  let list=pieces.filter(p=>view!=="board"||atShelf(p))
  list=list.filter(p=>searching?`${p.name} ${people[p.owner]}`.toLowerCase().includes(query.trim().toLowerCase()):category==="All"||({
    Glaze:programmes[p.type].name==="Glaze",Bisque:programmes[p.type].name==="Bisque","On hold":blocked(p),Waiting:atShelf(p),"In kiln":typeof p.place==="number",Ready:p.place==="ready",Collected:p.place==="collected"
  })[category])
  return list.sort((a,b)=>sorting==="name"?people[a.owner].localeCompare(people[b.owner]):(a.day-b.day||a.id-b.id)*(sorting==="old"?1:-1))
}
function shelfItem(p){
  const hold=blocked(p), canLoad=!hold&&unit().type===p.type&&unit().mode==="loading"&&load().length<8
  const cone=programmes[p.type].cone
  return `<article class="item">
   ${btn("detail:"+p.id,pot(p),"on-shelf","Inspect "+p.name+" by "+people[p.owner])}
   <div class="tag">
   ${btn("detail:"+p.id,`<b>${esc(p.name)}</b><small>${shortName(p)} <span>·</span> ${hold?`<em>On hold</em>`:p.type==="b04"?"Bisque":"Cone "+cone}</small>`,"tagtext")}
   ${btn((canLoad?"load:":"detail:")+p.id,icon(hold?"alert":canLoad?"plus":"right",hold?19:canLoad?18:16),"round pick"+(hold?" warning":canLoad?"":" quiet"),hold?"Review clay mismatch":canLoad?`Add ${p.name} to Kiln ${current}`:`View ${p.name} · ${label(p.type)}`)}
   </div>
  </article>`
}
function noResults(){
  return `<div class="empty">${icon("search",28)}<h3>${searching?"No matching pieces":"Nothing here yet"}</h3>${btn("reset","Show all pieces","button")}</div>`
}
function locationOf(p){
  if(atShelf(p))return "Waiting shelf"
  if(typeof p.place==="number")return "Kiln "+p.place
  return p.place==="ready"?"Shelf "+record(p).shelf:"With member"
}
function listHTML(){
  const list=results()
  if(!list.length)return noResults()
  if(view==="board") return `<div class="shelf-grid">${list.map(shelfItem).join("")}</div>`
  return `<div class="all-list">${list.map(p=>btn("detail:"+p.id,`${pot(p)}<span><b>${esc(p.name)}</b><small>${people[p.owner]}</small></span><span class="material">${stock[p.stockId].name}<small>${label(p.type)}</small></span><span class="location">${locationOf(p)}</span>${badge(status(p))}${icon("right",16)}`,"line")).join("")}</div>`
}
function badge(mode,text){
  return `<span class="badge ${mode}">${mode==="hold"?icon("alert",14):'<i></i>'}${text||(mode==="loading"?"Loading":statusNames[mode])}</span>`
}
function sheet(){
  const k=unit(), plan=programmes[k.type], loading=k.mode==="loading", items=load()
  const controls={loading:["fire","Mark as firing"],firing:["wind","Mark as cooling"],cooling:["check","Mark ready for pickup"]}[k.mode]
  return `<aside class="sheet">
    <div class="kiln-tabs">${[1,2].map(n=>btn("kiln:"+n,`Kiln ${n}<span class="dot ${kilns[n].mode}"></span>`,selected(current===n),`Kiln ${n} · ${capital(kilns[n].mode)} · ${label(kilns[n].type)}`)).join("")}</div>
    <div class="paper">
      <div class="setup">
        <div>${badge(k.mode)}<h2>${plan.name} firing</h2>
        ${btn("program",`Cone ${plan.cone} <span>·</span> ${plan.clay} ${loading?icon("down",15):""}`,"program","Firing programme")}</div>
        <img src="assets/kiln.svg" alt="">
      </div>
      ${loading?`<div class="capacity"><b>In this load</b><span>${items.length} / 8 pieces</span></div>
      <div class="meter">${times(8,i=>`<i class="${i<items.length?"full":""}"></i>`)}</div>`:
      `<div class="capacity in-progress"><b>Load #${k.number} · ${items.length} ${items.length===1?"piece":"pieces"}</b><span>Started ${k.date.split(", ")[1]}</span></div>`}
      <div class="manifest ${items.length>5?"compact":items.length===5?"five":""}">${items.map(p=>`<div class="row" id="row-${p.id}">
        ${btn("detail:"+p.id,`${pot(p)}<span><b>${esc(p.name)}</b><small>${items.length>5?shortName(p):people[p.owner]}</small></span>`,"load-detail")}
        ${loading?btn("unload:"+p.id,icon("close",17),"round remove","Return "+p.name+" to shelf"):""}</div>`).join("")||
        `<div class="empty"><h3>Room for a new load</h3><p>Use + to add pieces for this firing.</p>${btn("program","Change programme","text-link")}</div>`}
      </div>
      ${btn("estimate",`${icon("calendar",17)} Est. pickup <b>${k.pickup}</b>${icon("edit",14)}`,"eta",`Edit pickup estimate (${k.pickup}) and member note`)}
      ${k.note?btn("estimate",icon("note",15)+`<span>${esc(k.note)}</span>`,"saved-note"):""}
      <button class="button primary wide" data-do="confirm" ${!items.length?"disabled":""}>${icon(controls[0],19)}${controls[1]}</button>
    </div>
  </aside>`
}
function board(){
  const main=view==="board"
  return `<main class="wrap ${main?"board":"ledger"}"><section class="inventory">
    <div class="title"><h1>${main?"Waiting shelf":"All pieces"}</h1>${counter(main?pieces.filter(atShelf).length:pieces.length)}${openAdd()}</div>
    ${toolbar()}<div id="results">${listHTML()}</div></section>
    ${main?sheet():""}</main>`
}
function firingLog(){
  const logs=kilns.slice(1).map((k,i)=>({...k,kiln:i+1,ids:load(i+1).map(p=>p.id)})).filter(k=>k.mode!=="loading").concat(completed).sort((a,b)=>b.number-a.number)
  return `<main class="wrap ledger"><div class="title"><h1>Firing log</h1></div>${logs.map(k=>{
    const left=k.ids.filter(id=>pieces[id].place==="ready").length
    return `<details class="log-entry" open><summary>${icon("down")}<span><b>Kiln ${k.kiln} · ${label(k.type)}</b><small>${k.date} · Load #${k.number} · ${k.ids.length} ${k.ids.length===1?"piece":"pieces"}</small></span>${k.mode?badge(k.mode):badge("ready",left?left+" awaiting pickup":"All picked up")}</summary>
     <div class="log-pots">${k.ids.map(id=>btn("detail:"+id,pot(pieces[id])+`<b>${esc(pieces[id].name)}</b><small>${people[pieces[id].owner]}</small>`)).join("")}</div></details>`}).join("")}</main>`
}
function schedule(p){
  const state=status(p)
  const info=typeof p.place==="number"?kilns[p.place]:programmes[p.type]
  if(state==="hold")return ["Clay review","On hold",p.stockId==="unknown"?"Mina needs to identify your clay before loading this piece. Please bring the clay label to the studio.":`The requested Cone ${programmes[p.type].cone} firing doesn’t match your ${stock[p.stockId].name.toLowerCase()} label. Mina will review it.`]
  if(state==="shelf"){
    const full=kilns.slice(1).some((k,i)=>k.type===p.type&&k.mode==="loading"&&load(i+1).length===8&&k.date===info.date)
    return ["Earliest possible firing",full?nextWeek(info.date):info.date,"Waiting for a spot. You’ll see a pickup estimate when Mina assigns a kiln."]
  }
  if(state==="ready")return ["Collect at Willow Studio",`Shelf ${record(p).shelf}`,""]
  if(state==="collected")return ["Collected","Picked up","This piece has left the studio."]
  let note=state==="loaded"?`Firing starts ${info.date}. Check for “Ready” before coming in.`:state==="cooling"?"Mina will mark it ready once the kiln has been unloaded.":"Firing is underway. Your piece still needs to cool before pickup."
  if(info.note)note=(state==="loaded"?`Firing starts ${info.date}. `:"")+`<b>Mina</b> · ${esc(info.note)}`
  return ["Estimated pickup",info.pickup,note]
}
function memberItem(p){
  const state=status(p), [caption,date,note]=schedule(p)
  const position=["shelf","loaded","firing","cooling","ready"].indexOf(state)
  return `<article class="tracked ${state==="shelf"?"waiting":state}">
    <div class="art-stage"><div class="when"><span>${caption}</span><h2>${date}</h2></div>${pot(p)}<div class="ledge"></div></div>
    <div class="info">
      ${btn("detail:"+p.id,`<span><h2>${esc(p.name)}</h2><small>${label(p.type)}${typeof p.place==="number"?" · Kiln "+p.place:""}</small></span>${icon("right")}`,"open-piece")}
      ${position>=0?`<ol class="steps">${["Shelf","Loaded","Firing","Cooling","Ready"].map((s,i)=>`<li class="${i<position||position===4?"done":i===position?"now":""}" ${i===position?'aria-current="step"':""}><span>${i<position||position===4?icon("check",11):""}</span>${s}</li>`).join("")}</ol>`:""}
      ${note?`<p>${note}</p>`:""}
      ${state==="ready"?btn("collected:"+p.id,icon("check")+"I picked it up","button wide"):""}
    </div></article>`
}
function initialTab(){
  const mine=pieces.filter(p=>p.owner===who)
  if(!mine.length||mine.some(p=>!["collected","ready"].includes(p.place)))return "active"
  return mine.some(p=>p.place==="ready")?"ready":"past"
}
function memberPage(){
  const mine=pieces.filter(p=>p.owner===who)
  const groups={
    active:mine.filter(p=>!["collected","ready"].includes(p.place))
      .sort((a,b)=>Number(blocked(b))-Number(blocked(a))||Number(atShelf(a))-Number(atShelf(b))||b.id-a.id),
    ready:mine.filter(p=>p.place==="ready")
      .sort((a,b)=>completed.indexOf(record(a))-completed.indexOf(record(b))),
    past:mine.filter(p=>p.place==="collected")
  }
  return `<main class="personal-page">
    <div class="title"><h1>My pieces</h1>${mine.length?openAdd():""}</div>
    ${!mine.length?`<div class="first">
      <div class="still-life">${pot(pieces[0])}${pot(pieces[2])}${pot(pieces[1])}<div class="ledge"></div></div>
      <h2>What did you make?</h2><p>Register a piece when you leave it at Willow Studio. Follow it from the waiting shelf to pickup here.</p>
      ${btn("new",icon("plus")+"Add your first piece","button primary")}</div>`:
    `<div class="member-tabs">${[["active","In progress"],["ready","Ready"],["past","Picked up"]].map(([id,name])=>btn("membertab:"+id,name+` <span class="${groups[id].length?"positive":""}">${groups[id].length}</span>`,selected(memberTab===id))).join("")}</div>
    ${groups[memberTab].map(memberItem).join("")||`<div class="empty"><h3>${{ready:"Nothing ready yet",active:"No work in progress",past:"No pickups yet"}[memberTab]}</h3><p>${{ready:"You’ll see pieces here once Mina has put them on the pickup shelf.",active:"Leave a piece on the studio shelf and register it here.",past:"Pieces you’ve picked up will appear here."}[memberTab]}</p></div>`}`}
  </main>`
}
function render(){
  const focus=document.activeElement
  const restore=focus?.matches("button:focus-visible")?focus.dataset.do:null
  app.innerHTML=header()+({board,member:memberPage,pieces:board,log:firingLog})[view]()
  if(restore)app.querySelector(`[data-do="${CSS.escape(restore)}"]`)?.focus({preventScroll:true})
}
function pop(title,html,cls=""){
  dialog.innerHTML=closeBtn+`<h2 id="dialog-title" tabindex="-1" autofocus>${title}</h2>`+html
  dialog.className=cls
  if(!dialog.open)dialog.showModal()
  $("#dialog-title").focus({preventScroll:true})
  dialog.scrollTop=0
}
function pair(a,b){return `<div class="pair"><span>${a}</span><b>${b}</b></div>`}
function details(p){
  const own=view==="member", hold=blocked(p), k=unit()
  const [caption,date,note]=schedule(p)
  const info=`<div class="facts">${pair("Member",people[p.owner])}${pair("Left on shelf","Jun "+p.day)}${pair("Clay",stock[p.stockId].name)}${hold?"":pair("Requested",label(p.type))}${typeof p.place==="number"?pair("Kiln",p.place):""}</div>`
  let action=""
  if(hold){
    const allowed=stock[p.stockId].allow
    action=`<div class="mismatch">
      <div class="compare"><div>Requested · ${programmes[p.type].name}<strong>Cone ${programmes[p.type].cone}</strong></div>
      <div>Studio match<strong>${allowed.length===1?"Cone "+programmes[allowed[0]].cone:"Check label"}</strong></div></div>
      <p>${allowed.length===1?`Willow Studio only accepts ${stock[p.stockId].name.toLowerCase()} in its <b>Cone&nbsp;${programmes[allowed[0]].cone}</b> ${programmes[allowed[0]].name.toLowerCase()} firing. ${own?"Mina will review your request.":""}`:allowed.length?"Choose the programme that matches the studio label before loading.":"This piece stays on hold until Mina can match its clay to a studio label."}</p></div>`
    if(!own)action+=allowed.length===1?btn("resolve:"+p.id,"Move to Cone "+programmes[allowed[0]].cone+" queue","button primary wide"):allowed.length?allowed.map(id=>btn("resolve:"+p.id+":"+id,"Move to "+label(id),"button wide")).join(""):btn("verify:"+p.id,"Check clay label","button dark wide")
    action+=btn("close",own?"Back to my pieces":"Leave on hold","button wide")
  }else{
    action=`<div class="message">${icon("calendar")}<div><b>${caption} · ${date}</b><p>${note}</p></div></div>`
    if(!own&&atShelf(p)){
      const correct=k.type===p.type
      const open=load().length<8&&k.mode==="loading"
      if(correct&&open) action+=btn("load:"+p.id,icon("plus")+`Add to Kiln ${current}`,"button primary wide")
      else action+=`<p class="explain">Kiln ${current} ${!open?"is "+(k.mode==="loading"?"full":k.mode)+".":`is set to ${label(k.type)}. This piece needs ${label(p.type)}.`}</p>`+btn("close","Keep on waiting shelf","button wide")
    }else if(p.place==="ready")action+=btn("collected:"+p.id,own?"I picked it up":"Mark as picked up","button dark wide")
    else if(!own)action+=btn("owner:"+p.owner,"See "+people[p.owner].split(" ")[0]+"’s view","button wide")
  }
  pop(esc(p.name),`<div class="big-piece">${pot(p)}${badge(status(p))}</div>${info}${action}`,"detail")
}
function verify(p){
  pop("Check clay label",`<p>Use the label on ${esc(p.name)} to confirm the clay. If there’s no label, leave the piece on hold.</p>${Object.keys(stock).filter(t=>t!=="unknown").map(id=>btn("clay:"+p.id+":"+id,stock[id].name,"button wide")).join("")}${btn("close","Leave on hold","button wide")}`)
}
function program(){
  const k=unit(), locked=k.mode!=="loading"||load().length>0
  pop(`Kiln ${current} programme`,`<p>${locked?k.mode==="loading"?"Return all pieces to the shelf before changing this programme.":"This firing has already started.":"Choose the studio programme for this load."}</p>
    ${Object.entries(programmes).map(([id,p])=>`<button class="program-choice${selected(id===k.type)}" data-do="type:${id}" ${locked?"disabled":""}><span><b>${label(id)}</b><small>${p.clay} · ${p.date}</small></span>${id===k.type?icon("check"):""}</button>`).join("")}`)
}
function editEstimate(){
  const k=unit()
  pop("Pickup estimate",`<p>Members will see this update for Kiln ${current}.</p>
    <form id="estimate-form">
      <label>Estimated pickup date<input type="date" name="pickup" min="${isoDay(k.date)}" value="${k.pickupISO||isoDay(k.pickup)}" required></label>
      <label>Note for members (optional)<textarea name="message" rows="3" maxlength="140" placeholder="e.g. I’ll unload the kiln on Sunday morning.">${esc(k.note||"")}</textarea></label>
      <button class="button primary wide">Update pickup estimate</button>
    </form>`)
}
function saveEstimate(date,note){
  const k=unit()
  k.pickupISO=date
  k.pickup=displayDay(new Date(date))
  k.note=note.trim()
}
function confirmLoad(){
  const k=unit(),count=load().length
  if(!count||view!=="board")return
  const start=k.mode==="loading",cool=k.mode==="firing"
  pop(start?"Mark as firing?":cool?"Mark as cooling?":"Ready for pickup?",`
    <div class="checksheet"><img src="assets/kiln.svg" alt=""><div><h3>Kiln ${current}</h3>${label(k.type)} · ${count} ${count===1?"piece":"pieces"}</div></div>
    ${start?`<div class="facts">${pair("Firing date",k.date)}${pair("Estimated pickup",k.pickup)}</div>
    <p>Check the pieces and programme at the kiln. Confirm once firing has started to update members.</p>`:
    cool?`<p>Confirm that firing has finished. Members will see “Cooling” until the pieces are ready for pickup.</p>`:
    `<p>Choose the shelf where you placed the unloaded work. Members will see this pickup location.</p><label>Pickup shelf<select id="pickup"><option>A</option><option>B</option><option>C</option></select></label>`}
    ${btn("advance",icon(start?"fire":"check")+(start?"Confirm firing":cool?"Confirm cooling":"Mark ready"),"button primary wide")}${btn("close","Cancel","button wide")}`)
}
function preview(){
  const f=new FormData($("#add-form"))
  $("#preview").innerHTML=pot(Object.fromEntries(f))
  const valid=stock[f.get("stockId")]?.allow.includes(f.get("type"))
  const issue=f.get("stockId")&&f.get("type")&&!valid
  $("#form-warning").innerHTML=issue?`<div class="message caution">${icon("alert")}<p>This piece will be held for a clay check. It can’t be loaded with this combination.</p></div>`:""
  $("#submit").textContent=issue?"Register on hold":"Add to waiting shelf"
}
function options(obj,fn=([key,name])=>name){
  return Object.entries(obj).map(e=>`<option value="${e[0]}">${fn(e)}</option>`).join("")
}
const capital=s=>s[0].toUpperCase()+s.slice(1)
function newPiece(){
  pop("Add a piece",`<form id="add-form">
    ${view==="member"?`<input type="hidden" name="owner" value="${who}">`:`<label>Member<select name="owner" required><option value="">Choose a member</option>${options(people)}</select></label>`}
    <label>Piece name<input name="name" placeholder="e.g. Blue breakfast bowl" maxlength="32" required pattern=".*\\S.*"></label>
    <div class="visual-choice"><div id="preview"></div><div>
      <label>Shape<select name="shape">${options(shapes,([k])=>capital(k))}</select></label>
      <label>Colour<select name="color">${options(clays,([k])=>capital(k))}</select></label>
      <label>Pattern<select name="pattern">${options({plain:"Plain",speckle:"Speckled",leaves:"Leaves",waves:"Waves",flowers:"Flowers",tide:"Stripes",ridges:"Ridges",dipped:"Dipped"})}</select></label>
    </div></div>
    <label>Clay on the studio label<select name="stockId" required><option value="">Select clay</option>${options(stock,([,v])=>v.name)}</select></label>
    <label>Requested firing<select name="type" required><option value="">Choose a firing</option>${options(programmes,([id])=>label(id))}</select></label>
    <div id="form-warning"></div>
    <button id="submit" class="button primary wide" type="submit">Add to waiting shelf</button>
  </form>`)
  preview()
}
let timer
function toast(message,undo="",pinned=false){
  clearTimeout(timer)
  const note=$("#notice")
  note.innerHTML=`${icon("check",17)}<span>${esc(message)}</span>${undo?btn(undo,"Undo"):""}`
  note.classList.add("show")
  if(!pinned)timer=setTimeout(()=>note.classList.remove("show"),4800)
}
function dismissDialog(){dialog.close()}
function update(msg,undo=""){
  dismissDialog()
  render()
  if(msg)toast(msg,undo)
}
function resetFilters(){
  category="All"; query=""; searching=false
}
function switchView(target){
  view=target
  resetFilters()
  memberTab=initialTab()
  update()
  window.scrollTo(0,0)
}
const artOnBoard=(p,onShelf)=>onShelf?$(`.on-shelf[data-do="detail:${p.id}"] .pot`):$("#row-"+p.id+" .pot")
function carry(p,origin,destination){
  if(!origin||!destination||matchMedia("(prefers-reduced-motion: reduce)").matches||!destination.animate)return
  const end=destination.getBoundingClientRect()
  if([origin,end].some(box=>box.top<0||box.bottom>innerHeight))return
  const tile=document.createElement("div")
  tile.setAttribute("aria-hidden","true")
  tile.className="carried"
  tile.innerHTML=pot(p)
  const size=Math.max(origin.width,end.width)
  const x=box=>box.left+box.width/2-size/2
  const y=box=>box.top+box.height/2-size*.4
  tile.style.width=size+"px"
  document.body.append(tile)
  destination.style.opacity="0"
  const lift=Math.max(0,Math.min(104,Math.abs(x(origin)-x(end))*.18,y(origin),y(end)))
  const arc=Array.from({length:17},(_,i)=>{
    const t=i/16,interpolate=(a,b)=>a+(b-a)*t
    const dx=interpolate(x(origin),x(end))
    const dy=interpolate(y(origin),y(end))-4*lift*t*(1-t)
    return {transform:`translate(${dx}px,${dy}px) scale(${interpolate(origin.width,end.width)/size})`}
  })
  const flight=tile.animate(arc,{duration:340,easing:"cubic-bezier(.3,.48,.34,1)"})
  const finish=()=>{destination.style.opacity="";tile.remove()}
  flight.onfinish=finish
  flight.oncancel=finish
}
function move(p,destination){
  if(!p||blocked(p))return
  const leaving=destination==="shelf",n=leaving?p.place:destination,k=kilns[n]
  if(!k||k.mode!=="loading"||(!leaving&&(!atShelf(p)||load(n).length>=8||k.type!==p.type)))return
  const origin=!dialog.open&&artOnBoard(p,!leaving)?.getBoundingClientRect()
  const keyboard=document.activeElement?.matches("button:focus-visible")
  p.place=destination
  if(!leaving)p.serial=++loadSerial
  update(`${p.name} ${leaving?"returned to shelf":"added to Kiln "+n}`,leaving?"load:"+p.id+":"+n:"unload:"+p.id)
  const row=$("#row-"+p.id)
  if(!leaving&&row){
    row.classList.add("recent")
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){
      row.classList.add("pinned")
      setTimeout(()=>row.classList.remove("pinned","recent"),2800)
    }
  }
  const dest=artOnBoard(p,leaving)
  carry(p,origin,dest)
  if(keyboard)dest?.closest("button")?.focus({preventScroll:true})
}
function advance(){
  const k=unit(),items=load()
  if(!items.length||items.some(p=>blocked(p)||p.type!==k.type))return
  if(k.mode==="cooling"){
    const shelf=$("#pickup").value
    completed.unshift({...k,mode:null,kiln:current,shelf,ids:items.map(p=>p.id)})
    items.forEach(p=>p.place="ready")
    const plan=programmes[k.type]
    Object.assign(k,{mode:"loading",number:Math.max(...kilns.slice(1).map(k=>k.number))+1,date:plan.date,pickup:plan.pickup,note:"",pickupISO:""})
    update(`${items.length} ${items.length===1?"piece":"pieces"} ready on shelf ${shelf}`)
  }else{
    if(k.mode==="loading")shiftSlot(k)
    k.mode=k.mode==="loading"?"firing":"cooling"
    update(`Kiln ${current} is ${k.mode} · Member views updated`)
  }
}
function interact(action){
  const [key,val,extra]=action.split(":"), p=pieces[Number(val)]
  const prev=menu
  menu=""
  $("#notice").classList.remove("show")
  if(prev&&key!=="menu")render()
  switch(key){
    case "view":return switchView(val)
    case "menu":menu=prev===val?"":val;return render()
    case "choose":return pop("Member view",`<p>Open a member’s personal shelf.</p><form id="owner-form"><label>Member<select name="id">${options(people)}</select></label><button class="button primary wide">View pieces</button></form>`)
    case "owner":who=Number(val);return switchView("member")
    case "membertab":memberTab=val;return render()
    case "filter":category=val;return render()
    case "sort":sorting=val;return render()
    case "search":searching=!searching;query="";render();return $("#search")?.focus()
    case "reset":resetFilters();return render()
    case "kiln":current=Number(val);return render()
    case "program":return program()
    case "estimate":return editEstimate()
    case "type":{
      if(load().length||unit().mode!=="loading")return
      const {date,pickup}=programmes[val]
      Object.assign(unit(),{type:val,date,pickup,note:"",pickupISO:""})
      return update(`Kiln ${current} set to ${label(val)}`)
    }
    case "close":return dismissDialog()
    case "detail":return details(p)
    case "new":return newPiece()
    case "load":return move(p,extra?Number(extra):current)
    case "unload":return move(p,"shelf")
    case "resolve":
      if(!stock[p.stockId].allow.includes(extra||stock[p.stockId].allow[0]))return
      p.type=extra||stock[p.stockId].allow[0]
      resetFilters()
      return update(`${p.name} moved to the Cone ${programmes[p.type].cone} queue`)
    case "verify":return verify(p)
    case "clay":
      p.stockId=extra
      render()
      return details(p)
    case "confirm":return confirmLoad()
    case "advance":return advance()
    case "collected":
      if(p.place!=="ready")return
      p.place="collected"
      if(view==="member")memberTab="past"
      return update(`${p.name} marked as picked up`,"uncollect:"+p.id)
    case "uncollect":
      if(p.place!=="collected")return
      p.place="ready"
      if(view==="member")memberTab="ready"
      return update(`${p.name} returned to pickup shelf ${record(p).shelf}`)
  }
}
document.addEventListener("click",e=>{
  const control=e.target.closest("[data-do]")
  if(control)interact(control.dataset.do)
  else if(e.target===dialog){
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismissDialog()
  }else if(menu){menu="";render()}
})
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||dialog.open)return
  if(menu){menu="";render()}
  else if(searching)interact("search")
})
document.addEventListener("input",e=>{
  if(e.target.id==="search"){query=e.target.value;$("#results").innerHTML=listHTML()}
  if(e.target.matches("#add-form select"))preview()
})
document.addEventListener("submit",e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(e.target))
  if(e.target.matches("#owner-form"))return interact("owner:"+data.id)
  if(e.target.matches("#estimate-form")){
    saveEstimate(data.pickup,data.message)
    return update(`Kiln ${current} pickup updated to ${unit().pickup}`)
  }
  const p={...data,id:pieces.length,owner:Number(data.owner),name:data.name.trim(),place:"shelf",day:17}
  pieces.push(p)
  resetFilters()
  sorting="new"
  memberTab="active"
  update(blocked(p)?"Registered on hold":p.name+" added to waiting shelf")
  const added=view==="member"?document.querySelector(`[data-do="detail:${p.id}"]`)?.closest("article"):null
  if(added&&added.previousElementSibling?.matches("article"))added.scrollIntoView({block:"center"})
  else window.scrollTo(0,0)
})
// Named, reproducible starting frames. Changes after opening live in this page.
if(scene==="first")view="member"
if(scene==="ready"){view="member";memberTab="ready"}
if(scene==="hold"&&view==="member")who=3
if(scene==="cooling")current=2
if(["added","firing","confirm"].includes(scene)){pieces[0].place=1;current=1}
if(scene==="firing"){kilns[1].mode="firing";shiftSlot(kilns[1])}
if(scene==="delayed"){
  current=1
  unit().mode="cooling"
  shiftSlot(unit())
  saveEstimate("2026-06-21","I’ve moved pickup to 11 am on Sunday.")
}
if(scene==="full"){current=1;[0,1,2,5].forEach(id=>pieces[id].place=1)}
if(scene==="resolved")pieces[3].type="g06"
if(scene==="cooling"&&view==="member"&&!params.has("owner"))who=15
if(scene==="empty"&&view==="board")load(1).forEach(p=>p.place="shelf")
if(view==="member"&&scene!=="ready")memberTab=initialTab()
document.body.insertAdjacentHTML("afterbegin",paper)
render()
if(scene==="hold")details(pieces[3])
if(scene==="confirm")confirmLoad()
if(scene==="new")newPiece()
if(scene==="estimate"&&view==="board")editEstimate()
if(scene==="added"&&view==="board"){
  $("#row-0").classList.add("recent","pinned")
  toast("Tide bowl added to Kiln 1","unload:0",true)
}
