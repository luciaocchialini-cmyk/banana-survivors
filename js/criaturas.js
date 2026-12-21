// BANANA SURVIVORS — CRIATURAS DE BOLSO 🔴⚪: 5 bananas-monstrinho que aparecem SELVAGENS nos Mapas.
// Derrote a banana selvagem antes que ela fuja para capturá-la. + Personagens organizados por fileira de raridade.
'use strict';
// [id, nome, raridade, corpo, acessório, cara, tipo, arma, stats, especial, descEsp, fx, supremo, descSup, receita, descrição, [força,vida,moedas], peso de aparição, vida da selvagem]
const CR_LIST = [
  ['cr_brotinho', 'Banana Brotinho', 'rara', '#c8e84a', 'cr_leaf', 'happy', '🌿 Planta', 'espinhos', { hp: 20, regen: 0.5 }, 'Fotossíntese', '+20 de vida e regenera vida no sol do pomar.', {},
    'Chicote de Cipó', 'Cipós chicoteiam a tela toda 3 vezes e você cura 20% da vida.', [['slash', 3, '#5ad83a'], ['heal', 0.2]],
    'Nasceu de uma semente esquecida no Pomar. Tem um broto na cabeça que cresce quando ela fica feliz.', [104, 118, 104], 40, 110],
  ['cr_brasinha', 'Banana Brasinha', 'rara', '#ffb03a', 'cr_fire', 'smug', '🔥 Fogo', 'brasas', { might: 0.15 }, 'Cauda em Chamas', '+15% de dano e o fogo queima por mais tempo.', { burnMult: 1.4 },
    'Rajada de Brasas', '14 bolas de fogo caem em cima dos monstros.', [['boom', 14, '#ff6a1a']],
    'Mora perto do vulcão e tem uma chaminha na ponta do rabo. Se a chama apaga, ela fica emburrada.', [118, 102, 100], 40, 110],
  ['cr_gotinha', 'Banana Gotinha', 'epica', '#8ad8ff', 'cr_water', 'happy', '💧 Água', 'bolha', { area: 0.12, speed: 0.1 }, 'Nadadeira', '+12% de área e +10% de velocidade.', { dodge: 0.05 },
    'Jato de Maré', 'Quatro ondas saem de você, empurram e molham todos os monstros.', [['rings', 4, '#3ab0ff']],
    'Vive no lago do pomar e solta bolhas quando ri. Tem uma barbatana na cabeça que usa como leme.', [112, 112, 106], 25, 180],
  ['cr_voltinha', 'Banana Voltinha', 'lendaria', '#c8b0ff', 'cr_volt', 'crazy', '⚡ Elétrico', 'tesla', { cooldown: -0.12, speed: 0.12 }, 'Antenas Carregadas', 'Lança 12% mais rápido e +12% de velocidade.', {},
    'Tempestade de Faíscas', 'Faíscas cortam a tela 4 vezes e deixam os monstros paralisados.', [['slash', 4, '#fff15a'], ['freeze', 1.5]],
    'Apareceu depois de um raio cair na plantação. Suas antenas brilham e dão choquinho em quem encosta.', [128, 110, 110], 12, 280],
  ['cr_aurora', 'Banana Aurora', 'mitica', '#ffc8e8', 'cr_aura', 'happy', '✨ Mística', 'magica', { might: 0.2, luck: 0.25, hp: 40 }, 'Luz do Norte', '+20% de dano, +25% de sorte e +40 de vida.', { lifesteal: 0.02 },
    'Aurora Boreal', 'Raios coloridos giram em volta de você, curam 30% da vida e explodem a tela.', [['beams', 5, '#ff9af0', 6, 520], ['heal', 0.3], ['nuke', 2.5]],
    'Ninguém sabe de onde veio. Aparece raramente, flutuando, cercada de cristais que brilham como a aurora.', [142, 140, 130], 6, 400],
];
const CR_TIPO = {};
(function () {
  for (const [id, name, rarity, body, acc, face, tipo, weapon, stats, spn, spd, fx, sn, sd, rec, desc, at] of CR_LIST) {
    const c = { id, name, rarity, body, acc, face, cr: true, desc: `Tipo ${tipo}. ${desc}`, stats, weapon,
      special: { name: spn, desc: spd, fx }, supreme: { id: 'sup_' + id, name: sn, desc: sd },
      unlock: { cr: true, text: '🔴 Capture nos Mapas! Às vezes uma banana selvagem aparece no meio da partida. Derrote ela antes que fuja para capturar.' },
      attr: { forca: at[0], vida: at[1], moedas: at[2] } };
    CHARACTERS.push(c); CH_BY_ID[id] = c; CR_TIPO[id] = tipo;
    NY_SUP[id] = rec; NY_BY[c.supreme.id] = id; // usa o mesmo motor de supremos da virada
  }
})();

