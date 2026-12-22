// Büro içi, kurgusal çalışma saati. Bütün örnekler bu ana göre hazırlanır.
const TODAY='2026-12-22', NOW='13:20'
const users=['Nermin Yalçın','Ece Akın','Mert Soyer','Duru Kaya','Can Ergin']
const files=[
  ['2026/184 E.', 'Koru Yapı A.Ş.', 'Mavişehir 3. Hukuk Dairesi'],
  ['2026/327 E.', 'Deniz Yücel', 'Çınarkent 2. Ticaret Mahkemesi'],
  ['2025/901 E.', 'Ada Lojistik', 'Kıyıova 1. Hukuk Dairesi'],
  ['2026/256 E.', 'Sarp Aydın', 'Kıyıova 4. Hukuk Mahkemesi'],
  ['2026/112 E.', 'Lalin Tekstil', 'Mavişehir 6. Ticaret Mahkemesi'],
  ['2026/415 E.', 'Güney Tasarım', 'Çınarkent 1. Hukuk Dairesi'],
  ['2025/734 E.', 'Ayşe Erden', 'Gümüşdere 2. Hukuk Dairesi'],
  ['2026/033 E.', 'Rota Yazılım', 'Mavişehir 5. Ticaret Mahkemesi']
]
const rules=[
  ['İtiraz dilekçesi',7],['Cevap dilekçesi',14],['Delil listesi sunumu',10],
  ['Rapora itiraz',5],['Harç ödemesi',3],['Beyan dilekçesi',7],
  ['Ek süre talebi',4],['Eksik belge sunumu',5],['Diğer',7]
]
const statuses={review:'Kontrol bekliyor',assigned:'Atandı',active:'Üstlenildi',done:'Tamamlandı'}
const weekdays=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar']
const shortDays=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz']
const months=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık']
const pad=n=>String(n).padStart(2,'0')
const dayNumber=d=>Number(d.slice(-2))
const local=d=>new Date(d+'T12:00:00Z')
const dayIndex=d=>(local(d).getUTCDay()+6)%7
const iso=d=>d.toISOString().slice(0,10)
function addDays(date,n) {
  let d=local(date)
  d.setUTCDate(d.getUTCDate()+n)
  return iso(d)
}
function calculate(date,n,work=false){
  if(!work) return addDays(date,n)
  const dir=Math.sign(n)
  while(n){
    date=addDays(date,dir)
    if(dayIndex(date)<5) n-=dir
  }
  return date
}
const month=d=>months[local(d).getUTCMonth()]
const dateText=(d,year=true,short=false)=>dayNumber(d)+' '+month(d).slice(0,short?3:undefined)+(year?' '+d.slice(0,4):'')
const stamp=(d,time)=>dateText(d,false,true)+' · '+time
const minutes=time=>Number(time.slice(0,2))*60+Number(time.slice(-2))
const delta=t=>(local(t.due)-local(TODAY))/60000+minutes(t.time)-minutes(NOW)
function seed(){
 // Gün farkı, saat, dosya, işlem, sorumlu, durum
 return [
  [0,'14:00',0,0,1,'active'],[0,'15:30',1,1,2,'review'],
  [0,'16:00',2,2,3,'active'],[0,'17:00',3,3,1,'assigned'],
  [0,'11:00',4,4,4,'done'],
  [-1,'10:30',1,7,3,'done'],[-1,'15:00',5,1,1,'done'],
  [1,'11:00',5,6,1,'active'],[1,'16:30',6,5,4,'assigned'],[1,'17:30',0,7,1,'review'],
  [2,'14:00',7,2,2,'active'],[2,'16:00',0,4,1,'assigned'],
  [3,'10:00',3,7,3,'review'],[3,'12:00',4,2,1,'assigned'],[3,'17:00',2,5,4,'active'],
  [6,'13:00',5,2,3,'assigned'],[7,'14:00',7,1,1,'active'],[9,'16:00',6,1,4,'review'],
  [-6,'14:00',7,0,4,'done'],[-3,'11:00',2,6,1,'done']
 ].map(([offset,time,file,rule,owner,state],i)=>{
   const due=addDays(TODAY,offset), n=rules[rule][1], date=addDays(due,-n)
   const creator=state==='review'?owner:0, verifier=state==='review'?null:(owner===3?2:3)
   const history=[[stamp(date,'09:05'),creator,'Süreyi kaydetti.']]
   if(verifier!==null) history.push([stamp(date,'10:12'),verifier,'Süre hesabını doğruladı.'])
   if(['active','done'].includes(state)) history.push([stamp(date,'10:26'),owner,'İşi üstlendi.'])
   if(state==='done') history.push([stamp(due,'09:48'),owner,'İşi tamamladı.'])
   return {id:i+1,time,file,rule,title:rules[rule][0],owner,state,creator,verifier,due,n,date,work:false,history}
 })
}
function sortTasks(a,b) {
 return (a.state==='done')-(b.state==='done') || delta(a)-delta(b)
}
function leftText(task){
 if(task.state==='done') return 'Tamamlandı'
 const mins=delta(task), a=Math.abs(mins)
 if(a>=1440) return Math.floor(a/1440)+' gün '+(mins>0?'kaldı':'geçti')
 const h=Math.floor(a/60), m=a%60
 if(!a)return 'Süre doldu'
 return [h?h+' sa':'',m?m+' dk':'',mins<0?'geçti':'kaldı'].filter(Boolean).join(' ')
}
