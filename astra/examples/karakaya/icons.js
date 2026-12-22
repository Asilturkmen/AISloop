// Small line drawings use the surrounding ink color.
const symbols = {
  book:'<path d="M12 6c-3-2-6.5-2.5-10-1.7v14c3.5-.8 7-.3 10 1.7 3-2 6.5-2.5 10-1.7v-14C18.5 3.5 15 4 12 6v14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.8 3v4M16.2 3v4M3 10h18M8 14h.2m3.7 0h.2m3.7 0h.2M8 17.5h.2m3.7 0h.2"/>',
  pot:'<path d="M4 10h16v8a2.8 2.8 0 0 1-2.8 2.8H6.8A2.8 2.8 0 0 1 4 18v-8Zm-2 3h2m16 0h2M3 6.5 20.5 4M9 5.5l-.2-1.2a1.3 1.3 0 0 1 1-1.4l3-.5a1.2 1.2 0 0 1 1.3 1L14.4 5"/>',
  soup:'<path d="M2 12h20c-.6 5.5-5.1 8-7 8H9c-1.9 0-6.4-2.5-7-8ZM8 22h8M7 8c2-2-2-3 0-5m5 5c2-2-2-3 0-5m5 5c2-2-2-3 0-5"/>',
  bed:'<path d="M2 20v-6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M2 17h20M12 11V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2M4 9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  minus:'<path d="M5 12h14"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  left:'<path d="m15 6-6 6 6 6"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  out:'<path d="M6 18 18 6H7m11 0v11"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6" stroke-width="2.2"/>',
  undo:'<path d="M4 4v6h6M4.4 10a8.5 8.5 0 1 1 .4 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cloud:'<path d="M7.8 20a5.1 5.1 0 0 1-.5-10.2 6.5 6.5 0 0 1 12.3 2.6 3.9 3.9 0 0 1-.4 7.6Z"/><path d="M4 10.5a4.8 4.8 0 1 1 8.8-3.7M8 2v.8m-5 2L2 4M1 9h.8M13.4 3.4l1-1"/>',
  sunset:'<path d="M2 17h20M5 20.5h14M6.5 17a5.5 5.5 0 1 1 11 0M3.3 10.3l1.4 1.3m16-1.3-1.4 1.3M12 2v6M9.2 5.4 12 8l2.8-2.6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  leaf:'<path d="M20.5 3c-5.3 4.6-12.6.5-15.3 7.3A7 7 0 0 0 14 19c6-2 7.6-9 6.5-16ZM3 21l12-11"/>',
  fork:'<path d="M3.5 3v5a3 3 0 0 0 3 3H8a3 3 0 0 0 3-3V3M7.3 3v18m12.2-18C16.8 3 15 8 15 12v2h4.5m0-11v18"/>',
  phone:'<path d="M6.9 3H4.8A2 2 0 0 0 2.9 5c.5 8.4 7.7 15.6 16.1 16.1a2 2 0 0 0 2-1.9v-2.5a2 2 0 0 0-1.6-2l-3.6-.9a2 2 0 0 0-2 .6l-1.1 1.1a15.7 15.7 0 0 1-4.3-4.3l1.2-1.1a2 2 0 0 0 .5-2L9 4.4A2 2 0 0 0 6.9 3Z"/>',
  alert:'<path d="M10.4 4.2a1.9 1.9 0 0 1 3.2 0l8.1 14a1.8 1.8 0 0 1-1.6 2.7H3.9a1.8 1.8 0 0 1-1.6-2.7ZM12 9v4.4m0 3.5v.1" stroke-width="2"/>',
  walk:'<circle cx="13" cy="4" r="1.7"/><path d="m7 21 3.5-6 1-7L7 11l-1 3m5.5-6 3.5 4 3 1M10.5 15l4 2 1.5 4M19 10l-2 11"/>',
  home:'<path d="m2 11 10-8 10 8m-17-2v11h14V9m-9 11v-6h4v6"/>',
  edit:'<path d="m14.5 5.5 4 4M3 21l1-5L17 3a1.5 1.5 0 0 1 2 0l2 2a1.5 1.5 0 0 1 0 2L8 20Z"/>',
  print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6ZM17 11.5h.5"/>',
  cell:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18.5h2"/>',
  note:'<path d="M5 3h14a2 2 0 0 1 2 2v14l-5-3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 8h10M7 11h5"/>',
  trees:'<path d="m9 2-5 8h2l-4 7h14l-4-7h2L9 2ZM9 17v5m7-16 1-2 4 7h-2l3 6h-3m-2 3v2"/>'
};
function icon(name,size=18,cls=''){
  return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
}
