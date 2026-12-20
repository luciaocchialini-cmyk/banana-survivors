// BANANA SURVIVORS — Modo Ranqueada (Temporada 1): 3 mapas sorteados de 4, partidas de 2 minutos, no mesmo aparelho
'use strict';
const RK_TIME = 120, RK_TS = 3, RK_ROUNDS = 3;
const Ranked = {
  R: null,
  players: null,
  owned() { return CHARACTERS.filter(c => save.chars[c.id]); },
  defaults() {
    if (!this.players) this.players = [{ name: (save.nick || '').trim() || 'Jogador 1', ch: save.chars[save.selChar] ? save.selChar : 'classica' }, { name: 'Jogador 2', ch: 'classica' }];
    for (const p of this.players) if (!save.chars[p.ch]) p.ch = 'classica';
  },
  // ---------- telas ----------
  render() {
    const R = this.R, b = $('rkbody');
    if (!R) return this.renderSetup();
    if (R.phase === 'final') return this.renderFinal();
    const p = R.players[R.turn], w = WORLDS[R.maps[R.round] - 1];
    b.innerHTML = `<div class="panel rkcenter">
        <div class="rkround">Rodada ${R.round + 1} de ${RK_ROUNDS}</div>
        <h3 style="margin:6px 0">🗺️ ${esc(w.name)}</h3>
        <img src="${charPortrait(p.ch)}" style="width:120px" alt="">
        <p style="font-size:22px;margin:4px 0">Vez de <b style="color:var(--yel)">${esc(p.name)}</b></p>
        <p class="muted" style="margin:0 0 10px">${esc(evoName(p.ch))} · sobreviva <b>2 minutos</b>!${R.players.length > 1 ? '<br>📱 Passe o aparelho para ' + esc(p.name) + '.' : ''}</p>
        <button class="btn grn" style="font-size:26px;width:100%" id="rkgo">▶ Começar partida</button>
      </div>${this.table()}
      <button class="btn red sm" id="rkquit" style="margin-top:10px">Desistir da ranqueada</button>`;
    $('rkgo').onclick = () => this.play();
    $('rkquit').onclick = () => UI.confirm('Desistir da ranqueada? O placar será perdido.', () => { this.R = null; this.render(); });
  },
  table() {
    const R = this.R;
    const head = R.maps.map((m, i) => `<th>${i + 1}. ${esc(WORLDS[m - 1].name)}</th>`).join('');
    const rows = R.players.map((p, pi) => `<tr><td class="rkn"><img src="${charPortrait(p.ch)}" alt=""> ${esc(p.name)}</td>${p.res.map((r, i) => `<td>${r === true ? '✅' : r === false ? '❌' : (i === R.round && pi === R.turn && R.phase !== 'final' ? '🎮' : '·')}</td>`).join('')}<td><b>${p.res.filter(x => x === true).length}</b></td></tr>`).join('');
    return `<div class="panel" style="overflow-x:auto"><table class="rktab"><tr><th>Jogador</th>${head}<th>🏆</th></tr>${rows}</table></div>`;
  },
  renderSetup() {
    this.defaults();
    const opts = sel => this.owned().map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(evoName(c.id))}</option>`).join('');
    $('rkbody').innerHTML = `<div class="panel">
        <p style="margin:0 0 6px">🏆 <b>Como funciona:</b> 3 mapas são sorteados entre os 4 da Temporada 1. Em cada rodada, cada jogador joga <b>2 minutos</b> com a sua banana. Quem sobreviver em <b>mais partidas</b> ganha. Se der empate, tem <b>sorteio</b>!</p>
        <p class="muted" style="margin:0">Joguem no mesmo aparelho, passando de mão em mão.</p></div>
      <div class="panel">${this.players.map((p, i) => `<div class="rkp"><img src="${charPortrait(p.ch)}" alt=""><div class="rkpf">
          <input data-rkname="${i}" maxlength="14" value="${esc(p.name)}" placeholder="Nome">
          <select data-rkch="${i}">${opts(p.ch)}</select></div>
          ${this.players.length > 1 ? `<button class="btn sm red" data-rkdel="${i}" aria-label="Remover">✕</button>` : ''}</div>`).join('')}
        ${this.players.length < 4 ? '<button class="btn sm pur" id="rkadd" style="width:100%">+ Adicionar jogador</button>' : ''}</div>
      <button class="btn grn" id="rkstart" style="width:100%;font-size:26px">🎲 Sortear mapas e começar</button>`;
    const body = $('rkbody');
    body.querySelectorAll('[data-rkname]').forEach(i => { i.addEventListener('keydown', e => e.stopPropagation()); i.oninput = () => { this.players[+i.dataset.rkname].name = i.value; }; });
    body.querySelectorAll('[data-rkch]').forEach(s => s.onchange = () => { this.players[+s.dataset.rkch].ch = s.value; this.renderSetup(); });
    body.querySelectorAll('[data-rkdel]').forEach(b => b.onclick = () => { this.players.splice(+b.dataset.rkdel, 1); this.renderSetup(); });
    if ($('rkadd')) $('rkadd').onclick = () => { this.players.push({ name: 'Jogador ' + (this.players.length + 1), ch: 'classica' }); this.renderSetup(); };
    $('rkstart').onclick = () => this.start();
  },
  start() {
    const ps = this.players.map((p, i) => ({ name: (p.name || '').trim() || 'Jogador ' + (i + 1), ch: p.ch, res: [null, null, null] }));
    const pool = [1, 2, 3, 4]; for (let i = pool.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
    this.R = { players: ps, maps: pool.slice(0, RK_ROUNDS), round: 0, turn: 0, phase: 'play' };
    Audio.play('evolve');
    msgBox('🎲 Mapas sorteados!', `<div class="rkmaps">${this.R.maps.map((m, i) => `<div style="animation-delay:${i * 0.35}s"><small>Rodada ${i + 1}</small><b>${esc(WORLDS[m - 1].name)}</b></div>`).join('')}</div>`, [['Vamos!', 'grn', () => this.render()]]);
  },
  play() {
    const R = this.R, p = R.players[R.turn];
    if (!save.chars[p.ch]) p.ch = 'classica';
    startRun(p.ch, R.maps[R.round], 0, {});
    G.ranked = { who: R.turn, round: R.round, warned: {} };
    G.ts = RK_TS; G.bossAt = 600 / RK_TS; G.xpM = 1.6;
    G.nextMini = 150 / RK_TS; G.nextEvent = (80 + Math.random() * 30) / RK_TS; G.nextSiege = 200 / RK_TS; G.nextClock = 1e9;
    UI.banner('RANQUEADA!', p.name + ' · sobreviva 2 minutos!', '#ffd21f', true);
  },
  finish(survived) {
    if (!G || !G.ranked || G.result) return;
    const R = this.R, info = G.ranked;
    G.result = { ranked: true }; STATE = 'over'; Audio.stopMusic();
    $('hud').classList.remove('on'); ['m-pause', 'm-victory', 'm-level', 'm-chest', 'm-result'].forEach(m => $(m) && $(m).classList.remove('on'));
    if (!R) { UI.go('title'); return; }
    const p = R.players[info.who]; p.res[info.round] = survived;
    Audio.play(survived ? 'win' : 'die');
    // próxima vez
    R.turn++; if (R.turn >= R.players.length) { R.turn = 0; R.round++; }
    if (R.round >= RK_ROUNDS) R.phase = 'final';
    UI.go('ranked');
    msgBox(survived ? '✅ SOBREVIVEU!' : '❌ DESCASCADO!', `<p><b>${esc(p.name)}</b> ${survived ? 'aguentou os 2 minutos' : 'caiu em ' + fmtT(G.time)} · ☠ ${fmtN(G.kills)} inimigos · nível ${G.level}</p>`, [[R.phase === 'final' ? 'Ver resultado 🏆' : 'Continuar', 'grn']]);
  },
  renderFinal() {
    const R = this.R, score = p => p.res.filter(x => x === true).length, max = Math.max(...R.players.map(score));
    const top = R.players.filter(p => score(p) === max);
    if (R.winner == null) R.winner = top.length === 1 ? R.players.indexOf(top[0]) : -1;
    $('rkbody').innerHTML = `<div class="panel rkcenter" id="rkfin"></div>${this.table()}
      <div class="row" style="gap:10px;margin-top:10px"><button class="btn grn" id="rkagain" style="flex:1">🔁 Jogar de novo</button><button class="btn pur" id="rkmenu" style="flex:1">Menu</button></div>`;
    $('rkagain').onclick = () => { this.players = R.players.map(p => ({ name: p.name, ch: p.ch })); this.R = null; this.render(); };
    $('rkmenu').onclick = () => { this.R = null; UI.go('title'); };
    if (R.winner >= 0) return this.showWinner(R.winner, top.length > 1);
    // empate → sorteio
    const box = $('rkfin');
    box.innerHTML = `<h3>EMPATE!</h3><p>${top.map(p => esc(p.name)).join(', ')} sobreviveram ${max} ${max === 1 ? 'partida' : 'partidas'}.</p><div class="rkdraw" id="rkdraw">🎲</div><p class="muted">Sorteando o vencedor...</p>`;
    const pick = R.players.indexOf(top[(Math.random() * top.length) | 0]);
    let n = 0; const steps = 22;
    const spin = () => {
      const p = top[n % top.length]; const d = $('rkdraw'); if (!d) return;
      d.innerHTML = `<img src="${charPortrait(p.ch)}" alt=""><b>${esc(p.name)}</b>`; Audio.play('click'); n++;
      if (n < steps) setTimeout(spin, 60 + n * 12); else { R.winner = pick; setTimeout(() => this.showWinner(pick, true), 350); }
    };
    spin();
  },
  showWinner(i, drawn) {
    const R = this.R, p = R.players[i], box = $('rkfin'); if (!box) return;
    Audio.play('win');
    box.innerHTML = `<div class="rkround">${drawn ? '🎲 Venceu no sorteio!' : 'Campeã(o) da ranqueada!'}</div>
      <img src="${charPortrait(p.ch)}" style="width:150px" alt=""><h3 style="font-size:34px;margin:4px 0">🏆 ${esc(p.name)}</h3>
      <p class="muted" style="margin:0">${esc(evoName(p.ch))} · sobreviveu ${p.res.filter(x => x === true).length} de ${RK_ROUNDS} partidas</p>`;
  },
};

// ---------- ganchos no jogo ----------
(function () {
  const oUpd = update;
  update = function (dt) {
    oUpd(dt);
    if (!G || !G.ranked || STATE !== 'play') return;
    const left = RK_TIME - G.time, w = G.ranked.warned;
    if (left <= 60 && !w[60]) { w[60] = 1; UI.banner('FALTA 1 MINUTO!', 'Aguenta firme!', '#ffd21f'); }
    if (left <= 10 && !w[10]) { w[10] = 1; UI.banner('10 SEGUNDOS!', 'Quase lá!', '#7dff4a'); }
    if (left <= 0) Ranked.finish(true);
  };
  const oEnd = endRun;
  endRun = function (reason) { if (G && G.ranked) return Ranked.finish(false); return oEnd(reason); };
  const oSkip = skipMinute;
  skipMinute = function (dmg, R, big, sub) {
    if (!G || !G.ranked) return oSkip(dmg, R, big, sub);
    const p = G.p; // na ranqueada o relógio não pula o tempo: só congela e machuca
    G.zones.push({ type: 'ring', x: p.x, y: p.y, r: 20, R, cur: 20, t: 0.6, T: 0.6, dmg, col: '#ffd21f', hit: new Set(), fx: { freeze: big ? 4 : 1.5 } });
    if (big) { G.freezeAll = 4; healPlayer(G.S.maxhp * 0.2); }
    UI.banner('TEMPO CONGELADO!', sub, '#ffd21f'); Audio.play('evolve');
  };
  const oHud = UI.hudTick;
  UI.hudTick = function () {
    oHud.call(this);
    if (G && G.ranked) { const t = $('timer'), left = Math.max(0, RK_TIME - G.time); t.textContent = '⏳ ' + fmtT(Math.ceil(left)); t.style.color = left <= 30 ? '#ff8a9a' : '#ffd21f'; }
  };
  const oGo = UI.go;
  UI.go = function (name, mode) { oGo.call(this, name, mode); if (name === 'ranked') Ranked.render(); };
  // tela
  const sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-ranked';
  sec.innerHTML = `<div class="topbar"><button class="btn back pur" data-go="title" aria-label="Voltar">‹</button><h2>🏆 Ranqueada</h2></div><div class="wrap" id="rkbody" style="max-width:640px;display:flex;flex-direction:column;gap:14px"></div><div style="height:40px;flex:none"></div>`;
  const ref = $('s-rank'); ref.parentNode.insertBefore(sec, ref);
  // botão no menu
  const play = document.querySelector('#s-title .menu .play');
  if (play) play.insertAdjacentHTML('afterend', '<button class="btn rkb" data-go="ranked">🏆 Ranqueada</button>');
  // Recordes vai para o fim, ao lado de Conquistas
  const rec = document.querySelector('#s-title .menu .rankb'), xm = document.querySelector('#s-title .menu .xmasb');
  if (rec && xm) xm.parentNode.insertBefore(rec, xm);
})();
