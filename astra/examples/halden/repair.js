'use strict';

const $ = selector => document.querySelector(selector);
const params = new URL(location.href).searchParams;
const dialog = $('#estimate');
const form = $('form');
const success = $('.success');
const menuToggle = $('.menu-toggle');

// Query strings select public views only. A visitor's draft lives in memory.
function setParam(name, value, state = null) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
  try {
    if (state) history.pushState(state, '', url);
    else history.replaceState(history.state, '', url);
  } catch {
    // Some file:// browsers restrict history changes. Controls still work locally.
  }
}

function toggleMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (!open && new URL(location.href).searchParams.get('view') === 'menu') {
    setParam('view', '');
  }
}
menuToggle.addEventListener('click', () => toggleMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => {
  if (!menuToggle.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menuToggle.focus();
  }
});
$('header').addEventListener('focusout', e => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) toggleMenu(false);
});

// The shop window stays on the visitor's selection until they turn it.
const plates = [...document.querySelectorAll('[data-object]')];
const captions = ['1950s valve radio', 'Mechanical watch', 'Wind-up clock'];
let current = 0;
function showObject(index) {
  current = (index + plates.length) % plates.length;
  plates.forEach((plate, i) => {
    plate.classList.toggle('current', i === current);
    plate.setAttribute('aria-hidden', String(i !== current));
  });
  $('.shop-window').dataset.item = plates[current].dataset.object;
  $('.number').textContent = '0' + (current + 1) + ' / 03';
  $('.plate-title').textContent = captions[current];
  $('meta[name="theme-color"]').content = getComputedStyle($('.shop-window')).getPropertyValue('--field').trim();
}
function step(direction) {
  $('.shop-window').classList.add('turning');
  showObject(current + direction);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    plates[current].querySelector('.rays').animate(
      [{scale: '.5'}, {scale: '1.08', offset: .68}, {scale: '1'}],
      {duration: 290, delay: 200, fill: 'backwards', easing: 'ease-out'}
    );
  }
  setParam('item', current ? plates[current].dataset.object : '');
}
$('.previous').addEventListener('click', () => step(-1));
$('.next').addEventListener('click', () => step(1));
$('.objects').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    step(e.key === 'ArrowRight' ? 1 : -1);
  }
});
let gesture;
$('.plates').addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  gesture = { x: e.clientX, y: e.clientY };
  e.currentTarget.setPointerCapture(e.pointerId);
});
$('.plates').addEventListener('pointerup', e => {
  if (!gesture || !e.isPrimary) return;
  const dx = e.clientX - gesture.x;
  const dy = e.clientY - gesture.y;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy))) step(dx < 0 ? 1 : -1);
  gesture = null;
});
$('.plates').addEventListener('pointercancel', () => { gesture = null; });

// Photo picker, thumbnail and drop target.
const file = $('#file');
const picker = $('.picker');
const change = $('.change-photo');
const field = $('.photo-field');
const preview = $('.preview');
const photo = $('#preview-image');
const fault = $('#fault');
const email = $('#email');
const send = $('.send');
let photoURL = '';
let picking = 0;
let decoding = false;
let timer;

function errorFor(input, message = '') {
  $('#' + input.id + '-error').textContent = message;
  if (input === file) {
    field.setAttribute('aria-invalid', String(!!message));
    picker.setAttribute('aria-invalid', String(!!message));
    change.setAttribute('aria-invalid', String(!!message));
  } else input.setAttribute('aria-invalid', String(!!message));
}

function updatePhoto(url = '', name = '') {
  if (photoURL.startsWith('blob:')) URL.revokeObjectURL(photoURL);
  photoURL = url;
  if (url) photo.src = url;
  else photo.removeAttribute('src');
  $('#filename').textContent = name;
  file.value = '';
  picker.hidden = !!url;
  preview.hidden = !url;
  errorFor(file);
}

function markEdited() {
  if (['example', 'errors'].includes(new URL(location.href).searchParams.get('view'))) {
    setParam('view', 'request');
  }
}

async function selectPhoto(selected) {
  if (!selected || timer) return;
  const attempt = ++picking;
  decoding = true;
  send.disabled = true;
  const url = URL.createObjectURL(selected);
  try {
    if (selected.type && !selected.type.startsWith('image/')) throw new Error();
    const image = new Image();
    image.src = url;
    await image.decode();
    if (attempt !== picking) {
      URL.revokeObjectURL(url);
      return;
    }
    updatePhoto(url, selected.name);
    markEdited();
    if (dialog.open) change.focus({preventScroll:true});
  } catch {
    URL.revokeObjectURL(url);
    if (attempt !== picking) return;
    errorFor(file, photoURL ? 'I couldn’t open that file. Your previous photo is still selected.' : 'I couldn’t open that photo. Try a JPG, PNG or WebP image.');
    file.value = '';
    (photoURL ? change : picker).focus();
  } finally {
    if (attempt === picking) {
      decoding = false;
      send.disabled = false;
    }
  }
}

