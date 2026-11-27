// Estado compartido entre páginas (puntos y recompensas canjeadas), guardado en localStorage

const DEFAULT_PTS = 320;

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem('app.' + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) { return fallback; }
}
function saveState(key, value) {
  try { localStorage.setItem('app.' + key, JSON.stringify(value)); } catch (e) { /* sin almacenamiento */ }
}

let userPts = loadState('pts', DEFAULT_PTS);
let redeemed = loadState('redeemed', []);
let userActivities = loadState('activities', []); // voluntariados creados y ya colocados en el mapa

// Pinta los puntos en todos los lugares donde aparezcan (según la página)
function applyPts() {
  document.querySelectorAll('#pts-display, .pts-num').forEach(el => { el.textContent = userPts; });
  document.querySelectorAll('.settings-pts').forEach(el => { el.textContent = userPts + ' puntos acumulados'; });
}
