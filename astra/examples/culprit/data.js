// A fixed 11:00 UTC snapshot. Minutes in the event arrays run left to right.
const people = ['Alex Morgan','Maya Chen','Sam Rivera','Jo Park']
const projects = ['checkout-api','storefront','mail-worker']
const fixtures = [
{
  id:'CHK-128', p:0, name:'TypeError', message:"Cannot read properties of undefined (reading 'id')",
  deploy:'v2.14.0', ago:36, hash:'8f3c2ab', change:'Simplify guest checkout', author:1,
  route:'POST /api/checkout', file:'src/checkout/createOrder.ts', line:84, fn:'createOrder',
  code:["const order = await db.orders.create({","  userId: session.user?.id ?? null,","  userId: session.user.id,","  items: cart.items,","});"],
  users:41, users30:40, series:[1,0,0,1,1,0,2,2,1,3,2,4,6,3,4,7,8,5,9,6,4,5,12,8,7,5,9,11,8,6,9,10,7,9],
  from:'src/routes/checkout.ts:38', caller:'handleCheckout', env:'Node.js 22', fresh:true
},{
  id:'WEB-256', p:1, name:'ReferenceError', message:'cartTotal is not defined',
  deploy:'v4.7.2', ago:28, hash:'4de91c0', change:'Extract order summary panel', author:3,
  route:'GET /cart', file:'src/cart/Summary.tsx', line:52, fn:'Summary',
  code:["return (","  <Price value={cart.total} />","  <Price value={cartTotal} />",");"],
  users:18, users30:18, series:[1,2,3,1,1,2,5,3,6,9,11,4,6,7,2,4,3,1,2,1,2,1,0,1,0,0],
  from:'src/cart/Cart.tsx:24', caller:'Cart', env:'Chrome 131', fresh:true, missing:true
},{
  id:'CHK-127', p:0, name:'TimeoutError', message:'Request timed out after 5000ms',
  deploy:'v2.13.9', ago:52, hash:'d22364e', change:'Limit payment retries', author:0,
  route:'POST /api/payments', file:'src/payments/client.ts', line:27, fn:'submitPayment',
  code:["const response = await fetch(url, {","  signal: AbortSignal.timeout(15000),","  signal: AbortSignal.timeout(5000),","  method: 'POST',","});"],
  users:9, users30:7, series:[1,0,0,0,0,1,0,0,0,0,0,1,2,1,3,0,0,2,5,1,0,0,2,1,0,0,0,0,1,0,0,4,1,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0],
  from:'src/routes/payments.ts:87', caller:'startPayment', env:'Node.js 22', assigned:0, warn:true
},{
  id:'MAIL-42', p:2, name:'SMTPError', message:'Connection refused by mail server',
  deploy:'v1.8.1', ago:54, hash:'39dcd54', change:'Move to TLS transport', author:2,
  route:'JOB sendReceipt', file:'src/mail/transport.ts', line:12, fn:'createTransport',
  code:["return smtp.connect({","  port: 587,","  port: 465,","  host: config.host,","});"],
  users:12, users30:8, series:[2,1,2,2,3,4,7,4,5,4,2,3,2,1,2,1,3,2,2,2,1,3,1,2,0,0,1,4,1,3,2,0,2,1,0,0,1,0,1,3,0,0,0,0,0,0,0,0],
  from:'src/mail/send.ts:63', caller:'sendReceipt', env:'Node.js 22', assigned:2
},{
  id:'WEB-255', p:1, name:'ChunkLoadError', message:'Loading chunk 732 failed',
  deploy:'v4.7.1', ago:42, hash:'fea9010', change:'Lazy load product reviews', author:1,
  route:'GET /product/:slug', file:'src/product/Reviews.tsx', line:16, fn:'Reviews',
  code:["const ProductReviews =","  ReviewsPanel;","  lazy(() => import('./ReviewsPanel'));","","export default ProductReviews;"],
  users:6, users30:5, series:[1,0,0,0,1,0,0,1,0,0,2,3,2,4,1,2,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
  from:'src/product/Details.tsx:68', caller:'Product', env:'Safari 18', warn:true
},{
  id:'CHK-126', p:0, name:'ValidationError', message:'Invalid currency code: null',
  deploy:'v2.13.8', ago:58, hash:'a27be93', change:'Read currency from cart', author:3,
  route:'POST /api/payments', file:'src/payments/currency.ts', line:31, fn:'parseCurrency',
  code:["const currency =","  cart.currency || 'USD';","  cart.currency;","return validate(currency);"],
  users:4, users30:3, series:[1,0,0,1,1,0,0,0,2,1,0,0,2,0,1,0,1,1,0,0,1,0,2,0,0,1,0,0,0,1,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  from:'src/routes/payments.ts:46', caller:'startPayment', env:'Node.js 22', assigned:3
},{
  id:'MAIL-41', p:2, name:'SyntaxError', message:'Unexpected end of JSON input',
  deploy:'v1.8.0', ago:59, hash:'045cb13', change:'Parse payloads on receipt', author:0,
  route:'JOB parseEmail', file:'src/mail/payload.ts', line:14, fn:'parseEmail',
  code:["const payload = await read();","if (payload) return JSON.parse(payload);","return JSON.parse(payload);","}"],
  users:3, users30:0, series:[1,1,1,1,2,0,0,1,1,0,0,0,0,2,1,0,1,0,0,0,0,0,1,...Array(30).fill(0)],
  from:'src/mail/read.ts:77', caller:'readMessage', env:'Node.js 22', assigned:0, warn:true
},{
  id:'WEB-254', p:1, name:'RangeError', message:'Invalid time value',
  deploy:'v4.7.0', ago:56, hash:'751ee4a', change:'Localize delivery dates', author:3,
  route:'GET /orders', file:'src/orders/Date.tsx', line:68, fn:'DeliveryDate',
  code:["const date = new Date(eta);","return date.toString();","return date.toISOString();","}"],
  users:2, users30:0, series:[1,0,1,0,2,1,2,0,0,0,1,1,0,0,0,0,1,...Array(35).fill(0)],
  from:'src/orders/List.tsx:87', caller:'List', env:'Firefox 133', assigned:3
}]
const lastSeen = d => d.series.length-1-d.series.findLastIndex(Boolean)
const sum = arr => arr.reduce((a,b)=>a+b,0)
const stamp = mins => mins === 0 ? '11:00' : '10:'+String(60-mins).padStart(2,'0')
const firstName = i => people[i].split(' ')[0]

// Allocate the sample events to pseudonymous visitors. A subset appear only
// in the first half hour. Smaller time ranges use the very same event rows.
function impactRows(d,span){
  const lateStart=d.users-d.users30
  const visitors=Array.from({length:d.users},(_,i)=>({
    id:(d.id==='CHK-128'?'guest_':'user_')+((d.line*247+i*7333)%65536).toString(16).padStart(4,'0'),
    count:0,last:60
  }))
  const index=[0,0]
  d.series.forEach((n,t)=>{
    const ago=d.series.length-t
    const late=ago<=30?1:0
    for(let j=0;j<n;j++){
      const seq=index[late]++,start=late?lateStart:0,size=late?d.users30:d.users
      const visitor=visitors[start+(seq<size?seq:Math.floor(((seq*53)%97/97)**1.6*size))]
      if(ago<=span){visitor.count++;visitor.last=ago}
    }
  })
  return visitors.filter(x=>x.count).sort((a,b)=>b.count-a.count||a.last-b.last)
}
