// BANANA SURVIVORS — 3 evoluções para as 5 primeiras bananas, cada uma com um poder especial
'use strict';
const EVO_COST = [2500, 6000, 15000];
const EVOS = {
  classica: { col: '#ffd21f', bodies: ['#ffe14a', '#ffe86a', '#fff2a8'], stages: [
    { name: 'Banana Madura', power: 'Casca Protetora', desc: 'A cada 15s ganha um escudo que bloqueia 1 golpe.' },
    { name: 'Banana Heroína', power: 'Explosão de Potássio', desc: 'A cada 10s explode em volta de você, causando muito dano.' },
    { name: 'Banana Suprema', power: 'Chuva Eterna', desc: 'A cada 8s caem 8 bananas nos inimigos, e o Supremo carrega 30% mais rápido.' },
  ] },
  ninja: { col: '#c06bff', bodies: ['#ffd83a', '#e8c0ff', '#6a4ab0'], stages: [
    { name: 'Ninja das Sombras', power: 'Shurikens', desc: 'A cada 2,5s acerta os 3 inimigos mais próximos.' },
    { name: 'Ninja Relâmpago', power: 'Lâminas Giratórias', desc: 'Duas lâminas giram em volta de você cortando quem chegar perto.' },
    { name: 'Grão-Mestre Ninja', power: 'Corte Relâmpago', desc: 'A cada 7s corta 10 inimigos da tela de uma vez, e +10% de esquiva.' },
  ] },
  rei: { col: '#ffb020', bodies: ['#ffd83a', '#ffc81a', '#ffb81a'], stages: [
    { name: 'Rei Dourado', power: 'Cofre Real', desc: '+30% de moedas e +10% de dano.' },
    { name: 'Imperador Banana', power: 'Guarda Real', desc: 'Duas mini-bananas guardas lutam ao seu lado a partida inteira.' },
    { name: 'Imperador Celestial', power: 'Decreto Eterno', desc: 'A cada 25s congela todos os inimigos da tela por 3s e causa dano.' },
  ] },
  pirata: { col: '#3ac8ff', bodies: ['#f7cf2c', '#c8e87a', '#9fe8d0'], stages: [
    { name: 'Capitã Pirata', power: 'Canhão de Bordo', desc: 'A cada 4s uma bala de canhão explode no inimigo mais próximo.' },
    { name: 'Almirante dos Mares', power: 'Baú Enterrado', desc: 'A cada 60s aparece um baú do tesouro perto de você.' },
    { name: 'Rainha dos Sete Mares', power: 'Tsunami', desc: 'A cada 12s uma onda gigante empurra e machuca todos ao redor.' },
  ] },
  robo: { col: '#ff3a3a', bodies: ['#e8d24a', '#d8dce8', '#b8c4dc'], stages: [
    { name: 'Robô 2.0', power: 'Bateria Extra', desc: '+2 de armadura e regenera 1 de vida por segundo.' },
    { name: 'Mega Robô', power: 'Mísseis Teleguiados', desc: 'A cada 4s lança 3 mísseis que explodem nos inimigos.' },
    { name: 'Robô Titã', power: 'Laser Orbital', desc: 'A cada 9s um laser do céu atinge o inimigo mais forte com dano gigante.' },
  ] },
};
function evoLvl(id) { return (EVOS[id] && save.evo && save.evo[id]) || 0; }
function evoName(id) { const l = evoLvl(id); return l ? EVOS[id].stages[l - 1].name : CH_BY_ID[id].name; }