for (const control of [picker, change]) {
  control.addEventListener('click', () => file.click());
}
file.addEventListener('change', () => selectPhoto(file.files[0]));
$('.remove-photo').addEventListener('click', () => {
  ++picking;
  decoding = false;
  send.disabled = false;
  updatePhoto();
  markEdited();
  picker.focus({preventScroll:true});
});
field.addEventListener('dragover', e => {
  e.preventDefault();
  field.classList.add('over');
});
field.addEventListener('dragleave', e => {
  if (!field.contains(e.relatedTarget)) field.classList.remove('over');
});
field.addEventListener('drop', e => {
  e.preventDefault();
  field.classList.remove('over');
  selectPhoto(e.dataTransfer.files[0]);
});
for (const input of [fault, email]) {
  input.addEventListener('input', () => {
    errorFor(input);
    markEdited();
  });
}

const largePhoto = $('.full-photo');
function enlargePhoto() {
  $('.full-photo img').src = photoURL;
  largePhoto.showModal();
}
function dismissPhoto() {
  largePhoto.close();
  if (history.state?.preview) history.back();
  else setParam('view', 'example');
}
$('.enlarge').addEventListener('click', () => {
  // The back gesture should return to the draft. Only the sample photo is linkable.
  const sample = new URL(location.href).searchParams.get('view') === 'example';
  setParam('view', sample ? 'photo' : 'request', { preview: true });
  enlargePhoto();
});
$('.full-photo .close').addEventListener('click', dismissPhoto);
largePhoto.addEventListener('cancel', e => {
  e.preventDefault();
  dismissPhoto();
});
largePhoto.addEventListener('click', e => {
  if (e.target === largePhoto) dismissPhoto();
});
largePhoto.addEventListener('close', () => {
  if (!largePhoto.open) $('.full-photo img').removeAttribute('src');
});

const sampleEmail = 'jo@example.com';
function showDialog(sent = false, address = sampleEmail) {
  form.hidden = sent;
  success.hidden = !sent;
  dialog.setAttribute('aria-labelledby', sent ? 'sent-title' : 'form-title');
  if (sent) $('.recipient').textContent = address;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $(sent ? '#sent-title' : '#form-title').focus({preventScroll:true});
}

function sending(active) {
  form.inert = active;
  $('.send span').textContent = active ? 'Sending…' : 'Send to Aksel';
  if (!active) {
    clearTimeout(timer);
    timer = undefined;
  }
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if (timer || decoding) return;
  errorFor(file, photoURL ? '' : 'Choose a photo of the item first.');
  errorFor(fault, fault.value.trim() ? '' : 'Tell me a little about the problem.');
  errorFor(email, email.validity.valid ? '' : 'Enter an email address so I can reply.');
  const firstInvalid = form.querySelector('button[aria-invalid="true"]:not([hidden]), textarea[aria-invalid="true"], input[aria-invalid="true"]');
  if (firstInvalid) return firstInvalid.focus();

  sending(true);
  // Deliberately simulated. No network requests or persistent storage.
  timer = setTimeout(() => {
    const address = email.value;
    sending(false);
    updatePhoto();
    form.reset();
    setParam('view', 'sent');
    showDialog(true, address);
  }, 650);
});

document.querySelectorAll('[data-request]').forEach(button => {
  button.addEventListener('click', () => {
    setParam('view', 'request', { request: true });
    showDialog();
  });
});
function dismiss() {
  sending(false);
  dialog.close();
  $('.recipient').textContent = '';
  if (history.state?.request) history.back();
  else setParam('view', '');
}
dialog.addEventListener('cancel', e => {
  e.preventDefault();
  dismiss();
});
dialog.addEventListener('click', e => {
  if (e.target === dialog) dismiss();
});
$('.sheet .close').addEventListener('click', dismiss);
$('.done').addEventListener('click', dismiss);

function renderLocation() {
  const search = new URL(location.href).searchParams;
  const index = plates.findIndex(p => p.dataset.object === search.get('item'));
  showObject(Math.max(0, index));
  const view = search.get('view');
  if (largePhoto.open) largePhoto.close();
  if (history.state?.preview && dialog.open && photoURL) {
    enlargePhoto();
    return;
  }
  if (dialog.open && (view === 'example' || view === 'request')) return;
  if (view === 'example' || view === 'photo') {
    updatePhoto('assets/example.webp', 'watch.jpg');
    fault.value = 'I dropped my watch and cracked the glass. It still keeps good time.';
    email.value = sampleEmail;
    showDialog();
    if (view === 'photo') enlargePhoto();
  } else if (view === 'errors') {
    showDialog();
    form.requestSubmit();
  } else if (view === 'request' || view === 'sent') {
    showDialog(view === 'sent');
  } else {
    sending(false);
    dialog.close();
    toggleMenu(view === 'menu');
  }
}

window.addEventListener('popstate', renderLocation);
renderLocation();

const question = params.get('question');
if (question) {
  const detail = document.getElementById(question);
  if (detail?.matches('details')) detail.open = true;
}
const section = params.get('section');
if (['workshop', 'repairs', 'faq'].includes(section) && !location.hash) {
  document.fonts.ready.then(() => document.getElementById(section).scrollIntoView({behavior:'instant'}));
}
