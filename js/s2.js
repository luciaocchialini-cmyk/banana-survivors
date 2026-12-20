// BANANA SURVIVORS — TEMPORADA 2: DEFENDA A ÁRVORE (construa torres e proteja a árvore de bananas)
'use strict';
document.body.classList.toggle('touch', IS_TOUCH);

// ---------- inimigos da temporada 2 ----------
const S2E = {
  // Praia do Coco
  carangueijo: { id: 's2_carangueijo', name: 'Caranguejo Bravo', kind: 'normal', r: 16, hp: 22, spd: 95, beh: 'chase', art: { shape: 'spider', col: '#ff5a3a', eyes: 2, eyeCol: '#ffd21f', mouth: 'teeth' } },
  coco: { id: 's2_coco', name: 'Coco Zumbi', kind: 'normal', r: 17, hp: 34, spd: 70, beh: 'chase', art: { shape: 'round', col: '#8a5a2a', eyes: 2, eyeCol: '#7dff4a', mouth: 'drool' } },
  agua: { id: 's2_agua', name: 'Gosma do Mar', kind: 'normal', r: 15, hp: 18, spd: 80, beh: 'shooter', art: { shape: 'blob', col: '#3a9aff', eyes: 2, mouth: 'o', slime: '#9fe8ff' } },
  gaivota: { id: 's2_gaivota', name: 'Gaivota Ladra', kind: 'normal', r: 14, hp: 14, spd: 150, beh: 'dasher', art: { shape: 'bird', col: '#e8eef8', eyes: 2, mouth: 'beak' } },
  boss1: { id: 's2_boss1', name: 'Caranguejo Rei', kind: 'boss', r: 56, hp: 1300, spd: 80, beh: 'boss', art: { shape: 'spider', col: '#e0302a', eyes: 4, eyeCol: '#ffd21f', mouth: 'teeth' } },
  // Cidade Neon
  ratoneon: { id: 's2_ratoneon', name: 'Rato Neon', kind: 'normal', r: 14, hp: 22, spd: 125, beh: 'chase', art: { shape: 'rat', col: '#ff4fd8', eyes: 2, eyeCol: '#4fe8ff', mouth: 'teeth' } },
  morceneon: { id: 's2_morceneon', name: 'Morcego Néon', kind: 'normal', r: 13, hp: 18, spd: 140, beh: 'dasher', art: { shape: 'round', col: '#6a3ab0', eyes: 2, eyeCol: '#4fe8ff', wings: true, mouth: 'fangs' } },
  gosmaneon: { id: 's2_gosmaneon', name: 'Gosma Elétrica', kind: 'normal', r: 16, hp: 30, spd: 70, beh: 'spread', art: { shape: 'blob', col: '#4fe8ff', eyes: 2, mouth: 'smile', slime: '#ff4fd8' } },
  caveiraneon: { id: 's2_caveira', name: 'Caveira Grafite', kind: 'normal', r: 17, hp: 40, spd: 85, beh: 'shooter', art: { shape: 'skull', col: '#c8c8e8', eyes: 2, eyeCol: '#ff4fd8', mouth: 'teeth' } },
  boss2: { id: 's2_boss2', name: 'Rato Chefão do Neon', kind: 'boss', r: 56, hp: 1900, spd: 90, beh: 'boss', art: { shape: 'rat', col: '#9a3ad8', eyes: 2, eyeCol: '#4fe8ff', mouth: 'teeth' } },
  // Deserto Escaldante
  cobra: { id: 's2_cobra', name: 'Cobra da Areia', kind: 'normal', r: 15, hp: 30, spd: 115, beh: 'chase', art: { shape: 'snake', col: '#d8a03a', eyes: 2, eyeCol: '#ff3a3a', mouth: 'tongue' } },
  escorpiao: { id: 's2_escorpiao', name: 'Escorpião', kind: 'normal', r: 16, hp: 36, spd: 90, beh: 'dasher', art: { shape: 'spider', col: '#ff8a1a', eyes: 2, eyeCol: '#1a1024', mouth: 'fangs' } },
  cacto: { id: 's2_cacto', name: 'Cacto Atirador', kind: 'normal', r: 18, hp: 55, spd: 45, beh: 'spread', art: { shape: 'spiky', col: '#3a9a4a', eyes: 2, mouth: 'frown' } },
  mumia: { id: 's2_mumia', name: 'Caveira do Deserto', kind: 'normal', r: 17, hp: 45, spd: 80, beh: 'shooter', art: { shape: 'skull', col: '#f2e6c8', eyes: 2, eyeCol: '#ffd21f', mouth: 'teeth' } },
  boss3: { id: 's2_boss3', name: 'Cobra Faraó', kind: 'boss', r: 58, hp: 2600, spd: 95, beh: 'boss', art: { shape: 'snake', col: '#ffd21f', eyes: 2, eyeCol: '#3a9aff', mouth: 'tongue' } },
  // Fábrica Robótica
  robo: { id: 's2_robo', name: 'Robô Parafuso', kind: 'normal', r: 16, hp: 45, spd: 95, beh: 'chase', art: { shape: 'round', col: '#9aa0b8', eyes: 2, eyeCol: '#ff3a3a', mouth: 'teeth' } },
  engrenagem: { id: 's2_engrenagem', name: 'Engrenagem Louca', kind: 'normal', r: 15, hp: 35, spd: 160, beh: 'dasher', art: { shape: 'spiky', col: '#c8a03a', eyes: 2, eyeCol: '#ff3a3a', mouth: 'frown' } },
  torreta: { id: 's2_torreta', name: 'Cristal Torreta', kind: 'normal', r: 17, hp: 60, spd: 40, beh: 'spread', art: { shape: 'crystal', col: '#4fb3ff', eyes: 2, eyeCol: '#ff3a3a', mouth: 'o' } },
  bananamau: { id: 's2_bananamau', name: 'Banana Robô do Mal', kind: 'normal', r: 17, hp: 50, spd: 90, beh: 'shooter', art: { shape: 'badbanana', col: '#8a8aa8', eyes: 2, eyeCol: '#ff3a3a', mouth: 'teeth' } },
  boss4: { id: 's2_boss4', name: 'Mega Banana Robô', kind: 'boss', r: 58, hp: 3300, spd: 85, beh: 'boss', art: { shape: 'badbanana', col: '#6a6a88', eyes: 2, eyeCol: '#ff3a3a', mouth: 'teeth' } },
  // Estação Espacial
  alien: { id: 's2_alien', name: 'Alienígena Gosmento', kind: 'normal', r: 16, hp: 50, spd: 105, beh: 'shooter', art: { shape: 'blob', col: '#7dff4a', eyes: 3, eyeCol: '#1a1024', mouth: 'o', slime: '#c06bff' } },
  fantasma: { id: 's2_fantasma', name: 'Fantasma Cósmico', kind: 'normal', r: 15, hp: 40, spd: 130, beh: 'chase', art: { shape: 'ghost', col: '#c06bff', eyes: 2, eyeCol: '#fff', mouth: 'o' } },
  meteoro: { id: 's2_meteoro', name: 'Meteoro Vivo', kind: 'normal', r: 19, hp: 80, spd: 60, beh: 'chase', art: { shape: 'crystal', col: '#ff7a1a', eyes: 2, eyeCol: '#ffd21f', mouth: 'teeth' } },
  passaro: { id: 's2_passaro', name: 'Pássaro Estelar', kind: 'normal', r: 14, hp: 35, spd: 170, beh: 'dasher', art: { shape: 'bird', col: '#4fb3ff', eyes: 2, mouth: 'beak' } },
  boss5: { id: 's2_boss5', name: 'Imperador Alienígena', kind: 'boss', r: 60, hp: 4200, spd: 95, beh: 'boss', art: { shape: 'dragon', col: '#7a3ad8', eyes: 3, eyeCol: '#7dff4a', mouth: 'fangs' } },
};

const S2_WORLDS = [
  { name: 'Praia do Coco', boss: 'boss1', enemies: ['carangueijo', 'coco', 'agua', 'gaivota'], g1: '#f2d38a', g2: '#e8c470', acc: '#2a8ad8', card: 'linear-gradient(160deg,#5ac8ff,#f2d38a)', desc: 'Areia quente, caranguejos bravos e cocos zumbis.', obs: 'palm', music: { tempo: 124, scale: [0, 2, 4, 7, 9], root: 60, wave: 'triangle' } },
  { name: 'Cidade Neon', boss: 'boss2', enemies: ['ratoneon', 'morceneon', 'gosmaneon', 'caveiraneon'], g1: '#2a1a4a', g2: '#3a2460', acc: '#ff4fd8', card: 'linear-gradient(160deg,#2a0a5a,#ff4fd8)', desc: 'Ruas brilhantes dominadas pela gangue dos ratos.', obs: 'car', music: { tempo: 132, scale: [0, 3, 5, 7, 10], root: 57, wave: 'sawtooth' } },
  { name: 'Deserto Escaldante', boss: 'boss3', enemies: ['cobra', 'escorpiao', 'cacto', 'mumia'], g1: '#e8b060', g2: '#d89a48', acc: '#ff7a1a', card: 'linear-gradient(160deg,#ffb35a,#c8702a)', desc: 'Sol forte, cobras e cactos que atiram espinhos.', obs: 'cactus', music: { tempo: 120, scale: [0, 1, 4, 5, 7, 8, 10], root: 55, wave: 'square' } },
  { name: 'Fábrica Robótica', boss: 'boss4', enemies: ['robo', 'engrenagem', 'torreta', 'bananamau'], g1: '#5a5a6a', g2: '#4a4a5a', acc: '#ffd21f', card: 'linear-gradient(160deg,#8a8aa8,#3a3a4a)', desc: 'Esteiras, engrenagens e robôs feitos de banana.', obs: 'crate', music: { tempo: 136, scale: [0, 2, 3, 7, 8], root: 52, wave: 'square' } },
  { name: 'Estação Espacial', boss: 'boss5', enemies: ['alien', 'fantasma', 'meteoro', 'passaro'], g1: '#1a1438', g2: '#241c4a', acc: '#7dff4a', card: 'linear-gradient(160deg,#0a0420,#7a3ad8)', desc: 'A batalha final, em gravidade zero!', obs: 'rock', music: { tempo: 140, scale: [0, 2, 3, 5, 7, 8, 11], root: 50, wave: 'sawtooth' } },
];

const S2_GUNS = {
  pistola: { name: 'Pistola Banana', icon: 'peel', col: '#ffe14a', cd: 0.24, dmg: 11, n: 1, spread: 0.04, spd: 720, ammo: Infinity, r: 6 },
  escopeta: { name: 'Escopeta Casca', icon: 'triple', col: '#ff9a1a', cd: 0.62, dmg: 9, n: 6, spread: 0.55, spd: 640, ammo: 28, r: 6 },
  metralhadora: { name: 'Metralhadora Split', icon: 'bolt', col: '#7fe8ff', cd: 0.085, dmg: 7, n: 1, spread: 0.16, spd: 800, ammo: 160, r: 5 },
  bazuca: { name: 'Bazuca de Abacaxi', icon: 'boom', col: '#ff5a3a', cd: 0.9, dmg: 45, n: 1, spread: 0, spd: 520, ammo: 12, r: 11, boom: 90 },
  laser: { name: 'Laser Tropical', icon: 'laser', col: '#ff4fd8', cd: 0.16, dmg: 15, n: 1, spread: 0, spd: 1100, ammo: 60, r: 6, pierce: 5 },
};

Object.assign(S2_GUNS, XMAS_GUNS);

