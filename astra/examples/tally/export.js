'use strict';
// The export is entirely local. Draw with the same browser fonts as the preview,
// including the system fallback for characters outside the bundled fonts.
function drawInvoice(b) {
  const pages=[], from=b.from||data.me, to=b.recipient||contact(b);
  const W=595,H=842,scale=3, left=46,right=W-left;
  const ink='#1d1d19', muted='#6d6b62';
  let ctx, y;
  function line(x1,y1,x2,y2,width=1,color=ink){
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.beginPath();
    ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function textAt(str,x,top,size=12,weight=500,color=ink,align='left',family='DM',limit=right-left) {
    ctx.textAlign=align;
    ctx.font=weight+' '+size+'px '+family+', sans-serif';
    ctx.fillStyle=color;
    ctx.fillText(String(str),x,top,limit);
  }
  function lines(str,width,size=12,weight=500,family='DM'){
    ctx.font=weight+' '+size+'px '+family+', sans-serif';
    const result=[];
    for(const paragraph of String(str).split('\n')){
      let row='';
      for(const word of paragraph.split(/\s+/)){
        if(row&&ctx.measureText(row+' '+word).width>width){result.push(row);row=''}
        if(row)row+=' ';
        for(const c of word){
          if(ctx.measureText(row+c).width>width){result.push(row);row=''}
          row+=c;
        }
      }
      result.push(row);
    }
    return result;
  }
  function newPage(){
    const canvas=document.createElement('canvas');
    pages.push(canvas);
    canvas.width=W*scale;canvas.height=H*scale;
    ctx=canvas.getContext('2d',{alpha:false});
    ctx.scale(scale,scale);
    ctx.fillStyle='white';ctx.fillRect(0,0,W,H);
    ctx.textBaseline='top';
    textAt('Invoice',left,43,36,730,ink,'left','Bricolage');
    const x=left+ctx.measureText('Invoice').width;
    ctx.lineCap='round';
    for(const [u,v,r,s] of [[5,4,6,-5],[11,7,19,-1],[14,14,24,11]])line(x+u,43+v,x+r,43+s,3.2,'#ffa41d');
    textAt(number(b),right,57,14,700,ink,'right');
    line(left,96,right,96,2);
    y=120;
  }
  function column(person,x,label){
    textAt(label,x,y,11,600,muted);
    let pos=y+18;
    for(const row of lines(person.name,226,14,700)){
      textAt(row,x,pos,14,700);pos+=18;
    }
    for(const row of lines(person.email,226)){
      textAt(row,x,pos,12,500,muted);pos+=16;
    }
    return pos;
  }
  function columns(){
    textAt('Description',left,y,11,600,muted);
    for(const [label,x] of [['Qty',308],['Rate',412],['Amount',right]])textAt(label,x,y,11,600,muted,'right');
    y+=21;
    line(left,y,right,y,1,'#d7d6d0');
  }
  newPage();
  const second=316;
  y=Math.max(column(from,left,'From'),column(to,second,'Bill to'))+21;
  for(const [label,date,x] of [['Issued',b.issued,left],['Due',b.due,second]]){
    textAt(label,x,y,11,600,muted);
    textAt(dateText(date,true),x,y+18,13,570);
  }
  y+=65;
  for (const row of lines(b.title,right-left,20,700,'Bricolage')){
    textAt(row,left,y,20,700,ink,'left','Bricolage');y+=25;
  }
  y+=13;
  columns();
  for(const item of b.items){
    const label=lines(item.label,203);
    const h=label.length*17+23;
    if(y+h+65>H-52){newPage();columns()}
    y+=12;
    textAt(item.qty,308,y,12,500,ink,'right','DM',49);
    textAt(cash(Math.round(Number(item.rate)*100)),412,y,12,500,ink,'right','DM',96);
    textAt(cash(lineTotal(item)),right,y,12,600,ink,'right','DM',126);
    for(const row of label){textAt(row,left,y);y+=17}
    y+=11;
    line(left,y,right,y,1,'#e4e3de');
  }
  line(left,y,right,y,1.5);
  textAt('Total',left,y+17,14,700);
  textAt('USD',left+42,y+19,11,550,muted);
  textAt(cash(total(b)),right,y+11,25,740,ink,'right','Bricolage',355);
  y+=49;
  line(left,y,right,y,1.5);
  for(const [label,content] of [['Payment instructions',from.payment],['Note',b.note]]){
    if(!content?.trim())continue;
    y+=27;
    if(y+54>H-55)newPage();
    textAt(label,left,y,11,600,muted);
    y+=19;
    for(const row of lines(content.trim(),right-left)){
      if(y+16>H-55)newPage();
      textAt(row,left,y);y+=17;
    }
  }
  pages.forEach((canvas,i)=>{
    ctx=canvas.getContext('2d');
    textAt(number(b),left,H-39,10,500,muted);
    textAt((i+1)+' / '+pages.length,right,H-39,10,500,muted,'right');
  });
  return pages;
}

// A small PDF container with one high-resolution image per A4 page.
// The separate print command keeps the browser's original selectable type.
function invoicePDF(b){
  const pages=drawInvoice(b);
  const chunks=[],offsets=[0],encoder=new TextEncoder();
  let length=0;
  function write(chunk){
    const bytes=typeof chunk==='string'?encoder.encode(chunk):chunk;
    length+=bytes.length;
    chunks.push(bytes);
  }
  function obj(body){
    offsets.push(length);
    write(offsets.length-1+' 0 obj\n');
    if(Array.isArray(body))body.forEach(write);
    else write(body);
    write('\nendobj\n');
  }
  write('%PDF-1.4\n');
  obj('<< /Type /Catalog /Pages 2 0 R >>');
  obj('<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
  for(const [i,canvas] of pages.entries()){
    const n=3+i*3;
    const jpeg=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]),c=>c.charCodeAt(0));
    obj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${n+1} 0 R /Resources << /XObject << /Bill ${n+2} 0 R >> >> >>`);
    const draw='q 595 0 0 842 0 0 cm /Bill Do Q';
    obj(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
    obj([`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,jpeg,'\nendstream']);
    canvas.width=canvas.height=1;
  }
  const xref=length;
  write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1))write(String(offset).padStart(10,'0')+' 00000 n \n');
  write(`trailer\n<< /Root 1 0 R /Size ${offsets.length} >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks,{type:'application/pdf'});
}
function download(blob,name){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function toBase64(bytes){
  let raw='';
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
}
async function exportMessage(b,index){
  await document.fonts.ready;
  const m=b.mail[index],file=number(b)+'.pdf';
  const pdf=new Uint8Array(await invoicePDF(b).arrayBuffer());
  const encode=str=>new TextEncoder().encode(str);
  const block=bytes=>toBase64(bytes).match(/.{1,76}/g).join('\r\n');
  const utf8Subject=Array.from(m.subject).join('').match(/.{1,11}/gu).map(part=>'=?UTF-8?B?'+toBase64(encode(part))+'?=').join('\r\n ');
  const boundary='Tally-'+b.id+'-'+Date.now();
  const body=[
    'X-Unsent: 1','To: '+m.to.replace(/[\r\n]/g,''),'Subject: '+utf8Subject,'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="'+boundary+'"','',
    '--'+boundary,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    block(encode(m.message.replace(/\r?\n/g,'\r\n'))),
    '--'+boundary,'Content-Type: application/pdf; name="'+file+'"',
    'Content-Disposition: attachment; filename="'+file+'"','Content-Transfer-Encoding: base64','',
    block(pdf),'--'+boundary+'--',''
  ].join('\r\n');
  download(new Blob([body],{type:'message/rfc822'}),number(b)+'-'+m.kind+'.eml');
}
