// ================== ONLINE: SALAS COM CÓDIGO (Arena 3x3) ==================
// Uma pessoa cria a sala (anfitriã) e manda o código; as amigas entram com ele.
// A anfitriã roda a partida e manda o estado para todo mundo (ponto a ponto, PeerJS).
const NET_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const Net = {
  cfg: null, view: null, peer: null, conns: [], conn: null, host: false, code: '', lobby: null, myPid: null, inGame: false, unitOf: {}, sendT: 0, snapT: 0, leaving: false, err: '',
  nick() { return ((save.nick || '').trim() || 'Banana Anônima').slice(0, 16); },
  pick() { return Arena.pick && save.chars[Arena.pick] ? Arena.pick : save.chars[save.selChar] ? save.selChar : 'classica'; },
  load(cb) {
    if (window.Peer) return cb();
    const s = document.createElement('script'); s.src = 'js/peerjs.min.js';
    s.onload = cb; s.onerror = () => this.fail('Não consegui ligar o modo online. Veja a sua internet.');
    document.head.appendChild(s);
  },
  mkPeer(id) { const o = Object.assign({ debug: 0 }, this.cfg || {}); return id ? new Peer(id, o) : new Peer(o); },
  fail(txt) { this.leave(true); this.err = txt; this.view = 'entry'; Arena.renderMenu(); msgBox('📡 Ops!', `<p>${esc(txt)}</p>`, [['OK', 'grn']]); },
  // ---------- entrada ----------
  openEntry() { this.view = 'entry'; this.err = ''; Arena.renderMenu(); },
  create() {
    this.leave(true); this.view = 'wait'; Arena.renderMenu();
    this.load(() => {
      this.code = Array.from({ length: 5 }, () => NET_ABC[Math.random() * NET_ABC.length | 0]).join('');
      this.host = true; this.myPid = 'host';
      this.lobby = { code: this.code, mode: Arena.mode || 'cacho', map: 'rand', sep: false, players: [{ pid: 'host', name: this.nick(), pick: this.pick() }] };
      const p = this.peer = this.mkPeer('bnsurv-' + this.code);
      p.on('open', () => { if (this.peer !== p) return; this.view = 'lobby'; Audio.play('buy'); Arena.renderMenu(); });
      p.on('connection', c => this.hostConn(c));
      p.on('error', e => { if (this.peer !== p) return; if (e.type === 'unavailable-id') return this.create(); if (e.type === 'peer-unavailable') return; this.fail('A conexão online falhou (' + (e.type || 'erro') + ').'); });
      p.on('disconnected', () => { if (this.peer === p && !p.destroyed) try { p.reconnect(); } catch (e) { } });
    });
  },
  join(code) {
    code = (code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 5) { UI.toast('Código', 'O código tem 5 letras/números.'); return; }
    this.leave(true); this.view = 'wait'; Arena.renderMenu();
    this.load(() => {
      this.host = false; this.code = code;
      const p = this.peer = this.mkPeer();
      const to = setTimeout(() => { if (this.peer === p && !this.lobby) this.fail('Não achei a sala ' + code + '. Confira o código.'); }, 12000);
      p.on('open', id => {
        if (this.peer !== p) return; this.myPid = id;
        const c = this.conn = p.connect('bnsurv-' + code, { reliable: true });
        c.on('open', () => { this.hostSeen = performance.now(); c.send({ t: 'hello', name: this.nick(), pick: this.pick() }); });
        c.on('data', d => this.clientData(d));
        c.on('close', () => { clearTimeout(to); if (this.conn === c && !this.leaving) this.closed('A sala fechou.'); });
      });
      p.on('error', e => { if (this.peer !== p) return; clearTimeout(to); this.fail(e.type === 'peer-unavailable' ? 'Não achei a sala ' + code + '. Confira o código.' : 'A conexão online falhou (' + (e.type || 'erro') + ').'); });
    });
  },
  closed(txt) {
    const inArena = STATE === 'arena' && Arena.A;
    this.leave(true); this.view = 'entry';
    if (inArena) { Audio.stopMusic(); Arena.leave(); } else Arena.renderMenu();
    msgBox('📡 Sala', `<p>${esc(txt)}</p>`, [['OK', 'grn']]);
  },
  leave(silent) {
    this.leaving = true;
    try { if (this.host) this.bcast({ t: 'close' }); else if (this.conn) this.conn.send({ t: 'bye' }); } catch (e) { }
    const p = this.peer; this.peer = null; this.conn = null; this.conns = [];
    setTimeout(() => { try { p && p.destroy(); } catch (e) { } }, 150);
    this.lobby = null; this.inGame = false; this.unitOf = {}; this.host = false; this.code = '';
    if (!silent) this.view = null;
    this.leaving = false;
  },
  send(m) { try { if (this.conn && this.conn.open) this.conn.send(m); } catch (e) { } },
  bcast(m) { for (const c of this.conns) try { if (c.open) c.send(m); } catch (e) { } },
  // ---------- anfitriã ----------
  hostConn(c) {
    c.on('data', d => this.hostData(c, d));
    c.on('close', () => this.drop(c));
    c.on('error', () => this.drop(c));
  },
  hostData(c, d) {
    c.seen = performance.now();
    if (!d || !this.lobby) return;
    const L = this.lobby;
    if (d.t === 'hello') {
      if (this.inGame) { c.send({ t: 'busy' }); return setTimeout(() => c.close(), 300); }
      if (L.players.length >= 6) { c.send({ t: 'full' }); return setTimeout(() => c.close(), 300); }
      if (!this.conns.includes(c)) this.conns.push(c);
      L.players = L.players.filter(p => p.pid !== c.peer);
      L.players.push({ pid: c.peer, name: String(d.name || 'Amiga').slice(0, 16), pick: CH_BY_ID[d.pick] ? d.pick : 'classica' });
      Audio.play('buy'); UI.toast('👥 Entrou na sala', String(d.name || 'Amiga').slice(0, 16));
      return this.pushLobby();
    }
    if (d.t === 'pick') { const p = L.players.find(p => p.pid === c.peer); if (p && CH_BY_ID[d.pick]) { p.pick = d.pick; this.pushLobby(); } return; }
    if (d.t === 'bye') return this.drop(c);
    const u = this.unitOf[c.peer], A = Arena.A; if (!u || !A || A.over) return;
    if (d.t === 'in') { u.net = { x: +d.x || u.x, y: +d.y || u.y, f: d.f < 0 ? -1 : 1, a: +d.a || 0 }; }
    else if (d.t === 'shoot') Arena.shoot(u, +d.a || 0, +d.d || 300);
    else if (d.t === 'sup') Arena.useSuper(u, +d.a || 0, +d.d || 300);
  },
  drop(c) {
    if (!this.conns.includes(c)) return;
    this.conns = this.conns.filter(x => x !== c);
    const L = this.lobby; if (!L) return;
    const p = L.players.find(p => p.pid === c.peer);
    L.players = L.players.filter(p => p.pid !== c.peer);
    const u = this.unitOf[c.peer]; if (u) { u.bot = true; u.net = null; u.owner = null; u.name = (p ? p.name : '') + ' 🤖'; delete this.unitOf[c.peer]; }
    if (p) UI.toast('👋 Saiu da sala', p.name);
    this.pushLobby();
  },
  pushLobby() { this.bcast({ t: 'lobby', L: this.lobby }); if (!this.inGame) Arena.renderMenu(); },
  set(k, v) { if (!this.host || !this.lobby) return; this.lobby[k] = v; this.pushLobby(); },
  teams() {
    const T = [[], []];
    this.lobby.players.forEach((p, i) => { let t = this.lobby.sep ? i % 2 : T[0].length < 3 ? 0 : 1; if (T[t].length >= 3) t = 1 - t; T[t].push(p); });
    return T;
  },
  startGame() {
    const L = this.lobby; if (!this.host || !L) return;
    const T = this.teams(), pool = Arena.botPool(L.players.map(p => p.pick)), units = []; let bi = 0;
    for (const t of [0, 1]) for (let s = 0; s < 3; s++) { const p = T[t][s]; units.push(p ? { id: p.pick, team: t, owner: p.pid, name: p.name } : { id: pool[bi++], team: t, owner: null, name: '' }); }
    const map = L.map === 'rand' ? (Math.random() * AR_MAPS.length) | 0 : +L.map, base = { mode: L.mode, map, units, online: true, skill: 0.8 };
    for (const c of this.conns) { const me = units.findIndex(u => u.owner === c.peer); if (me >= 0) try { c.send({ t: 'start', cfg: Object.assign({}, base, { me, client: true }) }); } catch (e) { } }
    this.inGame = true; $('m-msg').classList.remove('on');
    Arena.start(Object.assign({}, base, { me: units.findIndex(u => u.owner === 'host') }));
    this.unitOf = {}; for (const u of Arena.A.units) if (u.owner && u.owner !== 'host') this.unitOf[u.owner] = u;
    this.snapT = 0;
  },
  hostTick(dt) {
    const A = Arena.A; if (!A || !this.host || !this.conns.length) return;
    this.snapT -= dt; if (this.snapT > 0) return; this.snapT = 0.05;
    const r = Math.round, f2 = v => Math.round(v * 100) / 100;
    this.bcast({ t: 'snap',
      u: A.units.map(u => [r(u.x), r(u.y), r(u.hp), u.ammo + Math.min(0.99, u.ammoT / AR_ATK[u.k.atk].ammoT), f2(u.sup), u.dead ? 1 : 0, f2(u.respT), u.carry, u.kills, f2(u.shield), u.hit > 0 ? 1 : 0, f2(u.reveal), u.face, f2(u.aimA), (u.lock > 0 || u.dash || u.kx || u.ky) ? 1 : 0, u.name || '']),
      p: A.projs.map(p => p.lob ? [1, r(p.x0), r(p.y0), r(p.tx), r(p.ty), f2(p.t), p.T, p.col, p.team, p.rad] : [0, r(p.x), r(p.y), r(p.vx), r(p.vy), p.r, p.col, p.team, p.big ? 1 : 0]),
      g: A.gems.map(g => [r(g.x), r(g.y)]), s: A.score, cd: A.cd ? [A.cd.team, f2(A.cd.t)] : null, tm: f2(A.t),
      fx: A.fx.filter(f => !f.sent).map(f => { f.sent = 1; return f.txt !== undefined ? { txt: String(f.txt), x: r(f.x), y: r(f.y), T: f.T, col: f.col } : { ring: 1, x: r(f.x), y: r(f.y), r: f.r, T: f.T, col: f.col, fill: f.fill ? 1 : 0 }; }) });
  },
  hostEnd(w) { const A = Arena.A; this.bcast({ t: 'end', w, s: A.score }); this.inGame = false; },
  // ---------- convidada ----------
  clientData(d) {
    this.hostSeen = performance.now();
    if (!d) return;
    if (d.t === 'lobby') { const first = !this.lobby; this.lobby = d.L; if (first) { this.view = 'lobby'; Audio.play('buy'); } if (STATE !== 'arena') Arena.renderMenu(); return; }
    if (d.t === 'full') return this.closed('A sala está cheia (6 pessoas).');
    if (d.t === 'busy') return this.closed('A sala está no meio de uma partida. Tente de novo daqui a pouco!');
    if (d.t === 'close') return this.closed('A anfitriã fechou a sala.');
    if (d.t === 'start') { this.inGame = true; $('m-msg').classList.remove('on'); Audio.init(); Arena.start(d.cfg); this.sendT = 0; return; }
    const A = Arena.A; if (!A || !A.client) return;
    if (d.t === 'snap') return this.apply(d);
    if (d.t === 'end') { this.inGame = false; A.score = d.s || A.score; Arena.finish(d.w < 0 ? 'draw' : d.w === A.me.team ? 'win' : 'lose'); }
  },
  apply(S) {
    const A = Arena.A; if (A.over) return; const me = A.me;
    S.u.forEach((a, i) => {
      const u = A.units[i]; if (!u) return;
      if (u.tx === undefined) { u.x = a[0]; u.y = a[1]; }
      u.tx = a[0]; u.ty = a[1];
      if (u === me && !u.dead && a[2] < u.hp - 1) { A.shake = 5; Audio.play('hurt'); }
      if (!u.dead && a[5] && u === me) Audio.play('die');
      u.hp = a[2]; u.ammo = Math.floor(a[3]); u.ammoT = (a[3] - u.ammo) * AR_ATK[u.k.atk].ammoT; u.sup = a[4];
      u.dead = !!a[5]; u.respT = a[6]; u.carry = a[7]; u.kills = a[8]; u.shield = a[9]; if (a[10]) u.hit = 0.12; u.reveal = a[11]; u.lock = a[14]; u.name = a[15] || '';
      if (u !== me) { u.face = a[12]; u.aimA = a[13]; }
    });
    A.projs = S.p.map(a => a[0] ? { lob: true, x0: a[1], y0: a[2], tx: a[3], ty: a[4], t: a[5], T: a[6], col: a[7], team: a[8], rad: a[9], r: 10, x: a[1], y: a[2], h: 0 } : { x: a[1], y: a[2], vx: a[3], vy: a[4], r: a[5], col: a[6], team: a[7], big: !!a[8] });
    A.gems = S.g.map(a => ({ x: a[0], y: a[1], t: 1 }));
    A.score = S.s; A.cd = S.cd ? { team: S.cd[0], t: S.cd[1] } : null; A.t = S.tm;
    for (const f of S.fx) { A.fx.push(Object.assign({ t: f.T }, f)); if (f.fill) Audio.play('boom'); }
  },
  clientTick(dt) {
    const A = Arena.A, me = A.me; this.sendT -= dt; if (this.sendT > 0 || me.dead) return; this.sendT = 0.05;
    this.send({ t: 'in', x: Math.round(me.x), y: Math.round(me.y), f: me.face, a: Math.round(me.aimA * 100) / 100 });
  },
  backToLobby() {
    Arena.A = null; STATE = 'menu'; $('corner').style.display = 'flex'; Audio.stopMusic(); UI.coins();
    if (!this.lobby) this.view = 'entry';
    Arena.renderMenu();
  },
  setPick(id) { if (!this.lobby) return; if (this.host) { const p = this.lobby.players.find(p => p.pid === 'host'); if (p) p.pick = id; this.pushLobby(); } else this.send({ t: 'pick', pick: id }); },
  // ---------- telas ----------
  render() {
    $('s-arena').classList.remove('battle'); $('armenu').style.display = ''; $('arbattle').style.display = 'none';
    const el = $('armenu');
    if (this.view === 'wait') { el.innerHTML = `<div class="panel arhead"><div><h3>📡 Conectando...</h3><p>Só um instante!</p></div></div><button class="btn pur" data-net="exit">‹ Cancelar</button>`; return; }
    if (this.view === 'entry') {
      el.innerHTML = `<div class="panel arhead"><div><h3>👥 Jogar com amigos</h3><p>Crie uma sala e mande o <b>código</b> para as suas amigas. Elas colocam o código e vocês entram na mesma sala! Dá para jogar <b>juntas</b> no mesmo time ou <b>separadas</b>, uma contra a outra, em <b>todos os mapas</b>.</p></div></div>
        <div class="panel netbox"><label>Seu nome na sala<input id="netnick" maxlength="16" value="${esc(save.nick || '')}" placeholder="Banana Anônima"></label></div>
        <div class="netrow"><div class="panel netbox"><h3>🏠 Criar sala</h3><p>Você vira a anfitriã e escolhe o modo e o mapa.</p><button class="btn grn" data-net="create">CRIAR SALA</button></div>
        <div class="panel netbox"><h3>🔑 Entrar com código</h3><input id="netcode" maxlength="5" placeholder="ABCDE" autocomplete="off" autocapitalize="characters"><button class="btn grn" data-net="join">ENTRAR</button></div></div>
        <p class="muted arhelp">📶 Precisa de internet nos dois aparelhos. Funciona melhor no link do jogo ou no app instalado.</p>
        <button class="btn pur" data-net="exit">‹ Voltar</button>`;
      return;
    }
    const L = this.lobby; if (!L) { this.view = 'entry'; return this.render(); }
    const T = this.teamsOf(L), me = this.myPid, H = this.host;
    const pl = p => `<div class="netp ${p.pid === me ? 'me' : ''}"><img src="${charPortrait(CH_BY_ID[p.pick] ? p.pick : 'classica')}" alt=""><b>${esc(p.name)}</b><small>${p.pid === 'host' ? '👑 anfitriã' : ''}${p.pid === me ? ' (você)' : ''}</small></div>`;
    const bots = n => Array.from({ length: n }, () => `<div class="netp bot"><span>🤖</span><b>Banana robô</b></div>`).join('');
    const owned = CHARACTERS.filter(x => save.chars[x.id]), mine = (L.players.find(p => p.pid === me) || {}).pick;
    el.innerHTML = `<div class="panel arhead"><div><h3>👥 Sala online</h3><p>Código da sala: <b class="netcode">${L.code}</b> <button class="btn sm grn" data-net="copy">Copiar</button></p><p class="muted">Mande este código para as amigas. ${L.players.length}/6 pessoas.</p></div></div>
      <div class="netteams"><div class="panel nett blu"><h3>🔵 Time Azul</h3>${T[0].map(pl).join('')}${bots(3 - T[0].length)}</div><div class="panel nett red"><h3>🔴 Time Vermelho</h3>${T[1].map(pl).join('')}${bots(3 - T[1].length)}</div></div>
      <div class="netopt"><b>Como jogar:</b> <button class="armp ${!L.sep ? 'on' : ''}" ${H ? 'data-net="sep0"' : 'disabled'}>🤝 Juntas (mesmo time)</button><button class="armp ${L.sep ? 'on' : ''}" ${H ? 'data-net="sep1"' : 'disabled'}>⚔️ Separadas (times rivais)</button></div>
      <div class="netopt"><b>Modo:</b> ${Object.entries(AR_MODES).map(([id, m]) => `<button class="armp ${L.mode === id ? 'on' : ''}" ${H ? `data-netmode="${id}"` : 'disabled'}>${m.i} ${m.n}</button>`).join('')}</div>
      <div class="netopt"><b>Mapa:</b> ${[['rand', '🎲', 'Aleatório']].concat(AR_MAPS.map((m, i) => [String(i), m.i, m.n])).map(([id, i, n]) => `<button class="armp ${String(L.map) === id ? 'on' : ''}" ${H ? `data-netmap="${id}"` : 'disabled'}>${i} ${n}</button>`).join('')}</div>
      <div class="netgo">${H ? `<button class="btn grn arplay" data-net="start">COMEÇAR ›</button>` : `<p class="netwait">⏳ Esperando a anfitriã começar...</p>`}<button class="btn pur" data-net="exit">Sair da sala</button></div>
      <h3 class="arch">Escolha sua banana</h3>
      <div class="arlist">${owned.map(x => `<button class="arc ${x.id === mine ? 'on' : ''} rar-${x.rarity}" data-arch="${x.id}"><img src="${charPortrait(x.id)}" alt=""></button>`).join('')}</div>`;
  },
  teamsOf(L) { const o = this.lobby; this.lobby = L; const T = this.teams(); this.lobby = o; return T; },
};