// ---------- visual ----------
function makeEvoSprite(id, lv) {
  const E = EVOS[id], base = CH_BY_ID[id];
  const sp = makeBananaSprite(Object.assign({}, base, { body: E.bodies[lv - 1] }), 64);
  const src = sp.c, c = mkCanvas(src.width, src.height), x = c.getContext('2d'), W = c.width, s = sp.s, H = 64 * s;
  x.translate(W / 2, W / 2);
  // aura (maior a cada evolução)
  const R = H * (0.5 + lv * 0.1), g = x.createRadialGradient(0, 0, H * 0.15, 0, 0, R);
  g.addColorStop(0, rgba(E.col, 0.15 + lv * 0.12)); g.addColorStop(1, rgba(E.col, 0)); x.fillStyle = g; circ(x, 0, 0, R); x.fill();
  if (lv >= 2) { // espinhos de energia
    x.save(); x.globalAlpha = 0.55; const n = 10 + lv * 2;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; x.beginPath(); x.moveTo(Math.cos(a - 0.12) * H * 0.42, Math.sin(a - 0.12) * H * 0.42); x.lineTo(Math.cos(a) * H * (0.6 + (i % 2) * 0.12 + lv * 0.04), Math.sin(a) * H * (0.6 + (i % 2) * 0.12 + lv * 0.04)); x.lineTo(Math.cos(a + 0.12) * H * 0.42, Math.sin(a + 0.12) * H * 0.42); x.closePath(); x.fillStyle = i % 2 ? E.col : '#fff'; x.fill(); }
    x.restore();
  }
  x.drawImage(src, -W / 2, -W / 2);
  // emblema: estrelas da evolução
  for (let i = 0; i < lv; i++) { star(x, (i - (lv - 1) / 2) * 0.15 * H, 0.62 * H, 0.07 * H, 0.03 * H, 5); fs(x, '#ffd21f', 0.02 * H); }
  if (lv >= 3) { // auréola
    x.save(); x.translate(0, -0.66 * H); x.scale(1, 0.3); circ(x, 0, 0, 0.2 * H); x.lineWidth = 0.08 * H; x.strokeStyle = OUT; x.stroke(); x.lineWidth = 0.045 * H; x.strokeStyle = '#fff6a0'; x.stroke(); x.restore();
    x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; star(x, Math.cos(a) * H * 0.55, Math.sin(a) * H * 0.5, 0.035 * H, 0.012 * H, 4); x.fill(); }
  }
  return { c, flash: flashOf(c), ox: sp.ox, oy: sp.oy, s };
}
(function () {
  const orig = charSprite;
  charSprite = function (id) {
    const lv = evoLvl(id); if (!lv) return orig(id);
    const k = id + '#evo' + lv; return SPRITES.ch[k] || (SPRITES.ch[k] = makeEvoSprite(id, lv));
  };
})();

// ---------- status ----------
(function () {
  const orig = computeStats;
  computeStats = function () {
    orig();
    const lv = G && G.char && evoLvl(G.char.id); if (!lv) return;
    const S = G.S, id = G.char.id, hpB = 15 * lv;
    S.might *= 1 + 0.08 * lv; S.maxhp += hpB;
    if (id === 'rei') { S.greed += 0.3; S.might *= 1.1; }
    if (id === 'robo') { S.armor += 2; S.regen += 1; }
    if (id === 'ninja' && lv >= 3) S.dodge += 0.1;
    if (id === 'classica' && lv >= 3) S.charge *= 1.3;
  };
  const oStart = startRun;
  startRun = function (charId, ...a) {
    oStart(charId, ...a);
    const lv = evoLvl(charId); G.evo = lv ? { lv, id: charId, t: {} } : null;
    if (lv) {
      G.p.hp = G.S.maxhp;
      UI.banner(EVOS[charId].stages[lv - 1].name.toUpperCase() + '!', 'Evolução ' + lv + ' · ' + EVOS[charId].stages.slice(0, lv).map(s => s.power).join(' + '), EVOS[charId].col);
      if (charId === 'rei' && lv >= 2 && G.weapons[0]) { const w = G.weapons[0], st = wstats(w); for (let i = 0; i < 2; i++) G.clones.push({ x: G.p.x, y: G.p.y, t: 1e9, cd: 0, st, w, ang: i * Math.PI, guard: true }); }
    }
  };
  const oUpd = update;
  update = function (dt) { oUpd(dt); if (G && G.evo && STATE === 'play') evoTick(dt); };
  const oDraw = drawPlayer;
  drawPlayer = function () { oDraw(); if (G && G.evo && G.evo.id === 'ninja' && G.evo.lv >= 2) drawBlades(); };
})();

