const icons = {
  arrow:'M4 12h16m-7-7 7 7-7 7', diagonal:'M5 19 19 5M6 5h13v13', down:'m6 9 6 6 6-6', left:'m14 6-6 6 6 6', right:'m9 6 6 6-6 6', back:'M20 12H4m7-7-7 7 7 7',
  terminal:'m4 6 6 6-6 6m8 0h8', minus:'M5 12h14', plus:'M12 5v14M5 12h14', x:'M6 6l12 12M6 18 18 6',
  check:'m4 12 5 5L20 6', done:'M20 8a9 9 0 1 1-5-4m-7 7 4 4L21 5',
  menu:'M3 6h18M3 12h18M3 18h18', sidebar:'M5 3.5h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2v-13q0-2 2-2M9 4v16',
  inbox:'M2 13 5.5 5h13L22 13v5q0 2-2 2H4q-2 0-2-2v-5Zm0 0h6l2 3h4l2-3h6',
  deploy:'m12 2 9 5v10l-9 5-9-5V7l9-5M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  people:'M2 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm4-3a3.5 3.5 0 0 1 0 6.6m1.5 3a5 5 0 0 1 4.5 5V20',
  user:'M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  assign:'M2 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM19 7v7m-3.5-3.5h7',
  book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
  sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0Zm7 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0Z',
  copy:'M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM3 15V5q0-2 2-2h9',
  link:'m10 13 4-4M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2',
  branch:'M6 3v12m3 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-3 3q0 9-9 9',
  commit:'M2 12h5m10 0h5m-5 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3 2',
  chart:'M3 12h4l3-9 4 18 3-9h4', code:'m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-7V1m0 22v-4M5 12H1m22 0h-4M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  layers:'m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-6 0a3 9 0 1 1-6 0 3 9 0 1 1 6 0ZM3 12h18',
  undo:'M4 11a8 8 0 1 1 2 7M4 4v7h7',
  alert:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7.5v5m0 4v.1',
  dots:'M5 12h.1m6.9 0h.1m6.9 0h.1',
  rocket:'M7 11Q11 3 21 3q0 10-8 14l-6-6ZM8 9H5l-3 4 5 1m8 2v3l-4 3-1-5M6 17l-3 4 4-2m10-11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  server:'M5 4h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm0 9h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM7 7.5h1M7 16.5h1',
  mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM3 6l9 7 9-7',
  expand:'M14 4h6v6M4 14v6h6M20 4l-6 6M4 20l6-6'
}
function icon(id, n=18) {
  return `<svg class="icon i-${id}" aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${id==='dots'?3.5:1.8}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${icons[id]}"/></svg>`
}
// Tiny portraits drawn from the same parts as the mascot.
function avatar(index, size=24) {
  if (index == null) return icon('assign',16)
  const [paper,skin,shirt,hair] = [
    ['#f3bd73','#f7d2ac','#252b37','M8 19Q6 2 20 3T32 22L27 12Q16 16 13 12L10 22Z'],
    ['#ffd07d','#f6c299','#e95e3f','M6 30Q3 1 20 2Q35 0 34 28L24 30Q30 18 21 11Q20 16 12 17L16 30Z'],
    ['#97c2b6','#ae6547','#fff9f0','M9 19Q3 15 6 10T12 6Q13 0 19 3Q27-1 29 5Q37 7 31 19L27 13Q20 18 13 13L10 21Z'],
    ['#c7bfe6','#ffdabb','#6553ad','M6 24Q7 2 16 5Q19-2 25 4Q31 2 34 19L30 24Q25 12 16 13L12 24Z']
  ][index]
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 40 40" class="portrait"><rect width="40" height="40" fill="${paper}"/><path d="M4 42Q6 27 20 27T36 42" fill="${shirt}"/><ellipse cx="20" cy="18" rx="10.5" ry="13" fill="${skin}"/><path d="${hair}"/><ellipse cx="16" cy="19" rx="1.3" ry="2"/><ellipse cx="23" cy="19" rx="1.3" ry="2"/><path d="M17 25q3 2 5-1" fill="none" stroke="#191a18" stroke-width="1.5"/></svg>`
}
