// BANANA SURVIVORS — balanceamento das aparições dos lançamentos + tela com raridades
'use strict';
const W_RARITY = {
  comum: { name: 'Comum', col: '#7dff4a', w: 10, ord: 0 },
  rara: { name: 'Raro', col: '#4fb3ff', w: 6, ord: 1 },
  epica: { name: 'Épico', col: '#c26bff', w: 3.5, ord: 2 },
  lendaria: { name: 'Lendário', col: '#ffb020', w: 1.6, ord: 3 },
};

// peso de um lançamento novo: raridade + sorte + rodízio
function wnewWeight(d) {
  const R = W_RARITY[d.rarity] || W_RARITY.comum, luck = G.S.luck;
  let w = R.w * (R.ord > 0 ? 1 + (luck - 1) * 0.8 * R.ord : 1);
  const seen = G.offerSeen || {}, last = G.offerLast || {};
  if (seen[d.id]) { const since = G.level - (last[d.id] || 0); w *= Math.min(1, 0.3 + since / 12); } // apareceu há pouco → espera a vez
  return w * offerPenalty(d.id);
}
// ---------- Surpresas: coisas novas que só dá pra pegar 1 vez por partida ----------
// aparecem quando os espaços de lançamentos/power-ups enchem, pra sempre ter novidade
const SURPRISES = [
  { id: 'fruta', name: 'Fruta Dourada', icon: 'muscle', col: '#ffb020', desc: '+12% de dano em tudo.', buf: { might: 0.12 } },
  { id: 'relogio', name: 'Relógio Turbo', icon: 'hourglass', col: '#4fd2ff', desc: '-8% de recarga em tudo.', buf: { cd: 0.08 } },
  { id: 'lupa', name: 'Lupa Gigante', icon: 'scope', col: '#7dff4a', desc: '+15% de área.', buf: { area: 0.15 } },
  { id: 'foguete', name: 'Tênis Foguete', icon: 'rocket', col: '#ff5a3a', desc: '+12% de velocidade.', buf: { speed: 0.12 } },
  { id: 'coracao', name: 'Coração de Ouro', icon: 'heart', col: '#ff4f7a', desc: '+30 de vida máxima e cura tudo.', buf: { maxhp: 30 }, fn: () => { G.p.hp = G.S.maxhp; } },
  { id: 'trevo4', name: 'Trevo de 4 Folhas', icon: 'clover', col: '#3ddc84', desc: '+25% de sorte.', buf: { luck: 0.25 } },
  { id: 'imaxl', name: 'Ímã Supremo', icon: 'magnet', col: '#ff3b6b', desc: 'Puxa todo o XP da tela e +40% de ímã.', buf: { magnet: 0.4 }, fn: () => { for (const k of G.pickups) if (k.type === 'xp') k.mag = true; } },
  { id: 'bombao', name: 'Bombão da Feira', icon: 'bigbang', col: '#ff7a2a', desc: 'Explode a tela inteira agora!', fn: () => { const p = G.p; for (const e of G.enemies.slice()) if (Math.hypot(e.x - p.x, e.y - p.y) < 900) damageEnemy(e, 120 * G.S.might * (1 + G.level / 10), { silent: true }); G.fx.push({ type: 'flash', t: 0.6, T: 0.6, col: '#ffcf6b' }); } },
  { id: 'gelo', name: 'Picolé do Tempo', icon: 'popsicle', col: '#bfe9ff', desc: 'Congela todos os inimigos por 6s.', fn: () => { G.freezeAll = 6; } },
  { id: 'moedas', name: 'Chuva de Moedas', icon: 'goldrain', col: '#ffd21f', desc: '+80 moedas.', fn: () => { G.coins += 80; } },
  { id: 'escudo', name: 'Casca Blindada', icon: 'shield', col: '#9ad7ff', desc: '+2 de armadura e um escudo.', buf: { armor: 2 }, fn: () => { G.p.shield = true; } },
  { id: 'oculos', name: 'Óculos Laser', icon: 'glasses', col: '#c26bff', desc: '+10% de chance de crítico.', buf: { crit: 0.1 } },
  { id: 'livrao', name: 'Livro Mágico', icon: 'book', col: '#a0522d', desc: '+20% de duração dos efeitos.', buf: { dur: 0.2 } },
  { id: 'cha', name: 'Chá de Banana', icon: 'pill', col: '#7dff4a', desc: '+1 de vida regenerada por segundo.', buf: { regen: 1 } },
  { id: 'coroinha', name: 'Coroinha de XP', icon: 'crown', col: '#ffd21f', desc: '+15% de experiência.', buf: { growth: 0.15 } },
  { id: 'vampiro', name: 'Dentinho de Vampiro', icon: 'ghost', col: '#b0004a', desc: 'Recupera 2% do dano causado.', buf: { lifesteal: 0.02 } },
  { id: 'arcoiris', name: 'Arco-íris da Sorte', icon: 'rainbow', col: '#ff6bff', desc: '+1 projétil em todos os lançamentos!', buf: { amount: 1 }, rare: 1 },
  { id: 'bolo', name: 'Bolo de Festa', icon: 'cake', col: '#ff9ad5', desc: 'Cura 60% da vida e +10 de vida máxima.', buf: { maxhp: 10 }, fn: () => { healPlayer(G.S.maxhp * 0.6); } },
];
const SUR_BY_ID = Object.fromEntries(SURPRISES.map(x => [x.id, x]));
(function () {
  const orig = computeStats;
  computeStats = function () {
    orig();
    if (!G || !G.sTaken) return;
    const S = G.S;
    for (const id in G.sTaken) {
      const b = SUR_BY_ID[id] && SUR_BY_ID[id].buf; if (!b) continue;
      if (b.might) S.might *= 1 + b.might; if (b.cd) S.cd = Math.max(0.25, S.cd * (1 - b.cd)); if (b.area) S.area += b.area;
      if (b.speed) S.speed *= 1 + b.speed; if (b.maxhp) S.maxhp += b.maxhp; if (b.luck) S.luck += b.luck;
      if (b.magnet) S.magnet *= 1 + b.magnet; if (b.armor) S.armor += b.armor; if (b.crit) S.crit += b.crit;
      if (b.dur) S.dur += b.dur; if (b.regen) S.regen += b.regen; if (b.growth) S.growth += b.growth;
      if (b.lifesteal) S.lifesteal += b.lifesteal; if (b.amount) S.amount += b.amount;
    }
  };
  const oApply = applyChoice;
  applyChoice = function (c) {
    if (c.kind !== 'surp') return oApply(c);
    G.sTaken = G.sTaken || {}; G.sTaken[c.s.id] = 1;
    computeStats(); if (c.s.fn) c.s.fn(); UI.hudWeapons();
  };
})();
const W_MAX = 8, P_MAX = 8; // espaços de lançamentos e de power-ups por partida
// quantas vezes / quando cada coisa foi oferecida (lançamentos e power-ups)
function offerPenalty(key) {
  const seen = (G.offerSeen || {})[key] || 0, last = (G.offerLast || {})[key];
  let m = 1 / (1 + 1.2 * seen);                       // já ofereceu e não pegou → bem mais raro
  if (last != null && G.level - last <= 2) m *= 0.08; // apareceu agora há pouco → quase nunca repete
  return m;
}
function pickW(arr) {
  const tot = arr.reduce((s, o) => s + o.w, 0); let r = Math.random() * tot, i = 0;
  for (; i < arr.length; i++) { r -= arr[i].w; if (r <= 0) break; }
  return arr.splice(Math.min(i, arr.length - 1), 1)[0];
}
buildChoices = function (n) {
  const top = [], ups = [], wn = [], pn = [];
  for (const f of fusionReady()) top.push({ kind: 'fusion', f, w: 1 });
  for (const w of evoReady()) top.push({ kind: 'evo', wp: w, w: 1 });
  for (const w of G.weapons) if (!w.evolved && !w.fused && w.lvl < (w.def.maxLv || 8)) ups.push({ kind: 'wlvl', wp: w, w: 10 * offerPenalty('u:' + w.id) ** 0.4 });
  if (G.weapons.length < W_MAX) for (const d of WEAPONS) if (save.weapons[d.id] && !G.weapons.find(w => w.id === d.id) && !G.weapons.some(w => w.fused && FUSIONS.find(f => f.id === w.id && (f.a === d.id || f.b === d.id)))) wn.push({ kind: 'wnew', d, w: wnewWeight(d) });
  const pc = Object.keys(G.passives).length;
  for (const p of PASSIVES) {
    if (p.xmas && !xOwn('p_' + p.id)) continue;
    const l = G.passives[p.id] || 0;
    if (l > 0 && l < p.max) ups.push({ kind: 'plvl', p, w: 8 * offerPenalty('u:' + p.id) ** 0.4 });
    else if (!l && pc < P_MAX) pn.push({ kind: 'pnew', p, w: (4 + (G.S.luck - 1) * 4) * offerPenalty('p:' + p.id) });
  }
  // grupo de lançamentos novos ~60% e power-ups novos ~40% das novidades
  const norm = (arr, t) => { const s = arr.reduce((a, o) => a + o.w, 0) || 1; for (const o of arr) o.w = o.w / s * t; };
  norm(wn, 0.6); norm(pn, 0.4);
  const news = wn.concat(pn), out = [];
  // surpresas: viram novidade principal quando acaba o que é novo; senão aparecem às vezes
  const sn = SURPRISES.filter(x => !(G.sTaken && G.sTaken[x.id])).map(x => ({ kind: 'surp', s: x, w: (x.rare ? 0.4 : 1) * offerPenalty('s:' + x.id) }));
  norm(sn, news.length >= 2 ? 0.12 : 1); news.push(...sn);
  // 1) evolução/fusão pronta: sempre aparece (no máx. 1, pra sobrar espaço pras novidades)
  if (top.length) out.push(top.splice(Math.random() * top.length | 0, 1)[0]);
  // 2) GARANTIDO: 2 coisas novas a cada subida de nível (1 se só couber/existir 1)
  const nNew = n <= 1 ? 0 : Math.min(n >= 3 ? 2 : 1, news.length, n - out.length);
  for (let i = 0; i < nNew; i++) out.push(pickW(news));
  // 3) o resto: melhorias do que você já tem (e, se acabarem, mais novidades)
  const rest = top.concat(ups);
  if (n <= 1) rest.push(...news.map(o => (o.w *= 20, o))); // baú: sorteio normal
  while (out.length < n && (rest.length || news.length)) out.push(rest.length ? pickW(rest) : pickW(news));
  if (!out.length) { out.push({ kind: 'heal' }, { kind: 'gold' }); }
  G.offerSeen = G.offerSeen || {}; G.offerLast = G.offerLast || {};
  if (n > 1) for (const o of out) {
    const k = o.kind === 'surp' ? 's:' + o.s.id : o.kind === 'wnew' ? o.d.id : o.kind === 'pnew' ? 'p:' + o.p.id : o.kind === 'wlvl' ? 'u:' + o.wp.id : o.kind === 'plvl' ? 'u:' + o.p.id : null;
    if (!k) continue; G.offerSeen[k] = (G.offerSeen[k] || 0) + 1; G.offerLast[k] = G.level;
  }
  // embaralha pra novidade não ficar sempre no mesmo lugar
  for (let i = out.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [out[i], out[j]] = [out[j], out[i]]; }
  return out;
};
(function () {
  const oInfo = choiceInfo;
  choiceInfo = function (c) {
    const r = oInfo(c);
    if (c.kind === 'surp') return { txt: c.s.name, icon: c.s.icon, col: c.s.col, tag: 'NOVO · SURPRESA', desc: c.s.desc, gold: !!c.s.rare };
    if (c.kind === 'wnew' && r) { const R = W_RARITY[c.d.rarity] || W_RARITY.comum; r.tag = 'NOVO · ' + R.name.toUpperCase(); r.gold = c.d.rarity === 'lendaria'; }
    return r;
  };
  // ---------- tela de Lançamentos ----------
  UI.wFilter = 'todos';
  UI.renderWeapons = function () {
    const sel = this.selWeapon || 'casca', f = this.wFilter;
    const list = WEAPONS.filter(w => f === 'todos' || (f === 'meus' ? save.weapons[w.id] : w.rarity === f));
    const own = WEAPONS.filter(w => save.weapons[w.id]).length;
    const tabs = [['todos', 'Todos'], ['meus', 'Meus'], ['comum', 'Comuns'], ['rara', 'Raros'], ['epica', 'Épicos'], ['lendaria', 'Lendários']]
      .map(([k, t]) => `<button class="chip ${f === k ? 'on' : ''}" data-wf="${k}" ${W_RARITY[k] ? `style="--rc:${W_RARITY[k].col}"` : ''}>${t}</button>`).join('');
    $('wgrid').innerHTML = `<div class="wtabs"><div class="wcount">${own} de ${WEAPONS.length} lançamentos</div>${tabs}</div>`
      + list.map(w => { const o = save.weapons[w.id], R = W_RARITY[w.rarity] || W_RARITY.comum; return `<button class="card ${o ? '' : 'lock'} ${w.id === sel ? 'sel' : ''}" data-wp="${w.id}" style="border-color:${R.col}"><img src="${iconURL(w.icon, w.color, 80)}" alt=""><div class="nm">${esc(w.name.replace('Banana ', ''))}</div>${o ? '' : `<span class="lockic">${w.xmas ? '🎄 Natal' : fmtN(w.cost || 0)}</span>`}</button>`; }).join('')
      + (f === 'todos' ? FUSIONS.map(fu => { const seen = save.evoSeen[fu.id]; return `<button class="card ${seen ? '' : 'lock'}" data-fu="${fu.id}" style="border-color:#ff6bff"><img src="${iconURL(fu.icon, fu.color, 80)}" alt=""><div class="nm">${seen ? esc(fu.name) : 'Fusão ???'}</div></button>`; }).join('') : '');
    this.weaponDetail(W_BY_ID[sel] ? sel : 'casca');
  };
  const oDet = UI.weaponDetail;
  UI.weaponDetail = function (id) {
    oDet.call(this, id);
    const w = W_BY_ID[id], R = W_RARITY[w.rarity] || W_RARITY.comum, h = $('wdetail').querySelector('h3');
    if (h) h.insertAdjacentHTML('beforebegin', `<span class="tag" style="background:${R.col};color:#1a0a2a">${R.name}</span>`);
    const t = $('wdetail').querySelector('.tag[style*="background:' + w.color + '"]'); if (t && !t.textContent.trim()) t.textContent = 'Ataque';
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-wf]'); if (b) { e.stopPropagation(); UI.wFilter = b.dataset.wf; Audio.play('click'); UI.renderWeapons(); } }, true);
})();