// ---------- torres ----------
// cost: [construir, nível 2, nível 3] · unlock: mundo (0-4) em que a torre passa a existir
const TD_TOWERS = {
  atira: { name: 'Bananeira Atiradora', short: 'Atiradora', icon: 'peel', col: '#ffe14a', desc: 'Atira rápido no monstro mais perto.', cost: [60, 70, 120], range: 250, cd: 0.55, dmg: 11, unlock: 0 },
  coco: { name: 'Canhão de Coco', short: 'Canhão', icon: 'boom', col: '#c8823a', desc: 'Coco que explode e acerta vários.', cost: [100, 110, 180], range: 235, cd: 1.7, dmg: 30, splash: 75, unlock: 0 },
  gelo: { name: 'Torre de Gelo', short: 'Gelo', icon: 'flake', col: '#9fe8ff', desc: 'Deixa os monstros bem lentos.', cost: [80, 90, 150], range: 205, cd: 1.0, dmg: 6, splash: 55, slow: 2.2, unlock: 0 },
  fazenda: { name: 'Plantação de Moedas', short: 'Plantação', icon: 'clover', col: '#7dff4a', desc: 'Dá moedas no fim de cada onda.', cost: [90, 100, 160], farm: [22, 38, 60], unlock: 1 },
  raio: { name: 'Torre Elétrica', short: 'Elétrica', icon: 'bolt', col: '#7fe8ff', desc: 'Raio que pula entre 3 monstros.', cost: [140, 150, 240], range: 225, cd: 1.25, dmg: 20, chain: 3, unlock: 2 },
  laser: { name: 'Laser Tropical', short: 'Laser', icon: 'laser', col: '#ff4fd8', desc: 'Raio longo que atravessa todos.', cost: [180, 180, 280], range: 340, cd: 2.0, dmg: 50, beam: true, unlock: 3 },
  ima: { name: 'Ímã Empurrador', short: 'Ímã', icon: 'magnet', col: '#ff5a5a', desc: 'Empurra os monstros para longe da árvore.', cost: [70, 80, 130], range: 190, cd: 2.6, dmg: 5, unlock: 0 },
  veneno: { name: 'Torre de Veneno', short: 'Veneno', icon: 'drop', col: '#8aff3a', desc: 'Nuvem de veneno que machuca aos poucos.', cost: [110, 110, 180], range: 215, cd: 1.4, dmg: 7, splash: 70, unlock: 1 },
  cura: { name: 'Fonte de Cura', short: 'Cura', icon: 'heart', col: '#ff4f7a', desc: 'Cura a árvore durante as ondas.', cost: [120, 130, 200], heal: [3, 5, 8], unlock: 1 },
  sino: { name: 'Sino Atordoante', short: 'Sino', icon: 'bell', col: '#ffc83a', desc: 'BLÉM! Deixa os monstros tontos e parados.', cost: [130, 140, 220], range: 200, cd: 4.5, dmg: 4, unlock: 2 },
  sniper: { name: 'Torre Sniper', short: 'Sniper', icon: 'scope', col: '#e8e8ff', desc: 'Tiro gigante no monstro mais forte, de muito longe.', cost: [160, 170, 260], range: 520, cd: 2.4, dmg: 75, unlock: 2 },
  meteoro: { name: 'Torre de Meteoros', short: 'Meteoro', icon: 'meteor', col: '#ff7a1a', desc: 'Chama um meteoro que explode tudo em volta.', cost: [200, 200, 300], range: 430, cd: 4.2, dmg: 85, splash: 115, unlock: 3 },
};
const TD_ORDER = ['atira', 'coco', 'gelo', 'ima', 'fazenda', 'veneno', 'cura', 'raio', 'sino', 'sniper', 'laser', 'meteoro'];
const TD_GUN_UNLOCK = { pistola: -1, escopeta: 0, metralhadora: 1, bazuca: 2, laser: 3 }; // vencer o mundo N libera a arma
const TD_WAVES = 8; // a última onda é a do chefão