// ================== ARTE ==================
(function () {
  const ln = (ctx, w, col, pts) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const feet = (ctx, H, lw, col) => { for (const x of [-0.14, 0.1]) { ell(ctx, x * H, 0.46 * H, 0.08 * H, 0.05 * H); fs(ctx, col, lw * 0.6); } };
  const cheeks = (ctx, H, col) => { ctx.fillStyle = col; for (const x of [-0.22, 0.16]) { ell(ctx, x * H, 0.0, 0.045 * H, 0.03 * H); ctx.fill(); } };
  const leaf = (ctx, x, y, s, rot, col, lw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 0.5, -s * 0.45, s, 0); ctx.quadraticCurveTo(s * 0.5, s * 0.45, 0, 0); fs(ctx, col, lw); ln(ctx, lw * 0.4, 'rgba(0,0,0,.25)', [[0, 0], [s * 0.85, 0]]); ctx.restore(); };
  const flame = (ctx, x, y, s, lw) => {
    ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.quadraticCurveTo(x - s * 0.6, y - s * 0.8, x - s * 0.1, y - s * 1.3); ctx.quadraticCurveTo(x, y - s * 0.7, x + s * 0.25, y - s * 1.0); ctx.quadraticCurveTo(x + s * 0.7, y - s * 0.6, x + s * 0.5, y); ctx.closePath(); fs(ctx, '#ff5a1a', lw);
    ctx.beginPath(); ctx.moveTo(x - s * 0.25, y); ctx.quadraticCurveTo(x - s * 0.3, y - s * 0.5, x, y - s * 0.8); ctx.quadraticCurveTo(x + s * 0.35, y - s * 0.4, x + s * 0.25, y); ctx.closePath(); fs(ctx, '#ffe14a', 0);
  };
  const back = {
    cr_leaf(ctx, H, lw) { leaf(ctx, 0.2 * H, 0.3 * H, 0.42 * H, -0.5, '#4ac83a', lw * 0.8); },
    cr_fire(ctx, H, lw) { ln(ctx, 0.09 * H, OUT, [[0.15 * H, 0.38 * H], [0.36 * H, 0.32 * H], [0.46 * H, 0.16 * H]]); ln(ctx, 0.055 * H, '#ffb03a', [[0.15 * H, 0.38 * H], [0.36 * H, 0.32 * H], [0.46 * H, 0.16 * H]]); flame(ctx, 0.47 * H, 0.16 * H, 0.18 * H, lw * 0.6); },
    cr_water(ctx, H, lw) { ctx.beginPath(); ctx.moveTo(0.18 * H, 0.32 * H); ctx.quadraticCurveTo(0.42 * H, 0.32 * H, 0.52 * H, 0.14 * H); ctx.quadraticCurveTo(0.46 * H, 0.32 * H, 0.58 * H, 0.46 * H); ctx.quadraticCurveTo(0.4 * H, 0.44 * H, 0.16 * H, 0.42 * H); ctx.closePath(); fs(ctx, '#3a9ae8', lw * 0.8); },
    cr_volt(ctx, H) { const g = ctx.createRadialGradient(0, 0, 0.2 * H, 0, 0, 0.62 * H); g.addColorStop(0, 'rgba(255,241,90,.35)'); g.addColorStop(1, 'rgba(255,241,90,0)'); ctx.fillStyle = g; circ(ctx, 0, 0, 0.62 * H); ctx.fill(); },
    cr_aura(ctx, H, lw) {
      for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 0.2 * H, -0.02 * H); ctx.scale(d, 1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(0.3 * H, -0.32 * H, 0.42 * H, -0.12 * H); ctx.quadraticCurveTo(0.34 * H, -0.06 * H, 0.38 * H, 0.04 * H); ctx.quadraticCurveTo(0.24 * H, 0.0, 0.26 * H, 0.1 * H); ctx.quadraticCurveTo(0.12 * H, 0.06, 0, 0.08 * H); ctx.closePath(); fs(ctx, '#fff', lw * 0.6); ctx.restore(); }
      ctx.save(); ctx.translate(0, -0.6 * H); ctx.scale(1, 0.32); circ(ctx, 0, 0, 0.26 * H); ctx.lineWidth = 0.08 * H; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 0.045 * H; const gr = ctx.createLinearGradient(-0.26 * H, 0, 0.26 * H, 0); gr.addColorStop(0, '#7affd8'); gr.addColorStop(0.5, '#ff9af0'); gr.addColorStop(1, '#8a9aff'); ctx.strokeStyle = gr; ctx.stroke(); ctx.restore();
    },
  };
  const front = {
    cr_leaf(ctx, H, lw) {
      cheeks(ctx, H, 'rgba(255,120,150,.55)'); feet(ctx, H, lw, '#8ac83a');
      ln(ctx, lw * 0.7, '#3a8a2a', [[0.05 * H, -0.48 * H], [0.06 * H, -0.62 * H]]);
      leaf(ctx, 0.06 * H, -0.62 * H, 0.2 * H, -2.4, '#5ad83a', lw * 0.6); leaf(ctx, 0.06 * H, -0.62 * H, 0.22 * H, -0.7, '#7aee4a', lw * 0.6);
    },
    cr_fire(ctx, H, lw) {
      cheeks(ctx, H, 'rgba(255,80,40,.45)'); feet(ctx, H, lw, '#e8862a');
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo((0.04 + d * 0.1) * H, -0.42 * H); ctx.lineTo((0.04 + d * 0.15) * H, -0.56 * H); ctx.lineTo((0.04 + d * 0.04) * H, -0.45 * H); ctx.closePath(); fs(ctx, '#fff3d0', lw * 0.5); }
      flame(ctx, 0.04 * H, -0.44 * H, 0.16 * H, lw * 0.6);
    },
    cr_water(ctx, H, lw) {
      cheeks(ctx, H, 'rgba(255,140,190,.5)'); feet(ctx, H, lw, '#5ab8f0');
      ctx.beginPath(); ctx.moveTo(-0.08 * H, -0.42 * H); ctx.quadraticCurveTo(-0.02 * H, -0.7 * H, 0.2 * H, -0.66 * H); ctx.quadraticCurveTo(0.08 * H, -0.56 * H, 0.14 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#3a9ae8', lw * 0.7);
      for (const [x, y, r] of [[-0.42, -0.3, 0.05], [-0.48, -0.45, 0.035], [0.36, -0.36, 0.04]]) { circ(ctx, x * H, y * H, r * H); fs(ctx, 'rgba(200,240,255,.85)', lw * 0.35); }
    },
    cr_volt(ctx, H, lw) {
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.lineWidth = 0.06 * H; ctx.strokeStyle = '#ffe14a'; ctx.beginPath(); ctx.moveTo(-0.4 * H, 0.18 * H); ctx.lineTo(-0.2 * H, 0.1 * H); ctx.lineTo(-0.08 * H, 0.24 * H); ctx.lineTo(0.08 * H, 0.14 * H); ctx.lineTo(0.3 * H, 0.26 * H); ctx.stroke(); ctx.restore();
      cheeks(ctx, H, 'rgba(255,225,74,.8)'); feet(ctx, H, lw, '#9a80e8');
      for (const d of [-1, 1]) { const x2 = (0.04 + d * 0.2) * H; ln(ctx, lw * 0.8, OUT, [[(0.04 + d * 0.05) * H, -0.44 * H], [x2, -0.7 * H]]); ln(ctx, lw * 0.4, '#9a80e8', [[(0.04 + d * 0.05) * H, -0.44 * H], [x2, -0.7 * H]]); circ(ctx, x2, -0.72 * H, 0.06 * H); fs(ctx, '#fff15a', lw * 0.5); star(ctx, x2, -0.72 * H, 0.1 * H, 0.03 * H, 4); fs(ctx, 'rgba(255,255,200,.8)', 0); }
    },
    cr_aura(ctx, H, lw) {
      cheeks(ctx, H, 'rgba(255,90,170,.5)'); feet(ctx, H, lw, '#f0a0d0');
      ctx.beginPath(); ctx.moveTo(0.0, -0.36 * H); ctx.lineTo(-0.045 * H, -0.29 * H); ctx.lineTo(0, -0.22 * H); ctx.lineTo(0.045 * H, -0.29 * H); ctx.closePath(); fs(ctx, '#7affd8', lw * 0.45);
      for (const [x, y, s, c] of [[-0.44, -0.38, 0.07, '#7affd8'], [0.4, -0.44, 0.06, '#ff9af0'], [0.44, 0.06, 0.05, '#8a9aff'], [-0.46, 0.1, 0.05, '#ff9af0']]) { ctx.beginPath(); ctx.moveTo(x * H, (y - s) * H); ctx.lineTo((x + s * 0.55) * H, y * H); ctx.lineTo(x * H, (y + s) * H); ctx.lineTo((x - s * 0.55) * H, y * H); ctx.closePath(); fs(ctx, c, lw * 0.4); }
    },
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (back[acc]) return back[acc](ctx, H, lw); if (front[acc]) return; return oBack(ctx, H, acc, lw); };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) { if (front[acc]) return front[acc](ctx, H, lw); if (back[acc]) return; return oFront(ctx, H, acc, lw, body); };
})();

