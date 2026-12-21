// BANANA SURVIVORS — TOKENS 💠 e evoluções de TODAS as outras bananas
// Toda partida (Mapas, Temporada 2, Festivo de Natal) dá estrelas ⭐ e qualidade 🥉🥈🥇💎.
// Com estrela e qualidade, a Caixa Final libera 300 tokens × combo (×1 a ×7). 500 tokens = 1 evolução.
'use strict';
const TOKEN_BASE = 300, TOKEN_EVO = 500;
const TK_QUAL = [
  { n: 'Bronze', c: '#e09a5a', i: '🥉' }, { n: 'Prata', c: '#d8e0ec', i: '🥈' },
  { n: 'Ouro', c: '#ffd21f', i: '🥇' }, { n: 'Diamante', c: '#7fe8ff', i: '💎' },
];
const TK_COMBO_W = [30, 25, 18, 12, 8, 5, 2]; // chance base de ×1 … ×7
// evento de Natal: tokens só até 07/01 (inclusive), no máximo 3 caixas por dia
const TK_END = new Date(2027, 0, 8, 0, 0, 0).getTime(), TK_DAY_MAX = 3;
function tkNow() { return Tok.now ? Tok.now() : Date.now(); }
function tkEvent() { return tkNow() < TK_END; }
function tkToday() { const d = new Date(tkNow()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function tkUsed() { const t = save.tkDay; return t && t.d === tkToday() ? t.n : 0; }
function tkLeft() { return Math.max(0, TK_DAY_MAX - tkUsed()); }

// ---------- elementos e poderes das evoluções ----------
const TK_EL = {
  fogo: { adj: 'Flamejante', col: '#ff6a1a' }, gelo: { adj: 'Congelante', col: '#7fd8ff' }, raio: { adj: 'Elétrica', col: '#fff15a' },
  sombra: { adj: 'Sombria', col: '#9a6bff' }, luz: { adj: 'Radiante', col: '#fff3a0' }, agua: { adj: 'das Marés', col: '#3ab0ff' },
  terra: { adj: 'Sísmica', col: '#c8a03a' }, estelar: { adj: 'Estelar', col: '#8a9aff' }, natal: { adj: 'Natalina', col: '#ff3a4a' },
  ouro: { adj: 'Dourada', col: '#ffc21a' }, vento: { adj: 'dos Ventos', col: '#7dff9a' }, vida: { adj: 'Vital', col: '#7dff4a' },
};
const TK_POW = {
  rajada: { n: 'Rajada', d: 'A cada 3s acerta os 3 inimigos mais perto.' },
  explosao: { n: 'Explosão', d: 'A cada 10s explode em volta de você com muito dano.' },
  chuva: { n: 'Chuva', d: 'A cada 8s caem 7 golpes do céu nos inimigos da tela.' },
  onda: { n: 'Onda', d: 'A cada 12s uma onda gigante empurra e machuca todos ao redor.' },
  prisao: { n: 'Prisão', d: 'A cada 22s prende todos os inimigos da tela por 2,5s e causa dano.' },
  aura: { n: 'Aura', d: 'A cada 12s cura 12% da vida e ganha um escudo.' },
  orbita: { n: 'Órbita', d: 'Duas esferas giram em volta de você machucando quem chegar perto.' },
  lanca: { n: 'Lança', d: 'A cada 9s acerta o inimigo mais forte (ou o chefão) com dano gigante.' },
  guarda: { n: 'Guarda', d: 'Uma mini-banana guarda luta ao seu lado a partida inteira.' },
  tesouro: { n: 'Fortuna', d: '+25% de moedas e a cada 45s aparece um baú perto de você.' },
};
const TK_CHARS = {
  congelada: ['gelo', 'rajada', 'prisao', 'chuva'], vulcanica: ['fogo', 'explosao', 'chuva', 'onda'],
  sombria: ['sombra', 'rajada', 'orbita', 'lanca'], vampira: ['sombra', 'aura', 'rajada', 'orbita'],
  dourada: ['ouro', 'tesouro', 'chuva', 'lanca'], espacial: ['estelar', 'lanca', 'orbita', 'chuva'],
  samurai: ['vento', 'rajada', 'onda', 'lanca'], bombeira: ['agua', 'onda', 'aura', 'prisao'],
  arqueira: ['vento', 'rajada', 'chuva', 'lanca'], fantasma: ['sombra', 'orbita', 'prisao', 'rajada'],
  futebolista: ['terra', 'rajada', 'explosao', 'onda'], cientista: ['vida', 'explosao', 'aura', 'guarda'],
  dragao: ['fogo', 'explosao', 'orbita', 'chuva'], eletrica: ['raio', 'rajada', 'lanca', 'prisao'],
  lendaria: ['luz', 'aura', 'chuva', 'lanca'],
  xmas_noel: ['natal', 'tesouro', 'chuva', 'guarda'], xmas_rena: ['natal', 'onda', 'rajada', 'prisao'],
  xmas_duende: ['natal', 'guarda', 'rajada', 'explosao'], xmas_boneco: ['gelo', 'prisao', 'onda', 'chuva'],
  xmas_quebranozes: ['natal', 'rajada', 'guarda', 'onda'], xmas_estrela: ['luz', 'aura', 'lanca', 'chuva'],
  m_fenix: ['fogo', 'aura', 'explosao', 'chuva'], m_kraken: ['agua', 'orbita', 'onda', 'prisao'],
  m_farao: ['ouro', 'tesouro', 'guarda', 'lanca'], m_unicornio: ['luz', 'aura', 'rajada', 'chuva'],
  m_tita: ['terra', 'onda', 'explosao', 'lanca'], m_ceifadora: ['sombra', 'orbita', 'rajada', 'prisao'],
  m_arcanjo: ['luz', 'guarda', 'lanca', 'chuva'], m_trovao: ['raio', 'chuva', 'rajada', 'prisao'],
  m_cristal: ['gelo', 'orbita', 'lanca', 'prisao'], m_lunar: ['estelar', 'prisao', 'orbita', 'chuva'],
  m_galactica: ['estelar', 'explosao', 'lanca', 'chuva'],
};
const TK_STAGE = ['Despertar', 'Ascensão', 'Forma Suprema'];
for (const id in TK_CHARS) {
  const ch = CH_BY_ID[id]; if (!ch || EVOS[id]) continue;
  const [el, ...pows] = TK_CHARS[id], E = TK_EL[el], short = ch.name.replace('Banana ', '');
  EVOS[id] = {
    token: true, el, pows, col: E.col, bodies: [ch.body, ch.body, ch.body],
    stages: pows.map((p, i) => ({ name: `${short} · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} ${E.adj}`, desc: TK_POW[p].d })),
  };
}
function tkHas(pw) { const E = G && G.evo && EVOS[G.evo.id]; return !!(E && E.token && E.pows.slice(0, G.evo.lv).includes(pw)); }

// ---------- poderes em jogo ----------
(function () {
  const oTick = evoTick;
  evoTick = function (dt) {
    const E = G.evo, D = EVOS[E.id]; if (!D || !D.token) return oTick(dt);
    const p = G.p, S = G.S, B = 25 * S.might * (1 + G.level * 0.06), col = D.col;
    for (const pw of D.pows.slice(0, E.lv)) switch (pw) {
      case 'rajada':
        if (evoEvery('raj', 3, dt)) { const near = enemiesOnScreen().filter(e => !e.dead).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 3); for (const e of near) { damageEnemy(e, B * 1.6, { col }); G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6.28, r: 34, t: 0.25, T: 0.25, col }); } }
        break;
      case 'explosao': if (evoEvery('exp', 10, dt)) explosion(p.x, p.y - 10, 180, B * 2.2, col); break;
      case 'chuva':
        if (evoEvery('chu', 8, dt)) for (let i = 0; i < 7; i++) later(i * 0.09, () => { const e = randomEnemyOnScreen(); if (e) explosion(e.x, e.y, 75, B * 2.3, col, { meteor: true }); });
        break;
      case 'onda':
        if (evoEvery('ond', 12, dt)) { G.zones.push({ type: 'ring', x: p.x, y: p.y, r: 20, R: 420, cur: 20, t: 0.7, T: 0.7, dmg: B * 2, col, hit: new Set(), knock: 260 }); G.shake = 8; Audio.play('boom'); }
        break;
      case 'prisao':
        if (evoEvery('pri', 22, dt)) { G.freezeAll = 2.5; for (const e of enemiesOnScreen()) damageEnemy(e, B * 2, { col, silent: true }); G.fx.push({ type: 'flash', t: 0.3, T: 0.3, col }); Audio.play('zap'); }
        break;
      case 'aura':
        if (evoEvery('aur', 12, dt)) { healPlayer(S.maxhp * 0.12); p.shield = true; G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 120, t: 0.5, T: 0.5, col }); }
        break;
      case 'orbita':
        E.orbA = (E.orbA || 0) + dt * 4;
        if (evoEvery('orb', 0.2, dt)) for (let k = 0; k < 2; k++) { const a = E.orbA + k * Math.PI; areaDamage(p.x + Math.cos(a) * 85, p.y - 20 + Math.sin(a) * 85, 32, B * 0.45, { col, knock: 60 }); }
        break;
      case 'lanca':
        if (evoEvery('lan', 9, dt)) { const e = G.boss && !G.boss.dead ? G.boss : strongestOnScreen(); if (e) { G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 55, t: 0.5, T: 0.5, col }); areaDamage(e.x, e.y, 85, B * 9, { col }); G.shake = 8; Audio.play('zap'); } }
        break;
      case 'tesouro':
        if (evoEvery('tes', 45, dt)) { const a = Math.random() * 6.28; dropPick(p.x + Math.cos(a) * 160, p.y + Math.sin(a) * 160, 'chest'); UI.banner('FORTUNA!', 'Um baú apareceu perto de você', col); }
        break;
    }
  };
  const oCS = computeStats;
  computeStats = function () { oCS(); if (tkHas('tesouro')) G.S.greed += 0.25; };
  const oStart = startRun;
  startRun = function (charId, ...a) {
    oStart(charId, ...a);
    if (tkHas('guarda') && G.weapons[0]) { const w = G.weapons[0], st = wstats(w); G.clones.push({ x: G.p.x, y: G.p.y, t: 1e9, cd: 0, st, w, ang: 0, guard: true }); }
    if (tkHas('tesouro')) computeStats();
  };
  const oDraw = drawPlayer;
  drawPlayer = function () {
    oDraw();
    if (!tkHas('orbita')) return;
    const p = G.p, a0 = G.evo.orbA || 0, col = EVOS[G.evo.id].col;
    for (let k = 0; k < 2; k++) {
      const a = a0 + k * Math.PI, bx = p.x + Math.cos(a) * 85, by = p.y - 20 + Math.sin(a) * 85;
      ctx.save(); ctx.globalAlpha = 0.35; circ(ctx, bx, by, 26); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
      circ(ctx, bx, by, 13); fs(ctx, col, 3); circ(ctx, bx - 4, by - 4, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
    }
  };
})();

