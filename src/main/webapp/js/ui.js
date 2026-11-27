// Utilidades de interfaz compartidas
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// Para mostrar un aviso tras cambiar de página
function showToastNextPage(msg) {
  try { sessionStorage.setItem('app.toast', msg); } catch (e) { /* ignorar */ }
}
function showPendingToast() {
  try {
    const msg = sessionStorage.getItem('app.toast');
    if (msg) { sessionStorage.removeItem('app.toast'); showToast(msg); }
  } catch (e) { /* ignorar */ }
}