// ================== EVOLUÇÕES (tokens) E HISTÓRIAS ==================
const CR_EVO = {
  cr_brotinho: ['vida', 'aura', 'rajada', 'guarda'], cr_brasinha: ['fogo', 'rajada', 'explosao', 'chuva'], cr_gotinha: ['agua', 'onda', 'orbita', 'prisao'],
  cr_voltinha: ['raio', 'rajada', 'prisao', 'lanca'], cr_aurora: ['luz', 'aura', 'orbita', 'chuva'],
};
for (const id in CR_EVO) {
  const ch = CH_BY_ID[id], [el, ...pows] = CR_EVO[id], E = TK_EL[el], short = ch.name.replace('Banana ', '');
  TK_CHARS[id] = CR_EVO[id];
  EVOS[id] = { token: true, el, pows, col: E.col, bodies: [ch.body, ch.body, ch.body],
    stages: pows.map((p, i) => ({ name: `${short} · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} ${E.adj}`, desc: TK_POW[p].d })) };
}
Object.assign(BIOS, {
  cr_brotinho: { de: 'Canteiro Escondido do Pomar', txt: 'Nasceu de uma semente que ninguém plantou. É tímida e se esconde no mato, mas quando confia em alguém segue essa banana para todo lado. O broto da cabeça floresce quando ela está muito feliz.', amiga: 'cr_voltinha', rival: 'cr_brasinha', adora: 'Sol da manhã e chuva fininha.' },
  cr_brasinha: { de: 'Pé do Vulcão', txt: 'Brincava de esconde-esconde nas pedras quentes do vulcão. Tem uma chaminha na ponta do rabo que nunca pode apagar, por isso morre de medo de chuva.', amiga: 'vulcanica', rival: 'cr_gotinha', adora: 'Pedras quentinhas e marshmallow.' },
  cr_gotinha: { de: 'Lago Cristalino', txt: 'Mora no fundo do lago do pomar e só sobe para tomar sol. Quando ri, solta bolhas, e quando fica brava, solta jatos de água em quem estiver perto.', amiga: 'bombeira', rival: 'cr_brotinho', adora: 'Nadar de costas e fazer bolhas.' },
  cr_voltinha: { de: 'Campo dos Raios', txt: 'Apareceu numa noite de tempestade, depois que um raio caiu na plantação. Corre tão rápido que deixa faíscas no chão. Suas antenas acendem quando ela tem uma ideia.', amiga: 'eletrica', rival: 'm_trovao', adora: 'Tempestades e correr em zigue-zague.' },
  cr_aurora: { de: 'Céu do Polo Norte', txt: 'É a criatura mais rara de todas. Quase ninguém já viu: aparece só por alguns segundos, flutuando, cercada de cristais coloridos. Dizem que quem consegue capturá-la tem sorte para sempre.', amiga: 'm_unicornio', rival: 'ny_eterna', adora: 'Noites frias e céu colorido.' },
});