// ---------- compra com tokens ----------
const Tok = {
  get() { return save.tokens || 0; },
  add(n) { save.tokens = this.get() + n; save.tokensTotal = (save.tokensTotal || 0) + n; writeSave(); UI.coins(); },
};
(function () {
  const oBuy = Evo.buy;
  Evo.buy = function (id) {
    const D = EVOS[id]; if (!D || !D.token) return oBuy.call(this, id);
    const lv = evoLvl(id); if (lv >= 3 || !save.chars[id]) return;
    if (!tkEvent()) { UI.toast('Evento encerrado', 'Os tokens eram só do evento de Natal e Ano Novo (até 07/01).'); return; }
    if (Tok.get() < TOKEN_EVO) { UI.toast('Tokens insuficientes', 'Faltam ' + fmtN(TOKEN_EVO - Tok.get()) + ' 💠. Jogue partidas para ganhar mais!'); return; }
    save.tokens -= TOKEN_EVO; save.evo = save.evo || {}; save.evo[id] = lv + 1; writeSave();
    delete PORTRAIT[id]; Audio.play('evolve'); UI.coins();
    const st = D.stages[lv];
    msgBox('✨ EVOLUIU!', `<img src="${charPortrait(id)}" style="width:150px" alt=""><p><b>${esc(st.name)}</b></p><p>Novo poder — <b>${esc(st.power)}:</b> ${esc(st.desc)}</p>`, [['Demais!', 'grn']]);
    UI.renderChars();
  };
  const oBox = Evo.box;
  Evo.box = function (id) {
    const D = EVOS[id]; if (!D || !D.token) return oBox.call(this, id);
    const lv = evoLvl(id), own = save.chars[id], t = Tok.get();
    if (!tkEvent()) {
      if (!lv) return '';
      const got = D.stages.slice(0, lv).map((s, i) => `<div class="evor done"><div><b>${'★'.repeat(i + 1)} ${esc(s.name)}</b><br><small><b>${esc(s.power)}:</b> ${esc(s.desc)}</small></div><b style="font-size:22px;flex:none">✅</b></div>`).join('');
      return `<div class="box evobox" style="border-color:${D.col}"><b>✨ Evoluções (${lv}/3)</b> <small class="muted">🎄 conquistadas no evento de Natal e Ano Novo</small>${got}</div>`;
    }
    const rows = D.stages.map((s, i) => {
      const done = lv > i, next = lv === i;
      const btn = done ? '<b style="font-size:22px;flex:none" title="Liberada">✅</b>' : next && own ? `<button class="btn sm grn" data-evo="${id}" ${t < TOKEN_EVO ? 'disabled' : ''}>Evoluir · 💠 ${TOKEN_EVO}</button>` : `<span class="muted">🔒 💠 ${TOKEN_EVO}</span>`;
      return `<div class="evor ${done ? 'done' : ''}"><div><b>${'★'.repeat(i + 1)} ${esc(s.name)}</b><br><small><b>${esc(s.power)}:</b> ${esc(s.desc)}</small></div>${btn}</div>`;
    }).join('');
    return `<div class="box evobox" style="border-color:${D.col}"><b>✨ Evoluções (${lv}/3)</b> <small class="muted">com tokens · você tem 💠 ${fmtN(t)}</small><div class="tkev">🎄 Só no evento de Natal, até 30/12! Depois, as evoluções ficam só com quem pegou.</div>${rows}${own ? '' : '<small class="muted">Libere a banana primeiro para poder evoluir.</small>'}</div>`;
  };
  // contador de tokens no canto
  const corner = $('corner');
  if (corner) corner.insertAdjacentHTML('afterbegin', '<div class="coins tkpill" title="Tokens: use para evoluir as bananas"><b>💠</b><span id="tokv">0</span></div>');
  const oCoins = UI.coins;
  UI.coins = function () { oCoins.call(this); const t = $('tokv'); if (t) { t.textContent = fmtN(Tok.get()); t.parentNode.style.display = tkEvent() ? '' : 'none'; } };
  UI.coins();
  // admin
  if (typeof Admin !== 'undefined' && Admin.grantAll) {
    const oG = Admin.grantAll;
    Admin.grantAll = function () { const r = oG.apply(this, arguments); save.tokens = Math.max(Tok.get(), 99999); writeSave(); UI.coins(); return r; };
  }
})();