// ---------- estado ----------
const S2 = {
  g: null, spr: {}, heroSpr: null,
  active() { return STATE === 's2' || STATE === 's2pause' || STATE === 's2over'; },
  skinDef(id) { const it = id && XMAS_SHOP.s2.find(q => q.id === id); return it ? { body: it.gold ? '#ffc21a' : '#ffe14a', acc: it.ref, face: 'cool' } : { body: '#ffe14a', acc: 'cowboy', face: 'cool' }; },
  skinSprite(id) { this.skins = this.skins || {}; return this.skins[id || 'base'] || (this.skins[id || 'base'] = makeBananaSprite(this.skinDef(id), 64)); },
  heroSprite() { const sk = save.xmas && save.xmas.skin && xOwn(save.xmas.skin) ? save.xmas.skin : null; return this.skinSprite(sk); },
  enemySprite(def) { return this.spr[def.id] || (this.spr[def.id] = makeEnemySprite(def)); },
  prog() {
    if (!save.td) {
      // quem já tinha vencido mundos na versão antiga continua com eles liberados
      const old = save.s2 && save.s2.worlds;
      save.td = { worlds: [0, 1, 2, 3, 4].map(i => ({ stars: old && old[i] && old[i].arena ? 1 : 0 })), gun: 'pistola' };
    }
    return save.td;
  },
  unlocked(i) { return i === 0 || this.prog().worlds[i - 1].stars > 0; },
  gunOk(k) { if (XMAS_GUNS[k]) return xOwn(k); const u = TD_GUN_UNLOCK[k]; return u === -1 || (u != null && this.prog().worlds[u].stars > 0); },
  towerOk(k, wi) { return TD_TOWERS[k].unlock <= wi; },

  // ---------- menus ----------
  titleBtn() { const b = $('s2btn'); if (!b) return; b.textContent = '🌳 Temporada 2'; b.classList.remove('locked'); }, // liberada para todo mundo
  renderMenu() {
    const pr = this.prog(); if (!this.gunOk(pr.gun)) pr.gun = 'pistola';
    $('s2hero').src = this.heroSprite().c.toDataURL();
    $('s2ctrl').textContent = IS_TOUCH ? 'Controles: arraste o dedo para andar. Pare em cima de um círculo ✚ para construir. Sua banana atira sozinha.' : 'Controles: WASD ou setas para andar. Pare em cima de um círculo ✚ e use os botões (ou as teclas 1 a 0) para construir. Sua banana atira sozinha.';
    $('s2guns').innerHTML = Object.keys(S2_GUNS).map(k => {
      const G2 = S2_GUNS[k], ok = this.gunOk(k), u = TD_GUN_UNLOCK[k];
      const why = ok ? '' : XMAS_GUNS[k] ? 'Lojinha de Natal' : 'Vença o mundo ' + (u + 1);
      return `<button class="s2gunb ${pr.gun === k ? 'on' : ''} ${ok ? '' : 'lock'}" data-s2gun="${k}" ${ok ? '' : 'disabled'} title="${esc(G2.name)}"><img src="${iconURL(G2.icon, G2.col, 56)}" alt=""><span>${esc(G2.name)}</span>${why ? `<small>🔒 ${esc(why)}</small>` : ''}</button>`;
    }).join('');
    $('s2grid').innerHTML = S2_WORLDS.map((w, i) => {
      const un = this.unlocked(i), st = pr.worlds[i].stars;
      const newT = TD_ORDER.filter(k => TD_TOWERS[k].unlock === i && i > 0).map(k => TD_TOWERS[k].name);
      return `<div class="s2w ${un ? '' : 'lock'}" style="background:${w.card}"><h3>${i + 1}. ${esc(w.name)}</h3><div class="stars">${'★'.repeat(st)}<span style="opacity:.35">${'★'.repeat(3 - st)}</span></div><p>${esc(w.desc)}</p>
        <p class="muted" style="color:#fff">Chefão: <b>${esc(S2E[w.boss].name)}</b>${newT.length ? `<br>Torre nova: <b>${esc(newT.join(', '))}</b>` : ''}</p>
        <div class="row"><button class="btn grn" data-s2a="${i}" ${un ? '' : 'disabled'}>${st ? 'Jogar de novo' : 'Defender!'}</button></div>
        ${un ? '' : `<div class="lk">🔒 Vença o mundo ${i}</div>`}</div>`;
    }).join('');
  },

  // ---------- partida ----------
  start(wi) {
    Audio.init(); hideGameUI();
    const W = S2_WORLDS[wi], AW = 1900, AH = 1400, cx = AW / 2, cy = AH / 2;
    // canteiros de construção: anel de dentro (6) e anel de fora (8)
    const pads = [];
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; pads.push({ x: cx + Math.cos(a) * 235, y: cy + Math.sin(a) * 195, t: null }); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; pads.push({ x: cx + Math.cos(a) * 470, y: cy + Math.sin(a) * 380, t: null }); }
    // portões por onde os monstros chegam
    const gates = [{ x: cx, y: 30, n: 'Norte' }, { x: AW - 30, y: cy, n: 'Leste' }, { x: cx, y: AH - 30, n: 'Sul' }, { x: 30, y: cy, n: 'Oeste' }];
    const R = rng(wi * 977 + 13), obs = [];
    for (let k = 0; k < 60 && obs.length < 11; k++) {
      const x = 120 + R() * (AW - 240), y = 120 + R() * (AH - 240), r = 30 + R() * 16;
      if (Math.hypot((x - cx) / 1.2, y - cy) < 560) continue; // longe da árvore e dos canteiros
      if (Math.abs(x - cx) < 110 || Math.abs(y - cy) < 110) continue; // caminhos dos portões livres
      if (obs.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r + 60)) continue;
      obs.push({ x, y, r, seed: (R() * 1e6) | 0 });
    }
    const pr = this.prog(), gun = this.gunOk(pr.gun) ? pr.gun : 'pistola';
    const treeMax = 100 + wi * 25;
    this.g = {
      wi, W, AW, AH, t: 0, wave: 0, phase: 'build', breakT: 25, toSpawn: 0, spawnT: 0, coins: 180 + wi * 50, earned: 0, kills: 0, obs, pads, gates, active: [],
      tree: { x: cx, y: cy, r: 62, hp: treeMax, max: treeMax, fl: 0, sway: 0 },
      p: { x: cx, y: cy + 120, hearts: 5, maxHearts: 5, inv: 0, ko: 0, spd: 250, dmg: 1, fire: 0, aim: -Math.PI / 2, gun, shield: 0, shieldMax: 0, magnet: 110, walk: 0, kick: 0 },
      en: [], bul: [], eb: [], lat: [], picks: [], parts: [], texts: [], beams: [], warns: [], boss: null, shake: 0, banner: null, cam: { x: cx, y: cy + 60 },
      onPad: null, nearTree: false, bossDone: false,
    };
    const g = this.g, P = g.p;
    if (xOwn('u_ceia')) { P.maxHearts++; P.hearts++; } if (xOwn('u_patins')) P.spd *= 1.2; if (xOwn('u_chocolate')) P.dmg *= 1.15; if (xOwn('u_globo')) P.shieldMax++; if (xOwn('u_meia')) P.magnet += 110;
    if (xOwn('x_rena')) g.pet = { x: P.x - 40, y: P.y - 40, cd: 0.5, t: 0 };
    g.turrets = []; g.freezeT = 0; g.bellT = 15;
    this.pickGates();
    STATE = 's2'; $('s2hud').classList.add('on'); this.hud(true);
    this.banner('DEFENDA A ÁRVORE!', 'Pare em um círculo ✚ para construir torres', '#7dff4a');
    Audio.startMusic(W.music);
  },
  pickGates() { // quais portões abrem na próxima onda
    const g = this.g, n = Math.min(4, 1 + Math.floor((g.wave + 1) / 2) + (g.wi >= 3 ? 1 : 0)), all = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    g.active = (g.wave + 1 >= TD_WAVES ? [0, 1, 2, 3] : all.slice(0, Math.max(1, n)));
  },
  startWave() {
    const g = this.g; if (g.phase !== 'build') return;
    if (g.breakT > 1 && g.wave > 0) { const b = Math.round(g.breakT) * 2; g.coins += b; this.text(g.p.x, g.p.y - 60, '+' + b + ' pela pressa!', '#ffd21f', 1.2); }
    g.wave++; g.phase = 'wave'; g.p.shield = g.p.shieldMax; g.spawnT = 1;
    if (g.wave > 1 && xOwn('x_estrela')) { if (g.p.hearts < g.p.maxHearts) g.p.hearts++; g.tree.hp = Math.min(g.tree.max, g.tree.hp + 5); }
    if (xOwn('x_boneco')) g.turrets = [{ x: g.tree.x + 95, y: g.tree.y + 40, cd: 1, t: 0, life: 999 }];
    if (g.wave < TD_WAVES) { g.toSpawn = 6 + g.wave * 3 + g.wi * 2; this.banner('ONDA ' + g.wave + ' DE ' + TD_WAVES, g.wave === TD_WAVES - 1 ? 'A próxima é a do chefão!' : 'Proteja a árvore!'); Audio.play('warn'); }
    else { g.toSpawn = 6 + g.wi * 2; g.bossPending = 3; this.banner('CHEFÃO!', S2E[g.W.boss].name, '#ff5a5a'); Audio.play('roar'); }
    this.hud(true);
  },
  endWave() {
    const g = this.g; g.phase = 'build'; g.breakT = 14;
    let farm = 0; for (const pd of g.pads) if (pd.t && pd.t.k === 'fazenda') farm += TD_TOWERS.fazenda.farm[pd.t.lv - 1];
    if (xOwn('x_chuva')) farm += 20 + g.wi * 5;
    // moedas que ficaram no chão voam até você
    let left = 0; for (const q of g.picks) if (q.type === 'coin') { left += q.v; q.got = true; }
    g.picks = g.picks.filter(q => !q.got);
    const tot = farm + left; if (tot) { g.coins += tot; g.earned += tot; }
    if (farm) this.text(g.tree.x, g.tree.y - 120, '+' + farm + ' da colheita!', '#7dff4a', 1.6);
    this.banner('ONDA ' + g.wave + ' VENCIDA!', 'Construa e melhore suas torres', '#ffd21f'); Audio.play('level');
    this.pickGates(); this.hud(true);
  },
  banner(t, s, col) { this.g.banner = { t, s, col: col || '#ffd21f', life: 2.6 }; },
  spawn(key, x, y) {
    const g = this.g, def = S2E[key], boss = def.kind === 'boss';
    if (x == null) { const G = g.gates[g.active[(Math.random() * g.active.length) | 0]]; x = G.x + (G.x === g.AW / 2 ? (Math.random() - 0.5) * 160 : 0); y = G.y + (G.y === g.AH / 2 ? (Math.random() - 0.5) * 160 : 0); }
    const hpM = boss ? 0.95 : [1, 0.92, 0.7, 0.67, 0.69][g.wi] * (1 + 0.15 * g.wi) * (1 + 0.16 * (g.wave - 1)); // os monstros dos mundos finais já nascem mais fortes
    const e = { def, x, y, hp: def.hp * hpM, max: def.hp * hpM, r: def.r, t: Math.random() * 3, fl: 0, st: 0, cd: 1.5 + Math.random() * 1.5, spawnIn: 0.5, phase: 0, pat: 0, patT: 2, bite: 0, slowT: 0 };
    g.en.push(e); if (boss) { g.boss = e; e.spawnIn = 1.2; }
    return e;
  },
  pause() {
    if (STATE !== 's2') return; STATE = 's2pause';
    const g = this.g;
    msgBox('PAUSA', `<p>${esc(g.W.name)} · Onda ${Math.max(1, g.wave)}/${TD_WAVES}</p><p>Árvore: ${Math.ceil(g.tree.hp)}/${g.tree.max}</p>`, [['Continuar', 'grn', () => { STATE = 's2'; }], ['Desistir', 'red', () => this.leave()]]);
  },
  leave() { $('s2hud').classList.remove('on'); $('tdpanel').classList.remove('on'); Audio.stopMusic(); this.addCoins(); this.g = null; STATE = 'menu'; UI.go('s2'); },
  payout() { const g = this.g; let c = Math.round(g.earned * 0.5 + g.kills * (1 + g.wi * 0.5)); if (xOwn('u_meia')) c = Math.round(c * 1.25); return c; },
  addCoins(bonus = 0) { const g = this.g; if (!g || g.paid) return 0; g.paid = true; const c = this.payout() + bonus; save.coins += c; save.totalCoins += c; writeSave(); return c; },

  // ---------- construir ----------
  build(k) {
    const g = this.g, pd = g.onPad; if (!g || !pd || pd.t || STATE !== 's2') return;
    const T = TD_TOWERS[k]; if (!T || !this.towerOk(k, g.wi)) return;
    if (g.coins < T.cost[0]) { this.text(g.p.x, g.p.y - 60, 'Moedas insuficientes', '#ff8a9a', 1); Audio.play('hurt'); return; }
    g.coins -= T.cost[0]; pd.t = { k, lv: 1, cd: 0.4, spent: T.cost[0], aim: 0, kick: 0 };
    Audio.play('buy'); this.text(pd.x, pd.y - 60, T.name + '!', T.col, 1.2);
    for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28; this.part(pd.x, pd.y, Math.cos(a) * 160, Math.sin(a) * 160, 0.5, 7, T.col); }
    this.panel(true);
  },
  upgrade() {
    const g = this.g, pd = g.onPad; if (!g || !pd || !pd.t || pd.t.lv >= 3) return;
    const T = TD_TOWERS[pd.t.k], c = T.cost[pd.t.lv];
    if (g.coins < c) { this.text(g.p.x, g.p.y - 60, 'Moedas insuficientes', '#ff8a9a', 1); Audio.play('hurt'); return; }
    g.coins -= c; pd.t.lv++; pd.t.spent += c; Audio.play('evolve'); this.text(pd.x, pd.y - 70, 'NÍVEL ' + pd.t.lv + '!', '#ffd21f', 1.2);
    this.panel(true);
  },
  sell() {
    const g = this.g, pd = g.onPad; if (!g || !pd || !pd.t) return;
    const back = Math.round(pd.t.spent * 0.6); g.coins += back; pd.t = null; Audio.play('coin'); this.text(pd.x, pd.y - 50, '+' + back, '#ffd21f', 1);
    this.panel(true);
  },
  water() {
    const g = this.g; if (!g || !g.nearTree || g.tree.hp >= g.tree.max) return;
    const c = 40 + g.wi * 5; if (g.coins < c) { this.text(g.p.x, g.p.y - 60, 'Moedas insuficientes', '#ff8a9a', 1); Audio.play('hurt'); return; }
    g.coins -= c; g.tree.hp = Math.min(g.tree.max, g.tree.hp + 25); Audio.play('pick'); this.text(g.tree.x, g.tree.y - 110, '+25 💧', '#4fb3ff', 1.2);
    for (let i = 0; i < 16; i++) this.part(g.tree.x + (Math.random() - 0.5) * 120, g.tree.y - 140 + Math.random() * 40, 0, 220, 0.6, 5, '#4fb3ff');
    this.panel(true);
  },
  tstat(t) { // números da torre no nível atual
    const T = TD_TOWERS[t.k], m = t.lv - 1;
    return { range: (T.range || 0) * (1 + 0.12 * m), cd: (T.cd || 1) * Math.pow(0.88, m), dmg: (T.dmg || 0) * Math.pow(1.65, m) * this.g.p.dmg };
  },
  panel(force) {
    const g = this.g, el = $('tdpanel'); if (!g) { el.classList.remove('on'); return; }
    const pd = g.onPad, key = pd ? (g.pads.indexOf(pd) + ':' + (pd.t ? pd.t.k + pd.t.lv : '-') + ':' + g.coins) : g.nearTree && g.tree.hp < g.tree.max ? 'tree:' + g.coins + ':' + Math.ceil(g.tree.hp) : '';
    if (!force && key === this._pk) return; this._pk = key;
    if (!key) { el.classList.remove('on'); return; }
    let h = '';
    if (pd && !pd.t) {
      h = '<div class="tdt">Construir torre</div><div class="tdgrid">' + TD_ORDER.map((k, i) => {
        const T = TD_TOWERS[k], ok = this.towerOk(k, g.wi), can = ok && g.coins >= T.cost[0];
        return `<button class="tdb ${can ? '' : 'no'}" data-td="${k}" ${ok ? '' : 'disabled'} title="${esc(T.desc)}"><img src="${iconURL(T.icon, T.col, 48)}" alt=""><b>${esc(T.short)}</b><span>${ok ? '🪙 ' + T.cost[0] : '🔒 Mundo ' + (T.unlock + 1)}</span>${IS_TOUCH || i > 9 ? '' : `<i>${(i + 1) % 10}</i>`}</button>`;
      }).join('') + '</div>';
    } else if (pd && pd.t) {
      const T = TD_TOWERS[pd.t.k], lv = pd.t.lv, up = lv < 3 ? T.cost[lv] : 0, back = Math.round(pd.t.spent * 0.6);
      h = `<div class="tdt"><img src="${iconURL(T.icon, T.col, 40)}" alt="">${esc(T.name)} <span style="color:var(--yel)">${'★'.repeat(lv)}</span></div><p class="tdd">${esc(T.desc)}${T.farm ? ' Agora: +' + T.farm[lv - 1] + ' por onda.' : ''}</p>
        <div class="tdrow">${lv < 3 ? `<button class="btn grn sm ${g.coins >= up ? '' : 'no'}" data-tdup="1">⬆ Melhorar · 🪙 ${up}</button>` : '<span class="tdmax">NÍVEL MÁXIMO</span>'}<button class="btn red sm" data-tdsell="1">Vender · +${back}</button></div>`;
    } else {
      const c = 40 + g.wi * 5;
      h = `<div class="tdt">🌳 Árvore ${Math.ceil(g.tree.hp)}/${g.tree.max}</div><div class="tdrow"><button class="btn sm ${g.coins >= c ? '' : 'no'}" data-tdwater="1" style="background:linear-gradient(#8fd0ff,#3a8ae8);color:#fff">💧 Regar +25 · 🪙 ${c}</button></div>`;
    }
    el.innerHTML = h; el.classList.add('on');
  },

  // ---------- entrada ----------
  inp: { move: null, mouse: null },
  pdown(e) {
    if (STATE !== 's2') return; Audio.init();
    const I = this.inp;
    if (e.pointerType === 'mouse') { I.mouse = { x: e.clientX, y: e.clientY }; return; }
    try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    if (!I.move) I.move = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 };
  },
  pmove(e) {
    const I = this.inp;
    if (e.pointerType === 'mouse') { if (I.mouse) { I.mouse.x = e.clientX; I.mouse.y = e.clientY; } return; }
    const st = I.move; if (!st || st.id !== e.pointerId) return;
    let dx = e.clientX - st.ox, dy = e.clientY - st.oy; const d = Math.hypot(dx, dy), m = 55;
    if (d > m) { st.ox += dx / d * (d - m); st.oy += dy / d * (d - m); dx = dx / d * m; dy = dy / d * m; }
    st.x = dx / m; st.y = dy / m;
  },
  pup(e) {
    const I = this.inp;
    if (e.pointerType === 'mouse') { I.mouse = null; return; }
    if (I.move && I.move.id === e.pointerId) I.move = null;
  },

  // ---------- atualização ----------
  frame(dt) {
    if (STATE === 's2' && this.g) { const steps = dt > 0.025 ? 2 : 1; for (let i = 0; i < steps; i++) this.update(dt / steps); }
    if (this.g) this.render(dt); else { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#1a0f2e'; ctx.fillRect(0, 0, VW, VH); }
    this.hudAcc = (this.hudAcc || 0) + dt; if (this.hudAcc > 0.1 && this.g) { this.hudAcc = 0; this.hud(); this.panel(); }
  },
  update(dt) {
    const g = this.g, p = g.p, I = this.inp, K = input.keys, tr = g.tree; g.t += dt;
    if (g.lat.length) { const due = g.lat.filter(l => l.t <= g.t); g.lat = g.lat.filter(l => l.t > g.t); for (const l of due) l.fn(); if (this.g !== g || STATE !== 's2') return; }
    // movimento
    let mx = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0), my = (K.KeyS || K.ArrowDown ? 1 : 0) - (K.KeyW || K.ArrowUp ? 1 : 0);
    if (I.move) { mx = I.move.x; my = I.move.y; if (Math.hypot(mx, my) < 0.15) mx = my = 0; }
    else if (I.mouse) { const z = this.zoom(), wx = g.cam.x + (I.mouse.x - VW / 2) / z, wy = g.cam.y + (I.mouse.y - VH / 2) / z, dx = wx - p.x, dy = wy - p.y, d = Math.hypot(dx, dy); if (d > 12) { mx = dx / d; my = dy / d; } }
    const ml = Math.hypot(mx, my); if (ml > 1) { mx /= ml; my /= ml; }
    p.inv -= dt; p.kick = Math.max(0, p.kick - dt * 8);
    if (p.ko > 0) { p.ko -= dt; if (p.ko <= 0) { p.hearts = p.maxHearts; p.x = tr.x; p.y = tr.y + 110; p.inv = 2; this.text(p.x, p.y - 50, 'VOLTEI!', '#7dff4a', 1); } }
    else {
      if (ml > 0.1) { p.walk += dt * 10; if (Math.abs(mx) > 0.2) p.face = mx < 0 ? -1 : 1; }
      p.x += mx * p.spd * dt; p.y += my * p.spd * dt;
      p.x = Math.max(24, Math.min(g.AW - 24, p.x)); p.y = Math.max(24, Math.min(g.AH - 24, p.y));
      for (const o of g.obs) this.push(p, o.x, o.y, o.r + 20);
      this.push(p, tr.x, tr.y, tr.r + 18);
    }
    // canteiro embaixo da banana
    let pad = null; if (p.ko <= 0) for (const pd of g.pads) if (Math.hypot(pd.x - p.x, pd.y - p.y) < 46) pad = pd;
    const nearT = p.ko <= 0 && Math.hypot(tr.x - p.x, tr.y - p.y) < tr.r + 70;
    if (pad !== g.onPad || nearT !== g.nearTree) { g.onPad = pad; g.nearTree = nearT; this.panel(true); }
    // tiro automático da banana
    p.fire -= dt;
    if (p.ko <= 0 && p.fire <= 0) { const e = this.nearest(p.x, p.y, 380); if (e) { p.aim = Math.atan2(e.y - p.y, e.x - p.x); this.shoot(); } }
    // fases
    if (g.phase === 'build') {
      g.breakT -= dt; if (g.breakT <= 0) this.startWave();
    } else {
      g.spawnT -= dt;
      if (g.toSpawn > 0 && g.spawnT <= 0) {
        const n = Math.min(g.toSpawn, 1 + ((Math.random() * (1 + g.wave * 0.4)) | 0));
        for (let i = 0; i < n; i++) this.spawn(g.W.enemies[(Math.random() * Math.min(4, 1 + Math.ceil(g.wave / 2))) | 0]);
        g.toSpawn -= n; g.spawnT = Math.max(0.45, 1.5 - g.wave * 0.12 - g.wi * 0.05);
      }
      if (g.bossPending) { g.bossPending -= dt; if (g.bossPending <= 0) { g.bossPending = 0; const G = g.gates[0]; this.spawn(g.W.boss, G.x, G.y + 60); } }
      if (g.wave >= TD_WAVES && g.boss && g.toSpawn <= 0 && g.en.length < 8) { g.spawnT -= dt; if (g.spawnT <= -3) { g.spawnT = 0; this.spawn(g.W.enemies[(Math.random() * 4) | 0]); } }
      if (g.wave < TD_WAVES && g.toSpawn <= 0 && g.en.length === 0) this.endWave();
    }
    this.updateTowers(dt); this.updateHelpers(dt); this.updateEnemies(dt); this.updateBullets(dt);
    // coleta
    for (const q of g.picks) {
      q.t += dt; if (p.ko > 0) continue; const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d < p.magnet) { q.x += (p.x - q.x) / d * 460 * dt; q.y += (p.y - q.y) / d * 460 * dt; }
      if (d < 28) { q.got = true; if (q.type === 'coin') { g.coins += q.v; g.earned += q.v; Audio.play('coin'); } else { if (p.hearts < p.maxHearts) p.hearts++; else { g.coins += 5; g.earned += 5; } Audio.play('pick'); } }
    }
    g.picks = g.picks.filter(q => !q.got && q.t < 30);
    for (const q of g.parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.92; q.vy *= 0.92; q.t -= dt; } g.parts = g.parts.filter(q => q.t > 0);
    for (const q of g.texts) { q.y -= 40 * dt; q.t -= dt; } g.texts = g.texts.filter(q => q.t > 0);
    for (const b of g.beams) b.t -= dt; g.beams = g.beams.filter(b => b.t > 0);
    for (const w of g.warns) w.t -= dt; g.warns = g.warns.filter(w => w.t > 0);
    g.shake = Math.max(0, g.shake - dt * 40); tr.fl = Math.max(0, tr.fl - dt); tr.sway += dt;
    if (g.banner) { g.banner.life -= dt; if (g.banner.life <= 0) g.banner = null; }
    const fx = p.ko > 0 ? tr.x : p.x, fy = p.ko > 0 ? tr.y : p.y;
    g.cam.x = lerp(g.cam.x, fx, Math.min(1, dt * 6)); g.cam.y = lerp(g.cam.y, fy, Math.min(1, dt * 6));
    { const z = this.zoom(), hw = VW / 2 / z, hh = VH / 2 / z, pad = 60; g.cam.x = hw * 2 > g.AW + pad * 2 ? g.AW / 2 : Math.max(hw - pad, Math.min(g.AW - hw + pad, g.cam.x)); g.cam.y = hh * 2 > g.AH + pad * 2 ? g.AH / 2 : Math.max(hh - pad - 40, Math.min(g.AH - hh + pad, g.cam.y)); }
  },
  push(a, x, y, m) { const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy); if (d < m && d > 0) { a.x = x + dx / d * m; a.y = y + dy / d * m; } },
  strongest(x, y, R) { let b = null, bh = -1; for (const e of this.g.en) { if (e.spawnIn > 0 || e.hp <= 0) continue; if (Math.hypot(e.x - x, e.y - y) - e.r > R) continue; const h = e.hp + (e.def.kind === 'boss' ? 1e6 : 0); if (h > bh) { bh = h; b = e; } } return b; },
  randomIn(x, y, R) { const l = this.g.en.filter(e => e.spawnIn <= 0 && e.hp > 0 && Math.hypot(e.x - x, e.y - y) - e.r < R); return l.length ? l[(Math.random() * l.length) | 0] : null; },
  nearest(x, y, R, skip) { let b = null, bd = R; for (const e of this.g.en) { if (e.spawnIn > 0 || e.hp <= 0 || (skip && skip.has(e))) continue; const d = Math.hypot(e.x - x, e.y - y) - e.r; if (d < bd) { bd = d; b = e; } } return b; },
  shoot() {
    const g = this.g, p = g.p, G2 = S2_GUNS[p.gun];
    p.fire = G2.cd * (G2.n > 1 ? 1.15 : 1.35); // um pouco mais devagar que antes: as torres são as estrelas
    for (let i = 0; i < G2.n; i++) {
      const off = G2.n > 1 ? (i / (G2.n - 1) - 0.5) * G2.spread : (Math.random() - 0.5) * G2.spread;
      const a = p.aim + off;
      g.bul.push({ x: p.x + Math.cos(p.aim) * 28, y: p.y + Math.sin(p.aim) * 28 + 4, vx: Math.cos(a) * G2.spd, vy: Math.sin(a) * G2.spd, dmg: G2.dmg * p.dmg, r: G2.r, col: G2.col, pierce: G2.pierce || 0, boom: G2.boom, life: G2.life || 0.9, hit: new Set(), gun: p.gun, slow: G2.slow || 0, bounce: G2.bounce || 0, split: G2.split || 0 });
    }
    p.kick = 1; Audio.play(G2.boom ? 'boom' : 'shoot');
  },
  updateTowers(dt) {
    const g = this.g;
    for (const pd of g.pads) {
      const t = pd.t; if (!t) continue; const T = TD_TOWERS[t.k]; t.kick = Math.max(0, t.kick - dt * 5);
      if (T.heal) { if (g.phase === 'wave' && g.tree.hp < g.tree.max) { t.cd -= dt; if (t.cd <= 0) { t.cd = 5; t.kick = 1; const h = T.heal[t.lv - 1]; g.tree.hp = Math.min(g.tree.max, g.tree.hp + h); this.text(g.tree.x, g.tree.y - 120, '+' + h + ' ♥', '#ff4f7a', 1); for (let i = 0; i < 6; i++) this.part(pd.x + (Math.random() - 0.5) * 30, pd.y - 50, (g.tree.x - pd.x) * 1.2, (g.tree.y - 60 - pd.y) * 1.2, 0.7, 7, '#ff4f7a'); } } continue; }
      if (T.farm) continue;
      t.cd -= dt; if (t.cd > 0) continue;
      const S = this.tstat(t), e = t.k === 'sniper' ? this.strongest(pd.x, pd.y, S.range) : t.k === 'meteoro' ? this.randomIn(pd.x, pd.y, S.range) : this.nearest(pd.x, pd.y, S.range); if (!e) { t.cd = 0.15; continue; }
      t.cd = S.cd; t.aim = Math.atan2(e.y - pd.y, e.x - pd.x); t.kick = 1;
      const ox = pd.x, oy = pd.y - 46;
      if (t.k === 'atira') { const a = Math.atan2(e.y - oy, e.x - ox); g.bul.push({ x: ox, y: oy, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760, dmg: S.dmg, r: 6, col: T.col, pierce: t.lv >= 3 ? 1 : 0, life: 0.8, hit: new Set(), gun: 'tower' }); Audio.play('shoot'); }
      else if (t.k === 'coco') { const a = Math.atan2(e.y - oy, e.x - ox), d = Math.hypot(e.x - ox, e.y - oy); g.bul.push({ x: ox, y: oy, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, dmg: S.dmg, r: 10, col: T.col, pierce: 0, life: Math.min(0.9, d / 520 + 0.05), boom: T.splash * (1 + 0.15 * (t.lv - 1)), hit: new Set(), gun: 'coco' }); }
      else if (t.k === 'gelo') { const R = T.splash * (1 + 0.15 * (t.lv - 1)); for (const o of g.en) if (o.spawnIn <= 0 && Math.hypot(o.x - e.x, o.y - e.y) < R + o.r) { o.slowT = T.slow + 0.5 * (t.lv - 1); this.dmg(o, S.dmg); } g.beams.push({ x1: ox, y1: oy, x2: e.x, y2: e.y, col: '#bfe9ff', t: 0.18, w: 7 }); g.beams.push({ ring: 1, x: e.x, y: e.y, r: R, col: '#bfe9ff', t: 0.3 }); Audio.play('zap'); }
      else if (t.k === 'raio') { let src = { x: ox, y: oy }, cur = e; const hit = new Set(); for (let j = 0; j < T.chain + (t.lv - 1) && cur; j++) { hit.add(cur); g.beams.push({ x1: src.x, y1: src.y, x2: cur.x, y2: cur.y, col: T.col, t: 0.2, w: 5, zig: 1 }); this.dmg(cur, S.dmg * (j === 0 ? 1 : 0.75)); src = cur; cur = this.nearest(cur.x, cur.y, 170, hit); } Audio.play('zap'); }
      else if (t.k === 'ima') { const R = S.range; let n = 0; for (const o of g.en) { if (o.spawnIn > 0 || Math.hypot(o.x - pd.x, o.y - pd.y) > R + o.r) continue; n++; this.dmg(o, S.dmg); if (o.def.kind === 'boss') continue; const dx = o.x - g.tree.x, dy = o.y - g.tree.y, d = Math.hypot(dx, dy) || 1, f = 80 + 25 * (t.lv - 1); o.x += dx / d * f; o.y += dy / d * f; o.mode = null; } g.beams.push({ ring: 1, x: pd.x, y: pd.y - 20, r: R, col: T.col, t: 0.35 }); if (n) Audio.play('zap'); }
      else if (t.k === 'veneno') { const R = T.splash * (1 + 0.15 * (t.lv - 1)); for (const o of g.en) if (o.spawnIn <= 0 && Math.hypot(o.x - e.x, o.y - e.y) < R + o.r) { o.poisonT = 4; o.poisonD = Math.max(o.poisonD || 0, S.dmg); } g.beams.push({ ring: 1, x: e.x, y: e.y, r: R, col: T.col, t: 0.4 }); for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28, r = Math.random() * R; this.part(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r, 0, -30, 0.8, 9, 'rgba(138,255,58,0.7)'); } Audio.play('pick'); }
      else if (t.k === 'sino') { const R = S.range, st = 1.2 + 0.4 * (t.lv - 1); for (const o of g.en) if (o.spawnIn <= 0 && Math.hypot(o.x - pd.x, o.y - pd.y) < R + o.r) { o.stunT = o.def.kind === 'boss' ? 0.4 : st; this.dmg(o, S.dmg); } g.beams.push({ ring: 1, x: pd.x, y: pd.y - 30, r: R, col: T.col, t: 0.45 }); this.text(pd.x, pd.y - 100, 'BLÉM!', T.col, 0.8); Audio.play('level'); }
      else if (t.k === 'sniper') { this.dmg(e, S.dmg); g.beams.push({ x1: ox, y1: oy, x2: e.x, y2: e.y, col: T.col, t: 0.22, w: 4 }); for (let i = 0; i < 8; i++) { const a = Math.random() * 6.28; this.part(e.x, e.y, Math.cos(a) * 160, Math.sin(a) * 160, 0.35, 5, '#fff'); } Audio.play('shoot'); }
      else if (t.k === 'meteoro') { const R = T.splash * (1 + 0.12 * (t.lv - 1)), mx = e.x, my = e.y, dm = S.dmg; g.warns.push({ x: mx, y: my, r: R, t: 0.8, T: 0.8 }); this.later(0.8, () => { this.boom(mx, my, R, dm); g.shake = Math.max(g.shake, 12); }); }
      else if (t.k === 'laser') { const a = Math.atan2(e.y - oy, e.x - ox), L = S.range + 60, x2 = ox + Math.cos(a) * L, y2 = oy + Math.sin(a) * L; for (const o of g.en) { if (o.spawnIn > 0) continue; const u = ((o.x - ox) * Math.cos(a) + (o.y - oy) * Math.sin(a)); if (u < 0 || u > L) continue; const px = ox + Math.cos(a) * u, py = oy + Math.sin(a) * u; if (Math.hypot(o.x - px, o.y - py) < o.r + 14) this.dmg(o, S.dmg); } g.beams.push({ x1: ox, y1: oy, x2, y2, col: T.col, t: 0.28, w: 12 + t.lv * 3 }); Audio.play('zap'); }
    }
  },
  updateHelpers(dt) {
    const g = this.g, p = g.p;
    const fire = (x, y, e, dmg, col) => { const a = Math.atan2(e.y - y, e.x - x); g.bul.push({ x, y, vx: Math.cos(a) * 700, vy: Math.sin(a) * 700, dmg: dmg * p.dmg, r: 6, col, pierce: 0, life: 1, hit: new Set(), gun: 'helper' }); };
    if (g.pet) { const P = g.pet; P.t += dt; const bx = p.ko > 0 ? g.tree.x : p.x, by = p.ko > 0 ? g.tree.y : p.y, tx = bx - 46 + Math.cos(P.t * 2) * 10, ty = by - 56 + Math.sin(P.t * 3) * 8; P.x = lerp(P.x, tx, Math.min(1, dt * 6)); P.y = lerp(P.y, ty, Math.min(1, dt * 6));
      P.cd -= dt; if (P.cd <= 0) { const e = this.nearest(P.x, P.y, 420); if (e) { P.cd = 0.5; fire(P.x, P.y, e, 8, '#ffd21f'); } } }
    for (const T of g.turrets || []) { T.t += dt; T.cd -= dt; if (T.cd <= 0) { const e = this.nearest(T.x, T.y, 420); if (e) { T.cd = 0.42; fire(T.x, T.y - 20, e, 9, '#bfe9ff'); } } }
    if (xOwn('x_sino') && g.phase === 'wave') { g.bellT -= dt; if (g.bellT <= 0) { g.bellT = 15; g.freezeT = 2; Audio.play('level'); this.text(g.tree.x, g.tree.y - 130, 'BLÉM! CONGELOU!', '#bfe9ff', 1.2); } }
    if (g.freezeT > 0) g.freezeT -= dt;
  },
  later(d, fn) { this.g.lat.push({ t: this.g.t + d, fn }); },
  ebullet(x, y, a, spd, r = 8, col = '#ff4a6a') { this.g.eb.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r, col, life: 5 }); },
  hitTree(v) { const g = this.g, tr = g.tree; if (g.over) return; tr.hp -= v; tr.fl = 0.15; g.treeHit = true; if (Math.random() < 0.4) this.text(tr.x + (Math.random() - 0.5) * 60, tr.y - 90, '-' + Math.round(v), '#ff8a9a', 0.6); if (tr.hp <= 0) { tr.hp = 0; this.lose(); } },
  updateEnemies(dt) {
    const g = this.g, p = g.p, tr = g.tree, alive = p.ko <= 0;
    for (const e of g.en) {
      e.t += dt; e.fl -= dt;
      if (e.spawnIn > 0) { e.spawnIn -= dt; continue; }
      if (g.freezeT > 0 && e.def.kind !== 'boss') continue;
      if (e.slowT > 0) e.slowT -= dt;
      if (e.poisonT > 0) { e.poisonT -= dt; e.pTick = (e.pTick || 0) - dt; if (e.pTick <= 0) { e.pTick = 0.5; this.dmg(e, e.poisonD * 0.5); if (e.hp <= 0) continue; } }
      if (e.stunT > 0) { e.stunT -= dt; continue; }
      const D = e.def, spd = D.spd * 0.8 * (1 + g.wi * 0.03) * (e.slowT > 0 ? 0.45 : 1);
      // alvo: a árvore, a menos que a banana chegue bem perto
      const dp = alive ? Math.hypot(p.x - e.x, p.y - e.y) : 1e9, chase = dp < (D.kind === 'boss' ? 0 : 150);
      const tx0 = chase ? p.x : tr.x, ty0 = chase ? p.y : tr.y, dx = tx0 - e.x, dy = ty0 - e.y, d = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx);
      if (D.beh === 'boss') { this.bossAI(e, dt, a, d); continue; }
      let tx = dx / d, ty = dy / d, sp = spd;
      const atTree = !chase && d < tr.r + e.r + 6;
      if (D.beh === 'shooter' || D.beh === 'spread') {
        const keep = 250; if (d < keep) sp = 0;
        e.cd -= dt; if (e.cd <= 0 && d < keep + 120) { e.cd = (D.beh === 'spread' ? 2.8 : 2.2) - g.wi * 0.08 + Math.random() * 0.7;
          if (D.beh === 'spread') for (let k = -1; k <= 1; k++) this.ebullet(e.x, e.y, a + k * 0.25, 220 + g.wi * 10); else this.ebullet(e.x, e.y, a, 250 + g.wi * 12); }
      } else if (D.beh === 'dasher') {
        e.st -= dt;
        if (e.mode === 'dash') { tx = e.dx; ty = e.dy; sp = spd * 2.4; if (e.st <= 0) { e.mode = null; e.st = 1.4 + Math.random(); } }
        else if (e.mode === 'wind') { sp = 0; if (e.st <= 0) { e.mode = 'dash'; e.st = 0.4; e.dx = tx; e.dy = ty; } }
        else if (e.st <= 0 && d < 320 && d > tr.r + 40) { e.mode = 'wind'; e.st = 0.5; }
        else sp *= 0.75;
      }
      if (atTree) { sp = 0; e.bite -= dt; if (e.bite <= 0) { e.bite = 1; this.hitTree(1.5 + g.wi * 0.4); e.lunge = 0.15; } }
      if (e.lunge > 0) e.lunge -= dt;
      e.x += tx * sp * dt; e.y += ty * sp * dt;
    }
    // separação + obstáculos + paredes + contato com a banana
    const en = g.en;
    for (let i = 0; i < en.length; i++) { const A = en[i];
      for (let j = i + 1; j < en.length; j++) { const B = en[j], dx = B.x - A.x, dy = B.y - A.y, m = A.r + B.r, dd = dx * dx + dy * dy; if (dd < m * m && dd > 0.01) { const d = Math.sqrt(dd), push = (m - d) / 2, nx = dx / d, ny = dy / d, wa = A.def.kind === 'boss' ? 0 : 1, wb = B.def.kind === 'boss' ? 0 : 1; A.x -= nx * push * wa; A.y -= ny * push * wa; B.x += nx * push * wb; B.y += ny * push * wb; } }
      for (const o of g.obs) this.push(A, o.x, o.y, o.r + A.r);
      for (const pd of g.pads) if (pd.t) this.push(A, pd.x, pd.y, 30 + A.r);
      this.push(A, tr.x, tr.y, tr.r + A.r);
      A.x = Math.max(A.r, Math.min(g.AW - A.r, A.x)); A.y = Math.max(A.r, Math.min(g.AH - A.r, A.y));
      if (A.spawnIn <= 0 && alive) { const dx = A.x - p.x, dy = A.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < A.r + 14 && !(g.freezeT > 0 && A.def.kind !== 'boss')) { this.hurt(); if (A.def.kind !== 'boss') { A.x += dx / d * 60; A.y += dy / d * 60; A.mode = null; A.st = 1.2; } } }
    }
  },
  bossAI(e, dt, a, d) {
    const g = this.g, p = g.p, tr = g.tree, w = g.wi, hpF = e.hp / e.max;
    e.phase = hpF < 0.35 ? 2 : hpF < 0.7 ? 1 : 0;
    const pats = [['radial', 'aimed', 'charge'], ['radial', 'summon', 'aimed', 'charge'], ['spiral', 'summon', 'radial', 'charge', 'aimed']][e.phase];
    const slow = e.slowT > 0 ? 0.6 : 1;
    if (e.cur === 'charge') { e.x += e.cdx * e.def.spd * 3.4 * dt; e.y += e.cdy * e.def.spd * 3.4 * dt; if (Math.hypot(tr.x - e.x, tr.y - e.y) < tr.r + e.r + 4) { this.hitTree(5 + w); e.cur = null; e.patT = 1.2; g.shake = 14; e.x -= e.cdx * 60; e.y -= e.cdy * 60; } else if (e.patT <= 0) { e.cur = null; e.patT = 1; } e.patT -= dt; return; }
    if (e.cur === 'wind') { e.patT -= dt; if (e.patT <= 0) { e.cur = 'charge'; e.patT = 1.2; } return; }
    if (e.cur === 'spiral') { e.sp -= dt; if (e.sp <= 0) { e.sp = 0.09; e.ang += 0.38; for (let k = 0; k < 2 + e.phase; k++) this.ebullet(e.x, e.y, e.ang + k * Math.PI * 2 / (2 + e.phase), 200 + w * 10, 9); } e.patT -= dt; if (e.patT <= 0) { e.cur = null; e.patT = 1.2; } return; }
    // anda devagar até a árvore e morde
    const dt0 = Math.hypot(tr.x - e.x, tr.y - e.y);
    if (dt0 > tr.r + e.r + 6) { e.x += Math.cos(a) * e.def.spd * 0.7 * slow * dt; e.y += Math.sin(a) * e.def.spd * 0.7 * slow * dt; }
    else { e.bite -= dt; if (e.bite <= 0) { e.bite = 1; this.hitTree(2 + w * 0.5); } }
    e.patT -= dt; if (e.patT > 0) return;
    const pat = pats[e.pat++ % pats.length];
    const tgt = () => p.ko <= 0 && Math.hypot(p.x - e.x, p.y - e.y) < 520 ? p : tr;
    if (pat === 'aimed') { for (let r = 0; r < 3; r++) this.later(r * 0.28, () => { if (e.hp > 0) { const T = tgt(); for (let k = -2; k <= 2; k++) this.ebullet(e.x, e.y, Math.atan2(T.y - e.y, T.x - e.x) + k * 0.16, 280 + w * 15, 9); } }); e.patT = 2.2; }
    else if (pat === 'radial') { const n = 12 + w * 2 + e.phase * 4; for (let r = 0; r < 1 + (e.phase > 0); r++) this.later(r * 0.45, () => { if (e.hp > 0) for (let k = 0; k < n; k++) this.ebullet(e.x, e.y, k / n * Math.PI * 2 + r * 0.2, 210 + w * 12, 10); }); e.patT = 2.4; }
    else if (pat === 'charge') { if (dt0 < tr.r + e.r + 80) { e.patT = 0.5; return; } e.cur = 'wind'; e.patT = 0.8; const aa = Math.atan2(tr.y - e.y, tr.x - e.x); e.cdx = Math.cos(aa); e.cdy = Math.sin(aa); this.text(e.x, e.y - e.r - 20, '!', '#ff5a5a', 0.7); }
    else if (pat === 'summon') { for (let k = 0; k < 2 + e.phase; k++) this.spawn(g.W.enemies[(Math.random() * 4) | 0], e.x + (Math.random() - 0.5) * 160, e.y + (Math.random() - 0.5) * 160); e.patT = 2.2; }
    else if (pat === 'spiral') { e.cur = 'spiral'; e.patT = 2.6; e.sp = 0; e.ang = 0; }
  },
  updateBullets(dt) {
    const g = this.g, p = g.p, tr = g.tree;
    for (const b of g.bul) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.bounce > 0 && (b.x < 0 || b.x > g.AW)) { b.vx *= -1; b.x = Math.max(1, Math.min(g.AW - 1, b.x)); b.bounce--; b.life += 0.4; b.hit.clear(); }
      if (b.bounce > 0 && (b.y < 0 || b.y > g.AH)) { b.vy *= -1; b.y = Math.max(1, Math.min(g.AH - 1, b.y)); b.bounce--; b.life += 0.4; b.hit.clear(); }
      if (b.x < 0 || b.y < 0 || b.x > g.AW || b.y > g.AH) b.life = 0;
      if (b.gun !== 'coco') for (const o of g.obs) if (Math.hypot(b.x - o.x, b.y - o.y) < o.r) { if (b.bounce > 0) { const dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, dot = b.vx * nx + b.vy * ny; b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; b.x = o.x + nx * (o.r + 1); b.y = o.y + ny * (o.r + 1); b.bounce--; } else b.life = 0; }
      if (b.life > 0) for (const e of g.en) {
        if (e.spawnIn > 0 || b.hit.has(e) || e.hp <= 0) continue;
        if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) { b.hit.add(e); if (b.boom && b.gun === 'coco') { b.life = 0; break; } if (b.slow) e.slowT = b.slow; this.dmg(e, b.dmg); if (b.pierce-- <= 0) { b.life = 0; break; } }
      }
      if (b.life <= 0 && b.boom && !b.boomed) { b.boomed = true; this.boom(b.x, b.y, b.boom, b.dmg);
        if (b.split) { for (let k = 0; k < b.split; k++) { const a = k / b.split * Math.PI * 2; g.bul.push({ x: b.x, y: b.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, dmg: b.dmg * 0.25, r: 6, col: ['#e8243a', '#3ac85a', '#ffd21f'][k % 3], pierce: 1, life: 0.5, hit: new Set(), gun: 'confete' }); } } }
    }
    g.bul = g.bul.filter(b => b.life > 0);
    for (const b of g.eb) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.x < -20 || b.y < -20 || b.x > g.AW + 20 || b.y > g.AH + 20) b.life = 0;
      if (p.ko <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < b.r + 12) { b.life = 0; this.hurt(); }
      else if (Math.hypot(b.x - tr.x, b.y - tr.y) < b.r + tr.r) { b.life = 0; this.hitTree(1 + g.wi * 0.3); }
    }
    g.eb = g.eb.filter(b => b.life > 0);
  },
  boom(x, y, r, dmg) {
    const g = this.g; g.shake = Math.max(g.shake, 6); Audio.play('boom');
    for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, s = Math.random() * r * 4; this.part(x, y, Math.cos(a) * s, Math.sin(a) * s, 0.5, 8 + Math.random() * 8, i % 2 ? '#ff7a1a' : '#ffd21f'); }
    for (const e of g.en) if (e.spawnIn <= 0 && Math.hypot(e.x - x, e.y - y) < r + e.r) this.dmg(e, dmg * 0.85);
  },
  dmg(e, v) {
    if (e.hp <= 0) return; const g = this.g;
    e.hp -= v; e.fl = 0.08; if (Math.random() < 0.3) Audio.play('hit');
    if (Math.random() < 0.4) this.text(e.x + (Math.random() - 0.5) * 20, e.y - e.r, Math.round(v), '#fff', 0.5);
    if (e.hp <= 0) {
      g.kills++;
      for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 200; this.part(e.x, e.y, Math.cos(a) * s, Math.sin(a) * s, 0.5, 6 + Math.random() * 6, e.def.art.col); }
      const boss = e.def.kind === 'boss', nc = boss ? 30 : 1 + ((Math.random() * 2) | 0);
      for (let i = 0; i < nc; i++) g.picks.push({ type: 'coin', v: boss ? 6 + g.wi * 2 : 3 + g.wi, x: e.x + (Math.random() - 0.5) * (boss ? 160 : 24), y: e.y + (Math.random() - 0.5) * (boss ? 160 : 24), t: 0 });
      if (Math.random() < 0.035) g.picks.push({ type: 'heart', x: e.x, y: e.y, t: 0 });
      if (e === g.boss) { g.boss = null; g.shake = 26; for (const o of g.en) if (o !== e) o.hp = 0; g.eb = []; g.toSpawn = 0; this.banner('CHEFÃO DERROTADO!', e.def.name); this.later(1.6, () => this.win()); }
    }
    g.en = g.en.filter(o => o.hp > 0);
  },
  hurt() {
    const g = this.g, p = g.p; if (p.inv > 0 || p.ko > 0 || g.over) return;
    if (p.shield > 0) { p.shield--; p.inv = 1; Audio.play('zap'); this.text(p.x, p.y - 40, 'BLOQUEADO!', '#4fb3ff', 0.8); return; }
    p.hearts--; p.inv = 1.1; g.shake = 10; g.hurtT = 0.3; Audio.play('hurt');
    if (p.hearts <= 0) { p.ko = 5; p.hearts = 0; g.onPad = null; this.panel(true); Audio.play('die'); this.banner('VOCÊ DESMAIOU!', 'Volta em 5 segundos, perto da árvore', '#ff8a9a'); }
  },
  lose() {
    const g = this.g; if (g.over) return; g.over = true; STATE = 's2over'; Audio.stopMusic(); Audio.play('die'); g.shake = 30;
    $('tdpanel').classList.remove('on');
    const c = this.addCoins();
    setTimeout(() => this.g === g && msgBox('A ÁRVORE CAIU!', `<p>Os monstros derrubaram a árvore na onda ${g.wave} de ${TD_WAVES} em ${esc(g.W.name)}.</p><p>+${c} moedas · ${g.kills} monstros</p><p class="muted">Dica: construa torres perto dos portões que vão abrir e melhore as que mais acertam.</p>`, [['Tentar de novo', 'grn', () => { $('s2hud').classList.remove('on'); this.start(g.wi); }], ['Sair', 'pur', () => this.leave()]]), 1000);
  },
  win() {
    const g = this.g; if (!g || g.over) return; g.over = true; STATE = 's2over'; $('tdpanel').classList.remove('on');
    const pr = this.prog(), w = pr.worlds[g.wi], first = !w.stars, f = g.tree.hp / g.tree.max;
    const stars = f >= 0.8 ? 3 : f >= 0.4 ? 2 : 1; w.stars = Math.max(w.stars, stars);
    const bonus = 300 + g.wi * 200 + stars * 100, c = this.addCoins(bonus);
    grantAch('s2_first'); if (stars === 3) grantAch('s2_mini'); if (pr.worlds.every(q => q.stars > 0)) grantAch('s2_clear');
    writeSave(); Audio.stopMusic(); Audio.play('win');
    const unl = [];
    if (first && g.wi < 4) unl.push('Mundo novo: <b>' + esc(S2_WORLDS[g.wi + 1].name) + '</b>');
    if (first) { for (const k of TD_ORDER) if (TD_TOWERS[k].unlock === g.wi + 1) unl.push('Torre nova: <b>' + esc(TD_TOWERS[k].name) + '</b>'); for (const k in TD_GUN_UNLOCK) if (TD_GUN_UNLOCK[k] === g.wi) unl.push('Arma nova: <b>' + esc(S2_GUNS[k].name) + '</b>'); }
    const allDone = first && g.wi === 4;
    msgBox(allDone ? 'TEMPORADA 2 COMPLETA!' : 'ÁRVORE SALVA!', `<p style="font-size:34px;color:var(--yel);margin:0">${'★'.repeat(stars)}<span style="opacity:.3">${'★'.repeat(3 - stars)}</span></p><p style="font-size:20px">${esc(g.W.name)} foi defendido!</p><p>Árvore com ${Math.ceil(g.tree.hp)}/${g.tree.max} de vida · +${c} moedas</p>${unl.length ? `<p style="color:var(--grn)">${unl.join('<br>')}</p>` : ''}${allDone ? '<p style="font-size:20px">Você é a <b>Guardiã do Pomar</b>!</p>' : ''}`,
      [['Continuar', 'grn', () => this.leave()]]);
  },

  // ---------- efeitos ----------
  part(x, y, vx, vy, t, s, c) { const g = this.g; if (g.parts.length > 500) return; g.parts.push({ x, y, vx, vy, t, t0: t, s, c }); },
  text(x, y, s, c, t) { const g = this.g; if (g.texts.length > 60) g.texts.shift(); g.texts.push({ x, y, s: String(s), c, t, t0: t }); },
  zoom() { return Math.max(0.44, Math.min(0.95, Math.sqrt(VW * VH) / 1050)); },

  // ---------- desenho ----------
  render(dt) {
    const g = this.g, p = g.p, W = g.W, z = this.zoom(), x = ctx, tr = g.tree;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.fillStyle = shade(W.g1, -0.45); x.fillRect(0, 0, VW, VH);
    const sx = (Math.random() - 0.5) * g.shake, sy = (Math.random() - 0.5) * g.shake;
    x.save(); x.translate(VW / 2 + sx, VH / 2 + sy); x.scale(z, z); x.translate(-g.cam.x, -g.cam.y);
    // chão
    x.fillStyle = W.g1; x.fillRect(0, 0, g.AW, g.AH);
    x.fillStyle = W.g2; const T = 100;
    for (let i = 0; i < g.AW / T; i++) for (let j = 0; j < g.AH / T; j++) if ((i + j) % 2 === 0) x.fillRect(i * T, j * T, T, T);
    if (g.wi === 4) { x.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { circ(x, (i * 397) % g.AW, (i * 233) % g.AH, (i % 3) + 1); x.fill(); } }
    // trilhas dos portões até a árvore
    for (let i = 0; i < 4; i++) { const G = g.gates[i], on = g.active.includes(i); x.strokeStyle = on ? rgba('#3a2010', 0.32) : rgba('#3a2010', 0.14); x.lineWidth = 120; x.lineCap = 'round'; x.beginPath(); x.moveTo(G.x, G.y); x.lineTo(tr.x, tr.y); x.stroke(); }
    x.lineCap = 'butt';
    x.lineWidth = 10; x.strokeStyle = OUT; x.strokeRect(-5, -5, g.AW + 10, g.AH + 10); x.lineWidth = 6; x.strokeStyle = W.acc; x.strokeRect(4, 4, g.AW - 8, g.AH - 8);
    // portões
    for (let i = 0; i < 4; i++) { const G = g.gates[i], on = g.active.includes(i), hor = G.y < 100 || G.y > g.AH - 100;
      x.save(); x.translate(G.x, G.y); if (!hor) x.rotate(Math.PI / 2);
      if (on) { x.drawImage(glowSprite('#ff3a5a'), -110, -110, 220, 220); }
      rrect(x, -90, -26, 180, 52, 20); fs(x, on ? '#3a1030' : '#2a2038', 5); rrect(x, -70, -16, 140, 32, 14); x.fillStyle = on ? '#120410' : '#1a1428'; x.fill();
      x.restore();
      if (on && g.phase === 'build') { const k = 0.5 + 0.5 * Math.sin(g.t * 6); x.globalAlpha = 0.6 + k * 0.4; const ax = G.x + (tr.x - G.x) * 0.12, ay = G.y + (tr.y - G.y) * 0.12, an = Math.atan2(tr.y - G.y, tr.x - G.x); x.save(); x.translate(ax, ay); x.rotate(an); x.beginPath(); x.moveTo(34, 0); x.lineTo(-14, -26); x.lineTo(-14, 26); x.closePath(); fs(x, '#ff3a5a', 5); x.restore(); x.globalAlpha = 1; }
    }
    // canteiros
    for (const pd of g.pads) {
      const here = pd === g.onPad;
      if (!pd.t) { x.save(); x.setLineDash([12, 9]); x.lineWidth = 5; x.strokeStyle = here ? '#ffd21f' : 'rgba(255,255,255,0.55)'; circ(x, pd.x, pd.y, 38); x.stroke(); x.restore(); x.fillStyle = here ? 'rgba(255,210,31,0.25)' : 'rgba(0,0,0,0.18)'; circ(x, pd.x, pd.y, 34); x.fill(); txt(x, '✚', pd.x, pd.y + 10, 30, here ? '#ffd21f' : 'rgba(255,255,255,0.8)', 'center', 4); }
      else if (here && TD_TOWERS[pd.t.k].range) { const S = this.tstat(pd.t); x.fillStyle = rgba(TD_TOWERS[pd.t.k].col, 0.12); circ(x, pd.x, pd.y, S.range); x.fill(); x.strokeStyle = rgba(TD_TOWERS[pd.t.k].col, 0.6); x.lineWidth = 3; x.stroke(); }
    }
    // coletáveis
    for (const q of g.picks) { if (q.t > 27 && Math.sin(q.t * 20) > 0) continue; if (q.type === 'coin') x.drawImage(pickSprite('coin'), q.x - 13, q.y - 13, 26, 26); else x.drawImage(projSprite('heart', '#ff4f7a'), q.x - 16, q.y - 16, 32, 32); }
    // entidades ordenadas por y
    const ents = g.obs.map(o => ({ y: o.y, o })).concat(g.en.map(e => ({ y: e.y, e })), g.pads.filter(pd => pd.t).map(pd => ({ y: pd.y, pd })), [{ y: tr.y, tree: 1 }], p.ko > 0 ? [] : [{ y: p.y, p: 1 }]).sort((a, b) => a.y - b.y);
    for (const it of ents) {
      if (it.o) { const o = it.o; x.fillStyle = 'rgba(0,0,0,0.22)'; ell(x, o.x, o.y + o.r * 0.6, o.r, o.r * 0.35); x.fill(); this.drawObs(x, o, W.obs); }
      else if (it.pd) this.drawTower(x, it.pd);
      else if (it.tree) this.drawTree(x);
      else if (it.e) { const e = it.e; x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, e.x, e.y + e.r * 0.8, e.r * 0.8, e.r * 0.3); x.fill();
        const sc = e.spawnIn > 0 ? Math.max(0.05, 1 - e.spawnIn / (e.def.kind === 'boss' ? 1.2 : 0.5)) : 1;
        const wob = 1 + Math.sin(e.t * 10) * 0.05, wind = e.mode === 'wind' || e.cur === 'wind', lg = e.lunge > 0 ? 6 : 0, la = Math.atan2(tr.y - e.y, tr.x - e.x);
        drawSpr(this.enemySprite(e.def), e.x + Math.cos(la) * lg + (wind ? (Math.random() - 0.5) * 4 : 0), e.y + Math.sin(la) * lg, sc * 1.1, (tr.x < e.x), 0, 1, e.fl > 0, wob);
        if (e.slowT > 0) { x.globalAlpha = 0.35; circ(x, e.x, e.y, e.r + 3); x.fillStyle = '#bfe9ff'; x.fill(); x.globalAlpha = 1; }
        if (e.poisonT > 0) { x.globalAlpha = 0.3; circ(x, e.x, e.y, e.r + 2); x.fillStyle = '#8aff3a'; x.fill(); x.globalAlpha = 1; }
        if (e.stunT > 0) for (let k = 0; k < 3; k++) { const a = g.t * 5 + k * 2.1; star(x, e.x + Math.cos(a) * e.r * 0.8, e.y - e.r - 8 + Math.sin(a) * 5, 6, 2.6, 5); fs(x, '#ffd21f', 1.5); }
        if (e.def.kind !== 'boss' && e.hp < e.max) { x.fillStyle = OUT; x.fillRect(e.x - 18, e.y - e.r - 14, 36, 6); x.fillStyle = '#ff4a6a'; x.fillRect(e.x - 17, e.y - e.r - 13, 34 * e.hp / e.max, 4); } }
      else this.drawHero(x);
    }
    for (const T2 of g.turrets || []) { x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, T2.x, T2.y + 22, 22, 7); x.fill(); x.drawImage(projSprite('snowman', '#fff'), T2.x - 30, T2.y - 40, 60, 60); }
    if (g.pet) { const P = g.pet; x.drawImage(glowSprite('#ff3a3a'), P.x - 20, P.y - 6, 40, 40); x.save(); x.translate(P.x, P.y); x.drawImage(projSprite('reindeer', '#b8783a'), -22, -22, 44, 44); x.restore(); }
    if (g.freezeT > 0) for (const e of g.en) { x.globalAlpha = 0.45; circ(x, e.x, e.y, e.r + 4); x.fillStyle = '#bfe9ff'; x.fill(); x.globalAlpha = 1; }
    for (const w of g.warns) { const k = 1 - w.t / w.T; x.fillStyle = 'rgba(255,60,30,0.18)'; circ(x, w.x, w.y, w.r); x.fill(); x.strokeStyle = '#ff3a1a'; x.lineWidth = 4; circ(x, w.x, w.y, w.r * k); x.stroke(); const my = w.y - 600 * (1 - k); x.drawImage(glowSprite('#ff7a1a'), w.x - 50, my - 50, 100, 100); x.drawImage(projSprite('meteor', '#ff7a1a'), w.x - 32, my - 32, 64, 64); }
    // raios das torres
    for (const b of g.beams) { x.globalAlpha = Math.min(1, b.t * 6);
      if (b.ring) { x.strokeStyle = b.col; x.lineWidth = 5; circ(x, b.x, b.y, b.r * (1.2 - b.t)); x.stroke(); }
      else { x.strokeStyle = OUT; x.lineWidth = b.w + 5; x.lineCap = 'round'; const path = () => { x.beginPath(); x.moveTo(b.x1, b.y1); if (b.zig) { const n = 5; for (let i = 1; i < n; i++) { const f = i / n; x.lineTo(b.x1 + (b.x2 - b.x1) * f + (Math.random() - 0.5) * 22, b.y1 + (b.y2 - b.y1) * f + (Math.random() - 0.5) * 22); } } x.lineTo(b.x2, b.y2); }; path(); x.stroke(); x.strokeStyle = b.col; x.lineWidth = b.w; path(); x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = Math.max(2, b.w * 0.3); path(); x.stroke(); x.lineCap = 'butt'; }
      x.globalAlpha = 1; }
    // balas
    for (const b of g.bul) { x.save(); x.translate(b.x, b.y); x.rotate(Math.atan2(b.vy, b.vx)); if (XMAS_GUNS[b.gun]) { const G2 = XMAS_GUNS[b.gun], sz = b.r * 3.2; x.rotate(g.t * 8); x.drawImage(projSprite(G2.icon, G2.col), -sz / 2, -sz / 2, sz, sz); } else if (b.gun === 'confete') { x.fillStyle = b.col; x.fillRect(-5, -3, 10, 6); } else if (b.gun === 'laser') { x.fillStyle = b.col; rrect(x, -18, -4, 36, 8, 4); fs(x, b.col, 2); } else if (b.gun === 'coco') { x.rotate(g.t * 10); circ(x, 0, 0, 11); fs(x, '#8a5a2a', 3); x.fillStyle = '#3a2010'; for (const k of [0, 2.1, 4.2]) { circ(x, Math.cos(k) * 4, Math.sin(k) * 4, 2); x.fill(); } } else if (b.boom) { ell(x, 0, 0, 14, 10); fs(x, '#ffd21f', 3); star(x, -12, 0, 8, 4, 5); fs(x, '#3a9a4a', 2); } else { ell(x, 0, 0, b.r * 1.7, b.r); fs(x, b.col, 2.5); } x.restore(); }
    for (const b of g.eb) { x.drawImage(glowSprite(b.col), b.x - b.r * 2.5, b.y - b.r * 2.5, b.r * 5, b.r * 5); circ(x, b.x, b.y, b.r); fs(x, b.col, 3); x.fillStyle = '#fff'; circ(x, b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.3); x.fill(); }
    for (const q of g.parts) { x.globalAlpha = Math.max(0, q.t / q.t0); x.fillStyle = q.c; circ(x, q.x, q.y, q.s * (0.4 + 0.6 * q.t / q.t0)); x.fill(); } x.globalAlpha = 1;
    for (const q of g.texts) { x.globalAlpha = Math.min(1, q.t / q.t0 * 2); txt(x, q.s, q.x, q.y, 20, q.c, 'center', 4); } x.globalAlpha = 1;
    x.restore();
    // setas para monstros fora da tela
    for (const e of g.en) { const ex = (e.x - g.cam.x) * z + VW / 2, ey = (e.y - g.cam.y) * z + VH / 2; if (ex > -10 && ex < VW + 10 && ey > -10 && ey < VH + 10) continue; const ax = Math.max(20, Math.min(VW - 20, ex)), ay = Math.max(70, Math.min(VH - 20, ey)), an = Math.atan2(ey - VH / 2, ex - VW / 2); x.save(); x.translate(ax, ay); x.rotate(an); x.beginPath(); x.moveTo(12, 0); x.lineTo(-8, -9); x.lineTo(-8, 9); x.closePath(); fs(x, e.def.kind === 'boss' ? '#ff3a3a' : '#ffd21f', 3); x.restore(); }
    // seta verde para a árvore quando ela some da tela
    { const ex = (tr.x - g.cam.x) * z + VW / 2, ey = (tr.y - g.cam.y) * z + VH / 2; if (ex < -20 || ex > VW + 20 || ey < -20 || ey > VH + 20) { const ax = Math.max(30, Math.min(VW - 30, ex)), ay = Math.max(80, Math.min(VH - 30, ey)), an = Math.atan2(ey - VH / 2, ex - VW / 2); x.save(); x.translate(ax, ay); x.rotate(an); x.beginPath(); x.moveTo(18, 0); x.lineTo(-10, -14); x.lineTo(-10, 14); x.closePath(); fs(x, '#7dff4a', 4); x.restore(); } }
    if (g.hurtT > 0) { g.hurtT -= dt; x.fillStyle = `rgba(255,40,60,${g.hurtT})`; x.fillRect(0, 0, VW, VH); }
    if (tr.fl > 0) { x.fillStyle = `rgba(255,60,60,${tr.fl * 0.8})`; x.fillRect(0, 0, VW, 8); x.fillRect(0, VH - 8, VW, 8); x.fillRect(0, 0, 8, VH); x.fillRect(VW - 8, 0, 8, VH); }
    // joystick de toque
    const st = this.inp.move;
    if (st) { x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 4; circ(x, st.ox, st.oy, 55); x.stroke(); x.fillStyle = 'rgba(255,225,74,0.6)'; circ(x, st.ox + st.x * 55, st.oy + st.y * 55, 24); x.fill(); }
    if (p.ko > 0) { txt(x, 'Voltando em ' + Math.ceil(p.ko) + '...', VW / 2, VH * 0.62, 30, '#fff', 'center', 6); }
    if (g.banner) { const b = g.banner, k = Math.min(1, (2.6 - b.life) * 5, b.life * 3); x.globalAlpha = Math.max(0, k); const fz = Math.min(64, VW / 11, VH / 7), by = Math.max(VH * 0.42, 150); txt(x, b.t, VW / 2, by, fz, b.col, 'center', 9); txt(x, b.s, VW / 2, by + fz * 0.75, Math.min(24, VW / 22), '#fff', 'center', 5); x.globalAlpha = 1; }
  },
  drawTree(x) {
    const g = this.g, tr = g.tree, X = tr.x, Y = tr.y, sw = Math.sin(tr.sway * 1.3) * 0.03, hurt = tr.fl > 0;
    x.fillStyle = 'rgba(0,0,0,0.28)'; ell(x, X, Y + 34, 90, 26); x.fill();
    // tronco
    x.save(); x.translate(X, Y + 30); x.rotate(sw);
    x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(-18, -80, -10, -150); x.lineTo(14, -150); x.quadraticCurveTo(20, -80, 28, 0); x.closePath(); fs(x, hurt ? '#ff9a8a' : '#a0703a', 6);
    x.strokeStyle = rgba(OUT, 0.35); x.lineWidth = 3; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(-16 + i, -i * 30); x.lineTo(18 - i, -i * 30 - 6); x.stroke(); }
    // folhas
    for (let i = 0; i < 7; i++) { x.save(); x.translate(2, -150); x.rotate(-Math.PI / 2 + (i - 3) * 0.5 + Math.sin(tr.sway * 2 + i) * 0.04); ell(x, 70, 0, 78, 24); fs(x, hurt ? '#ff8a7a' : i % 2 ? '#3aa84a' : '#2a9a3a', 5); x.strokeStyle = rgba(OUT, 0.4); x.lineWidth = 3; x.beginPath(); x.moveTo(6, 0); x.lineTo(140, 0); x.stroke(); x.restore(); }
    // cacho de bananas
    const nb = Math.max(1, Math.ceil(6 * tr.hp / tr.max));
    for (let i = 0; i < nb; i++) { x.save(); x.translate(-14 + (i % 3) * 14, -128 + Math.floor(i / 3) * 18); x.rotate(0.5); bananaPath(x, 30); fs(x, '#ffe14a', 3); x.restore(); }
    x.restore();
    // vida da árvore
    const w = 140, f = tr.hp / tr.max; x.fillStyle = OUT; rrect(x, X - w / 2 - 4, Y - 232, w + 8, 20, 10); x.fill(); x.fillStyle = f > 0.5 ? '#7dff4a' : f > 0.25 ? '#ffd21f' : '#ff4a6a'; rrect(x, X - w / 2, Y - 228, Math.max(4, w * f), 12, 6); x.fill();
  },
  drawTower(x, pd) {
    const g = this.g, t = pd.t, T = TD_TOWERS[t.k], X = pd.x, Y = pd.y, k = t.kick;
    x.fillStyle = 'rgba(0,0,0,0.28)'; ell(x, X, Y + 14, 40, 13); x.fill();
    // base de pedra
    rrect(x, X - 34, Y - 18, 68, 34, 12); fs(x, '#8a7a9a', 5);
    rrect(x, X - 26, Y - 52, 52, 40, 10); fs(x, shade(T.col, -0.35), 5);
    x.fillStyle = rgba('#fff', 0.25); rrect(x, X - 22, Y - 48, 16, 30, 6); x.fill();
    // ícone no topo (pula quando atira)
    const s = 58 + k * 6; x.drawImage(glowSprite(T.col), X - 50, Y - 110, 100, 100);
    x.save(); x.translate(X, Y - 64 - k * 4); if (T.farm) x.rotate(Math.sin(g.t * 2) * 0.12); x.drawImage(projSprite(T.icon, T.col), -s / 2, -s / 2, s, s); x.restore();
    // estrelas de nível
    for (let i = 0; i < t.lv; i++) { star(x, X - (t.lv - 1) * 9 + i * 18, Y + 4, 8, 3.6, 5); fs(x, '#ffd21f', 2); }
  },
  drawHero(x) {
    const g = this.g, p = g.p, flip = (p.face || 1) < 0, bob = Math.abs(Math.sin(p.walk)) * 4;
    x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, p.x, p.y + 24, 20, 7); x.fill();
    if (p.shield > 0) { x.strokeStyle = 'rgba(79,179,255,0.7)'; x.lineWidth = 4; circ(x, p.x, p.y, 36); x.stroke(); }
    x.save(); if (p.inv > 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.45;
    drawSpr(this.heroSprite(), p.x, p.y - bob, 0.9, flip, 0);
    const G2 = S2_GUNS[p.gun], kick = p.kick * 6;
    x.save(); x.translate(p.x + (Math.cos(p.aim) < 0 ? -8 : 8), p.y + 6 - bob); x.rotate(p.aim); x.translate(-kick, 0);
    rrect(x, 8, -6, p.gun === 'bazuca' ? 38 : p.gun === 'escopeta' ? 34 : 26, 12, 4); fs(x, p.gun === 'pistola' ? '#5a5a7a' : shade(G2.col, -0.3), 3);
    rrect(x, 4, -2, 10, 14, 3); fs(x, '#3a2a3a', 2);
    if (p.kick > 0.6) { star(x, (p.gun === 'bazuca' ? 50 : 38), 0, 12, 5, 6); fs(x, '#ffe14a', 2); }
    x.restore(); x.restore();
  },
  drawObs(x, o, type) {
    const r = o.r, X = o.x, Y = o.y;
    if (type === 'palm') { rrect(x, X - 8, Y - r * 1.6, 16, r * 1.6, 6); fs(x, '#a0703a', 4); for (let i = 0; i < 5; i++) { x.save(); x.translate(X, Y - r * 1.6); x.rotate(i * 1.26 + 0.3); ell(x, r * 0.7, 0, r * 0.8, r * 0.25); fs(x, '#3aa84a', 4); x.restore(); } for (const d of [-8, 8]) { circ(x, X + d, Y - r * 1.5, 8); fs(x, '#7a4a1a', 3); } }
    else if (type === 'car') { rrect(x, X - r * 1.1, Y - r * 0.7, r * 2.2, r * 1.1, 12); fs(x, ['#ff4fd8', '#4fe8ff', '#ffd21f'][o.seed % 3], 4); rrect(x, X - r * 0.6, Y - r * 1.1, r * 1.2, r * 0.5, 8); fs(x, '#9fd8ff', 4); for (const d of [-0.65, 0.65]) { circ(x, X + d * r, Y + r * 0.4, r * 0.28); fs(x, '#222', 3); } }
    else if (type === 'cactus') { rrect(x, X - r * 0.35, Y - r * 1.4, r * 0.7, r * 1.7, r * 0.35); fs(x, '#3a9a4a', 4); rrect(x, X - r * 0.95, Y - r * 0.9, r * 0.45, r * 0.8, r * 0.22); fs(x, '#3a9a4a', 4); rrect(x, X + r * 0.5, Y - r * 1.1, r * 0.45, r * 0.7, r * 0.22); fs(x, '#3a9a4a', 4); }
    else if (type === 'crate') { rrect(x, X - r, Y - r * 1.2, r * 2, r * 1.8, 6); fs(x, '#c88a3a', 4); x.strokeStyle = OUT; x.lineWidth = 3; x.beginPath(); x.moveTo(X - r, Y - r * 1.2); x.lineTo(X + r, Y + r * 0.6); x.moveTo(X + r, Y - r * 1.2); x.lineTo(X - r, Y + r * 0.6); x.stroke(); }
    else { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, rr = r * (0.85 + ((i * 7 + o.seed) % 3) * 0.08); x.lineTo(X + Math.cos(a) * rr, Y - r * 0.2 + Math.sin(a) * rr * 0.9); } x.closePath(); fs(x, '#6a5a8a', 4); x.fillStyle = '#4a3a6a'; circ(x, X - r * 0.3, Y - r * 0.4, r * 0.22); x.fill(); }
  },

  // ---------- HUD ----------
  hud(force) {
    const g = this.g; if (!g) return; const p = g.p, tr = g.tree;
    const key = p.hearts + '/' + p.maxHearts + '/' + p.shield;
    if (force || this._hk !== key) { this._hk = key; const h = iconURL('heart', '#ff4f7a', 48), o = iconURL('heart', '#4a3a5a', 48); $('s2hearts').innerHTML = Array.from({ length: p.maxHearts }, (_, i) => `<img src="${i < p.hearts ? h : o}" alt="">`).join('') + (p.shield > 0 ? `<img src="${iconURL('shield', '#4fb3ff', 48)}" alt="">` : ''); }
    const left = g.toSpawn + g.en.length;
    $('s2wave').innerHTML = `${esc(g.W.name)}<br><span style="font-size:18px;color:var(--yel)">${g.phase === 'build' ? (g.wave === 0 ? 'Prepare-se!' : 'Onda ' + g.wave + ' vencida') : g.wave < TD_WAVES ? 'Onda ' + g.wave + '/' + TD_WAVES + ' · restam ' + left : 'CHEFÃO'}</span>`;
    $('s2coins').textContent = '🪙 ' + fmtN(g.coins);
    const f = tr.hp / tr.max;
    $('s2gun').innerHTML = `<span style="font-size:26px">🌳</span><div style="flex:1"><div class="tdtree"><div style="width:${Math.max(0, f * 100)}%;background:${f > 0.5 ? '#7dff4a' : f > 0.25 ? '#ffd21f' : '#ff4a6a'}"></div></div><span>${Math.ceil(tr.hp)}/${tr.max}</span></div>`;
    const nb = $('tdnext'); const showN = g.phase === 'build' && !g.over;
    nb.style.display = showN ? '' : 'none'; if (showN) nb.textContent = (g.wave === 0 ? '▶ Começar' : '▶ Próxima onda') + ' (' + Math.ceil(g.breakT) + ')';
    const b = g.boss; $('s2boss').classList.toggle('on', !!b && b.spawnIn <= 0);
    if (b) { $('s2bname').textContent = b.def.name; $('s2bfill').style.width = Math.max(0, b.hp / b.max * 100) + '%'; }
  },
};