// ================== BANANA SELVAGEM NOS MAPAS ==================
const Wild = {
  pool() { return CR_LIST.filter(r => !save.chars[r[0]]); },
  pick() { const p = this.pool(); if (!p.length) return null; let s = p.reduce((a, r) => a + r[17], 0) * Math.random(); for (const r of p) if ((s -= r[17]) <= 0) return r; return p[p.length - 1]; },
  spawn(id) {
    const r = id ? CR_LIST.find(x => x[0] === id) : this.pick(); if (!r || !G) return null;
    const ch = CH_BY_ID[r[0]], eid = 'wild_' + r[0];
    if (!ENEMY_BY_ID[eid]) {
      ENEMY_BY_ID[eid] = { id: eid, name: ch.name + ' selvagem', world: 0, kind: 'wild', wild: r[0], hp: r[18], spd: 120, dmg: 0, r: 22, xp: 30, beh: 'chase', art: { col: ch.body } };
      SPRITES.en[eid] = makeBananaSprite(ch, 44);
    }
    const a = Math.random() * 6.28, e = spawnEnemy(eid, G.p.x + Math.cos(a) * 380, G.p.y + Math.sin(a) * 260, { vx: 0, vy: 0, life: 35, noDrop: false });
    if (!e) return null;
    e.wildT = 0; G.wild = e;
    UI.banner('UMA BANANA SELVAGEM APARECEU!', `${ch.name} · ${CR_TIPO[r[0]]} — derrote antes que ela fuja!`, '#ff3a4a', true);
    Audio.play('warn'); return e;
  },
  tick(dt) {
    if (!G || STATE !== 'play' || G.ranked) return;
    if (G.wildAt && !G.wildDone && G.time >= G.wildAt) { G.wildDone = true; this.spawn(); }
    const e = G.wild; if (!e) return;
    if (e.dead) { if (!e.caught) UI.banner('ELA FUGIU!', 'A banana selvagem escapou... quem sabe na próxima partida!', '#8a8a9a'); G.wild = null; return; }
    // anda: foge quando você chega perto, mas não sai da tela
    e.wildT -= dt; const dx = e.x - G.p.x, dy = e.y - G.p.y, d = Math.hypot(dx, dy) || 1;
    if (d > 430) e.fixedV = { x: -dx / d * 150, y: -dy / d * 150 };
    else if (d < 200) e.fixedV = { x: dx / d * 135, y: dy / d * 135 };
    else if (e.wildT <= 0) { const a = Math.random() * 6.28; e.fixedV = { x: Math.cos(a) * 80, y: Math.sin(a) * 80 }; e.wildT = 1 + Math.random(); }
    if (e.life < 6 && !e.warned) { e.warned = true; UI.toast('⚠️ Ela vai fugir!', 'Faltam poucos segundos para a banana selvagem escapar.'); }
  },
  caught(e) {
    const ch = CH_BY_ID[e.def.wild]; e.caught = true; G.wild = null;
    G.fx.push({ type: 'ring', x: e.x, y: e.y, r: 160, t: 0.6, T: 0.6, col: '#ff3a4a' }); G.fx.push({ type: 'flash', t: 0.25, T: 0.25, col: '#fff' });
    for (let i = 0; i < 6; i++) dropPick(e.x + (Math.random() - 0.5) * 80, e.y + (Math.random() - 0.5) * 80, 'coin');
    Audio.play('chest'); save.crCaught = (save.crCaught || 0) + 1;
    if (!save.chars[ch.id]) { UI.banner('CAPTURADA! 🔴', ch.name + ' agora é sua!', '#ffd21f', true); unlockChar(ch); }
  },
};
(function () {
  const oStart = startRun;
  startRun = function () {
    const r = oStart.apply(this, arguments);
    if (G && !G.ranked) { G.wild = null; G.wildDone = false; G.wildAt = Wild.pool().length && Math.random() < 0.5 ? 45 + Math.random() * 90 : 0; }
    return r;
  };
  const oUp = update;
  update = function (dt) { const r = oUp.apply(this, arguments); try { Wild.tick(dt); } catch (err) { console.error(err); } return r; };
  const oKill = killEnemy;
  killEnemy = function (e, o) { const was = e && e.dead; const r = oKill.apply(this, arguments); if (e && !was && e.def.wild) Wild.caught(e); return r; };
})();

