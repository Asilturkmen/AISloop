// Profiles share the same foot line. Tuple = body, lip radii/height, foot, centre.
const shapes = {
  bowl: ["M12 72Q15 94 33 109Q45 122 67 129Q91 134 113 129Q160 113 168 72Q96 63 12 72",78,72,7,24],
  mug: ["M31 55Q31 102 37 119Q39 130 52 132Q83 137 112 131Q124 129 125 113L128 55Z",48,55,7,34,79],
  vase: ["M70 14Q77 47 60 56C15 76 35 119 55 128Q90 143 125 128C148 115 158 76 120 56Q104 48 110 14Z",20,14,3,23],
  tumbler: ["M45 43L54 123Q55 136 89 135Q124 135 126 123L135 43Z",45,43,6,30],
  jug:["M41 35 Q68 45 55 64C23 95 49 124 55 129Q75 140 108 131C131 121 130 89 112 67Q101 54 113 37Z",36,36,5,25,77],
  bottle:["M74 8L73 41 Q72 51 59 57 C43 63 40 69 41 90L43 123 Q43 136 90 136Q137 136 137 123L139 90Q140 64 121 57Q107 50 107 42L106 8Z",16,8,3,36],
  dish:["M8 95C23 112 42 123 57 129Q93 137 123 129Q153 121 172 95Z",82,95,12,34],
  pot:["M25 57L41 122 Q42 133 90 134Q138 133 139 122L155 57Z",65,57,9,38],
  bud:["M63 37Q75 55 52 67C15 89 47 127 68 132Q88 138 112 132C137 122 164 87 128 67Q107 55 117 37Z",27,37,5,20],
  cup:["M27 68L40 121Q44 131 77 133Q113 131 116 121L129 68Z",51,68,9,30,78]
}
const clays = {cream:"#eee4cc", moss:"#86a183", honey:"#df942e", rust:"#c56137", blush:"#e5a17c", blue:"#426a9b", oat:"#dbbf9d", ink:"#444e54", pool:"#7fbabe"}
const times = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join("")
function randomSource(seed) {
  return () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
// Shared field of fine grain, to give the glaze tooth at shelf size.
function material(){
  const canvas=document.createElement("canvas"), rand=randomSource(854)
  canvas.width=360; canvas.height=288
  const g=canvas.getContext("2d"), img=g.createImageData(360,288)
  for(let i=0;i<img.data.length;i+=4){
    const val=rand()<.48?0:255
    img.data[i]=img.data[i+1]=img.data[i+2]=val
    img.data[i+3]=rand()**2*61
  }
  g.putImageData(img,0,0)
  for(let i=0;i<1350;i++){
    g.fillStyle=rand()>.24?'rgba(46,24,5,.42)':'rgba(255,249,233,.52)'
    g.beginPath()
    g.arc(rand()*360,rand()*288,.28+rand()**3*1.45,0,Math.PI*2)
    g.fill()
  }
  return `<svg aria-hidden="true" class="swatch" width="0" height="0"><defs>
  <pattern id="grain" patternUnits="userSpaceOnUse" width="180" height="144"><image href="${canvas.toDataURL()}" width="180" height="144"/></pattern>
  <linearGradient id="glaze">
    <stop stop-color="#452509" stop-opacity=".3"/><stop offset=".09" stop-color="#7e4a1d" stop-opacity=".05"/>
    <stop offset=".25" stop-color="#fffbdc" stop-opacity=".21"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/>
    <stop offset=".64" stop-color="#4d2c0d" stop-opacity=".04"/><stop offset=".87" stop-color="#301d0b" stop-opacity=".21"/>
    <stop offset=".96" stop-color="#412a16" stop-opacity=".29"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/>
  </linearGradient>
  <linearGradient id="foot" x2="0" y2="1">
    <stop stop-color="#ffefd3" stop-opacity=".1"/><stop offset=".65" stop-color="#fff4da" stop-opacity="0"/>
    <stop offset=".95" stop-color="#321b0f" stop-opacity=".27"/><stop offset="1" stop-color="#271706" stop-opacity=".4"/>
  </linearGradient>
  <linearGradient id="inside" x2=".12" y2=".93"><stop stop-color="#160e08" stop-opacity=".71"/><stop offset="1" stop-color="#351c07" stop-opacity=".09"/></linearGradient>
  <radialGradient id="shadow"><stop stop-color="#4c301c" stop-opacity=".55"/><stop offset=".55" stop-color="#63401b" stop-opacity=".21"/><stop offset="1" stop-color="#593814" stop-opacity="0"/></radialGradient>
  </defs></svg>`
}
let artId=0
function decoration(style,top,rand){
  const cobalt="#244f99"
  const flower=(x,y,r,turn)=>`<g transform="translate(${x} ${y}) rotate(${turn}) scale(${r})">
     <path fill="none" stroke="#465c3a" stroke-width="2.4" d="M0 1Q-6 31 4 54"/>
     <path fill="#496443" d="M-2 31Q-22 28-18 14Q-5 16-2 31M-2 40Q1 22 15 22Q13 37-2 40"/>
     <path fill="#c74a2f" d="M0 10Q-21 5-14-12Q-7-12-5-5Q-2-20 4-14L8-6Q22-18 15-1Q13 7 0 10"/>
     <path fill="#8f3021" d="M0 9L-7 -5 -2 0 2-7 3 3 10-3Q6 7 0 9"/>
     </g>`
  switch(style){
    case "tide":return `<g fill="${cobalt}">${times(15, i=>{
      const a=(i-7)/7,x=90+78*Math.sin(1.46*a),w=4.8-2.25*a*a+rand(),y=top+rand()*4
      return `<path d="M${x-w} ${y}q${w*.7} -4 ${2*w} 0 Q${x-6*a+w} 103 ${92+23*a} 134L${88+23*a} 136Q${x-5*a-w} 103 ${x-w} ${y}"/>`
    })}</g><path d="M42 116Q92 135 140 116" fill="none" stroke="${cobalt}" stroke-width="3"/>`
    case "flowers":return flower(55,80,.68,-12)+flower(99,71,.85,13)+flower(131,91,.65,11)
    case "leaves":return `<g fill="#375948" stroke="#375948">${times(4,i=>`<g transform="translate(${35+i*31} ${120+rand()*23}) rotate(${i%2?10:-9})">
     <path d="M0 10Q-7 -25 4 -65" fill="none" stroke-width="2"/>
     ${times(6,j=>`<path transform="translate(${j>3?1:-3} ${-j*10}) scale(${j%2?1:-1} 1)" d="M0 0Q0-12 14-17Q14-3 0 0"/>`)}
     </g>`)}</g>`
    case "fluted":return times(20,i=>{
      const a=(i-9.5)/9,x=90+50*a
      return `<path d="M${90+a*29} 18C${90+a*26} 61 ${90+a*70} 40 ${x} 121L${90+a*31} 138" fill="none" stroke="#132737" stroke-opacity=".42" stroke-width="2.4"/>`
    })
    case "arc":return `<g fill="none" stroke="#ffe6b2" stroke-width="2.6" stroke-linecap="round">${times(5,i=>`<path d="M${25+i*27} 121q12-55 24 0m-18-2q6-28 12 0"/>`)}</g>`
    case "waves":return times(4,i=>`<path d="M9 ${56+i*17}q10-14 21 0t21 0t21 0t21 0t21 0t21 0" fill="none" stroke="#f8e3c2" stroke-width="5"/>`)
    case "dipped":return `<path d="M5 31H170V94Q151 108 131 97T93 98Q72 107 41 99L5 90Z" fill="#375f79"/>`
    default:return ""
  }
}
function pot(piece,extra=""){
  const {shape,color,pattern}=piece
  const [profile,rx,y,ry,foot,cx=90]=shapes[shape]
  const tone=clays[color], id="ceramic"+(++artId), rand=randomSource(shape.length*78+y)
  const handle=shape==="mug"?"M115 67C176 39 179 122 116 116L116 102C155 108 157 60 117 80Z":shape==="jug"?"M100 49C169 29 168 106 111 111L111 99C149 96 151 42 106 61Z":shape==="cup"?"M119 75C176 45 177 113 114 118L115 106C155 102 157 67 121 87Z":""
  const ell=(a,b,fill,cy=y)=>`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="${fill}"/>`
  const salt=pattern==="speckle"?135:21
  const rolled=pattern==="tide"?"#244d92":pattern==="flowers"?"#a94424":tone
  return `<svg class="pot ${extra}" style="--lift:${-(y-7)*.15}px" aria-hidden="true" viewBox="0 0 180 144">
    <defs><clipPath id="${id}"><path d="${profile}"/></clipPath></defs>
    ${ell(foot*1.8+12,6,"url(#shadow)",136)}
    ${handle?`<path d="${handle}" stroke="#462b13" stroke-opacity=".26" fill="${tone}"/><path d="${handle}" fill="url(#glaze)"/><path d="${handle}" fill="url(#grain)"/>`:""}
    <rect x="${cx-foot}" y="126" width="${foot*2}" height="11" rx="4" fill="${tone}"/>
    <rect x="${cx-foot}" y="126" width="${foot*2}" height="11" rx="4" fill="url(#glaze)"/>
    ${ell(foot,1.9,"#613f28",136)}
    <path d="${profile}" fill="${tone}" stroke="#764421" stroke-opacity=".25"/>
    <g clip-path="url(#${id})">
      ${decoration(pattern,y,rand)}
      ${times(salt,()=>`<circle cx="${Math.floor(26+rand()*128)}" cy="${Math.floor(y+rand()*(134-y))}" r="${(.28+rand()**3*1.42).toFixed(1)}" opacity="${(.32+rand()*.5).toFixed(1)}" fill="#382610"/>`)}
      ${times(pattern==="ridges"?12:4,i=>`<path d="M8 ${y+(i+1)*(pattern==="ridges"?8:18)}q80 ${8+rand()*14} 166 0" fill="none" stroke="#6f4124" stroke-opacity="${pattern==="ridges"?.19:.07}" stroke-width="${1+rand()*1.7}"/>`)}
    </g>
    <path d="${profile}" fill="url(#glaze)"/><path d="${profile}" fill="url(#foot)"/>
    <path d="${profile}" fill="url(#grain)"/>
    ${ell(rx+1,ry+1.6,rolled)}${ell(rx-1,ry+.4,tone)}${ell(rx-2,ry-.2,"url(#inside)")}
    ${pattern==="tide"?ell(rx-4,ry-2,"#f6e8cb",y+1):""}
    ${ell(rx,ry+1,"url(#grain)")}
  </svg>`
}
