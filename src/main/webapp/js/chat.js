// Chat: lista de conversaciones y mensajes

const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function openChat(id, name, sub) {
  document.getElementById('chat-list-view').style.display = 'none';
  document.getElementById('chat-view-panel').classList.add('open');
  document.getElementById('cv-name').textContent = name;
  document.getElementById('cv-sub').textContent = sub;
  const container = document.getElementById('messages-container');
  container.innerHTML = '';
  (chatMessages[id] || []).forEach(m => {
    const div = document.createElement('div');
    div.className = 'msg ' + (m.me ? 'me' : 'them');
    div.innerHTML = `<div class="msg-bubble">${m.text}</div><div class="msg-time">${m.time}</div>`;
    container.appendChild(div);
  });
  container.scrollTop = container.scrollHeight;
}
function closeChat() {
  document.getElementById('chat-list-view').style.display = '';
  document.getElementById('chat-view-panel').classList.remove('open');
}
function sendMsg() {
  const input = document.getElementById('msg-input');
  const text = input.value.trim();
  if (!text) return;
  const container = document.getElementById('messages-container');
  const div = document.createElement('div');
  div.className = 'msg me';
  div.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div><div class="msg-time">Ahora</div>`;
  container.appendChild(div);
  input.value = '';
  container.scrollTop = container.scrollHeight;
}

function initChat() {
  document.getElementById('msg-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });
}
