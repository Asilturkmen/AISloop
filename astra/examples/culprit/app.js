const root = document.querySelector('#root'), overlay = document.querySelector('#overlay')
const $ = s => document.querySelector(s)
const phone = matchMedia('(max-width: 760px)')
const brand = '<a class="brand" href="#" aria-label="Culprit home"><img src="assets/mark.svg" width="38" height="34" alt="">Culprit</a>'
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icoButton = (action,id,label,n=18) => `<button class="icon-btn" data-do="${action}" title="${label}" aria-label="${label}">${icon(id,n)}</button>`
let changes = {}
try { changes = JSON.parse(sessionStorage.getItem('culprit-demo')) || {} } catch {}
const save = () => { try { sessionStorage.setItem('culprit-demo',JSON.stringify(changes)) } catch {} }
const all = () => fixtures.map(d=>({...d,...changes[d.id]}))
let tab='Open', project=-1, severity='', query='', searching=false, selected='CHK-128', view='', narrow=false, chartSpan=60
const projectsList = ['server','globe','mail']
const projectName = p => esc(p===3?trial.name:projects[p])
function projectTag(p) {
  const type = p===3?(trial.runtime==='Node.js'?'server':'globe'):projectsList[p]
  return `<span class="project-name"><i class="proj p${p}">${icon(type,13)}</i><span>${projectName(p)}</span></span>`
}
function landing() {
  return `<header class="home-header wrap">
    ${brand}
    <nav><a href="#how">How it works</a><a href="#integrations">Integrations</a><a href="#docs">Docs ${icon('diagonal',14)}</a></nav>
    <a class="btn black" href="#app">Open app ${icon('diagonal',16)}</a>
    ${icoButton('home-menu','menu','Menu',24)}
  </header>
  <section class="hero wrap">
    <div class="intro">
      <h1>Find the deploy<br>that <span>broke it.<svg viewBox="0 0 340 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 17Q90 -4 237 4Q296 6 337 16Q342 18 335 20Q271 12 208 12Q104 9 6 23Q-2 24 3 17Z"/></svg></span></h1>
      <p>Error tracking for small teams. Culprit shows you the exact code change, who shipped it, and who’s affected.</p>
      <div class="actions"><a class="btn hot" href="#app">Try live demo ${icon('arrow',20)}</a><a class="btn line" href="#start">${icon('terminal',20)} Get started</a></div>
    </div>
    <img src="assets/hunt.svg" width="560" height="450" class="hunt" alt="A red bug caught mid-stride under a magnifying glass">
  </section>
  <div class="showcase wrap">
    <div class="preview" inert aria-hidden="true">${workspace(true)}</div>
    <a class="preview-link" href="#issue/CHK-128" aria-label="Inspect the checkout error in the demo"><span>${icon('expand')} Open in demo</span></a>
  </div>
  <section class="explain wrap" id="how">
    <div class="overline">How it works</div>
    <h2>From error to owner.</h2>
    <div class="steps">
      <article><img src="assets/group.svg" alt=""><h3>Group repeat errors</h3><p>In the demo, guest checkout fails. Culprit groups every retry into one issue and counts each person once.</p></article>
      <article><img src="assets/change.svg" alt=""><h3>Find the change</h3><p>The first error appears two minutes after a deploy. The diff shows the checkout now expects every shopper to have a user ID.</p></article>
      <article><img src="assets/plane.svg" alt=""><h3>Hand it off</h3><p>Maya wrote the change. Assign her the issue. She’ll see the diff, the stack trace, and how many people it affected.</p></article>
    </div>
  </section>
  <section class="integrations wrap" id="integrations">
    <div><div class="overline">Integrations</div><h2>Follow the code.</h2>
      <a href="#docs" class="text-link">Read the docs ${icon('arrow',18)}</a></div>
    <div class="integration-list">
      <div>${icon('code',23)}<b>JavaScript</b><span>Browser and Node.js errors</span></div>
      <div>${icon('branch',23)}<b>Git</b><span>Commits, diffs and authors</span></div>
      <div>${icon('rocket',23)}<b>CI/CD</b><span>Deploy versions and times</span></div>
    </div>
  </section>
  <footer class="wrap">${brand}<a href="#app">Try live demo ${icon('diagonal',16)}</a></footer>`
}
function sidebar(preview=false) {
  const n = preview?fixtures:all(), focus = preview?'app':view
  return `<aside class="sidebar">
    <div class="side-top">${brand}${icoButton('collapse','sidebar','Toggle navigation',17)}</div>
    <nav>
      ${[['app','inbox','Issues'],['deploys','deploy','Deploys'],['team','people','Team']].map(([v,i,l])=>`<button title="${l}" class="nav-item ${(v===focus && (v!=='app'||project===-1))?'active':''}" data-do="nav:${v}">${icon(i,19)}<span>${l}</span>${v==='app'?`<b>${n.filter(d=>!d.resolved).length}</b>`:''}</button>`).join('')}
    </nav>
    <section><div class="side-title">Projects ${trial&&!preview?icoButton('start','sliders','Edit local project',16):icoButton('start','plus','Add project',16)}</div>
    ${projects.map((p,i)=>`<button title="${p}" class="nav-item ${focus==='app'&&project===i?'active':''}" data-do="project:${i}">${projectTag(i)}</button>`).join('')}
    ${trial&&!preview?`<div class="side-title local">Local test</div><a class="nav-item" title="${projectName(3)}" href="${trial.sent?'#test':'#project'}">${projectTag(3)}</a>`:''}
    </section>
    <div class="side-end">
      <button class="nav-item" data-do="docs" title="Documentation">${icon('book',18)}<span>Documentation</span></button>
      <button class="nav-item profile" data-do="profile" title="Demo workspace">${avatar(0,30)}<span>Alex Morgan<small>Demo workspace</small></span>${icon('down',15)}</button>
    </div>
  </aside>`
}
function matching(issues) {
  return issues.filter(d=>(project<0||d.p===project) && (!severity||(severity==='warning'?d.warn:!d.warn)) &&
    [d.name,d.message,d.id,d.file,d.hash,d.deploy,projects[d.p]].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
}
const byTab = (issues,v) => issues.filter(d=>v==='Resolved'?d.resolved:!d.resolved&&(v!=='Mine'||d.assigned===0))
const filtered = () => byTab(matching(all()),tab)
function spark(d) {
  const bins = [...Array(60-d.series.length).fill(0),...d.series]
  const values=Array.from({length:30},(_,i)=>bins[2*i]+bins[2*i+1]), top=Math.max(1,...values)
  return `<svg class="spark" viewBox="0 0 90 26" aria-hidden="true">${values.map((x,i)=>{
    let h=Math.max(1.3,x*24/top)
    return `<rect x="${i*3}" y="${25-h}" width="2.1" height="${h}" rx=".6"/>`
  }).join('')}</svg>`
}
function issueRow(d,id) {
  const age=lastSeen(d)
  return `<button class="issue ${d.id===id?'chosen':''} ${d.warn?'warn':''} ${d.resolved?'fixed':''}" data-do="select:${d.id}" aria-pressed="${d.id===id}">
    <span class="row-title"><i class="dot" role="img" aria-label="${d.resolved?'Resolved':d.warn?'Warning':'Error'}"></i><strong>${d.name}</strong><span class="recency">${d.assigned!=null?`<span class="row-avatar" role="img" title="Assigned to ${people[d.assigned]}" aria-label="Assigned to ${people[d.assigned]}">${avatar(d.assigned,18)}</span>`:''}<time>${age?age+'m ago':'Just now'}</time></span></span>
    <span class="msg">${esc(d.message)}</span>
    <span class="row-stats"><span>${projectName(d.p)}</span><span title="Events">${icon('chart',14)}${sum(d.series)}</span><span title="People affected">${icon('people',14)}${d.users}</span>${spark(d)}</span>
  </button>`
}
const mobileNav = () => `<button class="mobile-nav" data-do="nav-menu" aria-label="Open navigation"><img src="assets/mark.svg" width="30" alt="">${icon('down',13)}</button>`
function inbox(preview) {
  const matches=preview?fixtures:matching(all()), t=preview?'Open':tab, rows=byTab(matches,t)
  return `<section class="inbox">
    <div class="bar list-bar">${mobileNav()}
      ${searching&&!preview?`<label class="search">${icon('search')}<input id="search" aria-label="Search issues" placeholder="Search issues…" value="${esc(query)}"></label>${icoButton('search','x','Close search')}`:`
      <h1>${project<0||preview?'Issues':projects[project]}</h1>
      ${icoButton('search','search','Search issues (/) ',19)}${icoButton('filters','sliders','Filter issues',19)}`}
    </div>
    <div class="tabs">${['Open','Mine','Resolved'].map(name=>`<button data-do="tab:${name}" aria-pressed="${name===t}" class="${name===t?'on':''}">${name} <span>${byTab(matches,name).length}</span></button>`).join('')}</div>
    ${severity&&!preview?`<button class="filter-tag" data-do="severity:">${severity==='warning'?'Warnings':'Errors'} ${icon('x',14)}</button>`:''}
    <div class="rows">${rows.map(d=>issueRow(d,preview?fixtures[0].id:selected)).join('')||emptyList()}</div>
  </section>`
}
function emptyList() {
  const terms=project>=0||query||severity
  return `<div class="empty"><img width="210" src="assets/parcel.svg" alt=""><h2>${terms?'No matching issues':tab==='Mine'?'Nothing assigned to you':'No '+tab.toLowerCase()+' issues'}</h2>
    <p>${terms?'Try another search or clear your filters.':tab==='Resolved'?'When you resolve an issue, its deploy and diff stay here for reference.':'You’re all caught up.'}</p>
    <button class="btn" data-do="clear-filters">${terms?'Clear filters':'View open issues'}</button></div>`
}
function chart(d,span) {
  const eventData = [...Array(60-d.series.length).fill(0),...d.series].slice(-span)
  const max=Math.ceil(Math.max(...eventData,1)/3)*3, pos=(span-d.ago)/span*100
  const count=sum(eventData),peopleCount=impactRows(d,span).length
  return `<section class="chart">
    <div class="chart-top">
      <div><strong>${count}</strong><span>${count===1?'Event':'Events'}</span></div>
      <button class="people-impact" data-do="impact" ${peopleCount?'':'disabled'}><strong>${peopleCount}</strong><span>${peopleCount===1?'Person affected':'People affected'} ${icon('right',13)}</span></button>
      <button class="range" data-do="range">${span===60?'Last hour':'Last 30 min'} ${icon('down',14)}</button>
    </div>
    <div class="timeline">
      <div class="grid-lines"></div>
      <div class="axis" aria-hidden="true">${[3,2,1,0].map(x=>`<span>${max*x/3}</span>`).join('')}</div>
      ${count?'':'<span class="quiet-period">No events in the last 30 minutes</span>'}
      <div class="histogram" role="img" aria-label="${count} errors over ${span} minutes">${eventData.map((n,i)=>`<span data-tip="${stamp(span-i)} · ${n} ${n===1?'event':'events'}"><i style="height:${100*n/max}%"></i></span>`).join('')}</div>
      ${pos>=0?`<div class="marker" style="left:${pos}%;--pct:${pos}"><button data-do="deploy:${d.id}">${icon('deploy',13)} ${d.deploy}</button></div>`:''}
    </div>
    <div class="ticks">${Array.from({length:7},(_,i)=>`<span>${stamp(span-span*i/6)}</span>`).join('')}</div>
  </section>`
}
function diff(d) {
  return `<div class="diff">
    <div class="file">${icon('code',16)}<span>${d.file}</span>${icoButton('expand','expand','Expand code',15)}</div>
    <div class="source">${d.code.map((s,i)=>`<div class="${i===1?'del':i===2?'add':''}"><b>${d.line+i-1-(i>=2?1:0)}</b><i>${['','−','+'][i]||''}</i><code>${esc(s)}</code></div>`).join('')}</div>
  </div>`
}
function suspect(d) {
  return `<section class="suspect">
    <div class="subheading">${icon('target',20)}<h2>Suspect deploy</h2><span class="lag">${icon('clock',14)} First error ${d.ago-d.series.length}m later</span></div>
    <div class="evidence">
      <div class="commit">
        <div class="release"><button data-do="deploy:${d.id}">${icon('deploy',16)}${d.deploy}</button><span>·</span><span class="mono">${d.hash}</span><span>·</span>${d.ago}m ago</div>
        <strong>${d.change}</strong>
        <div class="author">${avatar(d.author,22)} ${people[d.author]}</div>
      </div>
      ${d.resolved?`<span class="success-label">${icon('check',16)} Resolved</span>`:d.assigned!=null?`<button class="btn done" data-do="assign-menu">${icon('check',16)} Assigned to ${firstName(d.assigned)}</button>`:`<button class="btn suggest" data-do="assign:${d.author}">${icon('assign',16)} Assign to ${firstName(d.author)}</button>`}
    </div>
    ${d.missing?`<div class="problem">${icon('alert',20)}<div><strong>Source map missing</strong><p>We can see the deploy, but can’t match the stack trace to the original code. Load the source map for ${d.deploy} to see the diff.</p><button class="btn" data-do="load-map">Load source map ${icon('arrow',16)}</button></div></div>`:diff(d)}
  </section>`
}
function detail(d,preview) {
  if(!d) return searching?`<article class="detail no-detail searching"><img width="205" src="assets/parcel.svg" alt=""></article>`:'<article class="detail no-detail"></article>'
  const last=lastSeen(d), a=d.assigned
  return `<article class="detail">
    <div class="bar issue-tools">
      ${icoButton('back','back','Back to issues',21)}
      <span class="issue-id">${d.id}</span>${icoButton('copy-link','link','Copy issue link',16)}
      <div class="tools">
        <button data-do="assign-menu" class="btn assign">${a==null?icon('assign',16):avatar(a,20)} ${a==null?'Assign':firstName(a)}${icon('down',14)}</button>
        <button data-do="resolve" class="btn black">${d.resolved?icon('undo',16)+' Reopen':icon('check',17)+' Resolve'}</button>
      </div>
    </div>
    <div class="detail-body">
      <div class="summary">
        <h1>${d.name}${d.resolved?'<span class="pill green">Resolved</span>':d.fresh&&a==null?'<span class="pill">New</span>':''}</h1>
        <p>${esc(d.message)}</p>
        <div class="meta">${projectTag(d.p)}<span class="environment">${d.p===3?'Local test':'Production'}</span><span>First seen ${d.series.length}m ago</span><span>Last seen ${last?last+'m ago':'just now'}</span></div>
      </div>
      ${chart(d,preview?60:chartSpan)}
      ${suspect(d)}
      <section class="trace">
        <div class="subheading">${icon('layers',19)}<h2>Stack trace</h2>${icoButton('copy-stack','copy','Copy stack trace',16)}</div>
        <div class="trace-table">${stack(d).map(([f,s])=>`<div><strong>${f}</strong><span>${s}</span></div>`).join('')}</div>
      </section>
      <section class="trace"><div class="subheading">${icon('terminal',19)}<h2>Latest event</h2></div>
        <div class="trace-table"><div><strong>${d.route}</strong><span>${stamp(last+1)} UTC</span></div><div><strong>Runtime</strong><span>${d.env}</span></div></div>
      </section>
    </div>
  </article>`
}
function stack(d){
  return d.missing?[['t','bundle.min.js:1:7920'],['c','bundle.min.js:1:8822']]:[[d.fn,d.file+':'+d.line],[d.caller,d.from]]
}
function workspace(preview=false) {
  const d=preview?fixtures[0]:current()
  return `<div class="app-shell ${!preview&&narrow?'compact':''} ${!preview&&isDetail()&&d?'reading':''}">${sidebar(preview)}${preview||view==='app'?inbox(preview)+detail(d,preview):pageContent()}</div>`
}
// Supporting views share the same issues as the inbox.
function pageContent(){
  const deploys=view==='deploys'
  const title=deploys?'Deploys':'Team'
  const rows=all().sort((a,b)=>a.ago-b.ago)
  return `<section class="aux">
    <div class="bar">${mobileNav()}<h2>${title}</h2></div>
    <div class="aux-body">
      ${deploys?`
        <h1>Production deploys</h1>
        <p>Releases linked to issues in the last hour (UTC).</p>
        <div class="record-list">${rows.map(d=>`
          <button class="record" data-do="deploy:${d.id}">
            <span class="version">${icon('deploy',17)} ${d.deploy}</span>
            <span class="description"><strong>${d.change}</strong><small>${projects[d.p]} · ${d.hash}</small></span>
            <span class="who">${avatar(d.author,24)} ${people[d.author]}</span>
            <time>${stamp(d.ago)}</time>${icon('right',17)}
          </button>`).join('')}</div>`:`
        <h1>Team members</h1><p>Open issues by assignee in the demo workspace.</p>
        ${[...people,null].map((name,i)=>{
          const issues=all().filter(d=>!d.resolved&&(name?d.assigned===i:d.assigned==null))
          return `<div class="team-block">
            <h2>${name?avatar(i,32):icon('assign',24)} ${name||'Unassigned'}${i===0?' (you)':''} <small>${issues.length||''}</small></h2>
            ${issues.map(d=>`<button data-do="open:${d.id}"><span class="mono">${d.id}</span><strong>${d.name}</strong><span class="team-message">${d.message}</span>${icon('right',16)}</button>`).join('')||'<p>No open issues</p>'}
          </div>`
        }).join('')}`}
    </div></section>`
}
function standalone(html,extra=''){
  return `<div class="solo ${extra}">
    <header class="home-header wrap">${brand}<a href="#app" class="btn black">Open app ${icon('diagonal',16)}</a></header>
    ${html}</div>`
}
function documentation(){
  return standalone(`<article class="guide">
    <div class="overline">Documentation</div><h1>Investigate an error</h1>
    <p>Here’s a walkthrough using the checkout project. The demo runs locally with a snapshot of production at 11:00 UTC. Changes stay in this browser tab.</p>
    <h2>01 &nbsp; Start with impact</h2>
    <p>Open <a href="#issue/CHK-128">CHK-128</a>. The event count includes retries. People affected counts distinct people, so the 175 failures here reached 41 people. Switch the time range to narrow the graph.</p>
    <h2>02 &nbsp; Check the deploy</h2>
    <p>Open the version label on the graph to see the commit and its author. Compare the line in the first stack frame with the highlighted change. For a guest, <code>session.user</code> can be undefined. The new line reads its ID without checking.</p>
    <h2>03 &nbsp; Assign or resolve</h2>
    <p>Choose the suggested developer or use Assign to pick a teammate. After a fix ships, mark the issue resolved. You can reopen it from Resolved.</p>
    <h2>How the data fits together</h2>
    <p>For JavaScript errors, the runtime provides the exception, stack and anonymous user ID. A version from your CI/CD job links that stack to a Git commit. Browser bundles need a matching source map. <a href="#issue/WEB-256">See a missing map</a> and load the example for that release.</p>
    <h2>Keyboard controls</h2>
    <p>Press <kbd>/</kbd> to search, <kbd>J</kbd> or <kbd>K</kbd> to move through issues and <kbd>Esc</kbd> to dismiss a menu or search.</p>
    <a href="#start" class="btn black">Get started ${icon('arrow',17)}</a>
  </article>`,'docs')
}
function startPage(){
  return standalone(`<div class="onboarding">
    <img src="assets/parcel.svg" width="240" alt="A curious bug peeking out of an open box">
    <h1>${trial?'Edit local project':'Create your first project'}</h1>
    <p>${trial?'Change your local project settings to start a new test in this tab.':'Group errors and deploys for one service. Start with a local project and send a test error.'}</p>
    <form id="project-form">
      <label for="project-name">Project name</label>
      <input id="project-name" name="name" required pattern="[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,35}" value="${trial?projectName(3):''}" placeholder="e.g. checkout-api" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="36" title="Use letters, numbers, underscores or hyphens. Start with a letter or number.">
      <label for="runtime">Runtime</label>
      <div class="select"><select name="runtime" id="runtime"><option>Node.js</option><option ${trial?.runtime==='Browser'?'selected':''}>Browser</option></select>${icon("down",18)}</div>
      <button class="btn black" type="submit">${trial?'Save project':'Create project'} ${icon('arrow',17)}</button>
    </form>
    <a href="#app" class="text-link">Explore the demo instead ${icon('diagonal',15)}</a>
  </div>`)
}
let trial
try{trial=JSON.parse(sessionStorage.getItem('culprit-project'))}catch{}
function keepTrial(){try{sessionStorage.setItem('culprit-project',JSON.stringify(trial))}catch{}}
function trialPage(){
  if(!trial)return startPage()
  const {name,runtime}=trial
  return standalone(`<div class="onboarding">
    <img src="assets/parcel.svg" width="230" alt="">
    <div class="success-label">${icon('check',17)} ${esc(name)} · ${runtime}</div>
    <h1>Waiting for an error</h1>
    <p>See how a failed ${runtime==='Node.js'?'checkout request':'cart render'} looks in your inbox. This test runs locally using sample deploy data.</p>
    <button class="btn hot" data-do="send-test">Send test error ${icon('arrow',18)}</button>
    <a href="#start" class="text-link">Edit project</a>
  </div>`)
}
function testIssue(){
  const base=fixtures[trial.runtime==='Node.js'?0:1]
  return {...base,...trial.change,p:3,id:'TEST-1',missing:false,series:[1],users:1,users30:1,ago:5}
}
function testSpace(){
  if(!trial?.sent)return trialPage()
  const d=testIssue()
  const html=`<div class="app-shell testing reading"><aside class="sidebar">
    <div class="side-top">${brand}</div>
    <div class="nav-item active">${projectTag(3)}</div>
    <a class="nav-item" href="#start">${icon('sliders',18)} Edit project</a>
    <a class="nav-item" href="#app">${icon('diagonal',18)} Demo workspace</a>
    </aside>
    <section class="inbox"><div class="bar list-bar"><h1>Test issues</h1></div>${issueRow(d,d.id)}</section>
    ${detail(d,false)}
  </div>`
  return html
}
const current = () => view==='test'&&trial?.sent?testIssue():filtered().find(i=>i.id===selected)
const isDetail = () => location.hash.startsWith('#issue/')||location.hash==='#assigned'
const issueUrl = d => d.id==='TEST-1'?'test':'issue/'+d.id
function clearFilters(){
  project=-1;query=severity='';searching=false;tab='Open';chartSpan=60
}
function goto(hash){
  if(location.hash==='#'+hash)render()
  else location.hash=hash
}
function readRoute(){
  const [route,id]=location.hash.slice(1).split('/')
  view=['app','issue','deploys','team','start','assigned','docs','resolved','project','test'].includes(route)?route:'home'
  if(view==='home'){clearFilters();selected='CHK-128'}
  if(route==='resolved'){clearFilters();tab='Resolved';view='app'}
  if(route==='issue'||route==='assigned'){
    view='app'
    const d=all().find(x=>x.id===(id||'CHK-128'))
    if(d) {
      selected=d.id
      if(!filtered().some(x=>x.id===d.id)){
        clearFilters();tab=d.resolved?'Resolved':'Open'
      }
    }
  }
  return route
}
function updateInbox(typing=false){
  if(!filtered().some(x=>x.id===selected))selected=filtered()[0]?.id
  if(typing){
    // Keep the same input and native keyboard, even while results change.
    const result=document.createElement('template')
    result.innerHTML=inbox(false)
    for(const name of ['.tabs','.rows'])$(name).replaceWith(result.content.querySelector(name))
  }else{
    $('.inbox').outerHTML=inbox(false)
    if(searching)$('#search').focus()
  }
  $('.detail').outerHTML=detail(current(),false)
}
function render(keep=false){
  const oldView=view, top=$('.detail-body')?.scrollTop||0, listTop=$('.rows')?.scrollTop||0
  dismiss()
  const route=keep?null:readRoute()
  if(view==='app'&&!current())selected=filtered()[0]?.id
  const title=view==='app'?'Issues':view[0].toUpperCase()+view.slice(1)
  document.title=view==='home'?'Culprit — Error tracking for small teams':title+' · Culprit'
  const pages={home:landing,start:startPage,docs:documentation,project:trialPage,test:testSpace}
  root.innerHTML=pages[view]?pages[view]():workspace()
  if(view==='home'&&(route==='how'||route==='integrations'))document.getElementById(route).scrollIntoView()
  else scrollTo(0,0)
  if(view==='app'&&$('.rows')){
    if(oldView==='app')$('.rows').scrollTop=listTop
    if(!phone.matches)$('.chosen')?.scrollIntoView({block:'nearest'})
  }
  if(keep&&$('.detail-body'))$('.detail-body').scrollTop=top
  if(route==='assigned')notify('CHK-128 assigned to Maya Chen',()=>applyChange({assigned:null},'Assignment removed'))
}

// Menus are native dialogs so keyboard focus stays in the open surface.
let undoAction, timer
function dismiss(){
  const el=$('dialog')
  if(el){el.close();el.remove()}
}
function modal(html,kind='',anchor){
  dismiss()
  overlay.innerHTML=`<dialog class="${kind}">${html}</dialog>`
  const el=$('dialog')
  el.setAttribute('aria-label',el.querySelector('h2')?.textContent || ({drawer:'Navigation','assign-menu':'Assign to',profile:'Workspace',range:'Time window',filters:'Filter by severity'})[kind.split(' ').pop()] || 'Options')
  el.showModal()
  if(anchor){
    const box=anchor.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight
    el.style.left=Math.max(9,Math.min(innerWidth-w-9,box.right-w))+'px'
    el.style.top=(box.bottom+6+h<innerHeight?box.bottom+6:Math.max(8,box.top-h-5))+'px'
  }
  el.addEventListener('click',e=>{
    if(e.target!==el)return
    const box=el.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dismiss()
  })
  el.addEventListener('cancel',()=>el.remove())
}
const heading = text => `<div class="dialog-heading"><h2>${text}</h2>${icoButton('dismiss','x','Close',19)}</div>`
const opt=(name,key,label,checked=false)=>`<button data-do="${name}:${key}">${label}${checked?icon('check',16):''}</button>`
function popover(type,anchor){
  const d=current()
  let items=''
  if(type==='assign-menu'){
    items='<p>Assign to</p>'+people.map((name,i)=>opt('assign',i,avatar(i,23)+name+(i===0?' (you)':''),d.assigned===i)).join('')+opt('assign','',icon('user',22)+'Unassigned',d.assigned==null)
  } else if(type==='filters'){
    items='<p>Severity</p>'+[['','All issues'],['error','Errors'],['warning','Warnings']].map(([v,l])=>opt('severity',v,(v?`<i class="dot ${v}"></i>`:'')+l,v===severity)).join('')
  } else if(type==='range'){
    items=[60,30].map(x=>opt('span',x,x===60?'Last hour':'Last 30 min',chartSpan===x)).join('')
  } else if(type==='profile'){
    items='<p>Demo workspace</p>'+opt('reset','',icon('undo',16)+'Reset sample data')+opt('nav','home',icon('back',16)+'Back to homepage')
  }
  modal(items,'popover '+type,anchor)
}
function deployInfo(d){
  const here=view==='app'||view==='test'
  modal(`${heading('Deploy details')}
    <div class="deploy-title">${icon('deploy',23)} ${d.deploy}</div>
    <p>${projectName(d.p)} · ${d.p===3?'Local test':'Production'} · ${stamp(d.ago)} UTC</p>
    <div class="deploy-data">
      <strong>${d.change}</strong><div>${icon('commit',17)} <code>${d.hash}</code> ${icon('branch',16)} <code>main</code></div>
      <div>${avatar(d.author,25)}${people[d.author]}</div>
    </div>
    <p>The first ${d.name} appeared ${d.ago-d.series.length} minutes after this deploy. ${d.missing?'The original source is unavailable.':'The commit changes the line at the top of the stack.'}</p>
    <button data-do="${here?'evidence':'open:'+d.id}" class="btn black">${here?(d.missing?'View source map issue':'View change'):'View '+d.id} ${icon('arrow',16)}</button>`,'info')
}
function impactPanel(d){
  const rows=impactRows(d,chartSpan)
  const n=rows.length,total=sum(rows.map(r=>r.count))
  modal(`${heading('People affected')}
    <div class="impact-summary"><span class="mono">${d.id}</span> · ${chartSpan===60?'Last hour':'Last 30 minutes'}</div>
    <p>${total} ${total===1?'event':'events'} in total, grouped by anonymous ID. Each person appears once.</p>
    <div class="impact-list" tabindex="0"><table>
      <thead><tr><th>Anonymous ID</th><th>Events</th><th>Latest (UTC)</th></tr></thead>
      <tbody>${rows.map(r=>`<tr><td>${r.id}</td><td>${r.count}</td><td>${stamp(r.last)}</td></tr>`).join('')}</tbody>
    </table></div>
    <button class="btn black" data-do="copy-people">${icon('copy',15)} Copy ${n===1?'ID':'all '+n+' IDs'}</button>`,'impact-panel')
}
function clearNotice(){
  clearTimeout(timer);undoAction=null;$('#feedback').innerHTML=''
}
function notify(text,undo){
  clearNotice();undoAction=undo
  $('#feedback').innerHTML=`<div class="notice">${icon('done',19)}<span>${esc(text)}</span>${undo?'<button data-do="undo">Undo</button>':''}${icoButton('clear','x','Dismiss notification',17)}</div>`
  timer=setTimeout(clearNotice,6500)
}
function storeChange(id,change){
  if(id==='TEST-1'){trial.change=change;keepTrial()}
  else {changes[id]=change;save()}
}
function showChange(id){
  if(id!=='TEST-1'){
    const d=all().find(x=>x.id===id)
    if(!matching([d]).length)clearFilters()
    tab=d.resolved?'Resolved':tab==='Mine'&&d.assigned===0?'Mine':'Open'
    selected=id
    history.replaceState(null,'','#issue/'+id)
  }
  render(true)
}
function applyChange(change,msg){
  const d=current(),id=d.id
  const old=id==='TEST-1'?trial.change:changes[id]
  storeChange(id,{...old,...change})
  showChange(id)
  notify(msg,()=>{
    storeChange(id,old)
    showChange(id)
    notify('Change undone')
  })
}
async function copyText(text,message){
  try{
    await navigator.clipboard.writeText(text)
    notify(message)
  }catch{
    modal(heading('Copy text')+`<textarea readonly aria-label="Text to copy">${esc(text)}</textarea>`,'info')
    $('dialog textarea').select()
  }
}
function selectIssue(id){
  chartSpan=60
  selected=id
  goto('issue/'+id)
}
function changeList(){
  history.replaceState(null,'','#app')
  selected=filtered()[0]?.id
  render(true)
  $('.rows').scrollTop=0
  if($('.detail-body'))$('.detail-body').scrollTop=0
  if(searching)$('#search').focus()
}
function openNavigation(){
  modal(sidebar().replace('data-do="collapse"','data-do="dismiss"').replace(icon('sidebar',17),icon('x',22)).replaceAll('Toggle navigation','Close navigation'),'drawer')
}
function handle(action,key,btn){
  const d=current()
  switch(action){
    case 'dismiss':dismiss();break
    case 'clear':clearNotice();break
    case 'undo':undoAction?.();break
    case 'home-menu':
      modal(`${heading('Menu')}<nav>${$('.home-header nav').innerHTML}<a href="#start">Get started</a></nav>`,'mobile-menu');break
    case 'nav-menu':openNavigation();break
    case 'collapse':narrow=!narrow;render(true);break
    case 'nav':clearFilters();selected='CHK-128';goto(key==='home'?'':key);break
    case 'project':clearFilters();project=Number(key);selected=filtered()[0]?.id;goto('app');break
    case 'docs':case 'start':goto(action);break
    case 'back':goto('app');break
    case 'tab':tab=key;changeList();break
    case 'search':searching=!searching;query='';updateInbox();break
    case 'severity':severity=key;changeList();break
    case 'clear-filters':clearFilters();changeList();break
    case 'filters':case 'range':case 'assign-menu':case 'profile':popover(action,btn);break
    case 'impact':impactPanel(d);break
    case 'copy-people':copyText(impactRows(d,chartSpan).map(r=>r.id).join('\n'),'Affected IDs copied');break
    case 'span':chartSpan=Number(key);render(true);break
    case 'select':
      if(view==='test')$('.detail-body').scrollTop=0
      else selectIssue(key)
      break
    case 'assign':{
      const i=key===''?null:Number(key)
      if((d.assigned??null)!==i)applyChange({assigned:i},i==null?d.id+' unassigned':d.id+' assigned to '+people[i])
      break
    }
    case 'resolve':applyChange({resolved:!d.resolved},d.id+(d.resolved?' reopened':' moved to Resolved'));break
    case 'load-map':applyChange({missing:false},'Source map loaded for '+d.deploy);break
    case 'copy-link':copyText(location.href.split('#')[0]+'#'+issueUrl(d),'Issue link copied');break
    case 'copy-stack':copyText([d.name+': '+d.message,...stack(d).map(([f,s])=>'  at '+f+' ('+s+')')].join('\n'),'Stack trace copied');break
    case 'deploy':deployInfo(view==='test'?d:all().find(x=>x.id===key));break
    case 'evidence':
      $('.suspect').scrollIntoView({block:'start'})
      $('.suspect .file button,.suspect .problem button')?.focus({preventScroll:true})
      break
    case 'open':clearFilters();selectIssue(key);break
    case 'expand':modal(heading('Code change')+diff(d),'wide');break
    case 'send-test':trial.sent=true;delete trial.change;keepTrial();chartSpan=60;goto('test');break
    case 'reset':
      changes={};save();clearFilters();selected='CHK-128';goto('app')
      setTimeout(()=>notify('Demo workspace reset'),80);break
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(link){
    const hash=link.getAttribute('href')
    if(link.closest('dialog')&&hash?.startsWith('#')){
      e.preventDefault();dismiss();goto(hash.slice(1))
    }else dismiss()
    return
  }
  let btn=e.target.closest('[data-do]')
  if(!btn)return
  const [action,key]=btn.dataset.do.split(':')
  if(action!=='undo'&&action!=='clear')clearNotice()
  if(btn.closest('dialog')){
    if(action==='profile')btn=document.querySelector('.mobile-nav')
    dismiss()
  }
  handle(action,key,btn)
})
document.addEventListener('submit',e=>{
  if(e.target.id!=='project-form')return
  e.preventDefault()
  const data=new FormData(e.target)
  trial={name:data.get('name'),runtime:data.get('runtime')};keepTrial()
  goto('project')
})
document.addEventListener('input',e=>{
  if(e.target.id==='search'){
    query=e.target.value
    updateInbox(true)
    if(isDetail())history.replaceState(null,'','#app')
  }
})
document.addEventListener('keydown',e=>{
  if($('dialog')||view!=='app'||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'&&searching){handle('search');return}
  if(e.target.closest('input,select,textarea'))return
  if(e.key==='/'&&!phone.matches){e.preventDefault();if(!searching)handle('search');$('#search').focus()}
  if(['j','k'].includes(e.key)){
    const rows=filtered(),i=rows.findIndex(d=>d.id===selected)
    const next=rows[i+(e.key==='j'?1:-1)]
    if(next)selectIssue(next.id)
  }
})
window.addEventListener('hashchange',()=>{
  clearNotice()
  if(location.hash==='#assigned'){
    changes['CHK-128']={assigned:1}
    save()
  }
  render()
})
if(location.hash==='#assigned'){changes['CHK-128']={assigned:1};save()}
render()
