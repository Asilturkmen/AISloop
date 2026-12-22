'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const page = $('#page'), modal = $('#dialog'), popup = $('#popup');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'});
function cash(cents,short=false) {
  const price=usd.format(cents/100);
  return short?price.replace(/\.00$/,''):price;
}
const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today = dateKey(new Date());
function moveDay(offset, from=today) {
  const date = new Date(from+'T12:00:00');
  date.setDate(date.getDate()+offset);
  return dateKey(date);
}
const age = date => Math.round((Date.parse(today)-Date.parse(date))/86400000);
const dateText = (date,year=false) => new Date(date+'T12:00:00').toLocaleDateString('en-US',{day:'numeric',month:'short',year:year?'numeric':undefined});
const relative = date => date===today?'Today':age(date)===1?'Yesterday':dateText(date);
const daysLate = date => age(date)+' day'+(age(date)===1?'':'s')+' late';
// Round fractional units at the line level, then add integer cents.
const lineTotal = line => {
  const subtotal=Number(line.qty)*Math.round(Number(line.rate)*100);
  return Number.isFinite(subtotal)?Math.round(subtotal+Math.abs(subtotal)*Number.EPSILON):0;
};
const total = bill => bill.items.reduce((sum,line)=>sum+lineTotal(line),0);
const status = bill => bill.paid?'Paid':!bill.sent?'Draft':bill.due<today?'Overdue':'Unpaid';
const number = bill => 'INV-'+bill.id;
const badge = bill => `<span class="badge ${status(bill).toLowerCase()}">${status(bill)}</span>`;
const blankLine = () => ({label:'',qty:1,rate:''});
const sample = new URLSearchParams(location.search).get('scene');
function read(key) {
  try {return JSON.parse(localStorage.getItem(key))} catch {return null}
}
let space = sample==='empty'?'empty':sample?'sample':read('tally-space')||'sample';
function seed(empty=false) {
  const clients = [['Studio producer','studio'],['Art director','art'],['Gallery curator','gallery'],['Film director','film'],['Book editor','books']].map(([name,alias],id)=>({id:id+1,name,email:alias+'@example.com'}));
  function invoice(id,title,client,art,description,qty,rate,due,paid) {
    const terms=due===null?14:id===1048?7:30;
    const issued=moveDay(due===null?-1:due-terms);
    return {id,title,client,art,items:[{label:description,qty,rate}],issued,due:moveDay(terms,issued),sent:due===null?'':issued,paid:paid!==undefined?moveDay(paid):'',note:'',mail:[]};
  }
  const bills = [
    invoice(1048,'Podcast sound design',1,'sound','Sound design & final mix',5,170,-8),
    invoice(1047,'Magazine cover',2,'art','Cover illustration',1,1200,null),
    invoice(1046,'Exhibition guide',3,'words','Translation & proofreading',16,100,6),
    invoice(1045,'Title sequence',4,'film','Motion design',3,600,-1,-3),
    invoice(1044,'Book illustrations',5,'design','Interior illustrations',10,130,-8,-9),
    invoice(1043,'Audio editing',1,'sound','Dialogue editing',20,100,-14,-16)
  ];
  const me={name:'Sam Rivera',email:'sam@example.com',payment:'Payment by bank transfer. Please include the invoice number as the reference.'};
  for(const b of bills.filter(b=>b.sent)){
    b.from={...me};
    b.recipient={...clients.find(c=>c.id===b.client)};
  }
  return {me,tax:25,period:'Last 30 days',clients:empty?[]:clients,bills:empty?[]:bills};
}
const storeKey = () => 'tally-v1-'+(sample?'scene-'+sample+'-':'')+space;
let data = read(storeKey()) || seed(space==='empty');
function save() {
  try {localStorage.setItem(storeKey(), JSON.stringify(data))}
  catch {toast('Storage unavailable. Changes last until you reload.')}
}
const byId = id => data.bills.find(b=>b.id===Number(id));
const contact = b => data.clients.find(c=>c.id===Number(b.client))||{name:'Choose a client',email:''};
const nextId = () => Math.max(data.lastId||1000,...data.bills.map(b=>b.id))+1;
const reserve=(paid,rate)=>Math.round(paid*Math.round(rate*100)/10000);
const summary = () => {
  const start = {'Last 30 days':moveDay(-29),'This month':today.slice(0,8)+'01','This year':today.slice(0,4)+'-01','All time':''}[data.period];
  const paid = data.bills.filter(b=>b.paid && b.paid>=start && b.paid<=today).reduce((s,b)=>s+total(b),0);
  const tax = reserve(paid,data.tax);
  return {paid,tax,keep:paid-tax};
};
const btn = (action,label,cls='secondary',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${label}</button>`;
const link = (path,label,cls='')=>`<a class="${cls}" href="#${path}">${label}</a>`;
const arrow = icon('right',18);
const newButton = () => link('new',icon('plus',21)+'New invoice','primary new');
const brand = `<img src="assets/mark.svg" alt="" width="44" height="40">Tally`;
let route, param, editor, filters, menuAnchor, toastTimer;
function header() {
  const current = route==='home'?'home':route==='clients'?'clients':'invoices';
  const main = ['home','invoices','clients'].includes(route);
  document.body.classList.toggle('subpage',!main);
  $('#header').innerHTML = `<div class="wrap topbar">
    ${link('home',brand,'brand')}
    <nav aria-label="Main">${['home','invoices','clients'].map((p,i)=>`<a href="#${p}" ${p===current?'aria-current="page"':''}>${icon(p,19)}${['Home','Invoices','Clients'][i]}</a>`).join('')}</nav>
    ${btn('profile',`<img src="assets/avatar.svg" alt="" width="38" height="38"><span>${esc(data.me.name)}</span>${icon('down',16)}`,'profile','aria-label="Account menu" aria-expanded="false"')}
    </div>`;
}
function heading(title,actions=newButton()) {
  return `<div class="heading"><h1>${title}</h1>${actions}</div>`;
}
function invoiceRows(bills) {
  return bills.map(b=>{
    let date = status(b)==='Draft'?'—':dateText(b.due);
    let path = b.sent?'invoice':'edit';
    return `<div class="invoice-row" data-id="${b.id}">
      <a class="project" href="#${path}/${b.id}">${stamp(b.art)}<span><strong>${esc(b.title||'Untitled project')}</strong><small><span class="mobile-contact">${esc(contact(b).name)}</span><span class="desktop-number">${number(b)}</span></small></span></a>
      <div class="client-col">${esc(contact(b).name)}</div>
      <div class="status-col">${badge(b)}</div>
      <div class="due-col">${date}</div>
      <strong class="money">${cash(total(b))}</strong>
      ${btn('more',icon('more'),'icon-btn','aria-label="Actions for '+number(b)+'" aria-expanded="false"')}
    </div>`;
  }).join('');
}
function table(bills,emptyText='No matching invoices') {
  if(!bills.length) return emptyBox(emptyText,'Try a different search or status.',btn('clear','Clear filters'));
  return `<div class="ledger">
    <div class="invoice-row labels"><span>Project</span><span>Client</span><span>Status</span><span>Due date</span><span class="money">Amount</span></div>
    ${invoiceRows(bills)}</div>`;
}
function task(b) {
  const late = status(b)==='Overdue';
  return link((late?'remind/':'edit/')+b.id,`
    ${doodle(late?'alarm':'draft',38)}
    <span><strong>${late?'Send a reminder':'Finish your draft'}</strong>
    <small><span>${esc(late?contact(b).name:(b.title||'Untitled project'))}</span><em>· ${late?daysLate(b.due):cash(total(b),true)}</em></small></span>
    <span class="round">${arrow}</span>`,'task');
}
function ticket() {
  const {keep,paid,tax} = summary();
  const overdue = data.bills.filter(b=>status(b)==='Overdue'&&!b.mail.some(m=>m.kind==='reminder'&&age(m.date)<3)).sort((a,b)=>a.due.localeCompare(b.due));
  const drafts = data.bills.filter(b=>!b.sent);
  const queue = [overdue.shift(),drafts.shift(),...overdue,...drafts].filter(Boolean);
  return `<section class="ticket" aria-label="Money and tasks">
    <div class="earnings">
      <div class="figures">
        <div class="metric-title">${btn('tax','Yours to keep '+icon('info',17),'tax-label')}
        ${btn('period',data.period+icon('down',14),'period','aria-expanded="false"')}</div>
        <div class="balance">${cash(keep)}</div>
        <div class="calculation"><span><b>${cash(paid,true)}</b> paid in</span><span class="minus">−</span>
        ${btn('tax',`<b>${cash(tax,true)}</b> for tax ${icon('edit',15)}`,'tax-link','aria-label="Edit '+data.tax+'% tax reserve"')}</div>
      </div>
      <img src="assets/runner.svg" class="runner" alt="">
    </div>
    <div class="up-next">
      <h2>Up next${queue.length>2?link('invoices/tasks','All '+queue.length+arrow,'text-link'):''}</h2>
      ${queue.slice(0,2).map(task).join('')}
      ${queue.length===0?`<div class="task done">${doodle('done',38)}<span><strong>All caught up!</strong><small>No drafts or reminders due.</small></span></div>`:''}
      ${queue.length===1?`<div class="quiet">${icon('check',16)} Nothing else needs your attention.</div>`:''}
    </div>
  </section>`;
}
function emptyBox(title,copy,action='',drawing='plain') {
  return `<div class="empty">${stamp(drawing)}<h2>${title}</h2><p>${copy}</p>${action}</div>`;
}
function welcome() {
  return `<div class="wrap main welcome">
    ${heading(`Welcome, <span class="greet">${esc(data.me.name.split(' ')[0])}${doodle('rays',36)}</span>`,'')}
    <section class="ticket">
      <div class="earnings">
        <div class="intro">
          <h2>Let’s get you paid.</h2>
          <p>Add a client and the work you did. Tally will do the math.</p>
          ${newButton()}
        </div>
        <img src="assets/runner.svg" class="runner" alt="">
      </div>
      <div class="up-next"><h2>Your setup</h2>
        ${btn('settings',`${doodle('draft',38)}<span><strong>Sender details</strong><small><span>${esc(data.me.email)}</span></small></span><span class="round">${arrow}</span>`,'task')}
        ${btn('tax',`${doodle('plain',38)}<span><strong>Tax reserve</strong><small>${data.tax}% of each payment</small></span><span class="round">${arrow}</span>`,'task')}
      </div>
    </section>
    <div class="empty start">
      <img src="assets/folder.svg" alt="" width="148">
      <h2>No invoices yet</h2>
      <p>Once you send an invoice, you can track what’s paid and who still owes you here.</p>
    </div>
  </div>`;
}
function home() {
  if(!data.bills.length)return welcome();
  const hour = new Date().getHours();
  const greet = hour<12?'Good morning':hour<18?'Hello':'Good evening';
  return `<div class="wrap main home">
    ${heading(`${greet}, <span class="greet">${esc(data.me.name.split(' ')[0])}${doodle('rays',36)}</span>`)}
    ${ticket()}
    <div class="section-heading"><h2>Recent invoices</h2>${link('invoices','View all invoices '+arrow,'text-link')}</div>
    ${table(data.bills.slice(0,5))}
  </div>`;
}
function toast(message) {
  const el = $('#toast');
  el.textContent=message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),3400);
}
function go(path) {
  if(location.hash==='#'+path) render();
  else location.hash=path;
}
function closeMenu() {
  popup.replaceChildren();
  if(menuAnchor) menuAnchor.setAttribute('aria-expanded',false);
  menuAnchor=null;
}
function fitTicket() {
  const balance = $('.balance');
  if(!balance) return;
  const art = $('.runner').getBoundingClientRect();
  const area = $('.earnings').getBoundingClientRect();
  const calc=$('.calculation');
  calc.classList.remove('below');
  for(const [selector,x] of [['.balance',art.left-10],['.calculation',area.right-14]]) {
    const el = $(selector);
    el.style.fontSize = '';
    el.style.width = 'max-content';
    const box = el.getBoundingClientRect();
    const space = x - box.left;
    if(box.width>space) el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*space/box.width+'px';
  }
  if(calc.getBoundingClientRect().right>art.left+24)calc.classList.add('below');
}
window.addEventListener('resize',fitTicket);
function sizeMessage() {
  const message=$('#message');
  if(!message)return;
  message.style.height='auto';
  message.style.height=message.scrollHeight+3+'px';
}
window.addEventListener('resize',sizeMessage);
document.fonts.ready.then(()=>{fitTicket();sizeMessage()});
function render() {
  const parts = location.hash.slice(1).split('/');
  route=parts[0]||'home';
  param=parts[1];
  closeMenu();
  if(modal.open) modal.close();
  header();
  const screens = {home,invoices,clients,new:editScreen,edit:editScreen,invoice:details,review:composer,remind:composer,sent:result};
  page.innerHTML = (Object.hasOwn(screens,route)?screens[route]:home)();
  if(param==='tasks')$('.tab[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
  if(document.activeElement===document.body&&location.hash)page.focus({preventScroll:true});
  document.title = 'Tally · '+($('h1',page)?.textContent||'Home');
  fitTicket();
  sizeMessage();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);

function finder(noun) {
  return `<label class="finder">${icon('search',18)}<input type="search" name="search" aria-label="Search ${noun}" placeholder="Search ${noun}" autocomplete="off"></label>`;
}
function listMatches() {
  const query = filters.text.trim().toLowerCase();
  const matches = data.bills.filter(b=>{
    const matchesStatus = filters.status==='All'||(filters.status==='Unpaid'&&status(b)==='Overdue')||status(b)===filters.status||
      (filters.status==='Up next' && (status(b)==='Draft'||status(b)==='Overdue'&&!b.mail.some(m=>m.kind==='reminder'&&age(m.date)<3)));
    return matchesStatus && (!filters.client || b.client===filters.client) && [b.title,contact(b).name,contact(b).email,number(b),cash(total(b))].some(value=>value.toLowerCase().includes(query));
  });
  return table(matches);
}
function invoices() {
  const unpaid = data.bills.filter(b=>b.sent&&!b.paid&&(!Number(param)||b.client===Number(param)));
  const outstanding = unpaid.reduce((t,b)=>t+total(b),0);
  const overdue = unpaid.filter(b=>status(b)==='Overdue').reduce((t,b)=>t+total(b),0);
  filters={status:param==='tasks'?'Up next':'All',text:'',client:Number(param)||null};
  const client = filters.client?data.clients.find(c=>c.id===filters.client):null;
  const tabs = ['All','Draft','Unpaid','Overdue','Paid'];
  if(param==='tasks')tabs.push('Up next');
  return `<div class="wrap main">
    ${heading('Invoices',client?link('new/'+client.id,icon('plus',20)+'New invoice','primary new'):newButton())}
    ${data.bills.length?`<div class="outstanding">${doodle(overdue?'alarm':'done',29)}<p><b>${cash(outstanding)}</b> outstanding${overdue?', including <b>'+cash(overdue)+'</b> overdue':''}</p></div>
    <div class="filters"><div class="tabs">${tabs.map(t=>btn('filter',t,'tab','aria-pressed="'+(filters.status===t)+'" data-value="'+t+'"')).join('')}</div>${finder('invoices')}</div>
    ${client?link('invoices',esc(client.name)+icon('close',15),'chip'):''}
    <div id="results">${listMatches()}</div>`:emptyBox('No invoices yet','Your drafts, sent invoices and payments will appear here.',newButton(),'draft')}
  </div>`;
}
function clientMatches() {
  const matches=data.clients.filter(c=>(c.name+' '+c.email).toLowerCase().includes(filters.text.toLowerCase().trim()));
  return matches.length?`<div class="contacts">${matches.map(c=>{
    const bills=data.bills.filter(b=>b.client===c.id);
    const open=bills.filter(b=>b.sent&&!b.paid).reduce((s,b)=>s+total(b),0);
    return `<div class="contact-row">
      <div class="person"><span class="stamp ${['art','sound','words','film','design'][c.id%5]}">${esc(c.name.split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase())}</span>
      <div><strong>${esc(c.name)}</strong><small>${esc(c.email)}</small></div></div>
      ${link('invoices/'+c.id,bills.length+' invoice'+(bills.length===1?'':'s')+icon('next',15),'text-link')}
      <span class="money">${open?cash(open)+' due':'Nothing due'}</span>
      ${btn('edit-client',icon('edit',18),'icon-btn','data-value="'+c.id+'" aria-label="Edit '+esc(c.name)+'"')}
      ${link('new/'+c.id,icon('plus',17)+'Invoice','secondary')}
    </div>`;
  }).join('')}</div>`:emptyBox('No matching clients','Try another name or email.',btn('clear','Clear search'));
}
function clients() {
  filters={text:''};
  const add=btn('add-client',icon('plus',20)+'Add client','primary new');
  return `<div class="wrap main">${heading('Clients',add)}
    ${data.clients.length?`<div class="filters">${finder('clients')}</div><div id="results">${clientMatches()}</div>`:emptyBox('A home for your contacts','Save a name and email once, then pick them on your next invoice.',add,'words')}
    </div>`;
}
function field(label,name,value='',attrs='',extra='',error='') {
  return `<div class="field"><div class="label"><label for="${name}">${label}</label>${extra}</div><input id="${name}" name="${name}" value="${esc(value)}" ${attrs} ${error?'aria-invalid="true" aria-describedby="error-'+name+'"':''}>${error?warning(error,'error-'+name):''}</div>`;
}
function area(label,name,value,attrs='',extra='') {
  return `<div class="field"><div class="label"><label for="${name}">${label}</label>${extra}</div><textarea name="${name}" id="${name}" ${attrs}>${esc(value)}</textarea></div>`;
}
function warning(message,id='') {
  return `<p class="error" role="alert" id="${id}">${icon('alert',16)}${esc(message)}</p>`;
}
function report(control,message) {
  clearErrors(control.form);
  const id='error-'+control.name;
  control.setAttribute('aria-invalid','true');
  control.setAttribute('aria-describedby',id);
  (control.closest('.field,.item')||control).insertAdjacentHTML('afterend',warning(message,id));
  control.focus();
}
function clearErrors(form) {
  $$('.error',form).forEach(e=>e.remove());
  $$('[aria-invalid]',form).forEach(e=>{e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby')});
}
const emptyInvoice = () => ({id:nextId(),title:'',art:'plain',client:'',issued:today,due:moveDay(14),items:[blankLine()],note:'',sent:'',paid:'',mail:[]});
function artwork(title) {
  const jobs = {sound:/music|audio|sound|podcast|mix|recording|dialogue/i,words:/book|translat|edit|writ|guide|story|copy/i,art:/art|illustrat|draw|magazine|cover|paint|poster/i,film:/film|video|movie|motion|animation|title/i,design:/type|logo|brand|design/i};
  return Object.keys(jobs).find(k=>jobs[k].test(title))||'plain';
}
function trail(path='invoices',title='Invoices') {
  return link(path,icon('back',17)+esc(title),'trail text-link');
}
function doc(b) {
  const recipient = b.recipient || contact(b);
  const from = b.from || data.me;
  const text = b.note.trim();
  return `<article class="paper">
    <div class="paper-heading"><h2>Invoice${doodle('rays',25)}</h2><strong>${number(b)}</strong></div>
    <div class="paper-grid">
      <div><small>From</small><strong>${esc(from.name)}</strong><p>${esc(from.email)}</p></div>
      <div><small>Bill to</small><strong>${esc(recipient.name)}</strong><p>${esc(recipient.email)}</p></div>
      <div><small>Issued</small>${b.issued?dateText(b.issued,true):'—'}</div>
      <div><small>Due</small>${b.due?dateText(b.due,true):'—'}</div>
    </div>
    <h3>${esc(b.title)||'Project name'}</h3>
    <div class="paper-row"><small>Description</small><small>Qty</small><small>Rate</small><small>Amount</small></div>
    ${b.items.map(l=>`<div class="paper-row"><div>${esc(l.label)||'Item'}</div><div>${esc(l.qty)}</div><div>${cash(Math.round(Number(l.rate)*100)||0,true)}</div><div>${cash(lineTotal(l))}</div></div>`).join('')}
    <div class="paper-total"><b>Total <small>USD</small></b><h3>${cash(total(b))}</h3></div>
    ${from.payment?`<div class="paper-note"><small>Payment instructions</small><p>${esc(from.payment)}</p></div>`:''}
    ${text?`<div class="paper-note"><small>Note</small><p>${esc(text)}</p></div>`:''}
  </article>`;
}
const preview = b=>`<div class="pinboard"><div id="preview">${doc(b)}</div></div>`;
function clientField(selected) {
  const options = data.clients.map(c=>`<option value="${c.id}" ${selected===c.id?'selected':''}>${esc(c.name)}</option>`).join('');
  return `<div class="field"><div class="label"><label for="client">Bill to</label>${btn('add-client',icon('plus',15)+'Add client','text-link')}</div>
  <div class="select"><select name="client" id="client"><option value="">Choose a client</option>${options}<option value="add">+ Add new client</option></select>${icon('down',18)}</div></div>`;
}
function itemRows(b) {
  return b.items.map((line,i)=>`<div class="item" data-index="${i}">
    <input name="label-${i}" aria-label="Item ${i+1} description" maxlength="120" placeholder="What did you do?" value="${esc(line.label)}">
    <input name="qty-${i}" aria-label="Item ${i+1} quantity" inputmode="decimal" type="number" step="any" min="0" max="9999" value="${esc(line.qty)}">
    <label class="rate"><span>$</span><input name="rate-${i}" aria-label="Item ${i+1} rate" inputmode="decimal" type="number" min="0" max="999999" step="0.01" value="${esc(line.rate)}" placeholder="0.00"></label>
    <strong class="line-amount money">${cash(lineTotal(line))}</strong>
    ${btn('remove-line',icon('close',16),'icon-btn','data-value="'+i+'" aria-label="Remove item '+(i+1)+'" '+(b.items.length===1?'disabled':''))}
  </div>`).join('');
}
function editScreen() {
  if(route!=='new'&&route!=='edit'){
    route='edit';
    history.replaceState({},'', '#edit/'+byId(param).id);
  }
  if(route==='edit'&&!byId(param))return missing();
  if(route==='edit'&&byId(param).sent)return details();
  const original = route==='edit'?byId(param):null;
  editor=original?structuredClone(original):emptyInvoice();
  if(!original && data.exampleDraft && !param)editor=structuredClone(data.exampleDraft);
  if(!original && data.clients.some(c=>c.id===Number(param))) editor.client=Number(param);
  return `<div class="wrap flow">
    ${trail()}
    ${heading(`${original?'Edit draft':'New invoice'} <span class="reference">${number(editor)}</span>`,`<div class="actions editor-actions">${btn('draft','Save draft')}${btn('review','Review &amp; send '+arrow,'primary')}</div>`)}
    <div class="spread">
      <form id="editor" class="stack" novalidate>
        <div class="mobile-tools">
          ${btn('settings',icon('edit',16)+'Sender &amp; payment','text-link')}
          ${btn('show-invoice',icon('page',16)+'Preview','text-link')}
        </div>
        <div id="bill-to">${clientField(editor.client)}</div>
        ${field('Project name','title',editor.title,'maxlength="80" placeholder="e.g. Magazine cover"')}
        <div class="pair">${field('Issue date','issued',editor.issued,'type="date"')}${field('Due date','due',editor.due,'type="date"')}</div>
        <section class="items">
          <h3>Line items</h3>
          <div class="item column-names"><span>Description</span><span>Qty</span><span>Rate</span><span class="money">Amount</span></div>
          <div id="lines">${itemRows(editor)}</div>
          <div class="items-foot">${btn('add-line',icon('plus',17)+'Add item','text-link')}<strong>Total <span id="sum">${cash(total(editor))}</span></strong></div>
        </section>
        ${area('Note to client <span class="optional">(optional)</span>','note',editor.note,'maxlength="600" rows="2" placeholder="Thanks for working with me!"')}
        <div class="editor-foot">${btn('settings',icon('edit',16)+'Sender &amp; payment details','text-link')}
          ${btn('discard',icon('trash',16)+'Delete draft','text-link red','data-id="'+editor.id+'" '+(original?'':'hidden'))}</div>
      </form>
      ${preview(editor)}
    </div>
  </div>`;
}
function updateEditor() {
  const form = $('#editor');
  clearErrors(form);
  editor.title=form.elements.title.value;
  if(form.elements.client.value!=='add')editor.client=Number(form.elements.client.value)||'';
  for (const name of ['issued','due','note'])editor[name]=form.elements[name].value;
  editor.items.forEach((line,i)=>{
    for (const name of ['label','qty','rate'])line[name]=form.elements[name+'-'+i].value;
    $$('.line-amount')[i].textContent=cash(lineTotal(line));
  });
  $('#sum').textContent=cash(total(editor));
  $('#preview').innerHTML=doc(editor);
  if(editor.title||editor.note||editor.client||byId(editor.id)||editor.items.some(i=>i.label||i.rate)) persistEditor(false);
}
function persistEditor(review) {
  const previous=byId(editor.id);
  if(!previous||previous.title!==editor.title)editor.art=artwork(editor.title);
  if(previous && (previous.title!==editor.title || previous.client!==editor.client || previous.due!==editor.due || total(previous)!==total(editor)))delete editor.writing;
  editor.ready=review;
  data.lastId=Math.max(editor.id,data.lastId||1000);
  data.bills=[structuredClone(editor),...data.bills.filter(b=>b.id!==editor.id)];
  if(route==='new'){
    delete data.exampleDraft;
    history.replaceState({},'', '#edit/'+editor.id);
    route='edit';
    param=String(editor.id);
  }
  $('.editor-foot [data-action="discard"]').hidden=false;
  save();
}
function checkInvoice(b) {
  const form=$('#editor').elements;
  if(!b.client)return [form.client,'Choose a client or add a new one first.'];
  if(!b.title.trim())return [form.title,'Give this invoice a project name.'];
  if(!b.issued||b.issued>today)return [form.issued,'Choose today or an earlier issue date.'];
  if(!b.due||b.due<b.issued)return [form.due,'Pick a due date on or after the issue date.'];
  for(const [i,l] of b.items.entries()){
    if(!l.label.trim())return [form['label-'+i],'Add a description for item '+(i+1)+'.'];
    if(!(Number(l.qty)>0 && Number(l.qty)<=9999))return [form['qty-'+i],'Enter a quantity above zero, up to 9,999.'];
    if(l.rate===''||!form['rate-'+i].validity.valid||Number(l.rate)<0)return [form['rate-'+i],'Enter a valid rate in dollars and cents.'];
  }
  if(!total(b))return [form['rate-0'],'Add an amount before sending.'];
}
function storeDraft(review) {
  updateEditor();
  if(review){
    const error=checkInvoice(editor);
    if(error)return report(...error);
  }
  editor.title=editor.title.trim();
  persistEditor(review);
  go(review?'review/'+editor.id:'invoices');
  if(!review)toast('Draft saved · '+number(editor));
}

function missing() {
  return `<div class="wrap main">${emptyBox('Invoice unavailable','This invoice isn’t in this workspace.',link('invoices','All invoices','primary'))}</div>`;
}
function messageFor(b,reminder,firm=false) {
  const ref = number(b);
  const due = dateText(b.due,true);
  const amount = cash(total(b));
  const signature = data.me.name.split(' ')[0];
  const body = reminder?
    (firm?`Invoice ${ref} for ${amount} was due on ${due}. Please arrange payment and confirm the transfer date. I’ve attached the invoice for reference.`:
    `Just checking in on ${ref} (${amount}), due ${due}. Could you let me know when to expect payment?\n\nIf you’ve paid already, please ignore this note.`):
    `Here’s my invoice for ${b.title}.\nPayment of ${amount} is due on ${due}.\n\nThanks for working with me!`;
  return `Hi there,\n\n${body}\n\n${reminder?'Thanks,':'Best,'}\n${signature}`;
}
function snippet(b) {
  return `<div class="snippet">${stamp(b.art)}
    <div><strong>${esc(b.title||'Untitled project')}</strong><small>${number(b)} · ${esc(contact(b).name)}</small></div>
    <div class="money"><strong>${cash(total(b))}</strong><small class="${status(b)==='Overdue'?'red':''}">${status(b)==='Overdue'?daysLate(b.due):'Due '+dateText(b.due)}</small></div>
  </div>`;
}
function canCompose(b,reminder) {
  return b && (reminder?status(b)==='Overdue':!b.sent&&b.ready);
}
function composer() {
  const b=byId(param);
  const reminder=route==='remind';
  if(!b)return missing();
  if(!canCompose(b,reminder)) return b.sent?details():editScreen();
  const kind=reminder?'reminder':'invoice';
  const client=contact(b);
  const writing=b.writing?.kind===kind?b.writing:{};
  const error=writing.error||'';
  const subject=reminder?'Payment reminder · '+number(b):number(b)+' · '+b.title;
  const tone=reminder?`<div class="tone">${['Friendly','Direct'].map((name,i)=>btn('tone',name,'','aria-pressed="'+(i===Number(writing.firm||false))+'" data-value="'+i+'"')).join('')}</div>`:'';
  return `<div class="wrap flow">
    ${reminder?trail('invoice/'+b.id,number(b)):trail('edit/'+b.id,'Edit invoice')}
    ${heading(reminder?'Send a reminder':'Review &amp; send','')}
    <div class="spread">
      <form id="compose" class="stack" novalidate>
        ${snippet(b)}
        ${field('To','to',writing.to??client.email,'type="email" required maxlength="200" autocomplete="off"','',error)}
        ${field('Subject','subject',writing.subject??subject,'required maxlength="180"')}
        ${area('Message','message',writing.message??messageFor(b,reminder),'required rows="5" maxlength="2500"',tone)}
        <div class="delivery">
          ${btn('show-invoice',icon('page',18)+number(b)+'.pdf '+icon('next',16),'attachment')}
          <button type="submit" class="primary">${icon('send',18)}Send ${kind}</button>
        </div>
        <p class="demo-note">${icon('info',15)} Demo delivery stays in this browser. No email goes out.</p>
      </form>
      ${preview(b)}
    </div>
  </div>`;
}
function storeWriting() {
  sizeMessage();
  const form=$('#compose');
  const b=byId(param);
  if(!form||!b)return;
  const fields=new FormData(form);
  const tones={...b.writing?.tones};
  if(b.writing)tones[Number(b.writing.firm||false)]=b.writing.message;
  b.writing={tones,kind:route==='remind'?'reminder':'invoice',...Object.fromEntries(fields),firm:$('.tone [aria-pressed=true]')?.dataset.value==='1'};
  save();
}
function sendDemo(b,msg) {
  b.mail.unshift({...msg,date:today});
  delete b.writing;
  if(!b.sent) {
    b.sent=today;
    b.recipient={...contact(b)};
    b.from={...data.me};
  }
  data.bills=[b,...data.bills.filter(other=>other.id!==b.id)];
  save();
}
function deliver(form) {
  const b=byId(param);
  if(!canCompose(b,route==='remind'))return;
  storeWriting();
  const msg=b.writing;
  clearErrors(form);
  if(!form.elements.to.validity.valid||!validEmail(msg.to))return report(form.elements.to,'Enter a full address, like art@example.com.');
  if(!msg.subject.trim())return report(form.elements.subject,'Enter a subject.');
  if(!msg.message.trim())return report(form.elements.message,'Write a message to your client.');
  sendDemo(b,msg);
  go('sent/'+b.id);
}
function details() {
  const b=byId(param);
  if(!b)return missing();
  if(!b.sent)return editScreen();
  const late=status(b)==='Overdue';
  const mail=b.mail.map((m,i)=>`<li>${icon('send',16)}${btn('read-mail',m.kind==='reminder'?'Reminder sent':'Invoice sent','text-link','data-value="'+i+'"')}<small>${relative(m.date)}</small></li>`).join('');
  return `<div class="wrap flow">
    ${trail()}
    ${heading(esc(b.title),btn('print',icon('print',18)+'Print / Save PDF','secondary print-btn'))}
    <div class="spread detail">
      <div>
        <section class="detail-summary">
          <div>${badge(b)}<span>${number(b)}</span></div>
          <h1 class="detail-amount">${cash(total(b))}</h1>
          <p>${b.paid?'Paid '+dateText(b.paid,true):'Due '+dateText(b.due,true)+(late?' · '+daysLate(b.due):'')}</p>
          <div class="actions">
            ${late?link('remind/'+b.id,icon('send',17)+'Send reminder','primary'):''}
            ${b.paid?btn('undo','Undo payment'):btn('mark',icon('check',18)+'Mark as paid',late?'secondary':'primary')}
          </div>
        </section>
        <div class="recipient"><small>Client</small><b>${esc(b.recipient?.name||contact(b).name)}</b><p>${esc(b.recipient?.email||contact(b).email)}</p></div>
        <div class="timeline"><h3>Activity</h3><ul>
          ${b.paid?`<li>${icon('circle',17)}Payment recorded<small>${relative(b.paid)}</small></li>`:''}
          ${mail}
          ${b.mail.some(m=>m.kind==='invoice')?'':`<li>${icon('send',16)}Invoice sent<small>${relative(b.sent)}</small></li>`}
          <li>${icon('invoices',16)}Invoice issued<small>${relative(b.issued)}</small></li>
        </ul></div>
      </div>
      <div class="detail-paper">
        ${btn('print',icon('print',18)+'Print / Save PDF','secondary print-btn mobile-print')}
        ${preview(b)}
      </div>
    </div>
  </div>`;
}
function result() {
  const b=byId(param);
  if(!b?.mail.length)return missing();
  const sent=b.mail[0], reminder=sent.kind==='reminder';
  return `<div class="wrap completion">
    <div class="receipt">
      <div class="receipt-top">
        <img src="assets/delivered.svg" width="235" height="132" alt="">
        <h1>${reminder?'Reminder':'Invoice'} sent!</h1>
        <p>To <b>${esc(sent.to)}</b> · ${relative(sent.date)}</p>
      </div>
      <div class="receipt-body">
        ${snippet(b)}
        <p>${reminder?'We’ll wait three days before suggesting another reminder.':'You’ll find this under Unpaid until you record a payment.'}</p>
        <div class="actions">${link('home','Back home','secondary')}${link('invoice/'+b.id,'View invoice '+arrow,'primary')}</div>
      </div>
    </div>
    ${btn('download-message',icon('mail',18)+'Download email with PDF','text-link download-mail','data-value="0"')}
    <p class="saved-mail">Demo delivery · Saved in this browser. ${btn('read-mail','View message','text-link','data-value="0"')}</p>
  </div>`;
}

function openMenu(el,content) {
  const same=el===menuAnchor;
  closeMenu();
  if(same)return;
  menuAnchor=el;
  el.setAttribute('aria-expanded','true');
  popup.innerHTML=`<div class="menu">${content}</div>`;
  const rect=el.getBoundingClientRect();
  const menu=$('.menu');
  menu.style.left=Math.min(window.innerWidth-menu.offsetWidth-12,Math.max(12,rect.right-menu.offsetWidth))+'px';
  menu.style.top=(rect.bottom+menu.offsetHeight+10>window.innerHeight?Math.max(12,rect.top-menu.offsetHeight-6):rect.bottom+6)+'px';
  $('button,a',menu)?.focus({preventScroll:true});
}
function accountMenu(el) {
  openMenu(el,`<div class="menu-about"><strong>${esc(data.me.name)}</strong><small>${esc(data.me.email)}</small></div>
    ${btn('settings',icon('user',18)+'Profile &amp; payment','')}
    ${btn('tax',icon('dollar',18)+'Tax reserve · '+data.tax+'%','')}
    ${btn('workspace',icon('refresh',18)+(space==='empty'?'Open sample workspace':'Open blank workspace'),'')}`);
}
function actionsMenu(el,b) {
  const id=b.id;
  openMenu(el,`
    ${link((b.sent?'invoice/':'edit/')+id,icon(b.sent?'page':'edit',17)+(b.sent?'View invoice':'Edit draft'))}
    ${status(b)==='Overdue'?link('remind/'+id,icon('send',17)+'Send reminder'):''}
    ${b.sent?btn(b.paid?'undo':'mark',icon('check',17)+(b.paid?'Undo payment':'Mark as paid'),'','data-id="'+id+'"'):''}
    ${btn('print',icon('print',17)+'Print / Save PDF','','data-id="'+id+'"')}
    ${!b.sent?btn('discard',icon('trash',17)+'Delete draft','red','data-id="'+id+'"'):''}`);
}
function dialog(title,content,type='') {
  modal.className=type;
  modal.setAttribute('aria-labelledby','dialog-title');
  modal.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2>
    ${btn('cancel',icon('close',19),'icon-btn','aria-label="Close dialog"')}</div>${content}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function dialogForm(id,fields,submit='Save changes',attrs='') {
  return `<form id="${id}" class="stack" novalidate ${attrs}>${fields}
    <div class="actions">${btn('cancel','Cancel')}<button type="submit" class="primary">${submit}</button></div></form>`;
}
function clientForm(c) {
  dialog(c?'Edit client':'Add a client',dialogForm('contact-form',
    field('Client name','name',c?.name,'required maxlength="70" placeholder="Name or business" autofocus')+
    field('Email','email',c?.email,'required type="email" maxlength="200" placeholder="name@example.com"'),
    c?'Save changes':'Add client','data-id="'+(c?.id||'')+'"'));
}
function settingsForm() {
  const me=data.me;
  dialog('Profile &amp; payment',dialogForm('settings-form',
    field('Your name or business','name',me.name,'maxlength="55" required')+
    field('Email','email',me.email,'type="email" maxlength="200" required')+
    area('Payment instructions','payment',me.payment,'rows="4" maxlength="500"')+
    '<p class="helper">These details appear on new invoices and drafts.</p>'));
}
function taxForm() {
  const sums=summary();
  dialog('Your tax reserve',dialogForm('tax-form',`
    <p class="helper">Choose how much to set aside from every paid invoice. This is a planning estimate. Tally doesn’t move money or file taxes.</p>
    ${field('Reserve percentage (%)','tax',data.tax,'autofocus required type="number" min="0" max="100" step="0.01"')}
    <div class="tax-math">
      <small>${data.period}</small>
      <p>Paid in <b>${cash(sums.paid)}</b></p>
      <p>Set aside for tax <b id="estimate">− ${cash(sums.tax)}</b></p>
      <p>Yours to keep <b id="estimated-keep">${cash(sums.keep)}</b></p>
    </div>`,'Save rate'));
}
function readMail(b,i) {
  const m=b.mail[i];
  const url='mailto:'+encodeURIComponent(m.to).replace('%40','@')+'?subject='+encodeURIComponent(m.subject)+'&body='+encodeURIComponent(m.message);
  dialog('Saved message',`<div class="saved">
    <small>To ${esc(m.to)} · ${dateText(m.date,true)}</small>
    <h3>${esc(m.subject)}</h3><p>${esc(m.message)}</p>
    <div class="actions">${btn('download-pdf',icon('page',16)+'Save PDF')}<a href="${esc(url)}" class="primary">${icon('mail',16)}Open email app</a></div>
    <p class="helper">Attach the saved PDF in your mail app, or download a draft with the invoice already attached.</p>
    ${btn('download-message','Download email with PDF (.eml)','text-link','data-value="'+i+'"')}
  </div>`);
}
function updatePayment(b,undo=false) {
  dialog(undo?'Undo this payment?':'Mark as paid?',dialogForm('payment-form',`
    ${snippet(b)}
    ${undo?'<p>This invoice will return to your outstanding balance.</p>':field('Payment date','paid',today,'type="date" min="'+b.issued+'" max="'+today+'"')}
    ${undo?'':`<p class="helper">Tally will include this payment in your income and reserve ${cash(reserve(total(b),data.tax))} for tax at ${data.tax}%.</p>`}`,
    undo?'Undo payment':'Mark as paid','data-id="'+b.id+'"'));
}
function validEmail(value) {
  return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value);
}
function submitDialog(form) {
  const f=form.elements;
  const id=Number(form.dataset.id);
  if(['contact-form','settings-form'].includes(form.id)) {
    const name=f.namedItem('name').value.trim();
    const email=f.email.value.trim();
    if(!name)return report(f.namedItem('name'),'Enter a name.');
    if(!f.email.validity.valid||!validEmail(email))return report(f.email,'Enter a complete email address, like name@example.com.');
    if(form.id==='contact-form') {
      const contactId=id||Math.max(0,...data.clients.map(c=>c.id))+1;
      if(id){
        const current=data.clients.find(c=>c.id===id);
        for(const b of data.bills){
          if(b.client===id&&b.writing?.to===current.email)b.writing.to=email;
        }
        Object.assign(current,{name,email});
      }
      else data.clients.push({name,email,id:contactId});
      if($('#editor')){
        $('#bill-to').innerHTML=clientField(contactId);
        updateEditor();
        modal.close();
        $('#title').focus();
        return;
      }
    }else {
      data.me={name,email,payment:f.payment.value.trim()};
      data.bills.filter(b=>!b.sent).forEach(b=>{delete b.writing});
    }
  }else if(form.id==='tax-form'){
    if(!f.tax.validity.valid)return report(f.tax,'Enter a percentage from 0 to 100.');
    data.tax=Number(f.tax.value);
  }else if(form.id==='payment-form'){
    const b=byId(id);
    if(f.paid&&(!f.paid.value||!f.paid.validity.valid))return report(f.paid,'Choose a date between the issue date and today.');
    b.paid=f.paid?.value||'';
    delete b.writing;
  }else if(form.id==='delete-form') {
    data.bills=data.bills.filter(b=>b.id!==id||b.sent);
  }
  save();
  modal.close();
  if(form.id==='delete-form'&&route==='edit')go('invoices');
  else render();
  toast(form.id==='payment-form'?(f.paid?'Payment recorded':'Payment undone'):form.id==='delete-form'?'Draft deleted':'Changes saved');
}
function printBill(b) {
  $('#print').innerHTML=doc(b);
  const title=document.title;
  document.title=number(b);
  const restore = modal.open;
  if(restore)modal.close();
  window.print();
  document.title=title;
  if(restore)modal.showModal();
}
document.addEventListener('input',event=>{
  const el=event.target;
  const id=el.form?.id;
  if(id==='editor')updateEditor();
  if(id==='compose'){
    clearErrors(el.form);
    storeWriting();
  }
  if(el.name==='search') {
    filters.text=el.value;
    $('#results').innerHTML=route==='clients'?clientMatches():listMatches();
  }
  if(id==='tax-form') {
    const {paid}=summary(),tax=reserve(paid,Math.min(Math.max(+el.value,0),100));
    $('#estimate').textContent='− '+cash(tax);
    $('#estimated-keep').textContent=cash(paid-tax);
  }
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.id==='client'&&el.value==='add'){
    el.value=editor.client;
    clientForm();
  }
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id==='compose')deliver(event.target);
  if(modal.contains(event.target))submitDialog(event.target);
});
document.addEventListener('click',event=>{
  const el=event.target.closest('[data-action]');
  const rowId=el?.closest('[data-id]')?.dataset.id;
  const b=byId(rowId||param);
  if(el!==menuAnchor)closeMenu();
  if(!el)return;
  const value=el.dataset.value;
  switch(el.dataset.action){
    case 'profile':accountMenu(el);break;
    case 'more':actionsMenu(el,b);break;
    case 'period':openMenu(el,['Last 30 days','This month','This year','All time'].map(p=>btn('range',p+(p===data.period?icon('check',16):''),'','data-value="'+p+'"')).join(''));break;
    case 'range':data.period=value;save();render();break;
    case 'tax':taxForm();break;
    case 'settings':settingsForm();break;
    case 'workspace':
      space=space==='empty'?'sample':'empty';
      try{if(!sample)localStorage.setItem('tally-space',JSON.stringify(space))}catch{}
      data=read(storeKey())||seed(space==='empty');
      save();go('home');break;
    case 'cancel':modal.close();break;
    case 'add-client':clientForm();break;
    case 'edit-client':clientForm(data.clients.find(c=>c.id===Number(value)));break;
    case 'add-line':case 'remove-line':
      if(el.dataset.action==='add-line') editor.items.push(blankLine());
      else if(editor.items.length>1)editor.items.splice(Number(value),1);
      $('#lines').innerHTML=itemRows(editor);
      updateEditor();
      if(el.dataset.action==='add-line')$('input',$('#lines').lastElementChild).focus();
      break;
    case 'draft':case 'review':storeDraft(el.dataset.action==='review');break;
    case 'clear':go(route);break;
    case 'filter':
      filters.status=value;
      $$('.tab').forEach(t=>t.setAttribute('aria-pressed',t===el));
      $('#results').innerHTML=listMatches();
      break;
    case 'mark':case 'undo':updatePayment(b,!!b.paid);break;
    case 'discard':dialog('Delete draft?',dialogForm('delete-form',snippet(b)+'<p>This draft will be permanently removed.</p>','Delete draft','data-id="'+b.id+'"'));break;
    case 'print':printBill(b);break;
    case 'show-invoice':dialog('Invoice preview',$('#preview').innerHTML,'sheet');break;
    case 'download-pdf':download(invoicePDF(b),number(b)+'.pdf');break;
    case 'download-message':exportMessage(b,Number(value)).catch(()=>toast('Couldn’t export the draft. Try Print / Save PDF instead.'));break;
    case 'read-mail':readMail(b,Number(value));break;
    case 'tone':
      if(el.getAttribute('aria-pressed')==='true')break;
      $$('.tone button').forEach(t=>t.setAttribute('aria-pressed',el===t));
      $('#message').value=b.writing?.tones?.[value]??messageFor(b,true,value==='1');storeWriting();break;
  }
});
modal.addEventListener('click',event=>{
  const r=modal.getBoundingClientRect();
  if(event.target===modal&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))modal.close();
});
window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menuAnchor){menuAnchor.focus();closeMenu()}
});
document.addEventListener('focusin',e=>{
  if(menuAnchor&&e.target!==menuAnchor&&!popup.contains(e.target))closeMenu();
});
window.addEventListener('scroll',closeMenu,{passive:true});
window.addEventListener('resize',closeMenu);

if(!read(storeKey())) {
  const demoInvoice=()=>({...emptyInvoice(),title:'Festival poster',art:'art',client:2,items:[{label:'Poster illustration',qty:1,rate:900},{label:'Print adaptations',qty:2,rate:150}]});
  if(sample==='editor')data.exampleDraft=demoInvoice();
  if(sample==='error'||sample==='sent') {
    const bill=demoInvoice();
    data.bills.unshift(bill);
    bill.ready=true;
    const msg={kind:'invoice',to:contact(bill).email,subject:number(bill)+' · '+bill.title,message:messageFor(bill,false)};
    if(sample==='error')bill.writing={...msg,to:'art@example',error:'Enter a full address, like art@example.com.'};
    else sendDemo(bill,msg);
  }
  save();
}
render();
