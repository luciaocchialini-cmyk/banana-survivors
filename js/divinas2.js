// ================== MAIS 5 BANANAS DIVINAS ==================
// Também só saem do CÓDIGO SECRETO (cada código dá uma divina que você ainda não tem) ou da admin.
// Cada uma tem a sua arma divina de 5 níveis; o nível 5 é a FASE SUPREMA.
'use strict';
const DIV2_TXT = 'Só sai do CÓDIGO SECRETO. Ele se esconde nas partidas (Mapas, Temporada 2, Festivo de Natal e Arena 3x3) e aparece muito raramente no meio da tela. Cada código dá uma banana divina que você ainda não tem!';
// [id, nome, corpo, cara, acessório, cor, arma, stats, especial, descEsp, fx, supremo, descSup, receita, desc, attr, evo, bio]
const DIV2_LIST = [
  ['div_fenix', 'Banana Fênix Divina', '#ff8a2a', 'angry', 'div_fenix', '#ff5a1a', 'div_asas', { might: 1.0, hp: 200, regen: 10, speed: 0.3, cooldown: 0.3, area: 0.4, amount: 1, crit: 0.25, luck: 0.6 },
    'Renascer das Cinzas', 'Regenera muita vida, queima tudo o que toca e anda sobre lava.', { burnMult: 2, lifesteal: 0.04, dodge: 0.15, lavaImmune: true },
    'Voo da Fênix', 'Fica invencível, 6 anéis de fogo saem de você, tudo explode e você renasce com a vida cheia.', [['invuln', 4], ['rings', 6, '#ff5a1a'], ['nuke', 2.5, 2], ['heal', 1]],
    'Nasceu do fogo do primeiro sol. Toda vez que cai, renasce mais forte das próprias cinzas.', [440, 520, 420], 'fogo',
    { de: 'Ninho do Sol Nascente', txt: 'Mora num ninho de chamas no alto do céu. Quando uma banana está em perigo, ela desce voando e deixa um rastro de fogo dourado.', amiga: 'div_banana', rival: 'div_gelo', adora: 'Nascer do sol e penas brilhantes.' }],
  ['div_trovao', 'Banana Trovão Divina', '#ffe04a', 'crazy', 'div_trovao', '#ffe14a', 'div_martelo', { might: 1.1, hp: 180, armor: 8, speed: 0.4, cooldown: 0.35, crit: 0.4, amount: 1, luck: 0.6 },
    'Corpo de Raio', 'Velocidade de raio, golpes críticos o tempo todo e atordoa os monstros.', { dodge: 0.2, freezeChance: 0.1, lifesteal: 0.03 },
    'Tempestade Divina', 'O céu fica escuro: raios giram pela tela, tudo é atingido 3 vezes e os monstros ficam paralisados.', [['freeze', 3], ['beams', 6, '#ffe14a', 10, 760], ['nuke', 2.5, 3]],
    'Guarda o trovão do céu dentro do seu martelo dourado. Quando bate no chão, a terra inteira treme.', [470, 480, 400], 'raio',
    { de: 'Topo da Montanha das Nuvens', txt: 'Fica sentada nas nuvens mais altas cuidando das tempestades. Cada trovão que você ouve é ela treinando com o martelo.', amiga: 'div_estelar', rival: 'div_lua', adora: 'Tempestades de verão e martelos brilhantes.' }],
  ['div_gelo', 'Banana Gelo Eterno', '#d8f4ff', 'cool', 'div_gelo', '#7fe8ff', 'div_lancagelo', { might: 0.9, hp: 260, armor: 12, regen: 5, cooldown: 0.3, area: 0.5, pierce: 2, luck: 0.6 },
    'Inverno Sem Fim', 'Armadura enorme e congela quase todo monstro que encosta.', { freezeChance: 0.35, dodge: 0.15, lifesteal: 0.03 },
    'Era do Gelo', 'Congela a tela inteira por 6 segundos, faz uma nevasca e ganha escudo.', [['freeze', 6], ['slash', 4, '#7fe8ff'], ['nuke', 2.5], ['shield']],
    'Dorme dentro de uma geleira desde antes dos dinossauros. Onde ela pisa, nasce um floco de neve que nunca derrete.', [420, 600, 400], 'gelo',
    { de: 'Geleira do Fim do Mundo', txt: 'Ela guarda o frio de todos os invernos. É calma e silenciosa, mas quando fica brava, até o fogo congela.', amiga: 'div_lua', rival: 'div_fenix', adora: 'Neve fresquinha e silêncio.' }],
  ['div_lua', 'Banana Lua Divina', '#e8d8ff', 'smug', 'div_lua', '#c8a0ff', 'div_arco', { might: 1.0, hp: 190, speed: 0.35, cooldown: 0.35, amount: 2, magnet: 1, luck: 1, crit: 0.3 },
    'Luz do Luar', 'Flechas que perseguem os monstros, muita sorte e ímã enorme.', { dodge: 0.25, lifesteal: 0.04, phase: true },
    'Noite Encantada', 'A noite cai: 20 estrelas caem nos monstros, eles ficam lentos e você cura 40%.', [['boom', 20, '#c8a0ff'], ['freeze', 3], ['heal', 0.4], ['nuke', 2]],
    'Mira tão bem que acerta uma estrela cadente no escuro. Suas flechas brilham como o luar.', [450, 490, 460], 'estelar',
    { de: 'Lado Escuro da Lua', txt: 'Só aparece em noites de lua cheia. Atira flechas de luz que nunca erram e protege quem sonha.', amiga: 'div_gelo', rival: 'div_trovao', adora: 'Lua cheia e noites estreladas.' }],
  ['div_estelar', 'Banana Estrela Divina', '#fff0a0', 'happy', 'div_estelar', '#ffd21f', 'div_cetro', { might: 1.1, hp: 210, area: 0.8, cooldown: 0.3, growth: 1, greed: 1.5, luck: 1 },
    'Brilho Infinito', 'Área gigante, ganha experiência e moedas muito mais rápido.', { dodge: 0.15, lifesteal: 0.03, freezeChance: 0.1 },
    'Supernova', 'Uma estrela explode: a tela inteira explode 3 vezes, chovem moedas e aparece um baú.', [['invuln', 3], ['nuke', 3, 3], ['coins', 30], ['chest']],
    'Nasceu de uma supernova e carrega um cetro com uma estrela de verdade na ponta.', [480, 500, 520], 'ouro',
    { de: 'Coração de uma Supernova', txt: 'Quando uma estrela muito antiga explodiu, sobrou uma banana brilhando no meio: ela. Por onde passa, deixa poeira de estrela.', amiga: 'div_trovao', rival: 'm_galactica', adora: 'Constelações e fazer pedidos.' }],
];