function evoEvery(key, sec, dt) { const t = G.evo.t; t[key] = (t[key] == null ? sec * 0.5 : t[key]) - dt; if (t[key] <= 0) { t[key] = sec; return true; } return false; }
function strongestOnScreen() { let b = null; for (const e of enemiesOnScreen()) if (!b || e.hp > b.hp) b = e; return b; }
function evoTick(dt) {
  const E = G.evo, lv = E.lv, p = G.p, S = G.S, B = 25 * S.might * (1 + G.level * 0.06), col = EVOS[E.id].col;
  switch (E.id) {
    case 'classica':
      if (evoEvery('shield', 15, dt) && !p.shield) { p.shield = true; addText(p.x, p.y - 50, 'Casca Protetora!', col, 1); }
      if (lv >= 2 && evoEvery('boom', 10, dt)) explosion(p.x, p.y - 10, 180, B * 2.2, col);
      if (lv >= 3 && evoEvery('rain', 8, dt)) for (let i = 0; i < 8; i++) later(i * 0.08, () => { const e = randomEnemyOnScreen(); if (e) explosion(e.x, e.y, 75, B * 2.5, '#ffe14a', { meteor: true }); });
      break;
    case 'ninja':
      if (evoEvery('shur', 2.5, dt)) { const near = enemiesOnScreen().filter(e => !e.dead).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 3); for (const e of near) { damageEnemy(e, B * 1.6, { col }); G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6.28, r: 34, t: 0.25, T: 0.25, col: '#fff' }); } }
      if (lv >= 2) { E.bladeA = (E.bladeA || 0) + dt * 5; if (evoEvery('blade', 0.2, dt)) for (let k = 0; k < 2; k++) { const a = E.bladeA + k * Math.PI, bx = p.x + Math.cos(a) * 80, by = p.y - 20 + Math.sin(a) * 80; areaDamage(bx, by, 32, B * 0.45, { col, knock: 60 }); } }
      if (lv >= 3 && evoEvery('cut', 7, dt)) { const list = enemiesOnScreen().slice(0, 10); list.forEach((e, i) => later(i * 0.05, () => { if (e.dead) return; damageEnemy(e, B * 4, { col }); G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6.28, r: 50, t: 0.3, T: 0.3, col }); })); if (list.length) Audio.play('zap'); }
      break;
    case 'rei':
      if (lv >= 3 && evoEvery('decree', 25, dt)) { G.freezeAll = 3; for (const e of enemiesOnScreen()) damageEnemy(e, B * 3, { col, silent: true }); G.fx.push({ type: 'flash', t: 0.35, T: 0.35, col: '#fff3a0' }); UI.banner('DECRETO ETERNO!', 'Ninguém se mexe!', col); Audio.play('supreme'); }
      break;
    case 'pirata':
      if (evoEvery('cannon', 4, dt)) { const e = nearestEnemy(p.x, p.y, 520); if (e) explosion(e.x, e.y, 90, B * 2.4, '#ff7a1a'); }
      if (lv >= 2 && evoEvery('chest', 60, dt)) { const a = Math.random() * 6.28; dropPick(p.x + Math.cos(a) * 160, p.y + Math.sin(a) * 160, 'chest'); UI.banner('BAÚ ENTERRADO!', 'Um tesouro apareceu perto de você', col); }
      if (lv >= 3 && evoEvery('wave', 12, dt)) { G.zones.push({ type: 'ring', x: p.x, y: p.y, r: 20, R: 420, cur: 20, t: 0.7, T: 0.7, dmg: B * 2, col, hit: new Set(), knock: 260 }); G.shake = 8; Audio.play('boom'); }
      break;
    case 'robo':
      if (lv >= 2 && evoEvery('missile', 4, dt)) for (let i = 0; i < 3; i++) later(i * 0.15, () => { const e = randomEnemyOnScreen(); if (e) { G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 10, t: 0.2, T: 0.2, col: '#ff7a1a' }); explosion(e.x, e.y, 70, B * 1.8, '#ff7a1a'); } });
      if (lv >= 3 && evoEvery('laser', 9, dt)) { const e = G.boss && !G.boss.dead ? G.boss : strongestOnScreen(); if (e) { G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 60, t: 0.5, T: 0.5, col }); areaDamage(e.x, e.y, 90, B * 10, { col }); G.shake = 10; Audio.play('zap'); } }
      break;
  }
}
function drawBlades() {
  const p = G.p, a0 = G.evo.bladeA || 0;
  for (let k = 0; k < 2; k++) {
    const a = a0 + k * Math.PI, bx = p.x + Math.cos(a) * 80, by = p.y - 20 + Math.sin(a) * 80;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(a0 * 3); star(ctx, 0, 0, 20, 7, 4); fs(ctx, '#e8e8ff', 3); circ(ctx, 0, 0, 4); fs(ctx, '#c06bff', 0); ctx.restore();
  }
}