// ---------- eventos ----------
cv.addEventListener('pointerdown', e => S2.pdown(e));
addEventListener('pointermove', e => { if (STATE === 's2') S2.pmove(e); });
addEventListener('pointerup', e => S2.pup(e));
addEventListener('pointercancel', e => S2.pup(e));
cv.addEventListener('contextmenu', e => { if (S2.active()) e.preventDefault(); });
addEventListener('keydown', e => {
  if (STATE !== 's2') return;
  if (e.code === 'Escape' || e.code === 'KeyP') { S2.pause(); return; }
  if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); S2.startWave(); return; }
  const m = /^Digit([0-9])$/.exec(e.code); if (m) { S2.build(TD_ORDER[m[1] === '0' ? 9 : +m[1] - 1]); return; }
  if (e.code === 'KeyU' || e.code === 'KeyE') { if (S2.g && S2.g.onPad) S2.upgrade(); else S2.water(); return; }
  if (e.code === 'KeyX') S2.sell();
});
$('s2pause').onclick = () => S2.pause();
$('tdnext').addEventListener('pointerdown', e => { e.stopPropagation(); S2.startWave(); });
$('tdpanel').addEventListener('pointerdown', e => {
  e.stopPropagation(); const t = e.target.closest('[data-td],[data-tdup],[data-tdsell],[data-tdwater]'); if (!t || t.disabled) return;
  if (t.dataset.td) S2.build(t.dataset.td); else if (t.dataset.tdup) S2.upgrade(); else if (t.dataset.tdsell) S2.sell(); else S2.water();
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-s2a],[data-s2gun],#s2btn'); if (!t) return;
  if (t.id === 's2btn') { Audio.init(); Audio.play('click'); UI.go('s2'); return; }
  if (t.dataset.s2gun) { if (!S2.gunOk(t.dataset.s2gun)) return; S2.prog().gun = t.dataset.s2gun; writeSave(); Audio.play('pick'); S2.renderMenu(); return; }
  if (t.dataset.s2a != null) { Audio.play('click'); S2.start(+t.dataset.s2a); }
});
S2.titleBtn();