// ================== PERSONAGENS ORGANIZADOS POR FILEIRA DE RARIDADE ==================
const RAR_ORDER = ['comum', 'rara', 'epica', 'lendaria', 'mitica', 'galactica'];
function rarRows(gridId, attr) {
  const g = $(gridId); if (!g) return;
  const cards = [...g.querySelectorAll(`.card[data-${attr}]`)]; if (!cards.length) return;
  g.querySelectorAll('.rarhead').forEach(h => h.remove());
  const ds = attr === 'ch' ? 'ch' : 'nyc';
  for (const rk of RAR_ORDER) {
    const list = cards.filter(b => CH_BY_ID[b.dataset[ds]].rarity === rk); if (!list.length) continue;
    const own = list.filter(b => save.chars[b.dataset[ds]]).length, R = RARITY[rk];
    g.insertAdjacentHTML('beforeend', `<div class="rarhead rh-${rk}" style="--rc:${R.color}"><b>${R.name}</b><span>${own}/${list.length}</span></div>`);
    for (const b of list) g.appendChild(b);
  }
}
(function () {
  const oGrid = UI.renderChars;
  UI.renderChars = function () {
    oGrid.call(this); rarRows('chargrid', 'ch');
    document.querySelectorAll('#chargrid .card[data-ch]').forEach(b => { const c = CH_BY_ID[b.dataset.ch]; if (c && c.cr && !b.querySelector('.crtag')) b.insertAdjacentHTML('beforeend', '<span class="crtag" title="Criatura de bolso">🔴</span>'); });
  };
  const oNy = NyShop.render;
  NyShop.render = function () { oNy.call(this); rarRows('nygrid', 'nyc'); };
  const oDet = UI.charDetail;
  UI.charDetail = function (id) {
    const r = oDet.apply(this, arguments), c = CH_BY_ID[id];
    if (c && c.cr) { const h = document.querySelector('#chardetail h3'); if (h && !document.querySelector('#chardetail .crtipo')) h.insertAdjacentHTML('afterend', `<span class="crtipo">${CR_TIPO[id]} · criatura de bolso</span>`); }
    return r;
  };
})();