(function () {
  const oRender = Arena.renderMenu;
  Arena.renderMenu = function () { if (Net.view) return Net.render(); return oRender.call(this); };
  const oTick = Arena.tick; let last = 0;
  Arena.tick = function (now) { const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now; oTick.call(this, now); if (this.A && this.A.online && Net.host) Net.hostTick(dt); };
  document.addEventListener('click', e => {
    if (e.target.closest('#aronline')) { e.stopImmediatePropagation(); Audio.play('click'); Audio.init(); Net.openEntry(); return; }
    const n = e.target.closest('[data-net]');
    if (n) {
      e.stopImmediatePropagation(); Audio.play('click'); const a = n.dataset.net;
      const nk = $('netnick'); if (nk) { save.nick = nk.value.trim().slice(0, 16); writeSave(); }
      if (a === 'create') Net.create();
      else if (a === 'join') Net.join($('netcode').value);
      else if (a === 'exit') { Net.leave(); Arena.renderMenu(); }
      else if (a === 'start') Net.startGame();
      else if (a === 'sep0') Net.set('sep', false);
      else if (a === 'sep1') Net.set('sep', true);
      else if (a === 'copy') { const t = Net.code; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => UI.toast('Copiado!', 'Código ' + t), () => UI.toast('Código da sala', t)); }
      return;
    }
    const nm = e.target.closest('[data-netmode]'); if (nm) { e.stopImmediatePropagation(); Audio.play('click'); Net.set('mode', nm.dataset.netmode); return; }
    const mp = e.target.closest('[data-netmap]'); if (mp) { e.stopImmediatePropagation(); Audio.play('click'); Net.set('map', mp.dataset.netmap); return; }
    const ch = e.target.closest('[data-arch]'); if (ch && Net.lobby && Net.view === 'lobby') { e.stopImmediatePropagation(); Audio.play('click'); Arena.pick = ch.dataset.arch; Net.setPick(ch.dataset.arch); if (!Net.host) Net.render(); return; }
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'netcode') { const nk = $('netnick'); if (nk) { save.nick = nk.value.trim().slice(0, 16); writeSave(); } Net.join(e.target.value); } });
  const oGo = UI.go;
  UI.go = function (name, mode) { if (name !== 'arena' && Net.view && STATE !== 'arena') Net.leave(); return oGo.call(this, name, mode); };
  // batimento: quem some por 8s sai da sala
  setInterval(() => {
    if (!Net.peer) return; const now = performance.now();
    if (Net.host) { Net.bcast({ t: 'ping' }); for (const c of Net.conns.slice()) if (c.seen && now - c.seen > 8000) { try { c.close(); } catch (e) { } Net.drop(c); } }
    else if (Net.conn && Net.lobby) { Net.send({ t: 'ping' }); if (Net.hostSeen && now - Net.hostSeen > 9000) Net.closed('Perdi a conexão com a sala.'); }
  }, 2000);
  addEventListener('beforeunload', () => { if (Net.peer) Net.leave(true); });
})();
