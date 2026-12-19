// BANANA SURVIVORS — TEMPORADA 2: BANANA DOS TIROS (arena de tiro com mira + minigames)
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
  { name: 'Praia do Coco', mini: 'alvo', boss: 'boss1', enemies: ['carangueijo', 'coco', 'agua', 'gaivota'], g1: '#f2d38a', g2: '#e8c470', acc: '#2a8ad8', card: 'linear-gradient(160deg,#5ac8ff,#f2d38a)', desc: 'Areia quente, caranguejos bravos e cocos zumbis.', obs: 'palm', music: { tempo: 124, scale: [0, 2, 4, 7, 9], root: 60, wave: 'triangle' } },
  { name: 'Cidade Neon', mini: 'jato', boss: 'boss2', enemies: ['ratoneon', 'morceneon', 'gosmaneon', 'caveiraneon'], g1: '#2a1a4a', g2: '#3a2460', acc: '#ff4fd8', card: 'linear-gradient(160deg,#2a0a5a,#ff4fd8)', desc: 'Ruas brilhantes dominadas pela gangue dos ratos.', obs: 'car', music: { tempo: 132, scale: [0, 3, 5, 7, 10], root: 57, wave: 'sawtooth' } },
  { name: 'Deserto Escaldante', mini: 'frutas', boss: 'boss3', enemies: ['cobra', 'escorpiao', 'cacto', 'mumia'], g1: '#e8b060', g2: '#d89a48', acc: '#ff7a1a', card: 'linear-gradient(160deg,#ffb35a,#c8702a)', desc: 'Sol forte, cobras e cactos que atiram espinhos.', obs: 'cactus', music: { tempo: 120, scale: [0, 1, 4, 5, 7, 8, 10], root: 55, wave: 'square' } },
  { name: 'Fábrica Robótica', mini: 'sequencia', boss: 'boss4', enemies: ['robo', 'engrenagem', 'torreta', 'bananamau'], g1: '#5a5a6a', g2: '#4a4a5a', acc: '#ffd21f', card: 'linear-gradient(160deg,#8a8aa8,#3a3a4a)', desc: 'Esteiras, engrenagens e robôs feitos de banana.', obs: 'crate', music: { tempo: 136, scale: [0, 2, 3, 7, 8], root: 52, wave: 'square' } },
  { name: 'Estação Espacial', mini: 'nave', boss: 'boss5', enemies: ['alien', 'fantasma', 'meteoro', 'passaro'], g1: '#1a1438', g2: '#241c4a', acc: '#7dff4a', card: 'linear-gradient(160deg,#0a0420,#7a3ad8)', desc: 'A batalha final, em gravidade zero!', obs: 'rock', music: { tempo: 140, scale: [0, 2, 3, 5, 7, 8, 11], root: 50, wave: 'sawtooth' } },
];

const S2_GUNS = {
  pistola: { name: 'Pistola Banana', icon: 'peel', col: '#ffe14a', cd: 0.24, dmg: 11, n: 1, spread: 0.04, spd: 720, ammo: Infinity, r: 6 },
  escopeta: { name: 'Escopeta Casca', icon: 'triple', col: '#ff9a1a', cd: 0.62, dmg: 9, n: 6, spread: 0.55, spd: 640, ammo: 28, r: 6 },
  metralhadora: { name: 'Metralhadora Split', icon: 'bolt', col: '#7fe8ff', cd: 0.085, dmg: 7, n: 1, spread: 0.16, spd: 800, ammo: 160, r: 5 },
  bazuca: { name: 'Bazuca de Abacaxi', icon: 'boom', col: '#ff5a3a', cd: 0.9, dmg: 45, n: 1, spread: 0, spd: 520, ammo: 12, r: 11, boom: 90 },
  laser: { name: 'Laser Tropical', icon: 'laser', col: '#ff4fd8', cd: 0.16, dmg: 15, n: 1, spread: 0, spd: 1100, ammo: 60, r: 6, pierce: 5 },
};

const S2_PERKS = [
  { id: 'hp', name: 'Coração Extra', desc: '+1 coração máximo e cura 1.', icon: 'heart', col: '#ff4f7a', f: P => { P.maxHearts++; P.hearts = Math.min(P.maxHearts, P.hearts + 1); } },
  { id: 'heal', name: 'Vitamina', desc: 'Recupera todos os corações.', icon: 'pill', col: '#7dff4a', f: P => { P.hearts = P.maxHearts; } },
  { id: 'dmg', name: 'Bala Turbinada', desc: '+25% de dano.', icon: 'muscle', col: '#ff5a3a', f: P => { P.dmg *= 1.25; } },
  { id: 'rate', name: 'Gatilho Rápido', desc: '+18% de cadência de tiro.', icon: 'clock', col: '#4fb3ff', f: P => { P.rate *= 1.18; } },
  { id: 'spd', name: 'Tênis Turbo', desc: '+12% de velocidade.', icon: 'shoe', col: '#ffd21f', f: P => { P.spd *= 1.12; } },
  { id: 'multi', name: 'Tiro Duplo', desc: '+1 projétil em toda arma.', icon: 'triple', col: '#ffe14a', f: P => { P.extra++; } },
  { id: 'pierce', name: 'Bala Perfurante', desc: 'Tiros atravessam +1 inimigo.', icon: 'cross', col: '#c06bff', f: P => { P.pierce++; } },
  { id: 'dash', name: 'Esquiva Ninja', desc: 'Esquiva recarrega 35% mais rápido.', icon: 'swirl', col: '#7fe8ff', f: P => { P.dashCd *= 0.65; } },
  { id: 'shield', name: 'Escudo de Casca', desc: 'Bloqueia o primeiro golpe de cada onda.', icon: 'shield', col: '#4fb3ff', f: P => { P.shieldMax++; } },
  { id: 'ammo', name: 'Bolso Grande', desc: 'Armas pegas vêm com +60% de munição.', icon: 'book', col: '#ff9a1a', f: P => { P.ammoMul += 0.6; } },
  { id: 'magnet', name: 'Ímã de Moedas', desc: 'Puxa moedas e corações de longe.', icon: 'magnet', col: '#ff5a5a', f: P => { P.magnet += 120; } },
];

Object.assign(S2_GUNS, XMAS_GUNS);

