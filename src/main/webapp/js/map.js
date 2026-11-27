// Mapa: arrastre, popup de actividad y panel de detalle

function initMapPan() {
  const area = document.getElementById('map-area');
  const inner = document.getElementById('map-inner');
  if (!area || !inner) return;
  let px = 0, py = 0, startX, startY, startPx, startPy, dragging = false;
  const LIMIT = 60; // max px offset in each direction

  function applyTransform() {
    inner.style.transform = `translate(${px}px,${py}px)`;
  }
  function clamp(v) { return Math.max(-LIMIT, Math.min(LIMIT, v)); }

  area.addEventListener('mousedown', e => {
    if (e.target.closest('.map-overlay-top,.activity-popup,.map-pts-badge,.map-pin,.place-tray')) return;
    dragging = true; startX = e.clientX; startY = e.clientY; startPx = px; startPy = py;
    e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    px = clamp(startPx + e.clientX - startX);
    py = clamp(startPy + e.clientY - startY);
    applyTransform();
  });
  window.addEventListener('mouseup', () => { dragging = false; });

  area.addEventListener('touchstart', e => {
    if (e.target.closest('.map-overlay-top,.activity-popup,.map-pts-badge,.map-pin,.place-tray')) return;
    if (e.touches.length !== 1) return;
    dragging = true; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    startPx = px; startPy = py;
  }, {passive:true});
  area.addEventListener('touchmove', e => {
    if (!dragging || e.touches.length !== 1) return;
    px = clamp(startPx + e.touches[0].clientX - startX);
    py = clamp(startPy + e.touches[0].clientY - startY);
    applyTransform();
  }, {passive:true});
  area.addEventListener('touchend', () => { dragging = false; });
}

let currentPinId = null;

