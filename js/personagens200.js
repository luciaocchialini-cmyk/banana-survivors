// BANANA SURVIVORS — 200 PERSONAGENS NOVOS: uma banana para cada um dos 200 lançamentos novos
// Cada personagem tem o mesmo visual do seu lançamento e já começa a partida com ele.
'use strict';
const P2_PRICE = { comum: 600, rara: 1500, epica: 3500, lendaria: 8000 };
const P2_GRP = {
  rc: { tag: '🍳', de: 'Cozinha do Pomar', sp: 'Comida Caseira', sup: 'Banquete Explosivo', adora: 'Cozinhar para os amigos e lamber a colher.' },
  pf: { tag: '👷', de: 'Cidade do Pomar', sp: 'Trabalho Duro', sup: 'Expediente Turbo', adora: 'Ajudar todo mundo e chegar cedo no trabalho.' },
  sp: { tag: '⚽', de: 'Estádio do Pomar', sp: 'Treino Pesado', sup: 'Jogada de Mestre', adora: 'Treinar, competir e comemorar com o time.' },
  ds: { tag: '📺', de: 'Estúdio de Desenhos', sp: 'Poder de Desenho', sup: 'Episódio Especial', adora: 'Aventuras malucas e finais felizes.' },
};
const P2_BY_ACC = {};
(function () {
  const M = { comum: 1, rara: 1.4, epica: 1.8, lendaria: 2.3 };
  const r2 = x => Math.round(x * 100) / 100;
  const FACES = ['happy', 'smug', 'crazy', 'happy', 'angry'];
  const list = L2.slice();
  list.forEach(([wid, wname, base, rarity, body, deco, fx, wdesc], i) => {
    const g = wid.slice(0, 2), G2 = P2_GRP[g], m = M[rarity], id = 'p2_' + wid, names = deco.split(',').map(t => t.split('=')[0]);
    let stats, spd;
    if (g === 'rc') { stats = { hp: Math.round(25 * m), regen: r2(0.4 * m) }; spd = `+${stats.hp} de vida e regenera ${stats.regen} de vida por segundo.`; }
    else if (g === 'pf') { stats = { cooldown: -r2(0.06 * m), greed: r2(0.12 * m) }; spd = `Lança ${Math.round(6 * m)}% mais rápido e +${Math.round(12 * m)}% de moedas.`; }
    else if (g === 'sp') { stats = { speed: r2(0.08 * m), might: r2(0.08 * m) }; spd = `+${Math.round(8 * m)}% de velocidade e +${Math.round(8 * m)}% de dano.`; }
    else { stats = { luck: r2(0.15 * m), might: r2(0.05 * m) }; if (m >= 1.8) stats.amount = 1; spd = `+${Math.round(15 * m)}% de sorte, +${Math.round(5 * m)}% de dano${stats.amount ? ' e +1 projétil' : ''}.`; }
    const n = Math.round(8 * m), col = body;
    const rec = g === 'rc' ? [['boom', n + 4, col], ['heal', r2(0.12 * m)]]
      : g === 'pf' ? [['slash', Math.min(5, 2 + Math.floor(m)), col], ['coins', n + 4]]
        : g === 'sp' ? [['rings', Math.min(6, 2 + Math.floor(m)), col], ['lance', 8 + n]]
          : [['beams', Math.min(6, 3 + Math.floor(m)), col, 4, 520], ['boom', n + 2, col]];
    if (rarity === 'lendaria') rec.push(['nuke', 2]);
    const sdesc = g === 'rc' ? `${n + 4} pratos explodem nos monstros e você recupera ${Math.round(12 * m)}% da vida.`
      : g === 'pf' ? `Golpes de trabalho cortam a tela e chovem ${n + 4} moedas.`
        : g === 'sp' ? `Ondas de energia empurram os monstros e um superchute acerta o mais forte.`
          : `Raios de desenho giram pela tela e ${n + 2} explosões coloridas acertam os monstros.`;
    let face = FACES[i % FACES.length];
    if (names.includes('sunglasses')) face = 'cool';
    if (names.includes('fangs')) face = 'fangs';
    if (names.includes('mecha')) face = 'robot';
    if (names.includes('sheet')) face = 'ghost';
    const name = wname.startsWith('Banana') ? wname : 'Banana ' + wname.replace(/^Banana /, '');
    const c = { id, name, rarity, body, acc: 'p2_' + wid, face, p2: g, desc: wdesc, stats, weapon: 'l2_' + wid,
      special: { name: G2.sp, desc: spd, fx: fx && fx.lifesteal ? { lifesteal: fx.lifesteal } : {} },
      supreme: { id: 'sup_' + id, name: G2.sup + (rarity === 'lendaria' ? ' Lendário' : ''), desc: sdesc + (rarity === 'lendaria' ? ' No fim, a tela inteira explode.' : '') },
      unlock: { coins: P2_PRICE[rarity] },
      attr: { forca: Math.round(100 + 30 * (m - 1) + (stats.might || 0) * 100), vida: Math.round(100 + 30 * (m - 1) + (stats.hp || 0) / 2), moedas: Math.round(100 + 30 * (m - 1) + ((stats.greed || 0) + (stats.luck || 0)) * 60) } };
    CHARACTERS.push(c); CH_BY_ID[id] = c; P2_BY_ACC[c.acc] = { deco: L2_BN['bn_' + wid].deco, face };
    NY_SUP[id] = rec; NY_BY[c.supreme.id] = id;
    BIOS[id] = { de: G2.de, txt: wdesc, amiga: 'p2_' + list[(i + 1) % list.length][0], rival: 'sombria', adora: G2.adora };
    // Arena: o tipo de ataque segue a mecânica do lançamento
    for (const arr of [AR_W_BOMB, AR_W_FAN, AR_W_MELEE, AR_W_BURST]) if (arr.includes(base)) arr.push('l2_' + wid);
  });
})();