// ---------- compra ----------
const Evo = {
  buy(id) {
    const lv = evoLvl(id); if (lv >= 3 || !save.chars[id]) return;
    const cost = EVO_COST[lv]; if (save.coins < cost) { UI.toast('Moedas insuficientes', 'Faltam ' + fmtN(cost - save.coins) + ' moedas.'); return; }
    save.coins -= cost; save.evo = save.evo || {}; save.evo[id] = lv + 1; writeSave();
    delete PORTRAIT[id]; Audio.play('evolve'); UI.coins();
    const st = EVOS[id].stages[lv];
    msgBox('✨ EVOLUIU!', `<img src="${charPortrait(id)}" style="width:150px" alt=""><p><b>${esc(st.name)}</b></p><p>Novo poder — <b>${esc(st.power)}:</b> ${esc(st.desc)}</p>`, [['Demais!', 'grn']]);
    UI.renderChars();
  },
  box(id) {
    const E = EVOS[id]; if (!E) return '';
    const lv = evoLvl(id), own = save.chars[id];
    const rows = E.stages.map((s, i) => {
      const done = lv > i, next = lv === i;
      const btn = done ? '<b style="font-size:22px;flex:none" title="Liberada">✅</b>' : next && own ? `<button class="btn sm grn" data-evo="${id}" ${save.coins < EVO_COST[i] ? 'disabled' : ''}>Evoluir · ${fmtN(EVO_COST[i])}</button>` : `<span class="muted">🔒 ${fmtN(EVO_COST[i])}</span>`;
      return `<div class="evor ${done ? 'done' : ''}"><div><b>${'★'.repeat(i + 1)} ${esc(s.name)}</b><br><small><b>${esc(s.power)}:</b> ${esc(s.desc)}</small></div>${btn}</div>`;
    }).join('');
    return `<div class="box evobox" style="border-color:${E.col}"><b>✨ Evoluções (${lv}/3)</b> <small class="muted">os poderes se somam</small>${rows}</div>`;
  },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-evo]'); if (b) { e.stopPropagation(); Evo.buy(b.dataset.evo); } }, true);
(function () {
  const orig = UI.charDetail;
  UI.charDetail = function (id) {
    orig.call(this, id);
    if (!EVOS[id]) return;
    const d = $('chardetail'), lv = evoLvl(id);
    if (lv) { const h = d.querySelector('h3'); if (h) h.innerHTML = esc(EVOS[id].stages[lv - 1].name) + ` <small style="color:${EVOS[id].col}">${'★'.repeat(lv)}</small>`; }
    const sup = [...d.querySelectorAll('.box')].find(b => b.textContent.startsWith('Supremo'));
    if (sup) sup.insertAdjacentHTML('afterend', Evo.box(id));
  };
})();
