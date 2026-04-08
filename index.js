<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0"/>
<title>Chat — Motorista</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --green: #25d366;
    --green-dark: #128c7e;
    --bg-chat: #e5ddd5;
    --bubble-out: #dcf8c6;
    --bubble-in: #fff;
    --header: #075e54;
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
  body { font-family: var(--font); background: #f0f0f0; display: flex; justify-content: center; align-items: center; min-height: 100dvh; }
  .app { width: 100%; max-width: 480px; height: 100dvh; display: flex; flex-direction: column; background: #fff; }

  /* LOGIN */
  #login-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; padding: 32px 24px; gap: 0; }
  .login-logo { width: 72px; height: 72px; background: var(--header); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 24px; }
  .login-logo svg { width: 36px; height: 36px; fill: white; }
  .login-title { font-size: 22px; font-weight: 600; color: #111; margin-bottom: 6px; text-align: center; }
  .login-sub { font-size: 14px; color: #666; text-align: center; margin-bottom: 32px; line-height: 1.5; }
  .form-group { width: 100%; margin-bottom: 14px; }
  .form-group label { display: block; font-size: 12px; font-weight: 600; color: #555; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
  .form-group input { width: 100%; padding: 14px 16px; border: 1.5px solid #e0e0e0; border-radius: 12px; font-size: 16px; font-family: var(--font); outline: none; transition: border 0.2s; background: #fafafa; }
  .form-group input:focus { border-color: var(--green-dark); background: #fff; }
  .btn-login { width: 100%; padding: 15px; background: var(--green-dark); color: white; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; margin-top: 8px; transition: background 0.2s; }
  .btn-login:hover { background: var(--header); }
  .btn-login:disabled { background: #ccc; cursor: not-allowed; }
  .error-msg { color: #e53935; font-size: 13px; text-align: center; margin-top: 8px; min-height: 18px; }

  /* CHAT */
  #chat-screen { display: none; flex-direction: column; flex: 1; overflow: hidden; }
  .chat-header { background: var(--header); color: white; padding: 12px 16px; display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .chat-header .avatar { width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 15px; flex-shrink: 0; }
  .chat-header .info p { font-size: 15px; font-weight: 600; }
  .chat-header .info span { font-size: 12px; opacity: 0.8; }
  .messages { flex: 1; overflow-y: auto; padding: 12px 10px; background: var(--bg-chat); display: flex; flex-direction: column; gap: 4px; background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .day-label { text-align: center; margin: 8px 0; }
  .day-label span { background: rgba(225,245,254,0.85); color: #555; font-size: 11px; padding: 3px 10px; border-radius: 8px; }
  .msg-row { display: flex; margin: 1px 0; }
  .msg-row.out { justify-content: flex-end; }
  .msg-row.in { justify-content: flex-start; }
  .bubble { max-width: 75%; padding: 7px 12px 18px; border-radius: 8px; position: relative; font-size: 14.5px; line-height: 1.45; word-break: break-word; box-shadow: 0 1px 1px rgba(0,0,0,0.1); }
  .msg-row.out .bubble { background: var(--bubble-out); border-top-right-radius: 0; color: #111; }
  .msg-row.in .bubble { background: var(--bubble-in); border-top-left-radius: 0; color: #111; }
  .bubble .time { position: absolute; bottom: 4px; right: 8px; font-size: 10px; color: #999; white-space: nowrap; }
  .msg-row.out .bubble .time { color: #6a9e7b; }
  .input-row { background: #f0f0f0; padding: 8px 8px; display: flex; align-items: flex-end; gap: 6px; flex-shrink: 0; }
  .input-row textarea { flex: 1; padding: 10px 14px; border-radius: 24px; border: none; background: #fff; font-size: 15px; font-family: var(--font); outline: none; resize: none; max-height: 120px; overflow-y: auto; line-height: 1.4; min-height: 44px; }
  .btn-send { width: 44px; height: 44px; border-radius: 50%; background: var(--header); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background 0.15s; }
  .btn-send:hover { background: #064e46; }
  .btn-send svg { width: 20px; height: 20px; fill: white; }
  .typing { font-size: 12px; color: #555; padding: 0 14px 4px; background: var(--bg-chat); }

  /* LOADING */
  .spinner { width: 40px; height: 40px; border: 3px solid #e0e0e0; border-top-color: var(--green-dark); border-radius: 50%; animation: spin 0.7s linear infinite; margin: 0 auto 16px; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
</head>
<body>
<div class="app">

  <!-- TELA DE LOGIN -->
  <div id="login-screen">
    <div class="login-logo">
      <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </div>
    <div class="login-title">Acesse seu chat</div>
    <div class="login-sub">Digite seu nome e CPF para entrar na conversa com o suporte.</div>
    <div class="form-group">
      <label>Nome completo</label>
      <input type="text" id="input-nome" placeholder="Ex: João da Silva" autocomplete="name" />
    </div>
    <div class="form-group">
      <label>CPF</label>
      <input type="text" id="input-cpf" placeholder="000.000.000-00" inputmode="numeric" maxlength="14" />
    </div>
    <button class="btn-login" id="btn-entrar" onclick="fazerLogin()">Entrar no chat</button>
    <div class="error-msg" id="login-error"></div>
  </div>

  <!-- TELA DE CHAT -->
  <div id="chat-screen">
    <div class="chat-header">
      <div class="avatar">S</div>
      <div class="info">
        <p>Suporte</p>
        <span id="support-status">online</span>
      </div>
    </div>
    <div class="messages" id="messages">
      <div class="day-label"><span>Hoje</span></div>
    </div>
    <div class="typing" id="typing-indicator"></div>
    <div class="input-row">
      <textarea id="msg-input" placeholder="Mensagem..." rows="1" oninput="autoResize(this)" onkeydown="handleKey(event)"></textarea>
      <button class="btn-send" onclick="enviarMensagem()">
        <svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
      </button>
    </div>
  </div>

</div>

<script src="/socket.io/socket.io.js"></script>
<script>
  const TOKEN = window.location.pathname.split('/driver/')[1];
  let socket, driverData;

  // Formata CPF enquanto digita
  document.getElementById('input-cpf').addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    else if (v.length > 3) v = v.replace(/(\d{3})(\d+)/, '$1.$2');
    this.value = v;
  });

  async function fazerLogin() {
    const nome = document.getElementById('input-nome').value.trim();
    const cpf = document.getElementById('input-cpf').value.trim();
    const err = document.getElementById('login-error');
    const btn = document.getElementById('btn-entrar');

    if (!nome || nome.length < 3) return err.textContent = 'Digite seu nome completo.';
    if (!cpf || cpf.replace(/\D/g,'').length !== 11) return err.textContent = 'Digite um CPF válido.';

    err.textContent = '';
    btn.disabled = true;
    btn.textContent = 'Entrando...';

    try {
      const res = await fetch('/api/driver/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: TOKEN, nome, cpf })
      });
      const data = await res.json();
      if (!res.ok) { err.textContent = data.error || 'Erro ao entrar.'; btn.disabled = false; btn.textContent = 'Entrar no chat'; return; }

      driverData = data.driver;
      iniciarChat(data.messages);
    } catch(e) {
      err.textContent = 'Erro de conexão. Tente novamente.';
      btn.disabled = false;
      btn.textContent = 'Entrar no chat';
    }
  }

  function iniciarChat(messages) {
    document.getElementById('login-screen').style.display = 'none';
    const cs = document.getElementById('chat-screen');
    cs.style.display = 'flex';

    messages.forEach(m => addMsg(m.sender === 'driver' ? 'out' : 'in', m.content, m.created_at));

    socket = io();
    socket.emit('driver:join', { driverId: driverData.id, token: driverData.token });

    socket.on('message:received', (msg) => {
      addMsg('in', msg.content, msg.created_at);
    });

    socket.on('connect_error', () => {
      document.getElementById('support-status').textContent = 'reconectando...';
    });

    scrollBottom();
  }

  function enviarMensagem() {
    const input = document.getElementById('msg-input');
    const text = input.value.trim();
    if (!text || !socket) return;
    socket.emit('driver:message', { driverId: driverData.id, token: driverData.token, content: text });
    addMsg('out', text, new Date().toISOString());
    input.value = '';
    input.style.height = 'auto';
  }

  function addMsg(dir, text, ts) {
    const msgs = document.getElementById('messages');
    const row = document.createElement('div');
    row.className = 'msg-row ' + dir;
    const time = ts ? new Date(ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
    row.innerHTML = `<div class="bubble">${escHtml(text)}<span class="time">${time}</span></div>`;
    msgs.appendChild(row);
    scrollBottom();
  }

  function scrollBottom() {
    const m = document.getElementById('messages');
    m.scrollTop = m.scrollHeight;
  }

  function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviarMensagem(); }
  }

  function escHtml(t) {
    return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
  }
</script>
</body>
</html>
