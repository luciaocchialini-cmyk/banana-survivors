// BANANA SURVIVORS — balanceamento das aparições dos lançamentos + tela com raridades
'use strict';
const W_RARITY = {
  comum: { name: 'Comum', col: '#7dff4a', w: 10, ord: 0 },
  rara: { name: 'Raro', col: '#4fb3ff', w: 6, ord: 1 },
  epica: { name: 'Épico', col: '#c26bff', w: 3.5, ord: 2 },
  lendaria: { name: 'Lendário', col: '#ffb020', w: 1.6, ord: 3 },
};
const WNEW_SHARE = 0.35; // ~35% das opções de nível são lançamentos novos

// peso de um lançamento novo: raridade + sorte + rodízio
function wnewWeight(d) {
  const R = W_RARITY[d.rarity] || W_RARITY.comum, luck = G.S.luck;
  let w = R.w * (R.ord > 0 ? 1 + (luck - 1) * 0.8 * R.ord : 1);
  const seen = G.offerSeen || {}, last = G.offerLast || {};
  w /= 1 + 0.6 * (seen[d.id] || 0); // ofereceu e não pegou → fica mais raro
  const since = G.level - (last[d.id] || 0); w *= Math.min(2.5, 1 + since / 8); // sumido há muito tempo → mais chance
  return w;
}
buildChoices = function (n) {
  const opts = [], news = [];
  for (const f of fusionReady()) opts.push({ kind: 'fusion', f, w: 1000 });
  for (const w of evoReady()) opts.push({ kind: 'evo', wp: w, w: 1000 });
  for (const w of G.weapons) if (!w.evolved && !w.fused && w.lvl < 8) opts.push({ kind: 'wlvl', wp: w, w: 10 });
  if (G.weapons.length < 6) for (const d of WEAPONS) if (save.weapons[d.id] && !G.weapons.find(w => w.id === d.id) && !G.weapons.some(w => w.fused && FUSIONS.find(f => f.id === w.id && (f.a === d.id || f.b === d.id)))) news.push({ kind: 'wnew', d, w: wnewWeight(d) });
  const pc = Object.keys(G.passives).length;
  for (const p of PASSIVES) { if (p.xmas && !xOwn('p_' + p.id)) continue; const l = G.passives[p.id] || 0; if (l > 0 && l < p.max) opts.push({ kind: 'plvl', p, w: 8 }); else if (!l && pc < 6) opts.push({ kind: 'pnew', p, w: 4 + (G.S.luck - 1) * 4 }); }
  // o grupo de lançamentos novos sempre vale ~35% do total, não importa quantos estejam liberados
  if (news.length) {
    const other = opts.filter(o => o.w < 1000).reduce((s, o) => s + o.w, 0) || 30;
    const target = other * WNEW_SHARE / (1 - WNEW_SHARE), tot = news.reduce((s, o) => s + o.w, 0);
    for (const o of news) { o.w = o.w / tot * target; opts.push(o); }
  }
  const out = [];
  while (out.length < n && opts.length) {
    const tot = opts.reduce((s, o) => s + o.w, 0); let r = Math.random() * tot, i = 0;
    for (; i < opts.length; i++) { r -= opts[i].w; if (r <= 0) break; }
    out.push(opts.splice(Math.min(i, opts.length - 1), 1)[0]);
  }
  if (!out.length) { out.push({ kind: 'heal' }, { kind: 'gold' }); }
  G.offerSeen = G.offerSeen || {}; G.offerLast = G.offerLast || {};
  for (const o of out) if (o.kind === 'wnew') { G.offerSeen[o.d.id] = (G.offerSeen[o.d.id] || 0) + 1; G.offerLast[o.d.id] = G.level; }
  return out;
};
(function () {
  const oInfo = choiceInfo;
  choiceInfo = function (c) {
    const r = oInfo(c);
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
