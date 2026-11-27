// Pantalla de creación de actividades.
// Al continuar se guarda un borrador y se pasa al mapa, donde se arrastra el pin a su sitio.

function selectCat(el) { document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('selected')); el.classList.add('selected'); }

function createActivity() {
  const val = id => document.getElementById(id).value.trim();
  const title = val('f-title');
  if (!title) {
    showToast('Ponle un nombre a la actividad');
    document.getElementById('f-title').focus();
    return;
  }
  const catEl = document.querySelector('.cat-chip.selected');
  saveState('draft', {
    title,
    desc: val('f-desc'),
    date: val('f-date'),
    time: val('f-time'),
    place: val('f-place'),
    spots: val('f-spots'),
    tag: catEl ? catEl.textContent.trim() : 'Social',
  });
  window.location.href = 'index.html';
}
