// Canje de recompensas y puntos del usuario

function redeemReward(card, cost, name) {
  const btn = card.querySelector('.reward-redeem-btn');
  if (!btn || btn.classList.contains('inactive')) return;
  if (userPts < cost) { showToast('Puntos insuficientes'); return; }
  userPts -= cost;
  redeemed.push(name);
  saveState('pts', userPts);
  saveState('redeemed', redeemed);
  applyPts();
  markRedeemed(card);
  // Update affordability of remaining cards
  updateRewardAvailability();
  showToast('¡Recompensa canjeada! ' + name);
}

function markRedeemed(card) {
  const btn = card.querySelector('.reward-redeem-btn');
  btn.textContent = '✓ Canjeado';
  btn.classList.remove('active');
  btn.classList.add('inactive');
  btn.disabled = true;
  card.classList.remove('can-redeem');
}

// Al cargar la página: restaura las recompensas ya canjeadas y recalcula la disponibilidad
function initRewards() {
  document.querySelectorAll('.reward-list-card').forEach(card => {
    const name = JSON.parse(card.dataset.args)[1];
    if (redeemed.includes(name)) markRedeemed(card);
  });
  updateRewardAvailability();
}

function updateRewardAvailability() {
  document.querySelectorAll('.reward-list-card').forEach(card => {
    const costPill = card.querySelector('.reward-cost-pill');
    const btn = card.querySelector('.reward-redeem-btn');
    if (!costPill || !btn || btn.textContent === '✓ Canjeado') return;
    const cost = parseInt(costPill.textContent);
    if (userPts >= cost) {
      costPill.classList.remove('expensive'); costPill.classList.add('affordable');
      btn.textContent = 'Canjear';
      btn.classList.remove('inactive'); btn.classList.add('active');
      btn.disabled = false;
      card.classList.add('can-redeem');
    } else {
      costPill.classList.remove('affordable'); costPill.classList.add('expensive');
      btn.textContent = 'Faltan ' + (cost - userPts) + ' pts';
      btn.classList.remove('active'); btn.classList.add('inactive');
      btn.disabled = true;
      card.classList.remove('can-redeem');
    }
  });
}
