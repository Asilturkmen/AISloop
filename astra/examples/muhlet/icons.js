const marks = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-9 7h2m3 0h1m3 0h1M7 17h2m3 0h1"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1c0-3.4 2.8-5 7-5s7 1.6 7 5v1M16 4.7a3.5 3.5 0 0 1 0 6.6m2 3c2.3.6 4 2.2 4 4.7v1"/>',
  folder:'<path d="M3 8.5h16a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l3 3h6a2 2 0 0 1 2 2"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  bell:'<path d="M5.5 10c0-9.3 13-9.3 13 0 0 5 2 5 2 6.5 0 .9-1 1.5-2 1.5h-13c-1 0-2-.6-2-1.5 0-1.5 2-1.5 2-6.5ZM10 21q2 1.5 4 0M12 2v1"/>',
  down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  filter:'<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2.3"/><circle cx="16" cy="17" r="2.3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m4 12 5 5 11-11"/>',
  checked:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  shield:'<path d="m12 2 8 3v6c0 6-5 9-8 11-3-2-8-5-8-11V5Z"/><path d="m8.5 11.5 2.5 2.6 4.5-5"/>',
  edit:'<path d="m14.8 5.5 3.7 3.7M4 20l4.8-1L21 6.8a1.5 1.5 0 0 0 0-2.1L19.3 3a1.5 1.5 0 0 0-2.1 0L5 15.2Z"/>',
  history:'<path d="M3.5 5v5h5M4 10a8.5 8.5 0 1 1 1 7M12 7.5V12l3 1.8"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-3V7.8"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  building:'<path d="m12 2 10 5v1H2V7ZM3 19h18M1 22h22M5 11v5m4.7-5v5m4.6-5v5m4.7-5v5"/>',
  arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
  alert:'<path d="M10.4 4 2 19q-.5 2 1.5 2h17q2 0 1.5-2L13.6 4q-1.6-2-3.2 0ZM12 10v4m0 3v.1"/>',
  doc:'<path d="M13 3H5v18h14V9Zm0 0v6h6M8 13h8m-8 4h6"/>',
  undo:'<path d="m8 4-5 5 5 5M3 9h11a6 6 0 0 1 0 12h-4"/>',
  person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/>'
}
function icon(name,size=20) {
 return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${marks[name]}</svg>`
}