// ---------- armas divinas de 5 níveis ----------
const DW = {
  div_asas: { name: 'Asas da Fênix', color: '#ff5a1a', icon: 'flame', dmg: 13, cd: 0.95, desc: 'Penas de fogo em leque que queimam. No nível 5 (fase suprema) as penas saem para todos os lados e cobrem a tela toda.',
    lv: ['Mais penas, mais alcance e mais fogo.', 'Penas maiores e atravessam 2 monstros.', 'Alcance enorme e fogo muito forte.', 'FASE SUPREMA: penas de fogo para todos os lados, pela tela toda, atravessando tudo!'] },
  div_martelo: { name: 'Martelo do Trovão', color: '#ffe14a', icon: 'bolt', dmg: 20, cd: 1.0, desc: 'Raios que pulam de monstro em monstro. No nível 5 (fase suprema) um raio cai em TODOS os monstros da tela.',
    lv: ['O raio pula em mais monstros.', 'Pula mais longe e paralisa.', 'Muito mais pulos e muito mais forte.', 'FASE SUPREMA: um raio cai em todos os monstros da tela!'] },
  div_lancagelo: { name: 'Lança do Gelo Eterno', color: '#7fe8ff', icon: 'flake', dmg: 22, cd: 1.0, desc: 'Lanças de gelo que atravessam e congelam. No nível 5 (fase suprema) as lanças saem para todos os lados pela tela toda.',
    lv: ['+1 lança e mais alcance.', '+1 lança, atravessa mais e congela mais.', 'Lanças enormes e muito mais fortes.', 'FASE SUPREMA: lanças de gelo para todos os lados, pela tela toda, congelando tudo!'] },
  div_arco: { name: 'Arco da Lua', color: '#c8a0ff', icon: 'target', dmg: 14, cd: 0.9, desc: 'Flechas de luar que perseguem os monstros. No nível 5 (fase suprema) chove uma flecha em cada monstro da tela.',
    lv: ['+1 flecha e mais força.', '+1 flecha e atravessam 2 monstros.', 'Flechas muito mais fortes.', 'FASE SUPREMA: uma flecha de luar em cada monstro da tela, atravessando tudo!'] },
  div_cetro: { name: 'Cetro das Estrelas', color: '#ffd21f', icon: 'orbit', dmg: 18, cd: 1.1, desc: 'Estrelas que explodem em cima dos monstros. No nível 5 (fase suprema) cai uma estrela em todos os monstros da tela.',
    lv: ['+1 estrela e explosão maior.', '+1 estrela e muito mais força.', 'Explosões enormes.', 'FASE SUPREMA: uma estrela explode em cada monstro da tela!'] },
};
const DW_MULT = [1, 1.4, 1.9, 2.6, 3.6];
(function () {
  for (const id in DW) {
    const d = DW[id];
    W_BY_ID[id] = { id, name: d.name, type: 'spread', color: d.color, icon: d.icon, dmg: d.dmg, cd: d.cd, speed: 600, range: 300, amount: 1, area: 10, pierce: 1, cost: 0, maxLv: 5, only: true, rarity: 'lendaria',
      lv: ['cd', 'cd', 'cd', 'cd'], desc: d.desc, evo: { with: '__divina', name: d.name + ' Suprema', desc: 'Ela já nasce suprema no nível 5.' } };
  }
  const full = () => Math.hypot(viewW(), viewH()) * 0.62;
  const fan = (a, n, spread, fn) => { for (let i = 0; i < n; i++) fn(a - spread / 2 + (n > 1 ? spread * i / (n - 1) : spread / 2)); };
  const around = (n, a0, fn) => { for (let i = 0; i < n; i++) fn(a0 + i * Math.PI * 2 / n); };
  const FIRE = {
    div_asas(w, L, dmg) {
      const { a } = aimDir(), sp = 560 * G.S.projSpeed, sup = L === 4, R = sup ? full() : [260, 340, 440, 560][L] * G.S.range;
      const shot = ang => mkProj({ vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: (sup ? 14 : 11) * Math.sqrt(G.S.area), dmg, pierce: [1, 1, 2, 3, 999][L], life: R / sp, icon: 'flame', col: '#ff5a1a', vr: 0, glow: true, w, fx: { burn: sup ? 4 : 2 }, knock: 30 });
      fan(a, [5, 6, 7, 9, 10][L] + Math.min(3, G.S.amount), 0.7, shot); if (sup) around(20, a, shot); Audio.play('shoot');
    },
    div_martelo(w, L, dmg) {
      const p = G.p;
      if (L === 4) { for (const e of enemiesOnScreen(60)) { G.fx.push({ type: 'bolt', pts: [[e.x, e.y - 420], [e.x + 18, e.y - 200], [e.x, e.y]], t: 0.25, T: 0.25, col: '#ffe14a', w: 5 }); damageEnemy(e, dmg, { col: '#ffe14a', w, fx: { stun: 0.6 }, silent: true }); } G.shake = Math.max(G.shake || 0, 5); Audio.play('zap'); return; }
      const n = [3, 4, 6, 8][L] + Math.min(3, G.S.amount), jump = [170, 210, 250, 300][L] * G.S.area; let e = nearestEnemy(p.x, p.y, [280, 340, 420, 520][L] * G.S.range), hit = new Set(); const pts = [[p.x, p.y]];
      for (let i = 0; i < n && e; i++) { hit.add(e.id); pts.push([e.x, e.y]); damageEnemy(e, dmg, { col: '#ffe14a', w, fx: L >= 2 ? { stun: 0.4 } : {} }); e = nearestEnemy(e.x, e.y, jump, hit); }
      if (pts.length > 1) { G.fx.push({ type: 'bolt', pts, t: 0.22, T: 0.22, col: '#ffe14a', w: 5 }); Audio.play('zap'); }
    },
    div_lancagelo(w, L, dmg) {
      const { a } = aimDir(), sp = 760 * G.S.projSpeed, sup = L === 4, R = sup ? full() : [320, 400, 500, 620][L] * G.S.range;
      const shot = ang => mkProj({ vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: (sup ? 16 : 12) * Math.sqrt(G.S.area), dmg, pierce: [3, 4, 6, 8, 999][L], life: R / sp, icon: 'flake', col: '#7fe8ff', vr: 3, glow: true, w, fx: { freeze: sup ? 2 : [0.6, 0.7, 1, 1.2][L] }, knock: 20 });
      fan(a, [1, 2, 3, 4, 5][L] + Math.min(2, G.S.amount), 0.35, shot); if (sup) around(12, a + Math.PI / 12, shot); Audio.play('shoot');
    },
    div_arco(w, L, dmg) {
      const p = G.p, sp = 620 * G.S.projSpeed, sup = L === 4;
      const shot = (ang, t) => mkProj({ vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: 10 * Math.sqrt(G.S.area), dmg, pierce: [1, 1, 2, 2, 999][L], life: (sup ? full() * 1.6 : [420, 480, 560, 640][L]) / sp, icon: 'plasma', col: '#c8a0ff', vr: 0, glow: true, w, fx: sup ? { slow: 1 } : {}, homing: t, turn: 9, knock: 20 });
      if (sup) { const list = enemiesOnScreen(40); for (const e of list.slice(0, 40)) shot(Math.atan2(e.y - p.y, e.x - p.x), e); if (!list.length) around(8, 0, a => shot(a, null)); }
      else { const n = [3, 4, 5, 7][L] + Math.min(3, G.S.amount); for (let i = 0; i < n; i++) { const t = randomEnemyOnScreen(); shot(Math.random() * 6.28, t); } }
      Audio.play('shoot');
    },
    div_cetro(w, L, dmg) {
      const p = G.p, sup = L === 4, R = [70, 85, 100, 120, 110][L] * G.S.area;
      const boom = e => { G.fx.push({ type: 'ring', x: e.x, y: e.y, r: R, t: 0.35, T: 0.35, col: '#ffd21f' }); explosion(e.x, e.y, R, dmg, '#ffd21f', {}); };
      if (sup) { enemiesOnScreen(40).forEach(boom); G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 300, t: 0.4, T: 0.4, col: '#fff6a0' }); }
      else { const n = [2, 3, 4, 5][L] + Math.min(2, G.S.amount); for (let i = 0; i < n; i++) { const e = randomEnemyOnScreen(); if (e) boom(e); } }
      Audio.play('boom');
    },
  };
  const oFire = fireWeapon;
  fireWeapon = function (w) {
    const f = FIRE[w.def.id]; if (!f) return oFire.apply(this, arguments);
    const L = Math.max(0, Math.min(4, w.lvl - 1)); f(w, L, w.def.dmg * DW_MULT[L] * G.S.might);
  };
  const oDesc = lvlDesc;
  lvlDesc = function (w) { const d = DW[w.def.id]; if (d) return d.lv[Math.min(3, w.lvl - 1)] || 'Mais poder.'; return oDesc.apply(this, arguments); };
  // personagens
  for (const [id, name, body, face, acc, col, weapon, stats, spn, spd, fx, sn, sd, rec, desc, at, evoEl, bio] of DIV2_LIST) {
    const c = { id, name, rarity: 'divina', body, acc, face, desc, stats, weapon, special: { name: spn, desc: spd, fx }, supreme: { id: 'sup_' + id, name: sn, desc: sd },
      unlock: { secret: true, text: DIV2_TXT }, attr: { forca: at[0], vida: at[1], moedas: at[2] }, divCol: col };
    CHARACTERS.push(c); CH_BY_ID[id] = c; NY_SUP[id] = rec; NY_BY[c.supreme.id] = id;
    const ev = [evoEl, 'explosao', 'lanca', 'chuva']; TK_CHARS[id] = ev;
    EVOS[id] = { token: true, el: evoEl, pows: ev.slice(1), col, bodies: [body, body, body], stages: ev.slice(1).map((p, i) => ({ name: `${name.replace('Banana ', '')} · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} Divina`, desc: TK_POW[p].d })) };
    BIOS[id] = bio;
  }
  // texto da divina central também fala das outras
  CH_BY_ID[DIV_ID].unlock.text = DIV2_TXT;
  // arena
  AR_W_FAN.push('div_asas'); AR_W_BURST.push('div_martelo'); AR_W_BOMB.push('div_cetro');
  const oKit = arKit;
  arKit = function (id) { const k = oKit(id), c = CH_BY_ID[id]; if (c && c.rarity === 'divina' && id !== DIV_ID) Object.assign(k, { hp: 4800, dmg: 900, sup: { div_fenix: 'tornado', div_trovao: 'chuva', div_gelo: 'mega', div_lua: 'cura', div_estelar: 'chuva' }[id] || k.sup }); return k; };
})();