// ================== ARTE: o mesmo desenho do lançamento, no corpo da personagem ==================
(function () {
  const { D, FACELESS, BODYPAINT } = L2_DECO;
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) {
    const b = P2_BY_ACC[acc]; if (!b) return oFront(ctx, H, acc, lw, body);
    const items = b.deco.filter(([n]) => !(n === 'sunglasses' && b.face === 'cool') && !['mash', 'chips', 'horiz', 'animeeyes'].includes(n));
    const paint = items.filter(([n]) => BODYPAINT.has(n));
    for (const [n, k] of paint) if (D[n]) D[n](ctx, H, lw, k);
    // o rosto volta por cima da pintura do corpo
    if (paint.length && !items.some(([n]) => FACELESS.has(n))) { drawEyes(ctx, H, b.face, lw); drawMouth(ctx, H, b.face, lw); }
    for (const [n, k] of items) if (!BODYPAINT.has(n) && D[n]) D[n](ctx, H, lw, k);
    if (b.deco.some(([n]) => n === 'animeeyes')) D.animeeyes(ctx, H, lw);
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (P2_BY_ACC[acc]) return; return oBack(ctx, H, acc, lw); };
})();

// ================== TELA DE PERSONAGENS: selo do grupo e filtro ==================
(function () {
  UI.p2Filter = UI.p2Filter || 'todos';
  const oGrid = UI.renderChars;
  UI.renderChars = function () {
    oGrid.call(this);
    const f = this.p2Filter, grid = $('chargrid'); if (!grid) return;
    grid.querySelectorAll('.card[data-ch]').forEach(b => {
      const c = CH_BY_ID[b.dataset.ch];
      if (c && c.p2 && !b.querySelector('.p2tag')) b.insertAdjacentHTML('beforeend', `<span class="p2tag">${P2_GRP[c.p2].tag}</span>`);
      if (f !== 'todos') { const show = f === 'classicos' ? !(c && c.p2) : (c && c.p2 === f); if (!show) b.remove(); }
    });
    if (f !== 'todos') grid.querySelectorAll('.rarhead').forEach(h => { let n = h.nextElementSibling, k = 0, o = 0; while (n && !n.classList.contains('rarhead')) { if (n.dataset && n.dataset.ch) { k++; if (save.chars[n.dataset.ch]) o++; } n = n.nextElementSibling; } if (!k) h.remove(); else { const sp = h.querySelector('span'); if (sp) sp.textContent = o + '/' + k; } });
    const opts = [['todos', 'Todas'], ['classicos', '🍌 Clássicas'], ['rc', '🍳 Receitas'], ['pf', '👷 Profissões'], ['sp', '⚽ Esportes'], ['ds', '📺 Desenhos']];
    grid.insertAdjacentHTML('afterbegin', `<div class="p2tabs">${opts.map(([k, t]) => `<button class="chip ${f === k ? 'on' : ''}" data-p2f="${k}">${t}</button>`).join('')}</div>`);
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-p2f]'); if (b) { e.stopPropagation(); UI.p2Filter = b.dataset.p2f; Audio.play('click'); UI.renderChars(); } }, true);
})();
