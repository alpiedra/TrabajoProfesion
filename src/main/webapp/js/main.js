// Punto de entrada común a todas las páginas: delegación de clics e inicialización

// Cada acción recibe (elemento, evento, ...args), con args leídos de data-args en el HTML.
// Las funciones se resuelven al hacer clic, porque cada página solo carga los módulos que usa.
const call = name => (el, ev, ...args) => window[name](...args);
const actions = {
  toggleSettings: call('toggleSettings'),
  closeSettings: call('closeSettings'),
  menuToast: (el, ev, msg) => { showToast(msg); closeSettings(); },
  showPopup: (el, ev, id) => showPopup(ev, id),
  openDetail: call('openDetail'),
  closeDetail: call('closeDetail'),
  joinFromDetail: call('joinFromDetail'),
  joinActivity: call('joinActivity'),
  openChat: call('openChat'),
  closeChat: call('closeChat'),
  sendMsg: call('sendMsg'),
  selectCat: el => selectCat(el),
  createActivity: call('createActivity'),
  cancelPlacement: call('cancelPlacement'),
  confirmPlacement: call('confirmPlacement'),
  redeemReward: (el, ev, cost, name) => redeemReward(el, cost, name),
};

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const fn = actions[el.dataset.action];
  if (!fn) return console.warn('Acción desconocida:', el.dataset.action);
  fn(el, ev, ...(el.dataset.args ? JSON.parse(el.dataset.args) : []));
});

applyPts();
showPendingToast();
['initMapPan', 'initUserPins', 'initChat', 'initFilterChips', 'initRewards'].forEach(name => {
  if (typeof window[name] === 'function') window[name]();
});