// ---------- arte ----------
(function () {
  const ln = (ctx, w, col, pts) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const COL = { div_fenix: ['#ff5a1a', '#ffd21f'], div_trovao: ['#ffe14a', '#3a5aff'], div_gelo: ['#7fe8ff', '#ffffff'], div_lua: ['#c8a0ff', '#3a2a8a'], div_estelar: ['#ffd21f', '#fff6a0'] };
  const back = (ctx, H, lw, acc) => {
    const [c1, c2] = COL[acc];
    const g = ctx.createRadialGradient(0, 0, 0.15 * H, 0, 0, 0.8 * H); g.addColorStop(0, rgba(c1, 0.7)); g.addColorStop(1, rgba(c1, 0)); ctx.fillStyle = g; circ(ctx, 0, 0, 0.8 * H); ctx.fill();
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i / 12 * Math.PI * 2); ctx.beginPath(); ctx.moveTo(0.4 * H, -0.03 * H); ctx.lineTo(0.74 * H, 0); ctx.lineTo(0.4 * H, 0.03 * H); ctx.closePath(); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.55)' : rgba(c1, 0.6); ctx.fill(); ctx.restore(); }
    const wing = acc === 'div_fenix' ? ['#ff5a1a', '#ffb21a', '#ffe14a'] : acc === 'div_gelo' ? ['#bff4ff', '#7fe8ff', '#fff'] : acc === 'div_lua' ? ['#e8d8ff', '#c8a0ff', '#fff'] : acc === 'div_trovao' ? ['#fff', '#ffe14a', '#fff'] : ['#fff', '#fff6a0', '#ffd21f'];
    for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(d * 0.26 * H, -0.12 * H); ctx.rotate(d * (0.5 + k * 0.35)); ell(ctx, d * 0.24 * H, 0, 0.26 * H - k * 0.04 * H, 0.08 * H); fs(ctx, wing[k], lw * 0.7); ctx.restore(); }
    ctx.save(); ctx.translate(0.02 * H, -0.74 * H); ell(ctx, 0, 0, 0.22 * H, 0.06 * H); ctx.lineWidth = lw * 2.2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 1.2; ctx.strokeStyle = c2 === '#3a2a8a' || c2 === '#3a5aff' ? c1 : c2; ctx.stroke(); ctx.restore();
  };
  const front = {
    div_fenix(ctx, H, lw) { for (const [x, h, c] of [[-0.14, 0.2, '#ff5a1a'], [0.02, 0.28, '#ffb21a'], [0.18, 0.2, '#ff5a1a']]) { ctx.beginPath(); ctx.moveTo((x - 0.07) * H, -0.42 * H); ctx.quadraticCurveTo((x - 0.05) * H, (-0.42 - h * 0.6) * H, x * H, (-0.42 - h) * H); ctx.quadraticCurveTo((x + 0.05) * H, (-0.42 - h * 0.6) * H, (x + 0.07) * H, -0.42 * H); ctx.closePath(); fs(ctx, c, lw * 0.6); }
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 0.3 * H, 0.1 * H); ctx.quadraticCurveTo(d * 0.52 * H, 0.0, d * 0.5 * H, 0.32 * H); ctx.quadraticCurveTo(d * 0.4 * H, 0.2 * H, d * 0.3 * H, 0.26 * H); ctx.closePath(); fs(ctx, '#ffb21a', lw * 0.6); } },
    div_trovao(ctx, H, lw) { ctx.beginPath(); ctx.moveTo(-0.18 * H, -0.44 * H); ctx.lineTo(-0.1 * H, -0.62 * H); ctx.lineTo(-0.04 * H, -0.5 * H); ctx.lineTo(0.06 * H, -0.68 * H); ctx.lineTo(0.12 * H, -0.5 * H); ctx.lineTo(0.22 * H, -0.62 * H); ctx.lineTo(0.24 * H, -0.44 * H); ctx.closePath(); fs(ctx, '#3a5aff', lw * 0.7);
      ctx.save(); ctx.translate(0.34 * H, 0.16 * H); ctx.rotate(0.4); rrect(ctx, -0.025 * H, -0.3 * H, 0.05 * H, 0.42 * H, 0.02 * H); fs(ctx, '#8a5a2a', lw * 0.6); rrect(ctx, -0.14 * H, -0.42 * H, 0.28 * H, 0.16 * H, 0.03 * H); fs(ctx, '#ffd21f', lw * 0.7);
      ctx.beginPath(); ctx.moveTo(0.01 * H, -0.4 * H); ctx.lineTo(-0.04 * H, -0.33 * H); ctx.lineTo(0.0, -0.33 * H); ctx.lineTo(-0.03 * H, -0.27 * H); ctx.lineTo(0.05 * H, -0.35 * H); ctx.lineTo(0.01 * H, -0.35 * H); ctx.closePath(); fs(ctx, '#3a5aff', 0); ctx.restore(); },
    div_gelo(ctx, H, lw) { for (const [x, h] of [[-0.16, 0.14], [-0.06, 0.22], [0.04, 0.3], [0.14, 0.22], [0.24, 0.14]]) { ctx.beginPath(); ctx.moveTo((x - 0.05) * H, -0.42 * H); ctx.lineTo(x * H, (-0.42 - h) * H); ctx.lineTo((x + 0.05) * H, -0.42 * H); ctx.closePath(); fs(ctx, '#bff4ff', lw * 0.6); }
      ln(ctx, lw * 1.6, OUT, [[0.3 * H, 0.46 * H], [0.42 * H, -0.42 * H]]); ln(ctx, lw * 0.8, '#7fe8ff', [[0.3 * H, 0.46 * H], [0.42 * H, -0.42 * H]]);
      ctx.beginPath(); ctx.moveTo(0.36 * H, -0.36 * H); ctx.lineTo(0.44 * H, -0.62 * H); ctx.lineTo(0.5 * H, -0.36 * H); ctx.closePath(); fs(ctx, '#fff', lw * 0.6); },
    div_lua(ctx, H, lw) { ctx.save(); ctx.translate(0.06 * H, -0.56 * H); circ(ctx, 0, 0, 0.13 * H); fs(ctx, '#fff6c8', lw * 0.6); circ(ctx, 0.06 * H, -0.04 * H, 0.11 * H); ctx.fillStyle = '#3a2a8a'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(-0.62 * H, 0.14 * H); ctx.beginPath(); ctx.arc(0, 0, 0.24 * H, -1.2, 1.2); ctx.lineWidth = lw * 1.6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = '#c8a0ff'; ctx.stroke();
      ln(ctx, lw * 0.4, '#fff', [[Math.cos(-1.2) * 0.24 * H, Math.sin(-1.2) * 0.24 * H], [Math.cos(1.2) * 0.24 * H, Math.sin(1.2) * 0.24 * H]]); ctx.restore(); },
    div_estelar(ctx, H, lw) { star(ctx, 0.04 * H, -0.58 * H, 0.14 * H, 0.06 * H, 5); fs(ctx, '#ffd21f', lw * 0.7);
      ln(ctx, lw * 1.6, OUT, [[0.3 * H, 0.46 * H], [0.4 * H, -0.3 * H]]); ln(ctx, lw * 0.8, '#fff6a0', [[0.3 * H, 0.46 * H], [0.4 * H, -0.3 * H]]); star(ctx, 0.41 * H, -0.38 * H, 0.12 * H, 0.05 * H, 5); fs(ctx, '#ffd21f', lw * 0.7);
      for (const [x, y] of [[-0.4, -0.3], [0.56, -0.5], [-0.36, 0.3]]) { star(ctx, x * H, y * H, 0.04 * H, 0.016 * H, 4); fs(ctx, '#fff', 0); } },
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (front[acc]) return back(ctx, H, lw, acc); return oBack.apply(this, arguments); };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) { if (front[acc]) return front[acc](ctx, H, lw); return oFront.apply(this, arguments); };
})();
