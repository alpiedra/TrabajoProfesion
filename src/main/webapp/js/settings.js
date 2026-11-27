// Menú de ajustes (desplegable)
function toggleSettings() {
  const overlay = document.getElementById('settings-overlay');
  const btn = document.getElementById('menu-btn');
  const isOpen = overlay.classList.contains('open');
  if (isOpen) { closeSettings(); } else {
    overlay.classList.add('open');
    btn.classList.add('open');
  }
}
function closeSettings() {
  document.getElementById('settings-overlay').classList.remove('open');
  document.getElementById('menu-btn').classList.remove('open');
}
