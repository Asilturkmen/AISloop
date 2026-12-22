// Small pen drawings for the jobs and the controls
const glyphs = {
  home: '<path d="M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z"/>',
  invoices: '<path d="M5 3h14v18l-3.5-2.2L12 21l-3.5-2.2L5 21ZM9 8h6m-6 4h6"/>',
  clients: '<circle cx="9" cy="8" r="3.6"/><path d="M2 20c0-7.5 14-7.5 14 0M16 5a3.5 3.5 0 0 1 0 6.8m2 3.3q4 1 4 4.9"/>',
  plus: '<path d="M12 4v16m-8-8h16"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7 7-7-7 7-7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  info: '<circle cx="12" cy="12" r="9.4"/><path d="M12 16v-5m0-3.7v.2"/>',
  alert: '<circle cx="12" cy="12" r="9.4"/><path d="M12 7.8V13m0 3.4v.3"/>',
  edit: '<path d="M4 15 15.5 3.5q1.5-1.5 3 0l2 2q1.5 1.5 0 3L9 20l-6 1ZM14 5l5 5"/>',
  more: '<path d="M4.7 12h.1m7.1 0h.2m7.1 0h.1" stroke-width="3.4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  circle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  clock: '<circle cx="12" cy="12" r="9.4"/><path d="M12 6.8v5.5l3 2"/>',
  send: '<path d="m21.5 2.5-6 19-4.1-8.9-8.9-4.1L21.5 2.5Zm0 0L11.4 12.6"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 5v6m4-6v6"/>',
  print: '<path d="M6 8V3h12v5m0 9h3V8H3v9h3m0-4h12v8H6Z"/>',
  user: '<circle cx="12" cy="7.6" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',
  refresh: '<path d="M3 11a9 9 0 0 1 15-6l2 2V2m0 5h-5m6 6A9 9 0 0 1 6 19l-2-2v5m0-5h5"/>',
  page: '<path d="M5 2h9l5 5v15H5Zm9 0v6h5M9 12h6m-6 4h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  dollar: '<path d="M17 7c-1-4-10-4-10 1s10 3 10 8-9 5-10 1m5-15v20"/>'
};
function icon(name,size=20) {
  return `<svg class="icon" width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
}
const ink = {
  sound: '<g transform="rotate(-12 20 20)"><path d="M6 25C0-4 40-4 34 25" stroke-width="3.2"/><path fill="#fffdfa" d="M12 20q-9-3-8 6t10 6Zm16 0q9-3 8 6t-10 6Z"/><g fill="currentColor"><rect x="10" y="18" width="5.5" height="16" rx="2.6" transform="rotate(-8 13 26)"/><rect x="25" y="18" width="5.5" height="16" rx="2.6" transform="rotate(8 27 26)"/></g><path d="M9 18q0-9 11-11" stroke-width="1.4"/></g>',
  art: '<path d="m8 27 19-22q2-2 6 2t2 5L15 33 5 36Z" fill="#fffdf6"/><path d="m8 27 4 1v3l3 2m9-24 7 7m-5-9 7 7M13 28l13-15M6 32l3 2"/><path d="M8 5v9m-4-4 8-1m17 15 1 9m-5-4 9-1"/>',
  words: '<g transform="rotate(-10 20 20)"><path fill="#fffdf6" d="M5 8q8-2 15 3 7-5 15-3v22q-8-2-15 3-6-5-15-3Z"/><path d="M20 11v22M8 13l8 1.5M8 18l7 1.5M8 23l6 1.5m10-10 7-1.5m-7 6.5 7-1.5m-7 6.5 5-1.5"/></g>',
  film: '<g transform="rotate(-7 20 20)"><rect x="5" y="15" width="30" height="18" rx="2" fill="#fffef5"/><path fill="#fffef5" d="M5 15 4 9l30-4 1 6Z"/><path stroke-width="4" d="m10 12 2-3m7 2 2-3m7 2 2-3"/><path d="m18 20 6 4-6 4Z" fill="currentColor"/></g>',
  design: '<path fill="#fffdf6" d="m8 10 25-5 2 24-25 6Z"/><path d="m8 10 2 25-5-4L4 7l25-4 4 2M14 15l14-3m-9 2 1 13m-3 1 7-2"/>',
  plain: '<g transform="rotate(10 20 20)"><path fill="#fffdf6" d="M9 4h22v31l-6-3-5 3-5-3-6 3Z"/><path d="M14 11h12m-12 6h12m-12 6h7"/></g>',
  alarm: '<g transform="rotate(10 20 20)"><path d="m11 32-2 4m19-4 3 4" stroke-width="3.1"/><path d="m3 13 11-9Q4-1 3 13ZM27 4l10 9Q37 1 27 4Z" fill="#ff7757"/><circle fill="#ff7957" cx="20" cy="21" r="14.4"/><circle fill="#fff9e9" cx="20" cy="21" r="10.6" stroke-width="1.7"/><path d="M20 14v7l5 2M1 5l3-3m33 19 2-2" stroke-width="2.3"/></g>',
  draft: '<path fill="#fffdf5" d="M5 6 26 4l3 30-21 2Z"/><path d="m11 13 9-1m-8 7 5-1m-5 12 11-1"/><path d="m20 21 12-15q2-2 5 1 2 2 1 4L25 25l-7 2Z" fill="#b5a0ff"/><path d="m20 21 5 4M30 9l5 5m-16 11 1 1"/>',
  rays: '<path stroke="#ffa41d" stroke-width="4.8" d="m9 17 2-12m6 17L29 9m-7 21 14-3"/>',
  done: '<circle cx="20" cy="20" r="16" fill="#a4e4c3"/><path d="m11 21 6 5 11-13" stroke-width="3"/>'
};
function doodle(name,size=30) {
  return `<svg class="doodle" width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1">${ink[name]}</svg>`;
}
function stamp(name) {
  return `<span class="stamp ${name}">${doodle(name,27)}</span>`;
}