function makePlaceholderSVG(c1, c2, emoji) {
  return `<svg viewBox="0 0 390 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="390" height="180" fill="url(#pg)"/>
    <circle cx="195" cy="90" r="52" fill="rgba(255,255,255,0.12)"/>
    <circle cx="195" cy="90" r="36" fill="rgba(255,255,255,0.15)"/>
    <text x="195" y="104" font-size="38" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
}

function showPopup(e, id) {
  e.stopPropagation();
  currentPinId = id;
  const d = popupData[id];
  document.getElementById('popup-tag').textContent = d.tag;
  document.getElementById('popup-title').textContent = d.title;
  document.getElementById('popup-date').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>${d.date}`;
  document.getElementById('popup-spots').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>${d.spots}`;
  document.getElementById('popup-pts').textContent = d.pts;
  document.getElementById('popup').classList.add('visible');
}

function openDetail() {
  const d = popupData[currentPinId];
  if (!d) return;
  document.getElementById('detail-img').innerHTML = makePlaceholderSVG(d.imgColor, d.imgColor2, d.imgEmoji) +
    `<button class="detail-back" data-action="closeDetail"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--dark)" stroke-width="2.5" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>`;
  document.getElementById('detail-tag').textContent = d.tag;
  document.getElementById('detail-title').textContent = d.title;
  document.getElementById('detail-pts-text').textContent = d.pts + ' al completar';
  document.getElementById('detail-date').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>${d.date}`;
  document.getElementById('detail-spots').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>${d.spots}`;
  document.getElementById('detail-time').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${d.time}`;
  document.getElementById('detail-desc').textContent = d.desc;
  document.getElementById('detail-org-avatar').textContent = d.orgLetter;
  document.getElementById('detail-org-avatar').style.background = `linear-gradient(135deg,${d.imgColor},${d.imgColor2})`;
  document.getElementById('detail-org-name').textContent = d.org;
  document.getElementById('detail-org-sub').textContent = d.orgSub;
  document.getElementById('detail-join-pts').textContent = d.pts;
  closePopup();
  document.getElementById('detail-panel').classList.add('open');
}

function closeDetail() {
  document.getElementById('detail-panel').classList.remove('open');
}

function joinFromDetail() {
  const d = popupData[currentPinId];
  closeDetail();
  showToast('Te has apuntado. ' + (d ? d.pts : '') + ' puntos al finalizar');
}

function closePopup() { document.getElementById('popup').classList.remove('visible'); }
function joinActivity() { closePopup(); showToast('Te has apuntado. +80 puntos al finalizar'); }

/* ───────── Voluntariados nuevos: drag and drop sobre el mapa ───────── */

const MONTHS = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const DAYS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
let placing = null;   // { draft, x, y, el }

function formatDate(iso) {
  if (!iso) return 'Fecha por confirmar';
  const d = new Date(iso + 'T12:00:00');
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// Convierte el borrador del formulario en datos de actividad (misma forma que popupData)
function buildActivity(draft, x, y) {
  const info = CAT_INFO[draft.tag] || CAT_INFO['Otro'];
  const spots = parseInt(draft.spots, 10);
  return {
    id: 'user' + Date.now(), x, y, cls: info.cls,
    tag: draft.tag, title: draft.title,
    date: formatDate(draft.date),
    time: draft.time ? draft.time.replace(/^0/, '') + 'h' : 'Hora por confirmar',
    spots: spots > 0 ? spots + (spots === 1 ? ' plaza' : ' plazas') : 'Plazas abiertas',
    pts: '+50 pts',
    desc: draft.desc || 'Sin descripción todavía.',
    org: 'Oihane', orgSub: draft.tag + (draft.place ? ' · ' + draft.place : ''), orgLetter: 'O',
    imgColor: info.c1, imgColor2: info.c2, imgEmoji: info.emoji,
  };
}

function shortLabel(t) { return t.length > 20 ? t.slice(0, 19).trimEnd() + '…' : t; }

// Crea el elemento de pin (mismo aspecto que los pines del mapa)
function createPinEl(cls, title) {
  const el = document.createElement('div');
  el.className = 'map-pin ' + cls;
  el.innerHTML = `<div class="pin-body"></div><div class="pin-dot"></div>`;
  el.querySelector('.pin-body').textContent = shortLabel(title);
  return el;
}

function renderUserPin(a) {
  popupData[a.id] = a;
  const el = createPinEl(a.cls, a.title);
  el.style.left = a.x + '%'; el.style.top = a.y + '%';
  el.dataset.action = 'showPopup'; el.dataset.args = JSON.stringify([a.id]);
  document.getElementById('map-inner').appendChild(el);
  return el;
}

function initUserPins() {
  const area = document.getElementById('map-area');
  if (!area) return;
  userActivities.forEach(renderUserPin);
  const draft = loadState('draft', null);
  if (draft) startPlacement(draft);
}

function startPlacement(draft) {
  const area = document.getElementById('map-area');
  const inner = document.getElementById('map-inner');
  const tray = document.getElementById('place-tray');
  const info = CAT_INFO[draft.tag] || CAT_INFO['Otro'];
  placing = { draft, x: null, y: null, el: null };
  area.classList.add('placing');
  closePopup();

  // Pin "origen" dentro de la bandeja
  const source = document.getElementById('place-source');
  source.innerHTML = '';
  const srcPin = createPinEl(info.cls, draft.title);
  srcPin.style.position = 'relative';
  source.appendChild(srcPin);
  setTimeout(() => tray.classList.add('open'), 50);

  source.addEventListener('pointerdown', e => beginDrag(e, srcPin, null));
}

// Arrastre genérico: un "fantasma" sigue al puntero; al soltar sobre el mapa se coloca el pin.
// existing = pin ya colocado que se está reajustando (null si viene de la bandeja)
function beginDrag(e, srcPin, existing) {
  if (!placing) return;
  e.preventDefault();
  const area = document.getElementById('map-area');
  const inner = document.getElementById('map-inner');
  const tray = document.getElementById('place-tray');
  const info = CAT_INFO[placing.draft.tag] || CAT_INFO['Otro'];
  const lift = e.pointerType === 'touch' ? 26 : 0; // en táctil, el pin queda por encima del dedo

  const ghost = createPinEl(info.cls, placing.draft.title);
  ghost.classList.add('ghost');
  area.appendChild(ghost);
  (existing || srcPin).classList.add('lifted');

  const move = ev => {
    const r = area.getBoundingClientRect();
    ghost.style.left = (ev.clientX - r.left) + 'px';
    ghost.style.top = (ev.clientY - r.top - lift) + 'px';
    area.classList.toggle('drop-ok', isOverMap(ev.clientX, ev.clientY - lift));
  };
  const isOverMap = (x, y) => {
    const r = area.getBoundingClientRect(), t = tray.getBoundingClientRect();
    return x > r.left + 8 && x < r.right - 8 && y > r.top + 36 && y < t.top - 4;
  };
  const end = ev => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    window.removeEventListener('pointercancel', end);
    ghost.remove();
    area.classList.remove('drop-ok');
    (existing || srcPin).classList.remove('lifted');
    const x = ev.clientX, y = ev.clientY - lift;
    if (ev.type === 'pointerup' && isOverMap(x, y)) dropPin(x, y);
    else if (!existing) showToast('Suéltalo sobre el mapa');
  };
  move(e);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

function dropPin(clientX, clientY) {
  const inner = document.getElementById('map-inner');
  const r = inner.getBoundingClientRect(); // incluye el desplazamiento actual del mapa
  placing.x = Math.round(Math.max(3, Math.min(97, (clientX - r.left) / r.width * 100)) * 10) / 10;
  placing.y = Math.round(Math.max(6, Math.min(97, (clientY - r.top) / r.height * 100)) * 10) / 10;

  if (!placing.el) {
    const info = CAT_INFO[placing.draft.tag] || CAT_INFO['Otro'];
    const el = createPinEl(info.cls, placing.draft.title);
    el.classList.add('new-pin');
    inner.appendChild(el);
    el.addEventListener('pointerdown', e => beginDrag(e, el, el));
    placing.el = el;
    // El pin de la bandeja queda "gastado"; se pasa al paso de confirmar
    document.getElementById('place-slot').classList.add('used');
    document.getElementById('place-step-drag').hidden = true;
    document.getElementById('place-step-confirm').hidden = false;
  }
  placing.el.style.left = placing.x + '%';
  placing.el.style.top = placing.y + '%';
  placing.el.classList.remove('dropped'); void placing.el.offsetWidth; placing.el.classList.add('dropped');
}

function endPlacement() {
  const area = document.getElementById('map-area');
  area.classList.remove('placing');
  document.getElementById('place-tray').classList.remove('open');
  saveState('draft', null);
  try { localStorage.removeItem('app.draft'); } catch (e) { /* ignorar */ }
}

function cancelPlacement() {
  if (!placing) return;
  if (placing.el) placing.el.remove();
  placing = null;
  endPlacement();
  showToast('Publicación cancelada');
}

function confirmPlacement() {
  if (!placing || !placing.el) return;
  const a = buildActivity(placing.draft, placing.x, placing.y);
  placing.el.remove();
  userActivities.push(a);
  saveState('activities', userActivities);
  const el = renderUserPin(a);
  el.classList.add('just-added');
  setTimeout(() => el.classList.remove('just-added'), 3200);
  placing = null;
  endPlacement();
  showToast('Voluntariado publicado en el mapa');
}