// ---------- CAIXA FINAL ----------
const TkBox = {
  queue: [],
  // stars 0–3 e quality 0–3 (Bronze…Diamante)
  offer(mode, stars, quality) {
    if (!tkEvent()) return; // evento acabou: não existem mais tokens
    stars = Math.max(0, Math.min(3, stars | 0)); quality = Math.max(0, Math.min(3, quality | 0));
    let idx = 0;
    if (stars > 0) {
      if (!tkLeft()) { setTimeout(() => UI.toast('🎁 Caixas de hoje acabaram', 'Você já pegou as 3 caixas de hoje. Volte amanhã!'), 1300); return; }
      save.tkDay = { d: tkToday(), n: tkUsed() + 1 }; idx = save.tkDay.n; writeSave();
    }
    this.queue.push({ mode, stars, quality, idx }); if (!this.cur) setTimeout(() => this.next(), 1300);
  },
  next() {
    const o = this.queue.shift(); this.cur = o || null; if (!o) return;
    const el = $('tkbox'), Q = TK_QUAL[o.quality];
    const starsH = [0, 1, 2].map(i => `<span class="tks ${i < o.stars ? 'on' : ''}">★</span>`).join('');
    const cells = [1, 2, 3, 4, 5, 6, 7].map(k => `<div class="tkc" data-k="${k}">×${k}</div>`).join('');
    const ok = o.stars > 0;
    el.innerHTML = `<div class="tkin">
      <h2>🎁 CAIXA FINAL</h2><div class="muted">${esc(o.mode)}</div>${o.idx ? `<div class="tkday">Caixa ${o.idx} de ${TK_DAY_MAX} de hoje · 🎆 evento até 07/01</div>` : ''}
      <div class="tkrow"><div><small>Estrelas</small><div>${starsH}</div></div>
        <div><small>Qualidade</small><div class="tkq" style="color:${Q.c}">${Q.i} ${Q.n}</div></div></div>
      ${ok ? `<div class="tkbase">💠 ${TOKEN_BASE} tokens</div><div class="tkreel">${cells}</div>
        <p class="muted" style="margin:4px 0">Mais estrelas e qualidade = mais chance de combo alto!</p>
        <button class="btn grn" id="tkopen" style="font-size:24px;width:100%">🎁 Abrir a caixa!</button>`
      : `<p>Você precisa de pelo menos <b>1 estrela</b> para liberar os tokens.<br><span class="muted">Jogue um pouco mais na próxima partida!</span></p>
        <button class="btn pur" id="tkclose" style="width:100%">OK</button>`}
    </div>`;
    el.classList.add('on'); Audio.play('chest');
    if (ok) $('tkopen').onclick = () => this.spin(o); else $('tkclose').onclick = () => this.close();
  },
  roll(o) {
    const luck = o.stars + o.quality, w = TK_COMBO_W.map((b, i) => b * Math.pow(1 + 0.1 * luck, i));
    let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < 7; i++) { r -= w[i]; if (r <= 0) return i + 1; } return 7;
  },
  spin(o) {
    const k = this.roll(o), cells = [...document.querySelectorAll('#tkbox .tkc')], btn = $('tkopen');
    btn.disabled = true; btn.textContent = 'Girando...';
    const steps = 14 + (k - 1) + 7 * (Math.random() * 2 | 0); let i = 0;
    const tick = () => {
      cells.forEach(c => c.classList.remove('hi')); cells[i % 7].classList.add('hi'); Audio.play('click');
      if (i >= steps) return this.done(o, k, cells[i % 7]);
      i++; setTimeout(tick, 50 + Math.pow(i / steps, 3) * 330);
    };
    tick();
  },
  done(o, k, cell) {
    const n = TOKEN_BASE * k; Tok.add(n);
    cell.classList.add('win'); Audio.play(k >= 5 ? 'evolve' : 'win');
    const btn = $('tkopen'); btn.disabled = false; btn.textContent = `Pegar 💠 ${fmtN(n)}`;
    btn.insertAdjacentHTML('beforebegin', `<div class="tkres ${k >= 5 ? 'big' : ''}">COMBO ×${k}! <b>+${fmtN(n)} 💠</b></div>`);
    btn.onclick = () => this.close();
  },
  close() { $('tkbox').classList.remove('on'); this.cur = null; if (this.queue.length) setTimeout(() => this.next(), 300); },
};
(function () {
  const d = document.createElement('div'); d.id = 'tkbox'; document.body.appendChild(d);
  // ----- Mapas (Temporada 1) -----
  const oEnd = endRun;
  endRun = function (reason) {
    const g = G, already = g && g.result;
    const r = oEnd.apply(this, arguments);
    if (!g || already || g.tkDone || g.ranked) return r; g.tkDone = true;
    const won = reason === 'win' || reason === 'secret' || g.bossDead, frac = g.time / (g.bossAt || 600);
    const stars = won ? 3 : frac >= 0.5 ? 2 : frac >= 0.08 ? 1 : 0;
    let q = g.level >= 25 ? 3 : g.level >= 15 ? 2 : g.level >= 8 ? 1 : 0; if (won) q = Math.max(q, 2);
    TkBox.offer((g.ranked ? '🏆 Ranqueada · ' : '🗺️ Mapas · ') + (g.world ? g.world.name : ''), stars, q);
    return r;
  };
  // ----- Temporada 2 -----
  if (typeof S2 !== 'undefined') {
    const oLose = S2.lose, oWin = S2.win;
    S2.lose = function () {
      const g = this.g, was = g && g.over; const r = oLose.apply(this, arguments);
      if (g && !was) TkBox.offer('🌳 Temporada 2 · ' + g.W.name, g.wave >= 6 ? 2 : g.wave >= 2 ? 1 : 0, g.kills >= 250 ? 3 : g.kills >= 120 ? 2 : g.kills >= 40 ? 1 : 0);
      return r;
    };
    S2.win = function () {
      const g = this.g, was = g && g.over; const r = oWin.apply(this, arguments);
      if (g && !was) { const f = g.tree.hp / g.tree.max; TkBox.offer('🌳 Temporada 2 · ' + g.W.name, f >= 0.8 ? 3 : f >= 0.4 ? 2 : 1, Math.max(2, g.kills >= 250 ? 3 : 2)); }
      return r;
    };
  }
  // ----- Festivo de Natal -----
  if (typeof Fest !== 'undefined') {
    const oFin = Fest.finish;
    Fest.finish = function (res) {
      const F = this.F; const r = oFin.apply(this, arguments);
      if (F && !Fest.autoplay) {
        const mine = Math.max(0, F.vaults[0].hp / F.vaults[0].max);
        const stars = res === 'win' ? 3 : res === 'draw' ? 2 : F.t >= 45 ? 1 : 0;
        const q = res === 'lose' ? 0 : mine >= 0.9 ? 3 : mine >= 0.6 ? 2 : mine >= 0.3 ? 1 : 0;
        TkBox.offer('🎄 Festivo de Natal · ' + F.st.name, stars, q);
      }
      return r;
    };
  }
})();