// ---------- estado ----------
const S2 = {
  g: null, spr: {}, heroSpr: null,
  active() { return STATE === 's2' || STATE === 's2perk' || STATE === 's2pause' || STATE === 's2over'; },
  skinDef(id) { const it = id && XMAS_SHOP.s2.find(q => q.id === id); return it ? { body: it.gold ? '#ffc21a' : '#ffe14a', acc: it.ref, face: 'cool' } : { body: '#ffe14a', acc: 'cowboy', face: 'cool' }; },
  skinSprite(id) { this.skins = this.skins || {}; return this.skins[id || 'base'] || (this.skins[id || 'base'] = makeBananaSprite(this.skinDef(id), 64)); },
  heroSprite() { const sk = save.xmas && save.xmas.skin && xOwn(save.xmas.skin) ? save.xmas.skin : null; return this.skinSprite(sk); },
  enemySprite(def) { return this.spr[def.id] || (this.spr[def.id] = makeEnemySprite(def)); },
  prog() {
    if (!save.s2) save.s2 = { worlds: [0, 1, 2, 3, 4].map(() => ({ arena: false, mini: false, perfect: false })), best: 0 };
    return save.s2;
  },
  unlocked(i) { const p = this.prog(); return i === 0 || (p.worlds[i - 1].arena && p.worlds[i - 1].mini); },
  stars(i) { const w = this.prog().worlds[i]; return (w.arena ? 1 : 0) + (w.mini ? 1 : 0) + (w.perfect ? 1 : 0); },

  // ---------- menus ----------
  titleBtn() { const b = $('s2btn'); if (!b) return; b.textContent = save.season2 ? '🔫 Temporada 2' : '🔒 Temporada 2'; b.classList.toggle('locked', !save.season2); },
  renderMenu() {
    $('s2hero').src = this.heroSprite().c.toDataURL();
    $('s2ctrl').textContent = IS_TOUCH ? 'Controles: polegar esquerdo move, polegar direito mira e atira (ou a banana mira sozinha). Botão ESQUIVA para desviar.' : 'Controles: WASD move · mouse mira · segure o clique (ou use as setas) para atirar · Espaço esquiva.';
    $('s2grid').innerHTML = S2_WORLDS.map((w, i) => {
      const un = this.unlocked(i), p = this.prog().worlds[i], st = this.stars(i);
      return `<div class="s2w ${un ? '' : 'lock'}" style="background:${w.card}"><h3>${i + 1}. ${esc(w.name)}</h3><div class="stars">${'★'.repeat(st)}<span style="opacity:.35">${'★'.repeat(3 - st)}</span></div><p>${esc(w.desc)}</p>
        <p class="muted" style="color:#fff">Minigame: <b>${esc(MINIGAMES[w.mini].name)}</b></p>
        <div class="row"><button class="btn grn" data-s2a="${i}" ${un ? '' : 'disabled'}>Arena${p.arena ? ' ✓' : ''}</button><button class="btn" data-s2m="${i}" ${un && p.arena ? '' : 'disabled'}>Minigame${p.mini ? ' ✓' : ''}</button></div>
        ${un ? '' : `<div class="lk">🔒 Vença o mundo ${i}</div>`}</div>`;
    }).join('');
  },

  // ---------- partida ----------
  start(wi) {
    Audio.init(); hideGameUI();
    const W = S2_WORLDS[wi], AW = 1500, AH = 1100;
    const obs = [];
    const R = rng(wi * 977 + 13);
    for (let i = 0; i < 9; i++) { const x = 160 + R() * (AW - 320), y = 160 + R() * (AH - 320); if (Math.hypot(x - AW / 2, y - AH / 2) < 220) continue; obs.push({ x, y, r: 30 + R() * 16, seed: (R() * 1e6) | 0 }); }
    this.g = {
      wi, W, AW, AH, t: 0, wave: 0, waveT: 0, toSpawn: 0, spawnT: 0, coins: 0, kills: 0, obs,
      p: { x: AW / 2, y: AH / 2, hearts: 6 + wi, maxHearts: 6 + wi, inv: 0, spd: 235, dmg: 1, rate: 1, extra: 0, pierce: 0, dashCd: 1.1, dashT: 0, dashCool: 0, dvx: 0, dvy: 0, shield: 0, shieldMax: 0, ammoMul: 1, magnet: 90, aim: 0, fire: 0, gun: 'pistola', ammo: Infinity, hit: false, walk: 0, kick: 0 },
      en: [], bul: [], eb: [], lat: [], picks: [], parts: [], texts: [], crates: [], crateT: 6, boss: null, shake: 0, banner: null, cam: { x: AW / 2, y: AH / 2 },
    };
    { const P = this.g.p; if (xOwn('u_ceia')) { P.maxHearts++; P.hearts++; } if (xOwn('u_patins')) P.dashCd *= 0.75; if (xOwn('u_chocolate')) P.dmg *= 1.15; if (xOwn('u_globo')) P.shieldMax++; if (xOwn('u_meia')) P.magnet += 110;
      if (xOwn('x_rena')) this.g.pet = { x: P.x - 40, y: P.y - 40, cd: 0.5, t: 0 }; this.g.turrets = []; this.g.freezeT = 0; this.g.bellT = 15; }
    STATE = 's2'; $('s2hud').classList.add('on'); this.nextWave();
    Audio.startMusic(W.music);
  },
  nextWave() {
    const g = this.g; g.wave++; g.waveT = 0; g.p.shield = g.p.shieldMax;
    if (g.wave > 1 && xOwn('x_estrela') && g.p.hearts < g.p.maxHearts) { g.p.hearts++; this.text(g.p.x, g.p.y - 50, '+1 ♥', '#ff4f7a', 1.2); }
    if (xOwn('x_boneco')) g.turrets = [{ x: Math.max(60, Math.min(g.AW - 60, g.p.x + 70)), y: Math.max(60, Math.min(g.AH - 60, g.p.y - 50)), cd: 1, t: 0, life: 40 }];
    if (g.wave < 5) { g.toSpawn = 10 + g.wave * 5 + g.wi * 2; g.spawnT = 1.2; this.banner('ONDA ' + g.wave, g.wave === 4 ? 'Última onda antes do chefão!' : 'Acabe com todos!'); }
    else { g.toSpawn = 0; g.spawnT = 2.2; g.bossPending = true; this.banner('CHEFÃO!', S2E[g.W.boss].name, '#ff5a5a'); Audio.play('roar'); }
    this.hud(true);
  },
  banner(t, s, col) { this.g.banner = { t, s, col: col || '#ffd21f', life: 2.4 }; },
  spawn(key, x, y) {
    const g = this.g, def = S2E[key], boss = def.kind === 'boss';
    if (x == null) { const side = (Math.random() * 4) | 0; x = side === 0 ? 40 : side === 1 ? g.AW - 40 : 40 + Math.random() * (g.AW - 80); y = side === 2 ? 40 : side === 3 ? g.AH - 40 : 40 + Math.random() * (g.AH - 80); if (side < 2) y = 40 + Math.random() * (g.AH - 80); }
    const hpM = boss ? 1 : (1 + 0.22 * g.wi) * (1 + 0.08 * (g.wave - 1));
    const e = { def, x, y, vx: 0, vy: 0, hp: def.hp * hpM, max: def.hp * hpM, r: def.r, t: Math.random() * 3, fl: 0, st: 0, cd: 1.5 + Math.random() * 1.5, spawnIn: 0.5, phase: 0, pat: 0, patT: 2 };
    g.en.push(e); if (boss) { g.boss = e; e.spawnIn = 1.2; }
    return e;
  },
  pause() {
    if (STATE !== 's2') return; STATE = 's2pause';
    msgBox('PAUSA', `<p>${esc(this.g.W.name)} · Onda ${this.g.wave}/5</p>`, [['Continuar', 'grn', () => { STATE = 's2'; }], ['Desistir', 'red', () => this.leave()]]);
  },
  leave() { $('s2hud').classList.remove('on'); Audio.stopMusic(); this.addCoins(); this.g = null; STATE = 'menu'; UI.go('s2'); },
  addCoins() { const g = this.g; if (!g || g.paid) return; g.paid = true; if (xOwn('u_meia')) g.coins = Math.round(g.coins * 1.25); save.coins += g.coins; save.totalCoins += g.coins; writeSave(); },

  // ---------- entrada ----------
  inp: { move: null, aim: null, mx: 0, my: 0, mouse: false, mdown: false, mpos: false },
  pdown(e) {
    if (STATE !== 's2') return; Audio.init();
    const I = this.inp;
    if (e.pointerType === 'mouse') { I.mouse = true; I.mpos = true; I.mx = e.clientX; I.my = e.clientY; if (e.button === 2) this.dash(); else I.mdown = true; return; }
    try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    const st = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 };
    if (e.clientX < VW / 2) { if (!I.move) I.move = st; } else if (!I.aim) I.aim = st;
  },
  pmove(e) {
    const I = this.inp;
    if (e.pointerType === 'mouse') { I.mpos = true; I.mx = e.clientX; I.my = e.clientY; return; }
    for (const st of [I.move, I.aim]) if (st && st.id === e.pointerId) {
      let dx = e.clientX - st.ox, dy = e.clientY - st.oy; const d = Math.hypot(dx, dy), m = 55;
      if (d > m) { st.ox += dx / d * (d - m); st.oy += dy / d * (d - m); dx = dx / d * m; dy = dy / d * m; }
      st.x = dx / m; st.y = dy / m;
    }
  },
  pup(e) {
    const I = this.inp;
    if (e.pointerType === 'mouse') { I.mdown = false; return; }
    if (I.move && I.move.id === e.pointerId) I.move = null;
    if (I.aim && I.aim.id === e.pointerId) I.aim = null;
  },
  dash() {
    const g = this.g; if (!g || STATE !== 's2') return; const p = g.p;
    if (p.dashCool > 0) return;
    let mx = p.lastMx || 0, my = p.lastMy || 0; if (!mx && !my) { mx = Math.cos(p.aim); my = Math.sin(p.aim); }
    const d = Math.hypot(mx, my) || 1; p.dvx = mx / d; p.dvy = my / d; p.dashT = 0.2; p.dashCool = p.dashCd; p.inv = Math.max(p.inv, 0.3); Audio.play('pick');
  },

  // ---------- atualização ----------
  frame(dt) {
    if (STATE === 's2' && this.g) { const steps = dt > 0.025 ? 2 : 1; for (let i = 0; i < steps; i++) this.update(dt / steps); }
    if (this.g) this.render(dt); else { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#1a0f2e'; ctx.fillRect(0, 0, VW, VH); }
    this.hudAcc = (this.hudAcc || 0) + dt; if (this.hudAcc > 0.1 && this.g) { this.hudAcc = 0; this.hud(); }
  },
  update(dt) {
    const g = this.g, p = g.p, I = this.inp, K = input.keys; g.t += dt; g.waveT += dt;
    if (g.lat.length) { const due = g.lat.filter(l => l.t <= g.t); g.lat = g.lat.filter(l => l.t > g.t); for (const l of due) l.fn(); if (this.g !== g || STATE !== 's2') return; }
    // movimento
    let mx = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0), my = (K.KeyS ? 1 : 0) - (K.KeyW ? 1 : 0);
    if (I.move) { mx = I.move.x; my = I.move.y; if (Math.hypot(mx, my) < 0.15) mx = my = 0; }
    const ml = Math.hypot(mx, my); if (ml > 1) { mx /= ml; my /= ml; }
    if (ml > 0.1) { p.lastMx = mx; p.lastMy = my; p.walk += dt * 10; }
    p.dashCool -= dt; p.inv -= dt; p.kick = Math.max(0, p.kick - dt * 8);
    let vx, vy;
    if (p.dashT > 0) { p.dashT -= dt; vx = p.dvx * p.spd * 3.2; vy = p.dvy * p.spd * 3.2; if (Math.random() < 0.8) this.part(p.x, p.y + 10, 0, 0, 0.3, 9, 'rgba(255,255,255,0.6)'); }
    else { vx = mx * p.spd; vy = my * p.spd; }
    p.x += vx * dt; p.y += vy * dt;
    p.x = Math.max(24, Math.min(g.AW - 24, p.x)); p.y = Math.max(24, Math.min(g.AH - 24, p.y));
    for (const o of g.obs) { const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy), m = o.r + 20; if (d < m && d > 0) { p.x = o.x + dx / d * m; p.y = o.y + dy / d * m; } }
    // mira e tiro
    let firing = false;
    const ax = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0), ay = (K.ArrowDown ? 1 : 0) - (K.ArrowUp ? 1 : 0);
    const z = this.zoom();
    if (ax || ay) { p.aim = Math.atan2(ay, ax); firing = true; }
    else if (I.aim && Math.hypot(I.aim.x, I.aim.y) > 0.25) { p.aim = Math.atan2(I.aim.y, I.aim.x); firing = true; }
    else if (I.mouse && I.mpos) { const wx = g.cam.x + (I.mx - VW / 2) / z, wy = g.cam.y + (I.my - VH / 2) / z; p.aim = Math.atan2(wy - p.y, wx - p.x); firing = I.mdown; }
    if (!firing && (IS_TOUCH || !I.mouse)) { // mira automática
      let best = null, bd = 430; for (const e of g.en) { if (e.spawnIn > 0) continue; const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < bd) { bd = d; best = e; } }
      if (best) { p.aim = Math.atan2(best.y - p.y, best.x - p.x); firing = true; }
    }
    p.fire -= dt;
    if (firing && p.fire <= 0) this.shoot();
    // ondas
    if (g.wave < 5) {
      g.spawnT -= dt;
      if (g.toSpawn > 0 && g.spawnT <= 0) { const n = Math.min(g.toSpawn, 1 + ((Math.random() * (1 + g.wave * 0.5)) | 0)); for (let i = 0; i < n; i++) this.spawn(g.W.enemies[(Math.random() * Math.min(4, 1 + g.wave)) | 0]); g.toSpawn -= n; g.spawnT = Math.max(0.35, 1.3 - g.wave * 0.15 - g.wi * 0.06); }
      if (g.toSpawn <= 0 && g.en.length === 0 && !g.waveDone) { g.waveDone = true; this.later(0.8, () => this.waveClear()); }
    } else {
      if (g.bossPending) { g.spawnT -= dt; if (g.spawnT <= 0) { g.bossPending = false; this.spawn(g.W.boss, g.AW / 2, 120); } }
      else if (g.boss && g.en.length < 6) { g.spawnT -= dt; if (g.spawnT <= 0) { g.spawnT = Math.max(2.5, 5 - g.wi * 0.4); this.spawn(g.W.enemies[(Math.random() * 4) | 0]); } }
    }
    // caixas de armas
    g.crateT -= dt; if (g.crateT <= 0 && g.crates.length < (xOwn('x_chuva') ? 3 : 2)) { g.crateT = (xOwn('x_chuva') ? 5 : 11) + Math.random() * 6; const keys = ['escopeta', 'metralhadora', 'bazuca', 'laser'].concat(Object.keys(XMAS_GUNS).filter(k => xOwn(k))); g.crates.push({ x: 120 + Math.random() * (g.AW - 240), y: 120 + Math.random() * (g.AH - 240), gun: keys[(Math.random() * keys.length) | 0], t: 0 }); }
    for (const c of g.crates) { c.t += dt; if (Math.hypot(c.x - p.x, c.y - p.y) < 40) { c.got = true; const G2 = S2_GUNS[c.gun]; p.gun = c.gun; p.ammo = Math.round(G2.ammo * p.ammoMul); Audio.play('chest'); this.text(p.x, p.y - 50, G2.name + '!', G2.col, 1.2); } }
    g.crates = g.crates.filter(c => !c.got && c.t < 22);
    this.updateHelpers(dt); this.updateEnemies(dt); this.updateBullets(dt);
    // coleta
    for (const q of g.picks) {
      q.t += dt; const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d < p.magnet) { q.x += (p.x - q.x) / d * 420 * dt; q.y += (p.y - q.y) / d * 420 * dt; }
      if (d < 26) { q.got = true; if (q.type === 'coin') { g.coins += q.v; Audio.play('coin'); } else { if (p.hearts < p.maxHearts) p.hearts++; else g.coins += 5; Audio.play('pick'); } }
    }
    g.picks = g.picks.filter(q => !q.got && q.t < 14);
    for (const q of g.parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.92; q.vy *= 0.92; q.t -= dt; } g.parts = g.parts.filter(q => q.t > 0);
    for (const q of g.texts) { q.y -= 40 * dt; q.t -= dt; } g.texts = g.texts.filter(q => q.t > 0);
    g.shake = Math.max(0, g.shake - dt * 40);
    if (g.banner) { g.banner.life -= dt; if (g.banner.life <= 0) g.banner = null; }
    g.cam.x = lerp(g.cam.x, p.x, Math.min(1, dt * 8)); g.cam.y = lerp(g.cam.y, p.y, Math.min(1, dt * 8));
    { const z = this.zoom(), hw = VW / 2 / z, hh = VH / 2 / z, pad = 60; g.cam.x = hw * 2 > g.AW + pad * 2 ? g.AW / 2 : Math.max(hw - pad, Math.min(g.AW - hw + pad, g.cam.x)); g.cam.y = hh * 2 > g.AH + pad * 2 ? g.AH / 2 : Math.max(hh - pad - 40, Math.min(g.AH - hh + pad, g.cam.y)); }
  },
  shoot() {
    const g = this.g, p = g.p, G2 = S2_GUNS[p.gun];
    p.fire = G2.cd / p.rate;
    const n = G2.n + p.extra;
    for (let i = 0; i < n; i++) {
      const off = n > 1 ? (i / (n - 1) - 0.5) * (G2.spread + (G2.n === 1 ? 0.12 * (n - 1) : 0)) : 0;
      const a = p.aim + off + (G2.n === 1 ? (Math.random() - 0.5) * G2.spread : (Math.random() - 0.5) * 0.06);
      g.bul.push({ x: p.x + Math.cos(p.aim) * 30, y: p.y + Math.sin(p.aim) * 30 + 4, vx: Math.cos(a) * G2.spd, vy: Math.sin(a) * G2.spd, dmg: G2.dmg * p.dmg, r: G2.r, col: G2.col, pierce: (G2.pierce || 0) + p.pierce, boom: G2.boom, life: G2.life || 1.1, hit: new Set(), gun: p.gun, slow: G2.slow || 0, bounce: G2.bounce || 0, split: G2.split || 0 });
    }
    p.kick = 1; Audio.play(G2.boom ? 'boom' : 'shoot');
    if (p.ammo !== Infinity) { p.ammo--; if (p.ammo <= 0) { p.gun = 'pistola'; p.ammo = Infinity; this.text(p.x, p.y - 50, 'Sem munição!', '#fff', 1); } }
  },
  updateHelpers(dt) {
    const g = this.g, p = g.p;
    const near = (x, y, R) => { let b = null, bd = R; for (const e of g.en) { if (e.spawnIn > 0) continue; const d = Math.hypot(e.x - x, e.y - y); if (d < bd) { bd = d; b = e; } } return b; };
    const fire = (x, y, e, dmg, col) => { const a = Math.atan2(e.y - y, e.x - x); g.bul.push({ x, y, vx: Math.cos(a) * 700, vy: Math.sin(a) * 700, dmg: dmg * p.dmg, r: 6, col, pierce: 0, life: 1, hit: new Set(), gun: 'helper' }); };
    if (g.pet) { const P = g.pet; P.t += dt; const tx = p.x - 46 + Math.cos(P.t * 2) * 10, ty = p.y - 56 + Math.sin(P.t * 3) * 8; P.x = lerp(P.x, tx, Math.min(1, dt * 6)); P.y = lerp(P.y, ty, Math.min(1, dt * 6));
      P.cd -= dt; if (P.cd <= 0) { const e = near(P.x, P.y, 420); if (e) { P.cd = 0.5; fire(P.x, P.y, e, 8, '#ffd21f'); } } }
    for (const T of g.turrets || []) { T.t += dt; T.cd -= dt; if (T.cd <= 0) { const e = near(T.x, T.y, 480); if (e) { T.cd = 0.42; fire(T.x, T.y - 20, e, 9, '#bfe9ff'); } } }
    if (g.turrets) g.turrets = g.turrets.filter(T => T.t < T.life);
    if (xOwn('x_sino')) { g.bellT -= dt; if (g.bellT <= 0) { g.bellT = 15; g.freezeT = 2; Audio.play('level'); this.text(p.x, p.y - 60, 'BLÉM! CONGELOU!', '#bfe9ff', 1.2); } }
    if (g.freezeT > 0) g.freezeT -= dt;
  },
  later(d, fn) { this.g.lat.push({ t: this.g.t + d, fn }); },
  ebullet(x, y, a, spd, r = 8, col = '#ff4a6a') { this.g.eb.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r, col, life: 5 }); },
  updateEnemies(dt) {
    const g = this.g, p = g.p;
    for (const e of g.en) {
      e.t += dt; e.fl -= dt;
      if (e.spawnIn > 0) { e.spawnIn -= dt; continue; }
      if (g.freezeT > 0 && e.def.kind !== 'boss') continue;
      if (e.slowT > 0) e.slowT -= dt;
      const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx), D = e.def, spd = D.spd * (1 + g.wi * 0.03) * (e.slowT > 0 ? 0.45 : 1);
      let tx = dx / d, ty = dy / d, sp = spd;
      if (D.beh === 'shooter' || D.beh === 'spread') {
        if (d < 260) { tx = -tx; ty = -ty; sp *= 0.6; } else if (d < 380) { const s = Math.sin(e.t * 0.8) > 0 ? 1 : -1; [tx, ty] = [-ty * s, tx * s]; sp *= 0.6; }
        e.cd -= dt; if (e.cd <= 0 && d < 650) { e.cd = (D.beh === 'spread' ? 2.8 : 2.1) - g.wi * 0.08 + Math.random() * 0.7;
          if (D.beh === 'spread') for (let k = -1; k <= 1; k++) this.ebullet(e.x, e.y, a + k * 0.3, 210 + g.wi * 10); else this.ebullet(e.x, e.y, a, 240 + g.wi * 12); }
      } else if (D.beh === 'dasher') {
        e.st -= dt;
        if (e.mode === 'dash') { tx = e.dx; ty = e.dy; sp = spd * 2.5; if (e.st <= 0) { e.mode = null; e.st = 1.4 + Math.random(); } }
        else if (e.mode === 'wind') { sp = 0; if (e.st <= 0) { e.mode = 'dash'; e.st = 0.45; e.dx = tx; e.dy = ty; } }
        else if (e.st <= 0 && d < 380) { e.mode = 'wind'; e.st = 0.6; }
        else sp *= 0.7;
      } else if (D.beh === 'boss') { this.bossAI(e, dt, a, d); continue; }
      e.x += tx * sp * dt; e.y += ty * sp * dt;
    }
    // separação + obstáculos + paredes
    const en = g.en;
    for (let i = 0; i < en.length; i++) { const A = en[i];
      for (let j = i + 1; j < en.length; j++) { const B = en[j], dx = B.x - A.x, dy = B.y - A.y, m = A.r + B.r, dd = dx * dx + dy * dy; if (dd < m * m && dd > 0.01) { const d = Math.sqrt(dd), push = (m - d) / 2, nx = dx / d, ny = dy / d, wa = A.def.kind === 'boss' ? 0 : 1, wb = B.def.kind === 'boss' ? 0 : 1; A.x -= nx * push * wa; A.y -= ny * push * wa; B.x += nx * push * wb; B.y += ny * push * wb; } }
      for (const o of g.obs) { const dx = A.x - o.x, dy = A.y - o.y, d = Math.hypot(dx, dy), m = o.r + A.r; if (d < m && d > 0) { A.x = o.x + dx / d * m; A.y = o.y + dy / d * m; } }
      A.x = Math.max(A.r, Math.min(g.AW - A.r, A.x)); A.y = Math.max(A.r, Math.min(g.AH - A.r, A.y));
      if (A.spawnIn <= 0) { const dx = A.x - p.x, dy = A.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < A.r + 13 && !(g.freezeT > 0 && A.def.kind !== 'boss')) { this.hurt(); if (A.def.kind !== 'boss') { A.x += dx / d * 70; A.y += dy / d * 70; A.mode = null; A.st = 1.2; } } }
    }
  },
  bossAI(e, dt, a, d) {
    const g = this.g, p = g.p, w = g.wi, hpF = e.hp / e.max;
    e.phase = hpF < 0.35 ? 2 : hpF < 0.7 ? 1 : 0;
    const pats = [['aimed', 'radial', 'charge'], ['aimed', 'radial', 'charge', 'summon', 'spiral'], ['spiral', 'radial', 'charge', 'rain', 'aimed', 'summon']][e.phase];
    e.patT -= dt;
    if (e.cur === 'charge') { e.x += e.cdx * e.def.spd * 4.2 * dt; e.y += e.cdy * e.def.spd * 4.2 * dt; if (e.patT <= 0 || e.x < e.r || e.y < e.r || e.x > g.AW - e.r || e.y > g.AH - e.r) { e.cur = null; e.patT = 1; g.shake = 8; } return; }
    if (e.cur === 'wind') { if (e.patT <= 0) { e.cur = 'charge'; e.patT = 0.8; } return; }
    if (e.cur === 'spiral') { e.sp -= dt; if (e.sp <= 0) { e.sp = 0.07; e.ang += 0.38; for (let k = 0; k < 2 + e.phase; k++) this.ebullet(e.x, e.y, e.ang + k * Math.PI * 2 / (2 + e.phase), 210 + w * 12, 9); } if (e.patT <= 0) { e.cur = null; e.patT = 1; } return; }
    // andar devagar em direção ao jogador
    if (d > 180) { e.x += Math.cos(a) * e.def.spd * dt; e.y += Math.sin(a) * e.def.spd * dt; }
    if (e.patT > 0) return;
    const pat = pats[e.pat++ % pats.length];
    if (pat === 'aimed') { for (let r = 0; r < 3; r++) this.later(r * 0.26, () => { if (e.hp > 0) for (let k = -2; k <= 2; k++) this.ebullet(e.x, e.y, Math.atan2(p.y - e.y, p.x - e.x) + k * 0.16, 300 + w * 20, 9); }); e.patT = 1.6; }
    else if (pat === 'radial') { const n = 14 + w * 2 + e.phase * 4; for (let r = 0; r < 1 + (e.phase > 0); r++) this.later(r * 0.4, () => { if (e.hp > 0) for (let k = 0; k < n; k++) this.ebullet(e.x, e.y, k / n * Math.PI * 2 + r * 0.2, 220 + w * 15, 10); }); e.patT = 1.8; }
    else if (pat === 'charge') { e.cur = 'wind'; e.patT = 0.7; e.cdx = Math.cos(a); e.cdy = Math.sin(a); this.text(e.x, e.y - e.r - 20, '!', '#ff5a5a', 0.6); }
    else if (pat === 'summon') { for (let k = 0; k < 3 + e.phase; k++) this.spawn(g.W.enemies[(Math.random() * 4) | 0], e.x + (Math.random() - 0.5) * 160, e.y + (Math.random() - 0.5) * 160); e.patT = 1.6; }
    else if (pat === 'spiral') { e.cur = 'spiral'; e.patT = 2.6; e.sp = 0; e.ang = 0; }
    else if (pat === 'rain') { for (let k = 0; k < 8 + w; k++) { const x = p.x + (Math.random() - 0.5) * 500, y = p.y + (Math.random() - 0.5) * 400; g.warn = g.warn || []; g.warn.push({ x, y, t: 1.0 }); } e.patT = 2; }
  },
  updateBullets(dt) {
    const g = this.g, p = g.p;
    for (const b of g.bul) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.bounce > 0 && (b.x < 0 || b.x > g.AW)) { b.vx *= -1; b.x = Math.max(1, Math.min(g.AW - 1, b.x)); b.bounce--; b.life += 0.4; b.hit.clear(); }
      if (b.bounce > 0 && (b.y < 0 || b.y > g.AH)) { b.vy *= -1; b.y = Math.max(1, Math.min(g.AH - 1, b.y)); b.bounce--; b.life += 0.4; b.hit.clear(); }
      if (b.x < 0 || b.y < 0 || b.x > g.AW || b.y > g.AH) b.life = 0;
      for (const o of g.obs) if (Math.hypot(b.x - o.x, b.y - o.y) < o.r) { if (b.bounce > 0) { const dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, dot = b.vx * nx + b.vy * ny; b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; b.x = o.x + nx * (o.r + 1); b.y = o.y + ny * (o.r + 1); b.bounce--; } else b.life = 0; }
      if (b.life > 0) for (const e of g.en) {
        if (e.spawnIn > 0 || b.hit.has(e) || e.hp <= 0) continue;
        if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) { b.hit.add(e); if (b.slow) e.slowT = b.slow; this.dmg(e, b.dmg); e.x += b.vx * 0.012 * (e.def.kind === 'boss' ? 0.1 : 1); e.y += b.vy * 0.012 * (e.def.kind === 'boss' ? 0.1 : 1); if (b.pierce-- <= 0) { b.life = 0; break; } }
      }
      if (b.life <= 0 && b.boom && !b.boomed) { b.boomed = true; this.boom(b.x, b.y, b.boom, b.dmg);
        if (b.split) { for (let k = 0; k < b.split; k++) { const a = k / b.split * Math.PI * 2; g.bul.push({ x: b.x, y: b.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, dmg: b.dmg * 0.25, r: 6, col: ['#e8243a', '#3ac85a', '#ffd21f'][k % 3], pierce: 1, life: 0.5, hit: new Set(), gun: 'confete' }); } } }
    }
    g.bul = g.bul.filter(b => b.life > 0);
    for (const b of g.eb) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.x < -20 || b.y < -20 || b.x > g.AW + 20 || b.y > g.AH + 20) b.life = 0;
      if (Math.hypot(b.x - p.x, b.y - p.y) < b.r + 11) { b.life = 0; this.hurt(); }
    }
    g.eb = g.eb.filter(b => b.life > 0);
    if (g.warn) { for (const w of g.warn) { w.t -= dt; if (w.t <= 0 && !w.done) { w.done = true; this.boom(w.x, w.y, 60, 0, true); if (Math.hypot(w.x - p.x, w.y - p.y) < 60) this.hurt(); } } g.warn = g.warn.filter(w => !w.done); }
  },
  boom(x, y, r, dmg, enemy) {
    const g = this.g; g.shake = Math.max(g.shake, 8); Audio.play('boom');
    for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, s = Math.random() * r * 4; this.part(x, y, Math.cos(a) * s, Math.sin(a) * s, 0.5, 8 + Math.random() * 8, i % 2 ? '#ff7a1a' : '#ffd21f'); }
    if (!enemy) for (const e of g.en) if (e.spawnIn <= 0 && Math.hypot(e.x - x, e.y - y) < r + e.r) this.dmg(e, dmg * 0.8);
  },
  dmg(e, v) {
    if (e.hp <= 0) return; const g = this.g;
    e.hp -= v; e.fl = 0.08; Audio.play('hit');
    if (Math.random() < 0.5) this.text(e.x + (Math.random() - 0.5) * 20, e.y - e.r, Math.round(v), '#fff', 0.5);
    if (e.hp <= 0) {
      g.kills++; Audio.play('boom');
      for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 200; this.part(e.x, e.y, Math.cos(a) * s, Math.sin(a) * s, 0.5, 6 + Math.random() * 6, e.def.art.col); }
      const nc = e.def.kind === 'boss' ? 40 : 1 + ((Math.random() * 2) | 0);
      for (let i = 0; i < nc; i++) g.picks.push({ type: 'coin', v: 1 + g.wi, x: e.x + (Math.random() - 0.5) * (e.def.kind === 'boss' ? 160 : 20), y: e.y + (Math.random() - 0.5) * (e.def.kind === 'boss' ? 160 : 20), t: 0 });
      if (Math.random() < 0.045) g.picks.push({ type: 'heart', x: e.x, y: e.y, t: 0 });
      if (e === g.boss) { g.boss = null; g.shake = 26; for (const o of g.en) if (o !== e) o.hp = 0; g.eb = []; this.later(1.5, () => this.win()); this.banner('CHEFÃO DERROTADO!', e.def.name); }
    }
    g.en = g.en.filter(o => o.hp > 0);
  },
  hurt() {
    const g = this.g, p = g.p; if (p.inv > 0 || g.over) return;
    if (p.shield > 0) { p.shield--; p.inv = 1; Audio.play('zap'); this.text(p.x, p.y - 40, 'BLOQUEADO!', '#4fb3ff', 0.8); return; }
    p.hearts--; p.inv = 1.2; g.shake = 12; g.hurtT = 0.3; Audio.play('hurt'); g.perfectLost = true;
    if (p.hearts <= 0) { g.over = true; STATE = 's2over'; Audio.stopMusic(); Audio.play('die'); this.addCoins();
      setTimeout(() => this.g === g && msgBox('DESCASCADO!', `<p>Você chegou à onda ${g.wave} de 5 em ${esc(g.W.name)}.</p><p>+${g.coins} moedas · ${g.kills} inimigos</p>`, [['Tentar de novo', 'grn', () => { $('s2hud').classList.remove('on'); this.start(g.wi); }], ['Sair', 'pur', () => this.leave()]]), 900); }
  },
  waveClear() {
    const g = this.g; if (!g || g.over || STATE === 'menu') return; g.waveDone = false;
    STATE = 's2perk'; Audio.play('level');
    const pool = S2_PERKS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    $('perkt').textContent = 'ONDA ' + g.wave + ' CONCLUÍDA!';
    $('perklist').innerHTML = pool.map((k, i) => `<button class="choice" data-perk="${k.id}" style="animation-delay:${i * 0.1}s"><span class="tag">MELHORIA</span><br><img src="${iconURL(k.icon, k.col, 96)}" alt=""><h3>${esc(k.name)}</h3><p>${esc(k.desc)}</p></button>`).join('');
    $('m-perk').classList.add('on');
  },
  pickPerk(id) {
    const g = this.g, k = S2_PERKS.find(q => q.id === id); if (!g || !k) return;
    k.f(g.p); Audio.play('pick'); $('m-perk').classList.remove('on'); STATE = 's2'; this.nextWave();
  },
  win() {
    const g = this.g; if (!g || g.over) return; g.over = true; STATE = 's2over';
    const pr = this.prog(), w = pr.worlds[g.wi], first = !w.arena;
    w.arena = true; if (!g.perfectLost || g.p.hearts >= 4) w.perfect = true;
    const bonus = 300 + g.wi * 200; g.coins += bonus; this.addCoins(); grantAch('s2_first');
    if (pr.worlds.every(q => q.arena && q.mini)) grantAch('s2_clear');
    writeSave(); Audio.stopMusic(); Audio.play('win');
    msgBox('MUNDO VENCIDO!', `<p style="font-size:20px">${esc(g.W.name)} foi libertado!</p><p>+${g.coins} moedas (inclui bônus de ${bonus})</p>${first ? `<p style="color:var(--yel)">Minigame liberado: <b>${esc(MINIGAMES[g.W.mini].name)}</b></p>` : ''}`,
      [['Jogar o minigame', 'grn', () => { $('s2hud').classList.remove('on'); this.g = null; this.playMini(g.wi); }], ['Voltar', 'pur', () => this.leave()]]);
  },
  playMini(i) {
    MG.start(S2_WORLDS[i].mini, win => {
      if (win) { const pr = this.prog(); const first = !pr.worlds[i].mini; pr.worlds[i].mini = true;
        if (pr.worlds.every(q => q.mini)) grantAch('s2_mini');
        if (pr.worlds.every(q => q.arena && q.mini)) grantAch('s2_clear');
        writeSave();
        if (first && i < 4) { UI.go('s2'); UI.toast('Novo mundo liberado!', S2_WORLDS[i + 1].name); return; }
        if (first && i === 4) { UI.go('s2'); msgBox('TEMPORADA 2 COMPLETA!', '<p style="font-size:20px">Você é a <b>Lenda dos Tiros</b>! Todos os 5 mundos foram libertados.</p>', [['Incrível!', 'grn']]); return; }
      }
      UI.go('s2');
    });
  },

  // ---------- efeitos ----------
  part(x, y, vx, vy, t, s, c) { const g = this.g; if (g.parts.length > 500) return; g.parts.push({ x, y, vx, vy, t, t0: t, s, c }); },
  text(x, y, s, c, t) { const g = this.g; if (g.texts.length > 60) g.texts.shift(); g.texts.push({ x, y, s: String(s), c, t, t0: t }); },
  zoom() { return Math.max(0.62, Math.min(1.1, Math.sqrt(VW * VH) / 820)); },

  // ---------- desenho ----------
  render(dt) {
    const g = this.g, p = g.p, W = g.W, z = this.zoom(), x = ctx;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.fillStyle = shade(W.g1, -0.45); x.fillRect(0, 0, VW, VH);
    const sx = (Math.random() - 0.5) * g.shake, sy = (Math.random() - 0.5) * g.shake;
    x.save(); x.translate(VW / 2 + sx, VH / 2 + sy); x.scale(z, z); x.translate(-g.cam.x, -g.cam.y);
    // chão
    x.fillStyle = W.g1; x.fillRect(0, 0, g.AW, g.AH);
    x.fillStyle = W.g2; const T = 100;
    for (let i = 0; i < g.AW / T; i++) for (let j = 0; j < g.AH / T; j++) if ((i + j) % 2 === 0) x.fillRect(i * T, j * T, T, T);
    if (g.wi === 1 || g.wi === 3) { x.strokeStyle = rgba(W.acc, 0.25); x.lineWidth = 3; for (let i = 0; i <= g.AW; i += T * 2) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, g.AH); x.stroke(); } }
    if (g.wi === 4) { x.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { circ(x, (i * 397) % g.AW, (i * 233) % g.AH, (i % 3) + 1); x.fill(); } }
    if (g.wi === 0) { x.fillStyle = '#2a8ad8'; x.fillRect(0, -200, g.AW, 200); x.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 16; i++) { ell(x, (i * 110 + g.t * 25) % g.AW, -8, 40, 7); x.fill(); } }
    x.lineWidth = 10; x.strokeStyle = OUT; x.strokeRect(-5, -5, g.AW + 10, g.AH + 10); x.lineWidth = 6; x.strokeStyle = W.acc; x.strokeRect(4, 4, g.AW - 8, g.AH - 8);
    // avisos de chuva
    if (g.warn) for (const w of g.warn) { x.strokeStyle = '#ff3a3a'; x.lineWidth = 4; circ(x, w.x, w.y, 60 * (1 - w.t * 0.5)); x.stroke(); x.fillStyle = 'rgba(255,40,40,0.18)'; circ(x, w.x, w.y, 60); x.fill(); }
    // caixas
    for (const c of g.crates) { const G2 = S2_GUNS[c.gun], bob = Math.sin(c.t * 4) * 4; x.drawImage(glowSprite(G2.col), c.x - 50, c.y - 50, 100, 100); if (c.t < 19 || Math.sin(c.t * 20) > 0) { rrect(x, c.x - 24, c.y - 22 + bob, 48, 42, 8); fs(x, '#c88a3a', 4); x.drawImage(projSprite(G2.icon, G2.col), c.x - 18, c.y - 18 + bob, 36, 36); } }
    // coletáveis
    for (const q of g.picks) { if (q.t > 11 && Math.sin(q.t * 20) > 0) continue; if (q.type === 'coin') x.drawImage(pickSprite('coin'), q.x - 13, q.y - 13, 26, 26); else x.drawImage(projSprite('heart', '#ff4f7a'), q.x - 16, q.y - 16, 32, 32); }
    // entidades ordenadas por y
    const ents = g.obs.map(o => ({ y: o.y, o })).concat(g.en.map(e => ({ y: e.y, e })), [{ y: p.y, p: 1 }]).sort((a, b) => a.y - b.y);
    for (const it of ents) {
      if (it.o) { const o = it.o; x.fillStyle = 'rgba(0,0,0,0.22)'; ell(x, o.x, o.y + o.r * 0.6, o.r, o.r * 0.35); x.fill(); this.drawObs(x, o, W.obs); }
      else if (it.e) { const e = it.e; x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, e.x, e.y + e.r * 0.8, e.r * 0.8, e.r * 0.3); x.fill();
        const sc = e.spawnIn > 0 ? Math.max(0.05, 1 - e.spawnIn / (e.def.kind === 'boss' ? 1.2 : 0.5)) : 1;
        const wob = 1 + Math.sin(e.t * 10) * 0.05, wind = e.mode === 'wind' || e.cur === 'wind';
        drawSpr(this.enemySprite(e.def), e.x + (wind ? (Math.random() - 0.5) * 4 : 0), e.y, sc * 1.1, (g.p.x < e.x), 0, 1, e.fl > 0, wob);
        if (e.def.kind !== 'boss' && e.hp < e.max) { x.fillStyle = OUT; x.fillRect(e.x - 18, e.y - e.r - 14, 36, 6); x.fillStyle = '#ff4a6a'; x.fillRect(e.x - 17, e.y - e.r - 13, 34 * e.hp / e.max, 4); } }
      else this.drawHero(x);
    }
    for (const T of g.turrets || []) { const fade = T.life - T.t < 3 && Math.sin(g.t * 20) > 0; if (!fade) { x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, T.x, T.y + 22, 22, 7); x.fill(); x.drawImage(projSprite('snowman', '#fff'), T.x - 30, T.y - 40, 60, 60); } }
    if (g.pet) { const P = g.pet; x.drawImage(glowSprite('#ff3a3a'), P.x - 20, P.y - 6, 40, 40); x.save(); x.translate(P.x, P.y); x.scale(Math.cos(g.p.aim) < 0 ? -1 : 1, 1); x.drawImage(projSprite('reindeer', '#b8783a'), -22, -22, 44, 44); x.restore(); }
    if (g.freezeT > 0) for (const e of g.en) { x.globalAlpha = 0.45; circ(x, e.x, e.y, e.r + 4); x.fillStyle = '#bfe9ff'; x.fill(); x.globalAlpha = 1; }
    // balas
    for (const b of g.bul) { x.save(); x.translate(b.x, b.y); x.rotate(Math.atan2(b.vy, b.vx)); if (XMAS_GUNS[b.gun]) { const G2 = XMAS_GUNS[b.gun], sz = b.r * 3.2; x.rotate(g.t * 8); x.drawImage(projSprite(G2.icon, G2.col), -sz / 2, -sz / 2, sz, sz); } else if (b.gun === 'confete') { x.fillStyle = b.col; x.fillRect(-5, -3, 10, 6); } else if (b.gun === 'laser') { x.fillStyle = b.col; rrect(x, -18, -4, 36, 8, 4); fs(x, b.col, 2); } else if (b.boom) { ell(x, 0, 0, 14, 10); fs(x, '#ffd21f', 3); star(x, -12, 0, 8, 4, 5); fs(x, '#3a9a4a', 2); } else { ell(x, 0, 0, b.r * 1.7, b.r); fs(x, b.col, 2.5); } x.restore(); }
    for (const b of g.eb) { x.drawImage(glowSprite(b.col), b.x - b.r * 2.5, b.y - b.r * 2.5, b.r * 5, b.r * 5); circ(x, b.x, b.y, b.r); fs(x, b.col, 3); x.fillStyle = '#fff'; circ(x, b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.3); x.fill(); }
    for (const q of g.parts) { x.globalAlpha = Math.max(0, q.t / q.t0); x.fillStyle = q.c; circ(x, q.x, q.y, q.s * (0.4 + 0.6 * q.t / q.t0)); x.fill(); } x.globalAlpha = 1;
    for (const q of g.texts) { x.globalAlpha = Math.min(1, q.t / q.t0 * 2); txt(x, q.s, q.x, q.y, 20, q.c, 'center', 4); } x.globalAlpha = 1;
    x.restore();
    // setas para inimigos fora da tela
    for (const e of g.en) { const ex = (e.x - g.cam.x) * z + VW / 2, ey = (e.y - g.cam.y) * z + VH / 2; if (ex > -10 && ex < VW + 10 && ey > -10 && ey < VH + 10) continue; const ax = Math.max(20, Math.min(VW - 20, ex)), ay = Math.max(70, Math.min(VH - 20, ey)), an = Math.atan2(ey - VH / 2, ex - VW / 2); x.save(); x.translate(ax, ay); x.rotate(an); x.beginPath(); x.moveTo(12, 0); x.lineTo(-8, -9); x.lineTo(-8, 9); x.closePath(); fs(x, e.def.kind === 'boss' ? '#ff3a3a' : '#ffd21f', 3); x.restore(); }
    if (g.hurtT > 0) { g.hurtT -= dt; x.fillStyle = `rgba(255,40,60,${g.hurtT})`; x.fillRect(0, 0, VW, VH); }
    // joysticks de toque
    const I = this.inp;
    for (const st of [I.move, I.aim]) if (st) { x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 4; circ(x, st.ox, st.oy, 55); x.stroke(); x.fillStyle = st === I.aim ? 'rgba(255,90,90,0.6)' : 'rgba(255,225,74,0.6)'; circ(x, st.ox + st.x * 55, st.oy + st.y * 55, 24); x.fill(); }
    if (I.mouse && I.mpos && !IS_TOUCH) { x.strokeStyle = '#fff'; x.lineWidth = 3; circ(x, I.mx, I.my, 12); x.stroke(); x.beginPath(); x.moveTo(I.mx - 18, I.my); x.lineTo(I.mx - 6, I.my); x.moveTo(I.mx + 6, I.my); x.lineTo(I.mx + 18, I.my); x.moveTo(I.mx, I.my - 18); x.lineTo(I.mx, I.my - 6); x.moveTo(I.mx, I.my + 6); x.lineTo(I.mx, I.my + 18); x.stroke(); }
    if (g.banner) { const b = g.banner, k = Math.min(1, (2.4 - b.life) * 5, b.life * 3); x.globalAlpha = Math.max(0, k); txt(x, b.t, VW / 2, VH * 0.3, Math.min(72, VW / 9), b.col, 'center', 9); txt(x, b.s, VW / 2, VH * 0.3 + 52, 24, '#fff', 'center', 5); x.globalAlpha = 1; }
  },
  drawHero(x) {
    const g = this.g, p = g.p, flip = Math.cos(p.aim) < 0, bob = Math.abs(Math.sin(p.walk)) * 4;
    x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, p.x, p.y + 24, 20, 7); x.fill();
    if (p.shield > 0) { x.strokeStyle = 'rgba(79,179,255,0.7)'; x.lineWidth = 4; circ(x, p.x, p.y, 36); x.stroke(); }
    x.save(); if (p.inv > 0 && p.dashT <= 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.45;
    drawSpr(this.heroSprite(), p.x, p.y - bob, 0.9, flip, 0);
    // arma
    const G2 = S2_GUNS[p.gun], kick = p.kick * 6;
    x.save(); x.translate(p.x + (flip ? -8 : 8), p.y + 6 - bob); x.rotate(p.aim); x.translate(-kick, 0);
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
    const g = this.g; if (!g) return; const p = g.p;
    const key = p.hearts + '/' + p.maxHearts + '/' + p.shield;
    if (force || this._hk !== key) { this._hk = key; const h = iconURL('heart', '#ff4f7a', 48), o = iconURL('heart', '#4a3a5a', 48); $('s2hearts').innerHTML = Array.from({ length: p.maxHearts }, (_, i) => `<img src="${i < p.hearts ? h : o}" alt="">`).join('') + (p.shield > 0 ? `<img src="${iconURL('shield', '#4fb3ff', 48)}" alt="">` : ''); }
    $('s2wave').innerHTML = `${esc(g.W.name)}<br><span style="font-size:18px;color:var(--yel)">${g.wave < 5 ? 'Onda ' + g.wave + '/5 · restam ' + (g.toSpawn + g.en.length) : 'CHEFÃO'}</span>`;
    $('s2coins').textContent = fmtN(g.coins);
    const G2 = S2_GUNS[p.gun]; $('s2gun').innerHTML = `<img src="${iconURL(G2.icon, G2.col, 48)}" alt=""><span>${esc(G2.name)}<br><span style="color:var(--yel)">${p.ammo === Infinity ? '∞' : p.ammo}</span></span>`;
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
  if (STATE === 's2' && (e.code === 'Space' || e.code === 'ShiftLeft')) { e.preventDefault(); S2.dash(); }
  if (STATE === 's2' && (e.code === 'Escape' || e.code === 'KeyP')) S2.pause();
  if (STATE === 's2perk' && /^Digit[1-3]$/.test(e.code)) { const b = document.querySelectorAll('#perklist [data-perk]')[+e.code.slice(5) - 1]; if (b) S2.pickPerk(b.dataset.perk); }
});
$('s2pause').onclick = () => S2.pause();
$('s2dash').addEventListener('pointerdown', e => { e.stopPropagation(); S2.dash(); });
document.addEventListener('click', e => {
  const t = e.target.closest('[data-s2a],[data-s2m],[data-perk],#s2btn'); if (!t) return;
  if (t.id === 's2btn') { Audio.init(); Audio.play('click'); if (save.season2) UI.go('s2'); else msgBox('TEMPORADA 2 BLOQUEADA', '<p style="font-size:18px">Para entrar na <b>Temporada 2 · Banana dos Tiros</b> você precisa zerar a Temporada 1:</p><p>1. Derrote o <b>Dragão Vulcânico</b> no Vulcão Infernal.<br>2. Vença o <b>Desafio Final</b>: junte 5.000 moedas na pista sem morrer para as bombas.</p>', [['Entendi', 'grn']]); return; }
  if (t.dataset.perk) { S2.pickPerk(t.dataset.perk); return; }
  if (t.dataset.s2a != null) { Audio.play('click'); S2.start(+t.dataset.s2a); return; }
  if (t.dataset.s2m != null) { Audio.play('click'); S2.playMini(+t.dataset.s2m); }
});
S2.titleBtn();
