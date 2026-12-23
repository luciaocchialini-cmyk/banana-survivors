// BANANA SURVIVORS — ARENA 3x3 ⚔️: batalha de times de bananas (você + 2 aliadas contra 3 rivais)
// Dois modos: CACHO DE OURO (junte 10 bananas douradas e segure) e NOCAUTE (10 derrotas primeiro).
'use strict';
const AR_T = 50, AR_C = 36, AR_R = 22, AR_W = AR_T * AR_C, AR_H = AR_T * AR_R;
// mapa: metade esquerda (18 colunas); a direita é a mesma girada 180° (justo para os dois times)
// W = caixote (bloqueia tudo) · ~ = lago (bloqueia andar, não tiro) · B = moita (esconde)
const AR_HALF = [
  '..................', '..BBB.......WW....', '..BBB.......WW..BB', '........~~......BB', '....WW..~~........', '....WW.......BBB..',
  '.BB..........BBB..', '.BB....WWW........', '.......W..........', '.......W.....WW...', '...........BBWW...', '...........BB.....',
  '.......W..........', '.......W....BB....', '.BB....WWW..BB....', '.BB...............', '....WW......WW....', '....WW......WW..BB',
  '........BBB.....BB', '..WW....BBB.......', '..WW..............', '..................',
];
// mais mapas (mesma regra: metade esquerda, a outra metade é girada)
const AR_MAPS = [
  { n: 'Pomar da Arena', i: '🌳', half: AR_HALF, floor: ['#8ad85a', '#7ccc4e'], wall: ['#c88a4a', '#e0a868', '#8a5a2a'], water: '#3ab0ff', bush: ['#2a9a3a', '#4ac84a'], bg: '#2a1a4a' },
  { n: 'Deserto das Cascas', i: '🏜️', floor: ['#f2dc96', '#e8d084'], wall: ['#d8a060', '#f0c080', '#9a6a3a'], water: '#3ac8d8', bush: ['#6a9a3a', '#8ac84a'], bg: '#5a3a1a', half: [
    '..................', '......WW..........', '......WW.......~~.', '...............~~.', '..WW......BB......', '..WW......BB......', '..........WWWW....', '.....~~...........',
    '.....~~.......WW..', '..............WW..', '.........B........', '......WWW.B.......', '..............W...', '.......WW.....W...', '.......WW.........', '..BB..............',
    '..BB.....WWWW.....', '..............BB..', '.....WW.......BB..', '.....WW...........', '.............~~...', '..................'] },
  { n: 'Floresta Escondida', i: '🌲', floor: ['#6cbc4a', '#62b042'], wall: ['#8a6a4a', '#a8885a', '#5a3a2a'], water: '#2a90d8', bush: ['#1a7a2a', '#2aa83a'], bg: '#0a2a1a', half: [
    'BBBB......BBBBB...', 'BBBB......BBBBB...', '....WW............', '....WW....BBB...WW', 'BB........BBB...WW', 'BB...BBBB.........', '.....BBBB...WW....', '..WW........WW..BB',
    '..WW..BB........BB', '......BB...BBB....', '...........BBB....', 'BBB.....WW........', 'BBB.....WW....BB..', '..............BB..', '....BBB...WW......', '....BBB...WW..BBBB',
    'WW................', 'WW....BB.....WW...', '......BB.....WW...', '..BBB.........BBBB', '..BBB.........BBBB', '..................'] },
  { n: 'Estação Espacial', i: '🚀', floor: ['#5a5a8a', '#52527e'], wall: ['#8a9ab0', '#b0c0d8', '#4a5a70'], water: '#c86bff', bush: ['#3a8a6a', '#5ac88a'], bg: '#0a0a1a', half: [
    '..................', '.WWWW.....WWWW....', '..........W.......', '..........W...BB..', '....WW........BB..', '....WW..WWWW......', '..................', 'WWW.......~~~.....',
    '..........~~~..WW.', '.....BB........WW.', '.....BB...........', '..........WW......', '.....WW...WW...B..', '.....WW........B..', '..............WWWW', 'WWW...BBB.........',
    '......BBB...WW....', '............WW....', '...WW.............', '...WW....WWWWW....', '..................', '..................'] },
];
const AR_MAP = []; var AR_THEME = AR_MAPS[0];
function arSetMap(i) { const M = AR_MAPS[i] || AR_MAPS[0], H = M.half; AR_THEME = M; AR_MAP.length = 0;
  for (let y = 0; y < AR_R; y++) { let row = ''; for (let x = 0; x < AR_C; x++) row += x < 18 ? H[y][x] : H[AR_R - 1 - y][AR_C - 1 - x]; AR_MAP.push(row); } }
arSetMap(0);
const arTile = (tx, ty) => tx < 0 || ty < 0 || tx >= AR_C || ty >= AR_R ? 'W' : AR_MAP[ty][tx];
const arSolid = (tx, ty) => { const t = arTile(tx, ty); return t === 'W' || t === '~'; };

