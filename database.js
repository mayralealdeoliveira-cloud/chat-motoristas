<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Painel de Suporte</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy: #1a1a2e;
    --navy2: #16213e;
    --green: #25d366;
    --green-dark: #128c7e;
    --bg: #f5f5f5;
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
  body { font-family: var(--font); background: var(--bg); }
  a { color: inherit; text-decoration: none; }

  /* LOGIN */
  #login-overlay { position: fixed; inset: 0; background: var(--navy); display: flex; align-items: center; justify-content: center; z-index: 100; }
  .login-box { background: #fff; border-radius: 16px; padding: 40px 36px; width: 340px; text-align: center; }
  .login-box h1 { font-size: 20px; font-weight: 700; color: var(--navy); margin-bottom: 6px; }
  .login-box p { font-size: 13px; color: #777; margin-bottom: 28px; }
  .login-box input { width: 100%; padding: 13px 16px; border: 1.5px solid #e0e0e0; border-radius: 10px; font-size: 15px; outline: none; margin-bottom: 12px; }
  .login-box input:focus { border-color: var(--green-dark); }
  .login-box button { width: 100%; padding: 13px; background: var(--navy); color: #fff; border: none; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; }
  .login-box .err { color: #e53935; font-size: 13px; margin-top: 8px; }

  /* LAYOUT */
  #app { display: none; height: 100dvh; flex-direction: column; }
  .topbar { background: var(--navy); color: #fff; padding: 0 20px; height: 56px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
  .topbar-brand { font-size: 15px; font-weight: 600; display: flex; align-items: center; gap: 8px; }
  .topbar-brand .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); }
  .main { display: flex; flex: 1; overflow: hidden; }

  /* SIDEBAR */
  .sidebar { width: 320px; background: #fff; border-right: 1px solid #e8e8e8; display: flex; flex-direction: column; flex-shrink: 0; }
  .sidebar-head { padding: 14px 16px; border-bottom: 1px solid #e8e8e8; display: flex; align-items: center; justify-content: space-between; }
  .sidebar-head h2 { font-size: 14px; font-weight: 600; color: #333; }
  .btn-add { background: var(--navy); color: #fff; border: none; border-radius: 8px; padding: 7px 12px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .search-box { padding: 10px 12px; border-bottom: 1px solid #e8e8e8; }
  .search-box input { width: 100%; padding: 8px 12px; border-radius: 20px; border: 1px solid #e0e0e0; font-size: 13px; background: #f5f5f5; outline: none; }
  .conv-list { flex: 1; overflow-y: auto; }
  .conv-item { padding: 12px 14px; cursor: pointer; border-bottom: 1px solid #f0f0f0; display: flex; align-items: center; gap: 10px; transition: background 0.1s; }
  .conv-item:hover { background: #f9f9f9; }
  .conv-item.active { background: #e8f5e9; }
  .av { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; flex-shrink: 0; }
  .conv-body { flex: 1; min-width: 0; }
  .conv-name { font-size: 14px; font-weight: 600; color: #111; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .conv-preview { font-size: 12px; color: #888; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
  .conv-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }
  .conv-time { font-size: 11px; color: #aaa; }
  .badge { background: var(--green); color: #fff; border-radius: 50%; width: 20px; height: 20px; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .online-pill { font-size: 10px; padding: 1px 6px; border-radius: 8px; font-weight: 600; }
  .online-pill.on { background: #e8f5e9; color: #2e7d32; }
  .online-pill.off { background: #f5f5f5; color: #999; }

  /* CHAT PANEL */
  .chat-panel { flex: 1; display: flex; flex-direction: column; overflow: hidden; background: #efeae2; }
  .chat-panel-header { background: var(--navy); color: #fff; padding: 12px 16px; display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .chat-panel-header .av { width: 38px; height: 38px; font-size: 13px; background: rgba(255,255,255,0.15); color: #fff; }
  .header-info p { font-size: 15px; font-weight: 600; }
  .header-info span { font-size: 12px; opacity: 0.75; }
  .messages { flex: 1; overflow-y: auto; padding: 12px 10%; display: flex; flex-direction: column; gap: 3px; }
  .day-label { text-align: center; margin: 8px 0; }
  .day-label span { background: rgba(255,255,255,0.7); color: #555; font-size: 11px; padding: 3px 12px; border-radius: 8px; }
  .msg-row { display: flex; margin: 1px 0; }
  .msg-row.out { justify-content: flex-end; }
  .msg-row.in { justify-content: flex-start; }
  .bubble { max-width: 65%; padding: 8px 12px 18px; border-radius: 8px; position: relative; font-size: 14px; line-height: 1.5; word-break: break-word; box-shadow: 0 1px 1px rgba(0,0,0,0.08); }
  .msg-row.out .bubble { background: #d9fdd3; border-top-right-radius: 0; }
  .msg-row.in .bubble { background: #fff; border-top-left-radius: 0; }
  .bubble .time { position: absolute; bottom: 4px; right: 8px; font-size: 10px; color: #999; }
  .msg-row.out .bubble .time { color: #6a9e7b; }
  .no-conv { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #aaa; gap: 10px; }
  .no-conv svg { width: 64px; height: 64px; opacity: 0.2; }
  .no-conv p { font-size: 15px; }
  .input-row { background: #f0f0f0; padding: 8px 10px; display: flex; align-items: flex-end; gap: 8px; flex-shrink: 0; }
  .input-row textarea { flex: 1; padding: 10px 14px; border-radius: 22px; border: none; background: #fff; font-size: 14px; font-family: var(--font); outline: none; resize: none; max-height: 120px; line-height: 1.4; min-height: 42px; }
  .btn-send { width: 42px; height: 42px; border-radius: 50%; background: var(--navy); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .btn-send svg { width: 18px; height: 18px; fill: #fff; }

  /* MODAL */
  .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 200; display: none; align-items: center; justify-content: center; }
  .modal-bg.open { display: flex; }
  .modal { background: #fff; border-radius: 14px; padding: 28px 24px; width: 380px; }
  .modal h3 { font-size: 17px; font-weight: 700; margin-bottom: 18px; color: var(--navy); }
  .modal .field { margin-bottom: 14px; }
  .modal .field label { display: block; font-size: 12px; font-weight: 600; color: #555; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.4px; }
  .modal .field input { width: 100%; padding: 11px 14px; border: 1.5px solid #e0e0e0; border-radius: 8px; font-size: 14px; outline: none; }
  .modal .field input:focus { border-color: var(--green-dark); }
  .modal-actions { display: flex; gap: 10px; margin-top: 4px; }
  .modal-actions button { flex: 1; padding: 11px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; border: none; }
  .btn-cancel { background: #f0f0f0; color: #555; }
  .btn-save { background: var(--navy); color: #fff; }
  .link-result { background: #e8f5e9; border-radius: 8px; padding: 12px; margin-top: 14px; display: none; }
  .link-result p { font-size: 12px; color: #2e7d32; font-weight: 600; margin-bottom: 6px; }
  .link-result .link-url { font-size: 12px; color: #1a6aa0; word-break: break-all; font-family: monospace; background: #fff; padding: 8px 10px; border-radius: 6px; }
  .link-result .btn-copy { margin-top: 8px; padding: 7px 12px; background: var(--navy); color: #fff; border: none; border-radius: 6px; font-size: 12px; cursor: pointer; }

  /* SCROLLBAR */
  .messages::-webkit-scrollbar, .conv-list::-webkit-scrollbar { width: 5px; }
  .messages::-webkit-scrollbar-thumb, .conv-list::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); border-radius: 3px; }
</style>
</head>
<body>

<!-- LOGIN SUPORTE -->
<div id="login-overlay">
  <div class="login-box">
    <h1>Painel de Suporte</h1>
    <p>Acesso restrito ao time de atendimento</p>
    <input type="password" id="support-senha" placeholder="Senha de acesso" onkeydown="if(event.key==='Enter')loginSupporte()" />
    <button onclick="loginSupporte()">Entrar</button>
    <div class="err" id="support-err"></div>
  </div>
</div>

<!-- APP -->
<div id="app">
  <div class="topbar">
    <div class="topbar-brand">
      <span class="dot"></span>
      Central de Suporte — Motoristas
    </div>
    <span style="font-size:12px;opacity:0.6;" id="conn-status">conectando...</span>
  </div>

  <div class="main">
    <!-- SIDEBAR -->
    <div class="sidebar">
      <div class="sidebar-head">
        <h2>Conversas</h2>
        <button class="btn-add" onclick="abrirModal()">+ Novo motorista</button>
      </div>
      <div class="search-box">
        <input type="text" placeholder="Buscar motorista..." id="search-input" oninput="filtrarConversas()" />
      </div>
      <div class="conv-list" id="conv-list">
        <div style="padding:24px;text-align:center;color:#aaa;font-size:13px;">Carregando...</div>
      </div>
    </div>

    <!-- CHAT -->
    <div class="chat-panel" id="chat-panel">
      <div class="no-conv" id="no-conv">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
        <p>Selecione uma conversa</p>
      </div>
      <div id="active-chat" style="display:none;flex:1;flex-direction:column;overflow:hidden;">
        <div class="chat-panel-header">
          <div class="av" id="chat-av">--</div>
          <div class="header-info">
            <p id="chat-name">—</p>
            <span id="chat-sub">—</span>
          </div>
        </div>
        <div class="messages" id="messages">
          <div class="day-label"><span>Hoje</span></div>
        </div>
        <div class="input-row">
          <textarea id="msg-input" placeholder="Mensagem..." rows="1" oninput="autoResize(this)" onkeydown="handleKey(event)"></textarea>
          <button class="btn-send" onclick="enviarMsg()">
            <svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL NOVO MOTORISTA -->
<div class="modal-bg" id="modal">
  <div class="modal">
    <h3>Cadastrar motorista</h3>
    <div class="field"><label>Nome completo</label><input type="text" id="m-nome" placeholder="João da Silva" /></div>
    <div class="field"><label>CPF</label><input type="text" id="m-cpf" placeholder="000.000.000-00" inputmode="numeric" maxlength="14" /></div>
    <div class="field"><label>Placa do veículo</label><input type="text" id="m-placa" placeholder="ABC-1234" style="text-transform:uppercase" /></div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
      <button class="btn-save" onclick="cadastrarMotorista()">Cadastrar</button>
    </div>
    <div class="link-result" id="link-result">
      <p>✅ Motorista cadastrado! Envie este link:</p>
      <div class="link-url" id="link-url"></div>
      <button class="btn-copy" onclick="copiarLink()">Copiar link</button>
    </div>
  </div>
</div>

<script src="/socket.io/socket.io.js"></script>
<script>
  let socket;
  let currentDriverId = null;
  let allDrivers = [];
  const COLORS = [
    ['#e3f2fd','#1565c0'],['#f3e5f5','#6a1b9a'],['#e8f5e9','#2e7d32'],
    ['#fff3e0','#e65100'],['#fce4ec','#880e4f'],['#e0f2f1','#004d40']
  ];
  function getColor(name) {
    const i = (name.charCodeAt(0) || 0) % COLORS.length;
    return COLORS[i];
  }
  function initials(name) {
    return name.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  }
  function escHtml(t) {
    return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
  }
  function fmtTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const now = new Date();
    if (d.toDateString() === now.toDateString())
      return d.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
    return d.toLocaleDateString('pt-BR', { day:'2-digit', month:'2-digit' });
  }
  function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }
  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviarMsg(); }
  }

  async function loginSupporte() {
    const senha = document.getElementById('support-senha').value;
    const res = await fetch('/api/support/login', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ senha })
    });
    const data = await res.json();
    if (!res.ok) { document.getElementById('support-err').textContent = data.error; return; }
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    iniciarSuporte();
  }

  async function iniciarSuporte() {
    await carregarMotoristas();
    socket = io();
    socket.emit('support:join');
    socket.on('support:joined', () => {
      document.getElementById('conn-status').textContent = 'online';
    });
    socket.on('driver:new-message', (msg) => {
      const d = allDrivers.find(x => x.id === msg.driver_id);
      if (d) { d.ultima_msg = msg.content; d.ultima_msg_at = msg.created_at; d.nao_lidas = (d.nao_lidas||0)+1; }
      renderConvList();
      if (currentDriverId === msg.driver_id) {
        addMsg('in', msg.content, msg.created_at);
        socket.emit('support:mark-read', { driverId: msg.driver_id });
        if (d) { d.nao_lidas = 0; renderConvList(); }
      }
    });
    socket.on('support:message-echo', (msg) => {
      if (currentDriverId === msg.driver_id) addMsg('out', msg.content, msg.created_at);
    });
    socket.on('driver:status', ({ driverId, online, nome }) => {
      const d = allDrivers.find(x => x.id === driverId);
      if (d) { d.online = online ? 1 : 0; renderConvList(); }
      if (currentDriverId === driverId) {
        document.getElementById('chat-sub').textContent = online ? 'online agora' : 'offline';
      }
    });
  }

  async function carregarMotoristas() {
    const res = await fetch('/api/support/drivers');
    allDrivers = await res.json();
    renderConvList();
  }

  function filtrarConversas() {
    const q = document.getElementById('search-input').value.toLowerCase();
    renderConvList(q);
  }

  function renderConvList(q='') {
    const list = document.getElementById('conv-list');
    const filtered = q ? allDrivers.filter(d => d.nome.toLowerCase().includes(q) || d.placa.toLowerCase().includes(q)) : allDrivers;
    if (!filtered.length) { list.innerHTML = '<div style="padding:24px;text-align:center;color:#aaa;font-size:13px;">Nenhum motorista encontrado</div>'; return; }
    list.innerHTML = filtered.map(d => {
      const [bg, fg] = getColor(d.nome);
      const inits = initials(d.nome);
      const active = d.id === currentDriverId ? 'active' : '';
      const badge = d.nao_lidas > 0 ? `<div class="badge">${d.nao_lidas}</div>` : '';
      const pill = `<div class="online-pill ${d.online?'on':'off'}">${d.online?'online':'offline'}</div>`;
      return `<div class="conv-item ${active}" onclick="abrirConversa('${d.id}')">
        <div class="av" style="background:${bg};color:${fg}">${inits}</div>
        <div class="conv-body">
          <div class="conv-name">${escHtml(d.nome)}</div>
          <div class="conv-preview">${d.ultima_msg ? escHtml(d.ultima_msg) : d.placa}</div>
        </div>
        <div class="conv-meta">${pill}${fmtTime(d.ultima_msg_at)}${badge}</div>
      </div>`;
    }).join('');
  }

  async function abrirConversa(driverId) {
    currentDriverId = driverId;
    const driver = allDrivers.find(d => d.id === driverId);
    if (!driver) return;
    driver.nao_lidas = 0;
    renderConvList();

    const [bg, fg] = getColor(driver.nome);
    document.getElementById('chat-av').textContent = initials(driver.nome);
    document.getElementById('chat-av').style.background = bg;
    document.getElementById('chat-av').style.color = fg;
    document.getElementById('chat-name').textContent = driver.nome;
    document.getElementById('chat-sub').textContent = (driver.online ? 'online agora' : 'offline') + ' · ' + driver.placa;
    document.getElementById('no-conv').style.display = 'none';
    document.getElementById('active-chat').style.display = 'flex';

    const res = await fetch(`/api/support/messages/${driverId}`);
    const msgs = await res.json();
    const container = document.getElementById('messages');
    container.innerHTML = '<div class="day-label"><span>Hoje</span></div>';
    msgs.forEach(m => addMsg(m.sender === 'support' ? 'out' : 'in', m.content, m.created_at));
    socket.emit('support:mark-read', { driverId });
  }

  function addMsg(dir, text, ts) {
    if (!currentDriverId) return;
    const msgs = document.getElementById('messages');
    const row = document.createElement('div');
    row.className = 'msg-row ' + dir;
    row.innerHTML = `<div class="bubble">${escHtml(text)}<span class="time">${fmtTime(ts)}</span></div>`;
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function enviarMsg() {
    if (!currentDriverId || !socket) return;
    const input = document.getElementById('msg-input');
    const text = input.value.trim();
    if (!text) return;
    socket.emit('support:message', { driverId: currentDriverId, content: text });
    input.value = '';
    input.style.height = 'auto';
    const d = allDrivers.find(x => x.id === currentDriverId);
    if (d) { d.ultima_msg = text; d.ultima_msg_at = new Date().toISOString(); renderConvList(); }
  }

  // MODAL
  document.getElementById('m-cpf').addEventListener('input', function() {
    let v = this.value.replace(/\D/g,'');
    if (v.length > 11) v = v.slice(0,11);
    if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d+)/,'$1.$2.$3');
    else if (v.length > 3) v = v.replace(/(\d{3})(\d+)/,'$1.$2');
    this.value = v;
  });

  function abrirModal() {
    document.getElementById('modal').classList.add('open');
    document.getElementById('link-result').style.display = 'none';
    document.getElementById('m-nome').value = '';
    document.getElementById('m-cpf').value = '';
    document.getElementById('m-placa').value = '';
  }
  function fecharModal() { document.getElementById('modal').classList.remove('open'); carregarMotoristas(); }

  async function cadastrarMotorista() {
    const nome = document.getElementById('m-nome').value.trim();
    const cpf = document.getElementById('m-cpf').value.trim();
    const placa = document.getElementById('m-placa').value.trim();
    if (!nome || !cpf || !placa) return alert('Preencha todos os campos.');
    const res = await fetch('/api/support/drivers', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ nome, cpf, placa })
    });
    const data = await res.json();
    if (!res.ok) return alert(data.error || 'Erro ao cadastrar.');
    const link = window.location.origin + data.link;
    document.getElementById('link-url').textContent = link;
    document.getElementById('link-result').style.display = 'block';
    document.querySelector('.btn-save').textContent = 'Cadastrar outro';
    document.querySelector('.btn-cancel').textContent = 'Fechar';
    carregarMotoristas();
  }

  let savedLink = '';
  function copiarLink() {
    const url = document.getElementById('link-url').textContent;
    navigator.clipboard.writeText(url).catch(()=>{});
    const btn = document.querySelector('.btn-copy');
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = 'Copiar link', 1500);
  }
</script>
</body>
</html>