const AR_ATK = {
  tiro: { n: 'Tiro Certeiro', d: 'Um tiro rápido de longe.', range: 520, ammoT: 1.25 },
  leque: { n: 'Leque', d: '3 tiros abertos em leque.', range: 420, ammoT: 1.3 },
  rajada: { n: 'Rajada', d: '3 tiros seguidos em linha.', range: 540, ammoT: 1.35 },
  bomba: { n: 'Bomba', d: 'Joga por cima das paredes e explode em área.', range: 440, ammoT: 1.6 },
  curto: { n: 'Golpe Forte', d: 'Golpe de perto muito forte e largo.', range: 250, ammoT: 1.4 },
};
const AR_SUP = {
  mega: { n: 'Mega Disparo', d: 'Um tiro gigante que atravessa todo mundo.' },
  chuva: { n: 'Chuva de Bombas', d: 'Três bombas caem onde você mirar.' },
  investida: { n: 'Investida', d: 'Dispara para frente acertando e empurrando quem estiver no caminho.' },
  cura: { n: 'Cura do Time', d: 'Cura você e as aliadas perto e dá um escudo.' },
  tornado: { n: 'Tornado', d: 'Um redemoinho em volta de você machuca e empurra todo mundo.' },
};
const AR_W_BOMB = ['explosiva', 'meteoro', 'nuclear', 'bolo', 'coquetel', 'polvora', 'vulcao', 'catapulta', 'bigbang', 'xm_presente', 'fogueteira', 'granizo', 'sismica'];
const AR_W_FAN = ['tripla', 'confete', 'pipoca', 'leque', 'espinhos', 'shuriken', 'xm_pisca', 'brasas', 'estilingue', 'cristal', 'floco'];
const AR_W_MELEE = ['espada', 'chicote', 'machado', 'martelo', 'lanca', 'chinelo', 'ioio', 'bigorna', 'xm_bengala', 'giratoria', 'furacao'];
const AR_W_BURST = ['eletrica', 'laser', 'tesla', 'plasma', 'relampago', 'pilha', 'bobina', 'tempestade', 'pistolagua', 'cascaeletrica', 'magnetica'];
function arHash(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function arKit(id) {
  const c = CH_BY_ID[id], w = c.weapon;
  const atk = AR_W_BOMB.includes(w) ? 'bomba' : AR_W_FAN.includes(w) ? 'leque' : AR_W_MELEE.includes(w) ? 'curto' : AR_W_BURST.includes(w) ? 'rajada' : 'tiro';
  const sups = Object.keys(AR_SUP), sup = sups[arHash(c.supreme.id) % sups.length];
  const a = c.attr || { forca: 100, vida: 100 };
  return { atk, sup, hp: Math.round(3000 * a.vida / 100), dmg: 560 * a.forca / 100, spd: 235 * (1 + Math.min(0.15, (c.stats.speed || 0) * 0.6)) };
}
const AR_RANKS = [[0, 'Bronze', '🥉'], [100, 'Prata', '🥈'], [250, 'Ouro', '🥇'], [500, 'Diamante', '💎'], [900, 'Mestre', '👑'], [1500, 'Lendário', '🔥'], [2500, 'Campeão', '🏆']];
function arRank(t) { let r = AR_RANKS[0]; for (const x of AR_RANKS) if (t >= x[0]) r = x; return r; }
const AR_MODES = {
  cacho: { n: 'Cacho de Ouro', i: '🍌', d: 'Bananas douradas saem do centro. O time que juntar 10 e segurar por 15 segundos vence. Se cair, derruba tudo!', time: 180 },
  nocaute: { n: 'Nocaute', i: '💥', d: 'O primeiro time a derrubar 10 bananas rivais vence. Se o tempo acabar, ganha quem tiver mais.', time: 150 },
};

const Arena = {
  A: null, mode: 'cacho', pick: null, spr: {},
  sv() { return save.arena || (save.arena = { troph: 0, best: 0, wins: 0, plays: 0 }); },
  sprite(id) { return this.spr[id] || (this.spr[id] = makeBananaSprite(CH_BY_ID[id], 64)); },

  // ---------------- MENU ----------------
  renderMenu() {
    const sv = this.sv(), rk = arRank(sv.troph);
    if (!this.pick || !save.chars[this.pick]) this.pick = save.chars[save.selChar] ? save.selChar : 'classica';
    const k = arKit(this.pick), c = CH_BY_ID[this.pick];
    $('s-arena').classList.remove('battle'); $('armenu').style.display = ''; $('arbattle').style.display = 'none';
    const owned = CHARACTERS.filter(x => save.chars[x.id]);
    $('armenu').innerHTML = `
      <div class="panel arhead"><div><h3>⚔️ Arena 3x3</h3><p>Você e mais <b>2 bananas aliadas</b> contra <b>3 rivais</b>. Mire, atire, se esconda nas moitas e use o seu <b>Super</b>!</p></div>
        <div class="artro"><b>${rk[2]} ${fmtN(sv.troph)}</b><small>troféus · ${rk[1]}</small></div><div class="artro"><b>${sv.wins}</b><small>vitórias</small></div></div>
      <div class="armodes">${Object.entries(AR_MODES).map(([id, m]) => `<button class="armode ${this.mode === id ? 'on' : ''}" data-armode="${id}"><span>${m.i}</span><b>${m.n}</b><small>${m.d}</small></button>`).join('')}</div>
      <div class="armaps"><b>🗺️ Mapa:</b> ${[['rand', '🎲', 'Aleatório']].concat(AR_MAPS.map((m, i) => [String(i), m.i, m.n])).map(([id, i, n]) => `<button class="armp ${String(this.mapSel === undefined ? 'rand' : this.mapSel) === id ? 'on' : ''}" data-armap="${id}">${i} ${n}</button>`).join('')}</div>
      <div class="panel arpick"><img src="${charPortrait(this.pick)}" alt=""><div class="arkit"><h3>${esc(c.name)}</h3>
        <div class="box"><b>🔫 Ataque — ${AR_ATK[k.atk].n}:</b> ${AR_ATK[k.atk].d}</div>
        <div class="box"><b>⭐ Super — ${AR_SUP[k.sup].n}:</b> ${AR_SUP[k.sup].d}</div>
        <div class="arst">❤️ ${fmtN(k.hp)} de vida · 💥 ${Math.round(k.dmg)} de dano</div></div>
        <div class="arbtns"><button class="btn grn arplay" id="arplay">JOGAR ›</button><button class="btn pur arplay" id="aronline">👥 Jogar com amigos</button></div></div>
      <h3 class="arch">Escolha sua banana</h3>
      <div class="arlist">${owned.map(x => `<button class="arc ${x.id === this.pick ? 'on' : ''} rar-${x.rarity}" data-arch="${x.id}"><img src="${charPortrait(x.id)}" alt=""></button>`).join('')}</div>
      <p class="muted arhelp">💻 Computador: <b>WASD</b> anda, <b>mouse</b> mira, <b>clique</b> atira, <b>botão direito</b> ou <b>Espaço</b> solta o Super.<br>📱 Celular: o dedo da <b>esquerda</b> anda; o da <b>direita</b> arrasta para mirar e solta para atirar (toque rápido mira sozinho).</p>`;
  },

  // ---------------- PARTIDA ----------------
  botPool(not) { const pool = CHARACTERS.filter(c => c.rarity !== 'divina' && !not.includes(c.id)).map(c => c.id); for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; } return pool; },
  pickMap() { return this.mapSel === undefined || this.mapSel === 'rand' ? (Math.random() * AR_MAPS.length) | 0 : +this.mapSel; },
  start(cfg) {
    if (!cfg) {
      if (!this.pick || !save.chars[this.pick]) this.pick = save.chars[save.selChar] ? save.selChar : 'classica';
      const pool = this.botPool([this.pick]), ids = [this.pick, pool[0], pool[1], pool[2], pool[3], pool[4]];
      cfg = { mode: this.mode, map: this.pickMap(), units: ids.map((id, i) => ({ id, team: i < 3 ? 0 : 1, owner: i === 0 ? 'me' : null })), me: 0 };
    }
    const mode = cfg.mode; arSetMap(cfg.map);
    const tr = this.sv().troph, skill = cfg.skill || Math.min(1, 0.35 + tr / 700);
    this.A = { mode, map: cfg.map, t: 0, T: AR_MODES[mode].time, units: [], projs: [], fx: [], gems: [], gemT: 4, score: [0, 0], cd: null, over: false, shake: 0, skill, cam: { x: 0, y: 0 }, bfs: new Map(), client: !!cfg.client, online: !!cfg.online };
    cfg.units.forEach((o, i) => { const slot = cfg.units.filter((x, j) => j < i && x.team === o.team).length; const u = this.mkUnit(o.id, o.team, slot, !o.owner); u.owner = o.owner || null; u.name = o.name || ''; this.A.units.push(u); });
    this.A.me = this.A.units[cfg.me];
    this.input = { mx: 0, my: 0, keys: {}, move: null, aim: null };
    this.sv().plays++; writeSave();
    $('s-arena').classList.add('battle'); $('armenu').style.display = 'none'; $('arbattle').style.display = 'block';
    STATE = 'arena'; this.lastNow = performance.now(); $('corner').style.display = 'none';
    Audio.startMusic({ tempo: 150, scale: [0, 2, 3, 5, 7, 8, 10], root: 57, wave: 'square' });
    this.resize(); this.hud();
    if (innerHeight > innerWidth && IS_TOUCH) UI.toast('📱 Dica', 'Vire o celular de lado para ver mais da arena!');
    UI.banner(AR_MODES[mode].n.toUpperCase() + '!', mode === 'cacho' ? 'Junte 10 bananas douradas e segure!' : mode === 'futebol' ? 'Faça 2 gols no gol rival!' : 'Derrube 10 bananas rivais!', '#ffd21f', true);
  },
  spawnPos(team, slot) { const x = team ? AR_W - 125 : 125, y = AR_H / 2 + (slot - 1) * 80 * (team ? -1 : 1); return [x, y]; },
  mkUnit(id, team, slot, bot) {
    const k = arKit(id), [x, y] = this.spawnPos(team, slot);
    return { id, team, slot, bot, k, x, y, r: 22, hp: k.hp, max: k.hp, ammo: 3, ammoT: 0, shotCd: 0, sup: 0, dead: false, respT: 0, carry: 0, reveal: 0, idle: 0, face: team ? -1 : 1, kills: 0, aimA: team ? Math.PI : 0,
      dash: null, shield: 0, burst: [], ai: { strafe: 1, strafeT: 0, think: 0, react: 0.3 + Math.random() * 0.3, goal: null, stuck: 0, lx: x, ly: y } };
  },
  // ---------------- MUNDO ----------------
  hitsWall(x, y, r) {
    const x0 = Math.floor((x - r) / AR_T), x1 = Math.floor((x + r) / AR_T), y0 = Math.floor((y - r) / AR_T), y1 = Math.floor((y + r) / AR_T);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (arSolid(tx, ty)) {
      const cx = Math.max(tx * AR_T, Math.min(x, tx * AR_T + AR_T)), cy = Math.max(ty * AR_T, Math.min(y, ty * AR_T + AR_T));
      if ((x - cx) ** 2 + (y - cy) ** 2 < r * r) return true;
    }
    return false;
  },
  move(u, vx, vy, dt) {
    const nx = u.x + vx * dt; if (!this.hitsWall(nx, u.y, u.r)) u.x = nx;
    const ny = u.y + vy * dt; if (!this.hitsWall(u.x, ny, u.r)) u.y = ny;
  },
  inBush(u) { return arTile(Math.floor(u.x / AR_T), Math.floor(u.y / AR_T)) === 'B'; },
  visible(u, team) {
    if (u.team === team || u.dead) return !u.dead;
    if (!this.inBush(u) || u.reveal > 0) return true;
    return this.A.units.some(v => v.team === team && !v.dead && Math.hypot(v.x - u.x, v.y - u.y) < 150);
  },
  los(x0, y0, x1, y1) { // tiro passa? (lago não bloqueia tiro)
    const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 18);
    for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (arTile(Math.floor(x / AR_T), Math.floor(y / AR_T)) === 'W') return false; }
    return true;
  },
  bfs(gx, gy) {
    gx = Math.max(0, Math.min(AR_C - 1, gx)); gy = Math.max(0, Math.min(AR_R - 1, gy));
    const key = gx + ',' + gy; if (this.A.bfs.has(key)) return this.A.bfs.get(key);
    const D = new Int16Array(AR_C * AR_R).fill(-1), q = [gx + gy * AR_C]; D[q[0]] = 0;
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % AR_C, y = (i / AR_C) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= AR_C || ny >= AR_R || arSolid(nx, ny)) continue; const j = nx + ny * AR_C; if (D[j] < 0) { D[j] = D[i] + 1; q.push(j); } } }
    this.A.bfs.set(key, D); return D;
  },
  steer(u, gx, gy) { // direção para andar até (gx,gy) desviando das paredes
    const d = Math.hypot(gx - u.x, gy - u.y); if (d < 8) return [0, 0];
    const tx = Math.floor(u.x / AR_T), ty = Math.floor(u.y / AR_T), D = this.bfs(Math.floor(gx / AR_T), Math.floor(gy / AR_T));
    if (D[tx + ty * AR_C] <= 1 || (d < 240 && this.los(u.x, u.y, gx, gy) && !this.hitsWall(u.x + (gx - u.x) / d * 30, u.y + (gy - u.y) / d * 30, u.r))) return [(gx - u.x) / d, (gy - u.y) / d];
    let best = null, bv = D[tx + ty * AR_C] < 0 ? 1e9 : D[tx + ty * AR_C];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = D[(tx + dx) + (ty + dy) * AR_C]; if (tx + dx < 0 || ty + dy < 0 || tx + dx >= AR_C || ty + dy >= AR_R || v < 0) continue; if (v < bv) { bv = v; best = [tx + dx, ty + dy]; } }
    if (!best) return [(gx - u.x) / d, (gy - u.y) / d];
    const cx = best[0] * AR_T + AR_T / 2, cy = best[1] * AR_T + AR_T / 2, dd = Math.hypot(cx - u.x, cy - u.y) || 1;
    return [(cx - u.x) / dd, (cy - u.y) / dd];
  },

  // ---------------- COMBATE ----------------
  shoot(u, ang, dist) {
    if (this.A.client && u === this.A.me) { if (u.dead || u.ammo < 1 || u.lock) return false; Net.send({ t: 'shoot', a: ang, d: dist }); u.ammo--; u.aimA = ang; u.face = Math.cos(ang) < 0 ? -1 : 1; Audio.play('shoot'); return true; }
    if (u.dead || u.ammo < 1 || u.shotCd > 0 || u.dash) return false;
    u.ammo -= 1; u.shotCd = 0.38; u.idle = 0; u.reveal = 1.2; u.aimA = ang; u.face = Math.cos(ang) < 0 ? -1 : 1;
    const k = u.k, A = AR_ATK[k.atk], col = u.team ? '#ff4a5a' : '#3aa0ff';
    const P = (a, o) => this.A.projs.push(Object.assign({ x: u.x + Math.cos(a) * 26, y: u.y + Math.sin(a) * 26, vx: Math.cos(a) * 900, vy: Math.sin(a) * 900, r: 8, life: A.range / 900, team: u.team, src: u, dmg: k.dmg, col, hit: new Set() }, o));
    if (k.atk === 'tiro') P(ang, {});
    else if (k.atk === 'leque') for (const s of [-0.22, 0, 0.22]) P(ang + s, { dmg: k.dmg * 0.45, r: 7 });
    else if (k.atk === 'rajada') { for (let i = 0; i < 3; i++) u.burst.push({ t: i * 0.09, a: ang }); u.burst.forEach(b => b.dmg = k.dmg * 0.38); }
    else if (k.atk === 'curto') for (let i = -2; i <= 2; i++) P(ang + i * 0.16, { dmg: k.dmg * 0.33, r: 9, vx: Math.cos(ang + i * 0.16) * 760, vy: Math.sin(ang + i * 0.16) * 760, life: A.range / 760 });
    else if (k.atk === 'bomba') { const D = Math.min(A.range, Math.max(60, dist || A.range)); this.lob(u, u.x + Math.cos(ang) * D, u.y + Math.sin(ang) * D, k.dmg * 0.95, 95, col); }
    Audio.play('shoot'); return true;
  },
  lob(u, tx, ty, dmg, rad, col) { this.A.projs.push({ lob: true, x0: u.x, y0: u.y, x: u.x, y: u.y, tx, ty, t: 0, T: 0.6, team: u.team, src: u, dmg, rad, col, r: 10 }); },
  useSuper(u, ang, dist) {
    if (this.A.client && u === this.A.me) { if (u.dead || u.sup < 1 || u.lock) return false; Net.send({ t: 'sup', a: ang, d: dist }); u.sup = 0; Audio.play('supreme'); this.A.shake = 6; return true; }
    if (u.dead || u.sup < 1 || u.dash) return false;
    u.sup = 0; u.idle = 0; u.reveal = 1.2; u.aimA = ang; u.face = Math.cos(ang) < 0 ? -1 : 1;
    const k = u.k, col = u.team ? '#ff4a5a' : '#3aa0ff';
    if (k.sup === 'mega') this.A.projs.push({ x: u.x, y: u.y, vx: Math.cos(ang) * 1000, vy: Math.sin(ang) * 1000, r: 22, life: 0.65, team: u.team, src: u, dmg: k.dmg * 2.4, col: '#ffd21f', pierce: true, hit: new Set(), big: true });
    else if (k.sup === 'chuva') { const D = Math.min(480, Math.max(80, dist || 400)); const tx = u.x + Math.cos(ang) * D, ty = u.y + Math.sin(ang) * D; for (const [ox, oy] of [[0, 0], [-70, 40], [70, -40]]) this.lob(u, tx + ox, ty + oy, k.dmg * 1.15, 100, '#ffd21f'); }
    else if (k.sup === 'investida') { u.dash = { vx: Math.cos(ang) * 1050, vy: Math.sin(ang) * 1050, t: 0.32, hit: new Set() }; u.shield = 0.4; }
    else if (k.sup === 'cura') { for (const v of this.A.units) if (v.team === u.team && !v.dead && Math.hypot(v.x - u.x, v.y - u.y) < 270) { v.hp = Math.min(v.max, v.hp + v.max * 0.45); v.shield = 2; this.txt(v.x, v.y - 40, '+cura', '#7dff4a'); } this.A.fx.push({ ring: 1, x: u.x, y: u.y, r: 270, t: 0.5, T: 0.5, col: '#7dff4a' }); }
    else if (k.sup === 'tornado') { this.A.fx.push({ ring: 1, x: u.x, y: u.y, r: 220, t: 0.5, T: 0.5, col }); for (const v of this.A.units) if (v.team !== u.team && !v.dead) { const d = Math.hypot(v.x - u.x, v.y - u.y); if (d < 220) { this.hurt(v, k.dmg * 1.6, u); const n = d || 1; v.kx = (v.x - u.x) / n * 520; v.ky = (v.y - u.y) / n * 520; } } }
    Audio.play('supreme'); if (u === this.A.me) this.A.shake = 6; return true;
  },
  txt(x, y, s, col) { this.A.fx.push({ txt: s, x, y, t: 0.8, T: 0.8, col }); },
  hurt(v, dmg, src) {
    if (v.dead || this.A.over) return;
    if (v.shield > 0) dmg *= 0.5;
    v.hp -= dmg; v.idle = 0; v.hit = 0.12; v.reveal = Math.max(v.reveal, 0.6);
    if (src && src.team !== v.team) src.sup = Math.min(1, src.sup + dmg / (src.k.dmg * 5.5));
    this.txt(v.x + (Math.random() - 0.5) * 20, v.y - 36, Math.round(dmg), v.team ? '#fff' : '#ff8a8a');
    if (v === this.A.me) { this.A.shake = 5; Audio.play('hurt'); } else Audio.play('hit');
    if (v.hp <= 0) this.ko(v, src);
  },
  ko(v, src) {
    const A = this.A; v.dead = true; v.hp = 0; v.respT = 4; v.dash = null; v.burst = [];
    A.fx.push({ ring: 1, x: v.x, y: v.y, r: 70, t: 0.4, T: 0.4, col: '#fff' });
    for (let i = 0; i < v.carry; i++) { const a = Math.random() * 6.28, s = 120 + Math.random() * 160; A.gems.push({ x: v.x, y: v.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0 }); }
    v.carry = 0;
    if (src) { src.kills++; if (A.mode === 'nocaute') A.score[src.team]++; }
    if (src === A.me) Audio.play('coin');
    Audio.play('die');
  },

  // ---------------- IA DAS BANANAS ----------------
  bot(u, dt) {
    const A = this.A, ai = u.ai, k = u.k, R = AR_ATK[k.atk].range, sk = A.skill;
    const foes = A.units.filter(v => v.team !== u.team && !v.dead && this.visible(v, u.team));
    let tgt = null, td = 1e9; for (const v of foes) { const d = Math.hypot(v.x - u.x, v.y - u.y); if (d < td) { td = d; tgt = v; } }
    const home = this.spawnPos(u.team, u.slot), mates = A.units.filter(v => v.team === u.team);
    let goal = null, mode = 'fight';
    const lowHp = u.hp < u.max * 0.33;
    if (lowHp && (!tgt || td > 200)) { goal = home; mode = 'flee'; }
    else if (A.mode === 'cacho') {
      const my = mates.reduce((s, v) => s + v.carry, 0), their = A.score[1 - u.team];
      if (my >= 10 && my > their && u.carry > 0) { goal = [home[0] + (u.team ? -160 : 160), home[1]]; mode = 'hold'; }
      else { let g = null, gd = 1e9; for (const m of A.gems) { const d = Math.hypot(m.x - u.x, m.y - u.y); if (d < gd) { gd = d; g = m; } }
        if (g && (gd < td * 0.9 || !tgt)) goal = [g.x, g.y]; else if (!tgt) goal = [AR_W / 2 + (u.slot - 1) * 120, AR_H / 2 + (u.slot - 1) * 90]; }
    } else if (!tgt) { const any = A.units.filter(v => v.team !== u.team && !v.dead); const t2 = any[u.slot % Math.max(1, any.length)]; goal = t2 ? [t2.x, t2.y] : [AR_W / 2, AR_H / 2]; }
    // movimento
    let mx = 0, my = 0;
    if (tgt && mode !== 'flee' && !goal) {
      ai.strafeT -= dt; if (ai.strafeT <= 0) { ai.strafe = Math.random() < 0.5 ? -1 : 1; ai.strafeT = 0.7 + Math.random() * 0.9; }
      const want = k.atk === 'curto' ? 90 : R * 0.7, dx = (tgt.x - u.x) / td, dy = (tgt.y - u.y) / td;
      if (td > want + 40 || !this.los(u.x, u.y, tgt.x, tgt.y) && k.atk !== 'bomba') [mx, my] = this.steer(u, tgt.x, tgt.y);
      else { const back = td < want - 60 ? -0.7 : 0; mx = -dy * ai.strafe + dx * back; my = dx * ai.strafe + dy * back; }
    } else if (goal) [mx, my] = this.steer(u, goal[0], goal[1]);
    // destrava
    if (Math.hypot(u.x - ai.lx, u.y - ai.ly) < 1 && (mx || my)) { ai.stuck += dt; if (ai.stuck > 0.4) { ai.strafe *= -1; ai.stuck = 0; ai.unstick = 0.5; ai.ua = Math.random() * 6.28; } } else ai.stuck = 0;
    if (ai.unstick > 0) { ai.unstick -= dt; mx = Math.cos(ai.ua); my = Math.sin(ai.ua); }
    ai.lx = u.x; ai.ly = u.y;
    const ml = Math.hypot(mx, my); if (ml > 0) this.move(u, mx / ml * k.spd, my / ml * k.spd, dt);
    // atirar
    if (tgt) {
      ai.react -= dt;
      const inR = td < R + 10 && (k.atk === 'bomba' || this.los(u.x, u.y, tgt.x, tgt.y));
      if (inR && ai.react <= 0) {
        const lead = k.atk === 'bomba' ? 0.5 : td / 900, px = tgt.x + (tgt.vx || 0) * lead * sk, py = tgt.y + (tgt.vy || 0) * lead * sk;
        const ang = Math.atan2(py - u.y, px - u.x) + (Math.random() - 0.5) * (0.5 - sk * 0.36);
        if (u.sup >= 1 && (k.sup !== 'cura' || u.hp < u.max * 0.6) && (k.sup !== 'tornado' || td < 200) && (k.sup !== 'investida' || td < 330)) this.useSuper(u, ang, Math.hypot(px - u.x, py - u.y));
        else if (this.shoot(u, ang, Math.hypot(px - u.x, py - u.y))) ai.react = 0.42 + (1 - sk) * 0.5 + Math.random() * 0.25;
      }
    } else if (u.sup >= 1 && k.sup === 'cura' && mates.some(v => !v.dead && v.hp < v.max * 0.5 && Math.hypot(v.x - u.x, v.y - u.y) < 250)) this.useSuper(u, 0, 0);
  },

  // ---------------- LAÇO ----------------
  update(dt) {
    const A = this.A; if (!A || A.over) return;
    A.t += dt; A.bfs.clear();
    const I = this.input, me = A.me;
    // jogadora
    if (!me.dead && !me.dash) {
      let mx = (I.keys.d || I.keys.arrowright ? 1 : 0) - (I.keys.a || I.keys.arrowleft ? 1 : 0), my = (I.keys.s || I.keys.arrowdown ? 1 : 0) - (I.keys.w || I.keys.arrowup ? 1 : 0);
      if (I.move) { mx = I.move.dx; my = I.move.dy; }
      const l = Math.hypot(mx, my); if (l > 0.15) { const s = Math.min(1, l); this.move(me, mx / l * me.k.spd * s, my / l * me.k.spd * s, dt); if (!I.aim && !I.mouse) me.face = mx < 0 ? -1 : mx > 0 ? 1 : me.face; }
      if (I.mouse) { const w = this.toWorld(I.mx, I.my); me.aimA = Math.atan2(w.y - me.y, w.x - me.x); me.face = Math.cos(me.aimA) < 0 ? -1 : 1; }
    }
    for (const u of A.units) {
      const px = u.x, py = u.y;
      if (u.dead) { u.respT -= dt; if (u.respT <= 0) { const [x, y] = this.spawnPos(u.team, u.slot); Object.assign(u, { dead: false, x, y, hp: u.max, ammo: 3, shield: 2, carry: 0, lock: 0.6 }); } continue; }
      if (u.lock > 0) u.lock -= dt;
      u.shotCd -= dt; u.reveal -= dt; u.hit = Math.max(0, (u.hit || 0) - dt); u.shield = Math.max(0, u.shield - dt); u.idle += dt;
      if (u.ammo < 3) { u.ammoT += dt; if (u.ammoT >= AR_ATK[u.k.atk].ammoT) { u.ammoT = 0; u.ammo++; } } else u.ammoT = 0;
      if (u.idle > 3 && u.hp < u.max) u.hp = Math.min(u.max, u.hp + u.max * 0.13 * dt);
      for (const b of u.burst) { b.t -= dt; if (b.t <= 0) { const col = u.team ? '#ff4a5a' : '#3aa0ff'; A.projs.push({ x: u.x + Math.cos(b.a) * 26, y: u.y + Math.sin(b.a) * 26, vx: Math.cos(b.a) * 950, vy: Math.sin(b.a) * 950, r: 6, life: AR_ATK.rajada.range / 950, team: u.team, src: u, dmg: b.dmg, col, hit: new Set() }); } }
      u.burst = u.burst.filter(b => b.t > 0);
      if (u.dash) { const D = u.dash; D.t -= dt; this.move(u, D.vx, D.vy, dt);
        for (const v of A.units) if (v.team !== u.team && !v.dead && !D.hit.has(v) && Math.hypot(v.x - u.x, v.y - u.y) < 50) { D.hit.add(v); this.hurt(v, u.k.dmg * 1.7, u); const n = Math.hypot(D.vx, D.vy); v.kx = D.vx / n * 420; v.ky = D.vy / n * 420; }
        if (D.t <= 0) u.dash = null; }
      if (u.kx || u.ky) { this.move(u, u.kx, u.ky, dt); u.kx *= Math.pow(0.02, dt); u.ky *= Math.pow(0.02, dt); if (Math.abs(u.kx) + Math.abs(u.ky) < 10) u.kx = u.ky = 0; }
      if (u.net && !u.dead && !(u.lock > 0) && !u.dash && !u.kx && !u.ky) { u.x = u.net.x; u.y = u.net.y; u.face = u.net.f; u.aimA = u.net.a; }
      if (u.bot && !u.dash) this.bot(u, dt);
      u.vx = (u.x - px) / dt; u.vy = (u.y - py) / dt;
    }
    // tiros
    for (const p of A.projs) {
      if (p.lob) { p.t += dt; const k = Math.min(1, p.t / p.T); p.x = p.x0 + (p.tx - p.x0) * k; p.y = p.y0 + (p.ty - p.y0) * k; p.h = Math.sin(k * Math.PI) * 90;
        if (k >= 1) { p.dead = true; A.fx.push({ ring: 1, x: p.tx, y: p.ty, r: p.rad, t: 0.35, T: 0.35, col: p.col, fill: 1 }); Audio.play('boom');
          for (const v of A.units) if (v.team !== p.team && !v.dead && Math.hypot(v.x - p.tx, v.y - p.ty) < p.rad + v.r * 0.5) this.hurt(v, p.dmg, p.src); }
        continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.life <= 0 || arTile(Math.floor(p.x / AR_T), Math.floor(p.y / AR_T)) === 'W') { p.dead = true; if (p.big) A.fx.push({ ring: 1, x: p.x, y: p.y, r: 50, t: 0.25, T: 0.25, col: p.col }); continue; }
      for (const v of A.units) if (v.team !== p.team && !v.dead && !p.hit.has(v) && Math.hypot(v.x - p.x, v.y - p.y) < v.r + p.r) { p.hit.add(v); this.hurt(v, p.dmg, p.src); if (!p.pierce) { p.dead = true; break; } }
    }
    A.projs = A.projs.filter(p => !p.dead);
    // bananas douradas
    if (A.mode === 'cacho') {
      A.gemT -= dt; if (A.gemT <= 0 && A.gems.length + A.units.reduce((s, v) => s + v.carry, 0) < 29) { A.gemT = 7; const a = Math.random() * 6.28; A.gems.push({ x: AR_W / 2, y: AR_H / 2, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, t: 0 }); A.fx.push({ ring: 1, x: AR_W / 2, y: AR_H / 2, r: 50, t: 0.4, T: 0.4, col: '#ffd21f' }); }
      for (const g of A.gems) { g.t += dt; const nx = g.x + g.vx * dt, ny = g.y + g.vy * dt; if (!this.hitsWall(nx, ny, 8)) { g.x = nx; g.y = ny; } g.vx *= Math.pow(0.05, dt); g.vy *= Math.pow(0.05, dt);
        if (g.t > 0.4) for (const v of A.units) if (!v.dead && Math.hypot(v.x - g.x, v.y - g.y) < 34) { v.carry++; g.dead = true; if (v.team === A.me.team) Audio.play('xp'); break; } }
      A.gems = A.gems.filter(g => !g.dead);
      A.score = [0, 1].map(t => A.units.filter(v => v.team === t).reduce((s, v) => s + v.carry, 0));
      const lead = A.score[0] >= 10 && A.score[0] > A.score[1] ? 0 : A.score[1] >= 10 && A.score[1] > A.score[0] ? 1 : -1;
      if (lead < 0) A.cd = null; else if (!A.cd || A.cd.team !== lead) { A.cd = { team: lead, t: 15 }; Audio.play('warn'); } else { A.cd.t -= dt; if (A.cd.t <= 0) return this.endTeam(lead); }
    } else if (A.score[0] >= 10 || A.score[1] >= 10) return this.endTeam(A.score[0] >= 10 ? 0 : 1);
    if (A.t >= A.T) return this.endTeam(A.score[0] > A.score[1] ? 0 : A.score[0] < A.score[1] ? 1 : -1);
    for (const f of A.fx) { f.t -= dt; if (f.txt) f.y -= 40 * dt; }
    A.fx = A.fx.filter(f => f.t > 0);
    A.shake = Math.max(0, A.shake - dt * 20);
  },
  endTeam(w) { const A = this.A; if (A.online && !A.client && typeof Net !== 'undefined') Net.hostEnd(w); this.finish(w < 0 ? 'draw' : w === A.me.team ? 'win' : 'lose'); },
  // cliente online: anda sozinha e o resto vem da anfitriã
  clientUpdate(dt) {
    const A = this.A; if (!A || A.over) return;
    A.t += dt; const I = this.input, me = A.me;
    if (!me.dead && !me.lock) {
      let mx = (I.keys.d || I.keys.arrowright ? 1 : 0) - (I.keys.a || I.keys.arrowleft ? 1 : 0), my = (I.keys.s || I.keys.arrowdown ? 1 : 0) - (I.keys.w || I.keys.arrowup ? 1 : 0);
      if (I.move) { mx = I.move.dx; my = I.move.dy; }
      const l = Math.hypot(mx, my); if (l > 0.15) { const s = Math.min(1, l); this.move(me, mx / l * me.k.spd * s, my / l * me.k.spd * s, dt); if (!I.aim && !I.mouse) me.face = mx < 0 ? -1 : mx > 0 ? 1 : me.face; }
      if (I.mouse) { const w = this.toWorld(I.mx, I.my); me.aimA = Math.atan2(w.y - me.y, w.x - me.x); me.face = Math.cos(me.aimA) < 0 ? -1 : 1; }
    }
    const f = Math.min(1, dt * 14);
    for (const u of A.units) { if (u.tx === undefined) continue; if (u !== me || me.lock || me.dead) { if (Math.hypot(u.tx - u.x, u.ty - u.y) > 200) { u.x = u.tx; u.y = u.ty; } else { u.x += (u.tx - u.x) * f; u.y += (u.ty - u.y) * f; } } u.hit = Math.max(0, (u.hit || 0) - dt); }
    for (const p of A.projs) { if (p.lob) { p.t = Math.min(p.T, p.t + dt); const k = p.t / p.T; p.x = p.x0 + (p.tx - p.x0) * k; p.y = p.y0 + (p.ty - p.y0) * k; p.h = Math.sin(k * Math.PI) * 90; } else { p.x += p.vx * dt; p.y += p.vy * dt; } }
    for (const f2 of A.fx) { f2.t -= dt; if (f2.txt) f2.y -= 40 * dt; }
    A.fx = A.fx.filter(x => x.t > 0);
    A.shake = Math.max(0, A.shake - dt * 20);
    if (typeof Net !== 'undefined') Net.clientTick(dt);
  },
  finish(res) {
    const A = this.A; if (A.over) return; A.over = true;
    const sv = this.sv(), me = A.me, dT = arTroDelta(res, me, A.mode);
    const coins = res === 'win' ? 150 : res === 'draw' ? 70 : 40;
    arTroApply(me.id, A.mode, dT); if (res === 'win') sv.wins++;
    save.coins += coins; save.mast = save.mast || {}; save.mast[me.id] = (save.mast[me.id] || 0) + (res === 'win' ? 350 : 140);
    writeSave(); UI.coins();
    Audio.play(res === 'win' ? 'win' : 'die');
    UI.banner(res === 'win' ? 'VITÓRIA!' : res === 'draw' ? 'EMPATE!' : 'DERROTA', AR_MODES[A.mode].n, res === 'win' ? '#ffd21f' : '#ff4a5a', true);
    const rk = arRank(sv.troph);
    const html = `<p>${AR_MODES[A.mode].i} <b>${AR_MODES[A.mode].n}</b> · placar <b style="color:#3aa0ff">${A.score[me.team]}</b> x <b style="color:#ff4a5a">${A.score[1 - me.team]}</b></p>
      <p>💥 Você derrubou <b>${me.kills}</b> bananas rivais.</p>
      <p class="trres">🏆 <b>${dT >= 0 ? '+' : ''}${dT}</b> troféus no ${AR_MODES[A.mode].i} ${AR_MODES[A.mode].n}</p><p>${esc(CH_BY_ID[me.id].name)}: <b>🏆 ${fmtN(arBt(me.id))}</b> · Total: ${rk[2]} <b>${fmtN(sv.troph)}</b> (${rk[1]})</p>${arRoadReady() ? '<p class="gxadd">🎁 Tem prêmio novo no Caminho de Troféus!</p>' : ''}<p>🪙 +${coins} moedas · 📈 maestria da ${esc(CH_BY_ID[me.id].name)}</p>`;
    setTimeout(() => {
      Audio.stopMusic();
      const onl = A.online && typeof Net !== 'undefined';
      msgBox(res === 'win' ? '🏆 VITÓRIA!' : res === 'draw' ? '🤝 EMPATE' : '💥 DERROTA', html, onl ? [['Voltar para a sala', 'grn', () => Net.backToLobby()], ['Sair da sala', 'pur', () => { Net.leave(); this.leave(); }]] : [['Jogar de novo', 'grn', () => this.start()], ['Voltar', 'pur', () => this.leave()]]);
      if (typeof TkBox !== 'undefined' && TkBox.offer && !this.noBox) { const stars = res === 'win' ? 3 : res === 'draw' ? 2 : me.kills ? 1 : 0, q = me.kills >= 6 ? 3 : me.kills >= 4 ? 2 : me.kills >= 2 ? 1 : 0; try { TkBox.offer('Arena 3x3', stars, q); } catch (e) { } }
    }, 1100);
  },
  leave() { this.A = null; STATE = 'menu'; $('corner').style.display = 'flex'; Audio.stopMusic(); UI.coins(); this.renderMenu(); },

  // ---------------- DESENHO ----------------
  resize() {
    const cv = $('arcv'); if (!cv) return;
    const w = innerWidth, h = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    this.dpr = dpr; this.zoom = Math.min(w / 1200, h / 700); if (h > w) this.zoom = Math.max(this.zoom, w / 720);
  },
  toWorld(sx, sy) { const A = this.A; return { x: (sx - innerWidth / 2) / this.zoom + A.cam.x, y: (sy - innerHeight / 2) / this.zoom + A.cam.y }; },
  render() {
    const A = this.A, cv = $('arcv'), ctx = cv.getContext('2d'), z = this.zoom, me = A.me, W = innerWidth, H = innerHeight;
    const hw = W / 2 / z, hh = H / 2 / z;
    A.cam.x += ((Math.max(hw, Math.min(AR_W - hw, me.x))) - A.cam.x) * 0.2; A.cam.y += ((Math.max(hh, Math.min(AR_H - hh, me.y))) - A.cam.y) * 0.2;
    if (AR_W < hw * 2) A.cam.x = AR_W / 2; if (AR_H < hh * 2) A.cam.y = AR_H / 2;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.fillStyle = AR_THEME.bg; ctx.fillRect(0, 0, W, H);
    const sh = A.shake ? (Math.random() - 0.5) * A.shake : 0;
    ctx.translate(W / 2 + sh, H / 2 + sh); ctx.scale(z, z); ctx.translate(-A.cam.x, -A.cam.y);
    // chão
    for (let y = 0; y < AR_R; y++) for (let x = 0; x < AR_C; x++) { ctx.fillStyle = AR_THEME.floor[(x + y) % 2 ? 0 : 1]; ctx.fillRect(x * AR_T, y * AR_T, AR_T + 1, AR_T + 1); }
    for (const t of [0, 1]) { ctx.fillStyle = t !== me.team ? 'rgba(255,74,90,.22)' : 'rgba(58,160,255,.22)'; ctx.fillRect(t ? AR_W - 4 * AR_T : 0, AR_H / 2 - 3 * AR_T, 4 * AR_T, 6 * AR_T); }
    if (A.mode === 'cacho') { circ(ctx, AR_W / 2, AR_H / 2, 46); fs(ctx, '#6a4a2a', 4); circ(ctx, AR_W / 2, AR_H / 2, 30); fs(ctx, '#3a2a1a', 0); }
    for (let y = 0; y < AR_R; y++) for (let x = 0; x < AR_C; x++) { const t = AR_MAP[y][x], X = x * AR_T, Y = y * AR_T;
      if (t === '~') { ctx.fillStyle = AR_THEME.water; ctx.fillRect(X, Y, AR_T, AR_T); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X + 8, Y + 22); ctx.quadraticCurveTo(X + 18, Y + 14, X + 28, Y + 22); ctx.stroke(); }
      if (t === 'W') { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(X + 4, Y + 8, AR_T, AR_T); rrect(ctx, X + 1, Y - 6, AR_T - 2, AR_T, 6); fs(ctx, AR_THEME.wall[0], 3); rrect(ctx, X + 1, Y - 6, AR_T - 2, 12, 5); fs(ctx, AR_THEME.wall[1], 0); ctx.strokeStyle = AR_THEME.wall[2]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X + 8, Y + 4); ctx.lineTo(X + AR_T - 8, Y + AR_T - 12); ctx.stroke(); } }
    // bananas douradas no chão
    for (const g of A.gems) { ctx.save(); ctx.translate(g.x, g.y + Math.sin(A.t * 5 + g.x) * 3); ctx.rotate(0.5); ell(ctx, 0, 0, 7, 14); fs(ctx, '#ffd21f', 3); ctx.restore(); }
    // tiros
    for (const p of A.projs) { if (p.lob) { ell(ctx, p.x, p.y, 10, 5); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); circ(ctx, p.x, p.y - p.h, p.r); fs(ctx, p.col, 3); circ(ctx, p.tx, p.ty, p.rad); ctx.strokeStyle = rgba(p.col, 0.5); ctx.lineWidth = 2; ctx.stroke(); }
      else { const c = p.col === '#ff4a5a' || p.col === '#3aa0ff' ? (p.team !== me.team ? '#ff4a5a' : '#3aa0ff') : p.col; circ(ctx, p.x, p.y, p.r); fs(ctx, c, p.big ? 4 : 2.5); } }
    // bananas
    const list = A.units.filter(u => !u.dead).sort((a, b) => a.y - b.y);
    for (const u of list) {
      const vis = this.visible(u, me.team); if (!vis) continue;
      const hide = this.inBush(u) && u.reveal <= 0, sp = this.sprite(u.id), S = 0.84, dw = sp.c.width / sp.s * S, dh = sp.c.height / sp.s * S;
      ctx.save(); if (hide) ctx.globalAlpha = 0.55;
      ell(ctx, u.x, u.y + 24, 20, 7); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
      circ(ctx, u.x, u.y + 22, 26); ctx.strokeStyle = u.team !== me.team ? '#ff4a5a' : u === me ? '#7dff4a' : '#3aa0ff'; ctx.lineWidth = 4; ctx.save(); ctx.scale(1, 1); ctx.beginPath(); ctx.ellipse(u.x, u.y + 24, 24, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.translate(u.x, u.y - 4); if (u.face < 0) ctx.scale(-1, 1);
      ctx.drawImage(u.hit > 0 ? sp.flash : sp.c, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
      if (u.shield > 0) { circ(ctx, u.x, u.y, 34); ctx.strokeStyle = 'rgba(160,220,255,.8)'; ctx.lineWidth = 3; ctx.stroke(); }
      // vida e nome
      const bw = 56; rrect(ctx, u.x - bw / 2, u.y - 54, bw, 9, 4); fs(ctx, '#1a1024', 0); rrect(ctx, u.x - bw / 2 + 1, u.y - 53, (bw - 2) * u.hp / u.max, 7, 3); fs(ctx, u.team !== me.team ? '#ff4a5a' : u === me ? '#7dff4a' : '#3aa0ff', 0);
      if (u.name) { ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#1a1024'; const ny = u.y - (u.carry ? 78 : 60); ctx.strokeText(u.name, u.x, ny); ctx.fillStyle = '#fff'; ctx.fillText(u.name, u.x, ny); }
      if (u.carry) { ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#1a1024'; ctx.strokeText('🍌' + u.carry, u.x, u.y - 60); ctx.fillStyle = '#ffd21f'; ctx.fillText('🍌' + u.carry, u.x, u.y - 60); }
      if (u === me) { for (let i = 0; i < 3; i++) { const f = i < u.ammo ? 1 : i === u.ammo ? u.ammoT / AR_ATK[u.k.atk].ammoT : 0; rrect(ctx, u.x - 27 + i * 19, u.y + 36, 16, 6, 3); fs(ctx, '#1a1024', 0); if (f > 0) { rrect(ctx, u.x - 26 + i * 19, u.y + 37, 14 * f, 4, 2); fs(ctx, '#ffb020', 0); } } }
    }
    // mira da jogadora
    const I = this.input;
    if (!me.dead && (I.aim || I.mouse)) { const a = I.aim ? I.aim.a : me.aimA, sup = I.aim && I.aim.sup, R = sup ? (me.k.sup === 'chuva' ? 480 : me.k.sup === 'tornado' || me.k.sup === 'cura' ? 0 : 600) : AR_ATK[me.k.atk].range;
      if (R) { ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = sup ? '#ffd21f' : '#fff'; ctx.lineWidth = me.k.atk === 'leque' || me.k.atk === 'curto' ? 30 : 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(me.x + Math.cos(a) * 30, me.y + Math.sin(a) * 30); ctx.lineTo(me.x + Math.cos(a) * R, me.y + Math.sin(a) * R); ctx.stroke(); ctx.restore(); }
      else if (sup) { circ(ctx, me.x, me.y, me.k.sup === 'cura' ? 270 : 220); ctx.strokeStyle = 'rgba(255,210,31,.6)'; ctx.lineWidth = 4; ctx.stroke(); } }
    // moitas por cima
    for (let y = 0; y < AR_R; y++) for (let x = 0; x < AR_C; x++) if (AR_MAP[y][x] === 'B') { const X = x * AR_T + 25, Y = y * AR_T + 25, mine = A.units.some(u => u.team === me.team && !u.dead && Math.abs(u.x - X) < 60 && Math.abs(u.y - Y) < 60);
      ctx.save(); ctx.globalAlpha = mine ? 0.45 : 1; for (const [ox, oy, r] of [[-10, 4, 20], [10, 6, 19], [0, -8, 20]]) { circ(ctx, X + ox, Y + oy, r); fs(ctx, AR_THEME.bush[0], 0); } for (const [ox, oy, r] of [[-6, -4, 9], [9, -1, 8]]) { circ(ctx, X + ox, Y + oy, r); fs(ctx, AR_THEME.bush[1], 0); } ctx.restore(); }
    // efeitos
    for (const f of A.fx) { const k = f.t / f.T;
      if (f.ring) { circ(ctx, f.x, f.y, f.r * (1.1 - k * 0.5)); if (f.fill) { ctx.fillStyle = rgba(f.col, 0.35 * k); ctx.fill(); } ctx.strokeStyle = rgba(f.col, k); ctx.lineWidth = 5; ctx.stroke(); }
      if (f.txt) { ctx.globalAlpha = Math.min(1, k * 2); ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#1a1024'; ctx.strokeText(f.txt, f.x, f.y); ctx.fillStyle = f.col; ctx.fillText(f.txt, f.x, f.y); ctx.globalAlpha = 1; } }
  },
  hud() {
    const A = this.A; if (!A) return;
    const left = Math.max(0, A.T - A.t), m = Math.floor(left / 60), s = Math.floor(left % 60);
    const ic = A.mode === 'cacho' ? '🍌' : A.mode === 'futebol' ? '⚽' : '💥';
    const mt = A.me.team; $('arscore').innerHTML = `<span class="ars blu">${ic} ${A.score[mt]}</span><span class="art">${m}:${String(s).padStart(2, '0')}</span><span class="ars red">${A.score[1 - mt]} ${ic}</span>`;
    const cd = A.cd; $('arcd').style.display = cd ? '' : 'none'; if (cd) { $('arcd').textContent = (cd.team === A.me.team ? 'Seu time vence em ' : 'Rivais vencem em ') + Math.ceil(cd.t) + 's!'; $('arcd').className = cd.team !== A.me.team ? 'red' : 'blu'; }
    const me = A.me; $('arsup').classList.toggle('ready', me.sup >= 1); $('arsup').style.setProperty('--p', Math.round(me.sup * 100) + '%');
    $('ardead').style.display = me.dead ? '' : 'none'; if (me.dead) $('ardead').textContent = 'Voltando em ' + Math.ceil(me.respT) + '...';
  },
  tick(now) {
    const dt = Math.min(0.05, (now - (this.lastNow || now)) / 1000); this.lastNow = now;
    if (!this.A) return;
    this.paused = $('m-confirm').classList.contains('on');
    if (!this.paused || this.A.online) { if (this.A.client) this.clientUpdate(dt); else this.update(dt); }
    if (this.A) { this.render(); this.hud(); }
  },
  autoAim(u) { let t = null, td = 1e9; for (const v of this.A.units) if (v.team !== u.team && !v.dead && this.visible(v, u.team)) { const d = Math.hypot(v.x - u.x, v.y - u.y); if (d < td) { td = d; t = v; } } return t ? { a: Math.atan2(t.y - u.y, t.x - u.x), d: td } : { a: u.aimA, d: 400 }; },
};

// ================== TELA, CONTROLES E LAÇO ==================
(function () {
  const sec = document.createElement('section'); sec.className = 'screen'; sec.id = 's-arena';
  sec.innerHTML = `<div class="topbar"><button class="btn back pur" data-go="jogar" aria-label="Voltar">‹</button><h2>Arena 3x3</h2></div>
    <div class="wrap" id="armenu"></div>
    <div id="arbattle" style="display:none"><canvas id="arcv"></canvas>
      <div id="arscore"></div><div id="arcd" style="display:none"></div><div id="ardead" style="display:none"></div>
      <button class="btn sm pur" id="arquit" aria-label="Sair">✕</button>
      <div id="arsup" role="button" aria-label="Super">⭐<small>SUPER</small></div>
      <div class="arjoy" id="arjoyL"><i></i></div><div class="arjoy" id="arjoyR"><i></i></div>
    </div>`;
  document.body.appendChild(sec);
  const opts = document.querySelector('#s-jogar .jgopts');
  if (opts) opts.insertAdjacentHTML('afterbegin', '<button class="jgo jarena" data-jg="arena"><span class="jnew">NOVO!</span><div class="ji">⚔️</div><b>Arena 3x3</b><small>Times de 3 bananas: mire, atire, se esconda e use o Super!</small></button>');
  document.addEventListener('click', e => {
    if (e.target.closest('[data-jg="arena"]')) { e.stopImmediatePropagation(); UI.go('arena'); return; }
    const m = e.target.closest('[data-armode]'); if (m) { Audio.play('click'); Arena.mode = m.dataset.armode; Arena.renderMenu(); return; }
    const c = e.target.closest('[data-arch]'); if (c) { Audio.play('click'); Arena.pick = c.dataset.arch; Arena.renderMenu(); return; }
    if (e.target.closest('#arplay')) { Audio.init(); Arena.start(); return; }
    if (e.target.closest('#arquit') && Arena.A) UI.confirm(Arena.A.online ? 'Sair da partida e da sala online?' : 'Sair da partida? Ela não vai contar.', () => { Audio.stopMusic(); if (Arena.A && Arena.A.online && typeof Net !== 'undefined') Net.leave(); Arena.leave(); });
    const mp = e.target.closest('[data-armap]'); if (mp) { Audio.play('click'); Arena.mapSel = mp.dataset.armap; Arena.renderMenu(); return; }
  }, true);
  const oGo = UI.go;
  UI.go = function (name, mode) { oGo.call(this, name, mode); if (name === 'arena') Arena.renderMenu(); };
  // teclado e mouse
  const I = () => Arena.input || {};
  addEventListener('keydown', e => { if (STATE !== 'arena') return; const k = e.key.toLowerCase(); I().keys[k] = true;
    if (k === ' ' || k === 'e') { e.preventDefault(); const me = Arena.A.me; const w = I().mouse ? Arena.toWorld(I().mx, I().my) : null; const t = w ? { a: Math.atan2(w.y - me.y, w.x - me.x), d: Math.hypot(w.x - me.x, w.y - me.y) } : Arena.autoAim(me); Arena.useSuper(me, t.a, t.d); }
    if (k === 'escape') $('arquit').click(); });
  addEventListener('keyup', e => { if (Arena.input) Arena.input.keys[e.key.toLowerCase()] = false; });
  const cv = () => $('arcv');
  addEventListener('mousemove', e => { if (STATE !== 'arena' || !Arena.input) return; Arena.input.mouse = true; Arena.input.mx = e.clientX; Arena.input.my = e.clientY; });
  addEventListener('contextmenu', e => { if (STATE === 'arena') e.preventDefault(); });
  // ponteiros: mouse atira; toque usa os dois "controles"
  const touches = {};
  const joy = (el, x, y, dx, dy, on) => { el.style.display = on ? 'block' : 'none'; el.style.left = x + 'px'; el.style.top = y + 'px'; el.firstChild.style.transform = `translate(${dx}px,${dy}px)`; };
  document.addEventListener('pointerdown', e => {
    if (STATE !== 'arena' || !Arena.A || Arena.A.over) return;
    const sup = e.target.closest('#arsup'); if (e.target !== cv() && !sup) return;
    e.preventDefault(); const me = Arena.A.me;
    if (e.pointerType === 'mouse' && !sup) { const w = Arena.toWorld(e.clientX, e.clientY), a = Math.atan2(w.y - me.y, w.x - me.x), d = Math.hypot(w.x - me.x, w.y - me.y); if (e.button === 2) Arena.useSuper(me, a, d); else { Arena.shoot(me, a, d); touches.hold = { a: true }; } return; }
    if (sup) { touches[e.pointerId] = { kind: 'sup', sx: e.clientX, sy: e.clientY, moved: false }; Arena.input.aim = { a: me.aimA, sup: true }; return; }
    if (e.clientX < innerWidth / 2) { touches[e.pointerId] = { kind: 'move', sx: e.clientX, sy: e.clientY }; joy($('arjoyL'), e.clientX, e.clientY, 0, 0, true); }
    else { touches[e.pointerId] = { kind: 'aim', sx: e.clientX, sy: e.clientY, moved: false }; joy($('arjoyR'), e.clientX, e.clientY, 0, 0, true); }
  }, { passive: false });
  document.addEventListener('pointermove', e => {
    const t = touches[e.pointerId]; if (!t || !Arena.A) return;
    const dx = e.clientX - t.sx, dy = e.clientY - t.sy, d = Math.hypot(dx, dy), cl = Math.min(50, d), nx = d ? dx / d * cl : 0, ny = d ? dy / d * cl : 0;
    if (t.kind === 'move') { Arena.input.move = { dx: nx / 50, dy: ny / 50 }; joy($('arjoyL'), t.sx, t.sy, nx, ny, true); }
    else { if (d > 14) t.moved = true; if (t.moved) { Arena.input.aim = { a: Math.atan2(dy, dx), sup: t.kind === 'sup', p: Math.min(1, d / 90) }; Arena.A.me.aimA = Arena.input.aim.a; } if (t.kind === 'aim') joy($('arjoyR'), t.sx, t.sy, nx, ny, true); }
  });
  const up = e => {
    if (touches.hold && e.pointerType === 'mouse') { touches.hold = null; return; }
    const t = touches[e.pointerId]; if (!t) return; delete touches[e.pointerId];
    if (!Arena.A) return; const me = Arena.A.me;
    if (t.kind === 'move') { Arena.input.move = null; joy($('arjoyL'), 0, 0, 0, 0, false); return; }
    const aim = Arena.input.aim; Arena.input.aim = null; if (t.kind === 'aim') joy($('arjoyR'), 0, 0, 0, 0, false);
    const auto = Arena.autoAim(me), a = t.moved && aim ? aim.a : auto.a, dist = t.moved && aim ? 80 + aim.p * 420 : auto.d;
    if (t.kind === 'sup') Arena.useSuper(me, a, dist); else Arena.shoot(me, a, dist);
  };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  addEventListener('resize', () => { if (Arena.A) Arena.resize(); });
  // laço
  const oFrame = frame;
  frame = function (now) {
    if (STATE === 'arena') { try { Arena.tick(now); } catch (err) { console.error(err); } requestAnimationFrame(frame); return; }
    Arena.lastNow = now; return oFrame(now);
  };
  // segurar o clique do mouse = continua atirando
  setInterval(() => { if (STATE === 'arena' && Arena.A && touches.hold && Arena.input.mouse && !Arena.paused) { const me = Arena.A.me, w = Arena.toWorld(Arena.input.mx, Arena.input.my); Arena.shoot(me, Math.atan2(w.y - me.y, w.x - me.x), Math.hypot(w.x - me.x, w.y - me.y)); } }, 120);
})();
