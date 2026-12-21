// BANANA SURVIVORS — motor do jogo
'use strict';

// ================== SALVAMENTO ==================
const SAVE_KEY = 'bananaSurvivors.v1';
function freshSave() {
  return {
    coins: 0, totalCoins: 0, kills: 0, deaths: 0, minis: 0, supremes: 0, runs: 0, evolves: 0,
    chars: { classica: true }, weapons: {}, upgrades: {}, ach: {}, bestiary: {}, evoSeen: {},
    worlds: { 1: { unlocked: true, clear: [false, false, false], secret: false }, 2: { unlocked: false, clear: [false, false, false], secret: false }, 3: { unlocked: false, clear: [false, false, false], secret: false }, 4: { unlocked: false, clear: [false, false, false], secret: false } },
    best: { time: 0, level: 0 }, daily: null, settings: { sfx: true, music: true }, selChar: 'classica', selWorld: 1, selDiff: 0, mods: {},
  };
}
let save = freshSave();
function loadSave() {
  let d = null;
  try { const s = localStorage.getItem(SAVE_KEY); if (s) d = JSON.parse(s); } catch (e) { }
  if (!d && window.claude?.hot?.data?.save) d = window.claude.hot.data.save;
  if (d) { const f = freshSave(), fw = f.worlds, fs0 = f.settings; save = Object.assign(f, d); save.worlds = {}; for (const k of [1, 2, 3, 4]) save.worlds[k] = Object.assign({}, fw[k], (d.worlds && d.worlds[k]) || {}); save.settings = Object.assign({}, fs0, d.settings || {}); }
  for (const w of WEAPONS) if (w.cost === 0 && !w.xmas) save.weapons[w.id] = true;
  if ([1, 2, 3].every(k => save.worlds[k].clear.some(Boolean))) save.worlds[4].unlocked = true;
  if (!save.xmas) save.xmas = { own: {}, off: {} }; if (!save.xmas.off) save.xmas.off = {};
  for (const it of XMAS_SHOP.s1) if (xOwn(it.id)) { if (it.kind === 'char') save.chars[it.ref] = true; if (it.kind === 'weapon') save.weapons[it.ref] = true; }
  for (const c of CHARACTERS) if (save.chars[c.id]) save.weapons[c.weapon] = true;
}
function writeSave() {
  save.savedAt = Date.now();
  if (typeof Rank !== 'undefined' && Rank.autoCloud) Rank.autoCloud();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { }
}
window.claude?.hot?.snapshot?.(() => ({ save }));

// ================== CONFIG / CANVAS ==================
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
let VW = 800, VH = 600, DPR = 1, ZOOM = 1;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  VW = window.innerWidth || document.documentElement.clientWidth || 800; VH = window.innerHeight || document.documentElement.clientHeight || 600;
  cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR); cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
  ZOOM = Math.max(0.72, Math.min(1.15, Math.sqrt(VW * VH) / 760));
}
window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 200)); if (window.visualViewport) visualViewport.addEventListener('resize', resize); if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(document.documentElement); resize();
const viewW = () => VW / ZOOM, viewH = () => VH / ZOOM;
const IS_TOUCH = matchMedia('(pointer: coarse)').matches;

// ================== SPRITES (cache) ==================
const SPRITES = { ch: {}, en: {}, ob: {}, pr: {}, glow: {} };
const CH_BY_ID = Object.fromEntries(CHARACTERS.map(c => [c.id, c]));
const W_BY_ID = Object.fromEntries(WEAPONS.map(w => [w.id, w]));
const P_BY_ID = Object.fromEntries(PASSIVES.map(p => [p.id, p]));
const F_BY_ID = Object.fromEntries(FUSIONS.map(f => [f.id, f]));
function charSprite(id) { return SPRITES.ch[id] || (SPRITES.ch[id] = makeBananaSprite(CH_BY_ID[id], 64)); }
function enemySprite(id) { return SPRITES.en[id] || (SPRITES.en[id] = makeEnemySprite(ENEMY_BY_ID[id])); }
function goldSprite(id) {
  const k = id + '_gold'; if (SPRITES.en[k]) return SPRITES.en[k];
  const b = enemySprite(id), c = mkCanvas(b.c.width, b.c.height), x = c.getContext('2d');
  x.drawImage(b.c, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,200,30,0.65)'; x.fillRect(0, 0, c.width, c.height);
  return (SPRITES.en[k] = { c, flash: b.flash, ox: b.ox, oy: b.oy, s: b.s });
}
function projSprite(icon, col) {
  const k = icon + col; if (SPRITES.pr[k]) return SPRITES.pr[k];
  const S = 64, c = mkCanvas(S, S); drawIcon(c.getContext('2d'), icon, col, S);
  return (SPRITES.pr[k] = c);
}
function glowSprite(col) {
  if (SPRITES.glow[col]) return SPRITES.glow[col];
  const S = 64, c = mkCanvas(S, S), x = c.getContext('2d'), g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, rgba(col, 0.9)); g.addColorStop(0.4, rgba(col, 0.35)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(0, 0, S, S);
  return (SPRITES.glow[col] = c);
}
function drawSpr(spr, x, y, sc = 1, flip = false, rot = 0, alpha = 1, flash = false, sy = 1) {
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(flip ? -sc : sc, sc * sy);
  if (alpha < 1) ctx.globalAlpha = alpha;
  const img = flash ? spr.flash : spr.c;
  ctx.drawImage(img, -spr.ox, -spr.oy, img.width / spr.s, img.height / spr.s);
  ctx.restore();
}

// ================== ESTADO DA PARTIDA ==================
let G = null;               // partida atual
let STATE = 'menu';         // menu | play | levelup | pause | over
const input = { keys: {}, jx: 0, jy: 0, jActive: false, jox: 0, joy: 0, jcx: 0, jcy: 0, pid: null };
let uid = 1;

function metaLvl(id) { return save.upgrades[id] || 0; }

function computeStats() {
  const ch = G.char, cs = ch.stats, P = G.passives, mods = G.mods;
  const S = {
    maxhp: 100 + (cs.hp || 0) + metaLvl('hp') * 10,
    _x: 0,
    speed: 150 * (1 + (cs.speed || 0) + metaLvl('speed') * 0.05 + (P.tenis || 0) * 0.10),
    might: 1 + (cs.might || 0) + metaLvl('might') * 0.05 + (P.forca || 0) * 0.15,
    area: 1 + (cs.area || 0) + metaLvl('area') * 0.05 + (P.area || 0) * 0.20,
    cd: (1 - (cs.cooldown || 0) - metaLvl('cooldown') * 0.03) / (1 + (P.ritmo || 0) * 0.2),
    amount: (cs.amount || 0) + (P.multi || 0),
    magnet: 90 * (1 + (cs.magnet || 0) + metaLvl('magnet') * 0.2 + (P.ima || 0) * 0.4),
    luck: 1 + (cs.luck || 0) + metaLvl('luck') * 0.1 + (P.trevo || 0) * 0.2 + (P.meia || 0) * 0.25,
    armor: (cs.armor || 0) + metaLvl('armor') + (P.gorro || 0),
    regen: (cs.regen || 0) + metaLvl('regen') * 0.2 + (P.regen || 0) * 0.6 + (P.biscoito || 0) * 0.8,
    dur: 1 + (P.livro || 0) * 0.15,
    projSpeed: 1 + (cs.projSpeed || 0) + (P.alcance || 0) * 0.1,
    range: 1 + (P.alcance || 0) * 0.1,
    growth: 1 + (cs.growth || 0) + metaLvl('growth') * 0.05 + (P.coroa || 0) * 0.1 + (ch.special.fx.growth || 0) + (xOwn('b_arvore') ? 0.1 : 0),
    greed: 1 + (cs.greed || 0) + metaLvl('greed') * 0.1 + (P.sinoouro || 0) * 0.15,
    crit: 0.05 + (cs.crit || 0) + (P.critico || 0) * 0.06,
    charge: 1 + metaLvl('charge') * 0.1 + (P.especial || 0) * 0.25,
    curse: 1 + (cs.curse || 0),
    dodge: ch.special.fx.dodge || 0, lifesteal: ch.special.fx.lifesteal || 0, freezeChance: ch.special.fx.freezeChance || 0,
    burnMult: 1 + (ch.special.fx.burnMult || 0), lavaImmune: !!ch.special.fx.lavaImmune, phase: !!ch.special.fx.phase, bounce: ch.special.fx.bounce || 0,
    shieldCd: P.bolha ? 32 - P.bolha * 4 : 0,
  };
  S.maxhp *= 1 + (P.vida || 0) * 0.25 + (P.gorro || 0) * 0.1;
  if (mods.vidro) S.maxhp *= 0.5;
  S.maxhp = Math.round(S.maxhp);
  S.cd = Math.max(0.25, S.cd);
  const old = G.S; G.S = S;
  if (old && old.maxhp !== S.maxhp) G.p.hp += Math.max(0, S.maxhp - old.maxhp);
}

function startRun(charId, worldId, diff, mods) {
  Audio.init();
  const world = WORLDS[worldId - 1];
  G = {
    char: CH_BY_ID[charId], world, wid: worldId, diff: DIFFICULTIES[diff], mods: { ...mods },
    time: 0, kills: 0, coins: 0, level: 1, xp: 0, xpNext: 6, supCharge: 0, supUses: 0,
    p: { x: 0, y: 0, vx: 0, vy: 0, hp: 100, iframe: 0, facing: 1, aimX: 1, aimY: 0, anim: 0, moving: false, stillT: 0, shield: false, shieldT: 0, invuln: 0, invis: 0, dash: 0, hurtT: 0, revived: false },
    weapons: [], passives: {}, enemies: [], projs: [], ebul: [], zones: [], pickups: [], parts: [], texts: [], fx: [], later: [], clones: [],
    spawnAcc: 0, nextMini: 150, miniIdx: 0, bossSpawned: false, boss: null, bossDead: false, infinite: false, secretSpawned: false, secretAt: 0,
    nextEvent: 80 + Math.random() * 30, nextClock: 180, event: null, eventT: 0, chestsOpened: 0, minisKilled: 0, evolvesRun: 0, rerolls: metaLvl('reroll') + (xOwn('b_espirito') ? 2 : 0),
    shake: 0, cam: { x: 0, y: 0 }, spiralAng: 0, chunks: new Map(), lvQueue: 0, newAch: [], seen: {}, darkness: 0, hitFlash: 0,
    stats: { dmg: 0 }, nextSiege: 200, spawnedTotal: 0, result: null,
  };
  // Mundo 4 (secreto) é rápido: 3 minutos até o chefão. Tudo acontece 600/180 vezes mais rápido.
  G.ts = worldId === 4 ? 600 / 180 : 1; G.bossAt = 600 / G.ts; G.xpM = worldId === 4 ? 1.3 : 1;
  G.nextMini = 150 / G.ts; G.nextEvent /= G.ts; G.nextSiege = 200 / G.ts;
  computeStats(); G.p.hp = G.S.maxhp;
  G.towers = makeTowers();
  addWeapon(G.char.weapon);
  for (const id of G.char.extra || []) if (W_BY_ID[id] && !G.weapons.find(w => w.id === id)) addWeapon(id);
  if (metaLvl('start')) { const pool = WEAPONS.filter(w => save.weapons[w.id] && w.id !== G.char.weapon); if (pool.length) addWeapon(pool[(Math.random() * pool.length) | 0].id); }
  // pré-carrega sprites do mundo
  ENEMIES.filter(e => e.world === worldId).forEach(e => enemySprite(e.id));
  charSprite(charId);
  STATE = 'play';
  Audio.startMusic(world.music);
  UI.onRunStart();
}

// ================== ARMAS ==================
function addWeapon(id) {
  const def = W_BY_ID[id];
  const w = { id, def, lvl: 1, t: def.type === 'clock' ? 20 : 0.3, evolved: false, fused: null, uid: uid++ };
  G.weapons.push(w); onWeaponChanged(w); return w;
}
function onWeaponChanged(w) {
  // armas persistentes: atualiza zonas
  if (w.def.type === 'orbit' && w.evolved) { G.zones = G.zones.filter(z => z.wuid !== w.uid); spawnOrbit(w, wstats(w), Infinity); }
  UI.hudWeapons && UI.hudWeapons();
}
function wstats(w, def = w.def) {
  const S = G.S, b = def;
  let dmgM = 1, amount = b.amount, cd = b.cd, area = b.area, pierce = b.pierce, dur = b.dur || 1, speed = b.speed, range = b.range;
  for (let i = 0; i < w.lvl - 1 && i < b.lv.length; i++) {
    switch (b.lv[i]) { case 'dmg': dmgM += 0.3; break; case 'amount': amount += 1; break; case 'cd': cd *= 0.86; break; case 'area': area *= 1.15; break; case 'pierce': pierce += 1; break; case 'dur': dur *= 1.25; break; }
  }
  if (w.evolved) { dmgM *= 2.0; amount += 1; area *= 1.3; cd *= 0.75; pierce += 3; dur *= 1.5; }
  if (w.mult) dmgM *= w.mult;
  const isCount = !['vortex', 'aura', 'quake', 'cone'].includes(b.type);
  return {
    dmg: b.dmg * dmgM * S.might, cd: cd * S.cd, amount: amount + (isCount ? S.amount : 0),
    area: area * (b.type === 'cone' ? 1 : S.area), pierce: pierce + (b.type === 'bounce' ? S.bounce : 0), dur: dur * S.dur,
    speed: speed * S.projSpeed, range: range * (['proj', 'spread', 'beam', 'homing', 'shard', 'nova', 'boomerang', 'cone', 'slash', 'orbit'].includes(b.type) ? S.range : 1),
  };
}
function nearestEnemy(x, y, maxD = 1e9, exclude) {
  let best = null, bd = maxD * maxD;
  for (const e of G.enemies) { if (e.dead || (exclude && exclude.has(e.id))) continue; const dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = e; } }
  return best;
}
function randomEnemyOnScreen() {
  const hw = viewW() / 2 + 20, hh = viewH() / 2 + 20, list = [];
  for (const e of G.enemies) if (!e.dead && Math.abs(e.x - G.cam.x) < hw && Math.abs(e.y - G.cam.y) < hh) list.push(e);
  return list.length ? list[(Math.random() * list.length) | 0] : null;
}
function enemiesOnScreen(pad = 40) {
  const hw = viewW() / 2 + pad, hh = viewH() / 2 + pad;
  return G.enemies.filter(e => !e.dead && Math.abs(e.x - G.cam.x) < hw && Math.abs(e.y - G.cam.y) < hh);
}
function aimDir() {
  const p = G.p, t = nearestEnemy(p.x, p.y, 700);
  if (t) { const a = Math.atan2(t.y - p.y, t.x - p.x); return { a, t }; }
  return { a: Math.atan2(p.aimY, p.aimX), t: null };
}

function mkProj(o) {
  const p = Object.assign({ x: G.p.x, y: G.p.y, vx: 0, vy: 0, r: 10, dmg: 10, pierce: 1, life: 1, rot: 0, vr: 10, hit: null, kind: 'proj', icon: 'banana', col: '#ffe14a', sc: 1, glow: false }, o);
  p.hit = new Set(); G.projs.push(p); return p;
}

function fireWeapon(w) {
  const def = w.def, st = wstats(w), p = G.p, fx = def.fx || {};
  const icon = def.picon || { casca: 'peel', quicante: 'ball', fantasma: 'ghost', plasma: 'plasma', cristal: 'gem', vampira: 'bat', bumerangue: 'boom' }[def.id] || 'banana';
  const glow = w.evolved || ['plasma', 'suprema', 'dimensional', 'congelante'].includes(def.id);
  switch (def.type) {
    case 'proj': case 'spread': case 'homing': case 'shard': case 'bats': {
      const { a, t } = aimDir(); const n = st.amount;
      const spreadTot = def.type === 'spread' ? 0.35 + n * 0.09 : (n - 1) * 0.12;
      for (let i = 0; i < n; i++) {
        const ang = a + (n > 1 ? -spreadTot / 2 + spreadTot * i / (n - 1) : 0) + (def.type === 'homing' || def.type === 'bats' ? (Math.random() - 0.5) * 1.6 : 0);
        const big = def.id === 'gigante';
        mkProj({ vx: Math.cos(ang) * st.speed, vy: Math.sin(ang) * st.speed, r: st.area, dmg: st.dmg, pierce: w.evolved && def.id === 'casca' ? 99 : st.pierce, life: st.range / st.speed,
          icon, col: def.color, sc: big ? 1 : 1, vr: big ? 4 : 14, glow, w, fx, knock: def.knock || 30, explode: def.explode ? def.explode * G.S.area * (w.evolved ? 1.5 : 1) : 0,
          homing: def.type === 'homing' || def.type === 'bats' ? (t || null) : null, turn: def.type === 'bats' ? 5 : 7, split: def.type === 'shard' ? def.split + (w.evolved ? 2 : 0) : 0, gen: 0,
          kind: def.type === 'bats' ? 'bat' : 'proj', lifesteal: fx.lifesteal || 0, crit: w.evolved && def.id === 'teleguiada' ? 0.3 : 0, boomOnHit: w.evolved && def.id === 'teleguiada' ? 50 : 0 });
      }
      Audio.play('shoot'); break;
    }
    case 'lob': case 'nuke': case 'blackhole': case 'pool': {
      const n = def.type === 'nuke' && w.evolved ? st.amount + 1 : st.amount;
      for (let i = 0; i < n; i++) {
        const t = randomEnemyNear(p.x, p.y, def.range * 1.3);
        const tx = t ? t.x + (Math.random() - 0.5) * 30 : p.x + (Math.random() - 0.5) * def.range * 2, ty = t ? t.y + (Math.random() - 0.5) * 30 : p.y + (Math.random() - 0.5) * def.range * 2;
        G.projs.push({ kind: 'lob', x: p.x, y: p.y, sx: p.x, sy: p.y, tx, ty, t: 0, T: def.type === 'nuke' ? 0.9 : 0.6, w, st, def, icon: def.picon || (def.type === 'nuke' ? 'nuke' : def.type === 'pool' ? 'drop' : def.type === 'blackhole' ? 'hole' : 'bomb'), col: def.color, rot: 0, hit: new Set(), life: 9, r: 0 });
      }
      Audio.play('shoot'); break;
    }
    case 'chain': {
      const n = st.amount + (w.evolved ? 6 : 0); let from = { x: p.x, y: p.y }, hit = new Set(); const pts = [[p.x, p.y]];
      let e = nearestEnemy(p.x, p.y, def.range);
      for (let i = 0; i < n && e; i++) {
        hit.add(e.id); pts.push([e.x, e.y]);
        damageEnemy(e, st.dmg, { col: def.color, fx: w.fusedFreeze ? { freeze: 1.5 } : fx, w });
        from = e; e = nearestEnemy(from.x, from.y, 170 * G.S.area, hit);
      }
      if (pts.length > 1) { G.fx.push({ type: 'bolt', pts, t: 0.22, T: 0.22, col: def.color, w: 4 }); Audio.play('zap'); }
      break;
    }
    case 'cone': {
      const { a } = aimDir(); const n = w.evolved ? 4 + st.amount : st.amount;
      for (let i = 0; i < n; i++) G.zones.push({ type: 'cone', ang: a + i * Math.PI * 2 / n, follow: true, t: 0.8 * st.dur, tick: 0, tickT: 0.12, range: st.range * G.S.area * (w.evolved ? 1.2 : 1), half: st.area, dmg: st.dmg, col: def.color, fx, w });
      break;
    }
    case 'beam': {
      const { a } = aimDir(); const n = st.amount;
      for (let i = 0; i < n; i++) {
        const ang = a + (i - (n - 1) / 2) * 0.35;
        const z = { type: 'beam', ang, t: w.evolved ? 0.9 : 0.25, T: w.evolved ? 0.9 : 0.25, tick: 0, tickT: w.evolved ? 0.15 : 99, len: st.range, wid: st.area * G.S.area, dmg: st.dmg, col: def.color, w, fx, follow: true };
        G.zones.push(z); beamDamage(z);
      }
      Audio.play('zap'); break;
    }
    case 'clock': {
      if (G.boss && !G.boss.dead && G.boss.def.kind === 'secret') break;
      skipMinute(st.dmg, st.area * G.S.area, w.evolved, w.evolved ? 'O tempo parou... e voou!' : 'O Relógio Adiantado pulou o tempo!'); break;
    }
    case 'etrap': {
      const n = st.amount; let tries = 0;
      for (let i = 0; i < n; i++) {
        const t = randomEnemyNear(p.x, p.y, st.range * 1.4); let tx, ty;
        if (t && tries++ < 6) { const a = Math.atan2(t.y - p.y, t.x - p.x); const d = Math.min(Math.hypot(t.x - p.x, t.y - p.y) * 0.6, st.range); tx = p.x + Math.cos(a) * d + (Math.random() - 0.5) * 40; ty = p.y + Math.sin(a) * d + (Math.random() - 0.5) * 40; }
        else { const a = Math.random() * 6.28, d = 60 + Math.random() * st.range; tx = p.x + Math.cos(a) * d; ty = p.y + Math.sin(a) * d; }
        G.zones.push({ type: 'etrap', x: tx, y: ty, r: st.area, t: st.dur, T: st.dur, dmg: st.dmg, col: def.color, w, rot: Math.random() * 6.28 });
      }
      if (G.zones.filter(z => z.type === 'etrap').length > 40) { const i = G.zones.findIndex(z => z.type === 'etrap'); G.zones.splice(i, 1); }
      break;
    }
    case 'orbit': {
      if (w.evolved) return;
      G.zones = G.zones.filter(z => z.wuid !== w.uid); spawnOrbit(w, st, st.dur); break;
    }
    case 'boomerang': {
      const { a } = aimDir(); const n = st.amount;
      for (let i = 0; i < n; i++) {
        const ang = a + (i - (n - 1) / 2) * 0.5;
        mkProj({ kind: 'boom', vx: Math.cos(ang) * st.speed, vy: Math.sin(ang) * st.speed, ax: Math.cos(ang), ay: Math.sin(ang), r: st.area * (w.evolved ? 1.6 : 1), dmg: st.dmg, pierce: 999, life: w.evolved ? 4 : 2.2, out: st.range / st.speed * (w.evolved ? 1.6 : 1), icon: def.picon || 'boom', col: def.color, w, vr: 16, rehit: 0.35, sc: w.evolved ? 1.5 : 1 });
      }
      Audio.play('shoot'); break;
    }
    case 'bounce': {
      for (let i = 0; i < st.amount; i++) { const t = randomEnemyNear(p.x, p.y, 500); const a = t ? Math.atan2(t.y - p.y, t.x - p.x) : Math.random() * 6.28;
        mkProj({ kind: 'bounce', vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed, r: st.area, dmg: st.dmg, pierce: w.evolved ? 999 : st.pierce, life: st.range * st.dur, icon: def.picon || 'ball', col: def.color, w, vr: 8 }); }
      Audio.play('shoot'); break;
    }
    case 'meteor': case 'rain': case 'smite': {
      const n = st.amount + (w.evolved ? (def.type === 'smite' ? 6 : 4) : 0);
      for (let i = 0; i < n; i++) {
        let tx, ty; const e = def.type === 'rain' ? null : randomEnemyOnScreen();
        if (e) { tx = e.x; ty = e.y; } else { tx = G.cam.x + (Math.random() - 0.5) * viewW() * 0.9; ty = G.cam.y + (Math.random() - 0.5) * viewH() * 0.9; }
        const delay = def.type === 'smite' ? 0.05 * i : 0.12 * i + (def.type === 'rain' ? Math.random() * 0.4 : 0);
        const area = st.area * (w.evolved && def.type === 'meteor' ? 1.6 : 1);
        G.fx.push({ type: 'warn', x: tx, y: ty, r: area, t: 0.55 + delay, T: 0.55 + delay, col: def.color });
        later(0.55 + delay, () => {
          if (def.type === 'smite') { G.fx.push({ type: 'pillar', x: tx, y: ty, r: area, t: 0.35, T: 0.35, col: def.color }); areaDamage(tx, ty, area, st.dmg, { col: def.color, w, fx }); Audio.play('zap'); }
          else explosion(tx, ty, area, st.dmg, def.color, { w, fx, meteor: true });
        });
      }
      break;
    }
    case 'ghost': {
      for (let i = 0; i < st.amount; i++) { const a = Math.random() * 6.28;
        mkProj({ kind: 'ghost', vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed, r: st.area * (w.evolved ? 1.3 : 1), dmg: st.dmg, pierce: 999, life: def.range * st.dur, icon: def.picon || 'ghost', col: def.color, w, vr: 0, rehit: 0.5, ph: Math.random() * 6, homing: randomEnemyNear(p.x, p.y, 600), turn: 2 }); }
      break;
    }
    case 'vortex': case 'aura': {
      // zona persistente: atualiza a existente
      let z = G.zones.find(z => z.wuid === w.uid);
      if (!z) { z = { type: def.type, wuid: w.uid, w, t: Infinity, col: def.color, fx, follow: true, ph: 0 }; G.zones.push(z); }
      z.r = st.area * (w.evolved ? 1.6 : 1); z.dmg = st.dmg;
      for (const e of G.enemies) {
        if (e.dead) continue; const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy);
        if (d < z.r + e.r) {
          damageEnemy(e, st.dmg, { col: def.color, fx, w, silent: true, noKnock: true });
          if (def.type === 'vortex' && w.evolved && !e.boss) { e.x -= dx / d * 6; e.y -= dy / d * 6; }
        }
      }
      if (def.type === 'aura' && w.evolved) healPlayer(0.3);
      break;
    }
    case 'tornado': {
      for (let i = 0; i < st.amount; i++) { const a = Math.random() * 6.28;
        G.zones.push({ type: 'tornado', x: p.x, y: p.y, vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed, r: st.area * (w.evolved ? 1.6 : 1), t: def.range * st.dur, T: def.range * st.dur, dmg: st.dmg, col: def.color, w, rehit: 0.4, hitT: {}, ph: 0, chase: w.evolved }); }
      break;
    }
    case 'quake': {
      const rings = w.evolved ? 2 : 1;
      for (let k = 0; k < rings; k++) later(k * 0.35, () => { G.zones.push({ type: 'ring', x: G.p.x, y: G.p.y, r: 10, R: st.area * (w.evolved ? 1.3 : 1), t: 0.45, T: 0.45, dmg: st.dmg, col: def.color, w, fx, hit: new Set(), knock: def.knock }); G.shake = Math.max(G.shake, 6); Audio.play('boom'); });
      break;
    }
    case 'slash': {
      const n = w.evolved ? Math.max(4, st.amount + 2) : st.amount;
      for (let i = 0; i < n; i++) {
        let ang; if (n === 1) ang = G.p.facing > 0 ? 0 : Math.PI; else if (i < 2) ang = (G.p.facing > 0 ? 0 : Math.PI) + i * Math.PI; else ang = Math.PI / 2 + (i - 2) * Math.PI + (i >= 4 ? Math.PI / 4 : 0);
        later(i * 0.08, () => {
          const rr = st.area * G.S.area * (w.evolved ? 1.4 : 1), cx = G.p.x + Math.cos(ang) * st.range * 0.45, cy = G.p.y + Math.sin(ang) * st.range * 0.45;
          G.fx.push({ type: 'slash', x: cx, y: cy, ang, r: rr, t: 0.25, T: 0.25, col: w.evolved ? '#ff3a5a' : def.color });
          areaDamage(cx, cy, rr, st.dmg, { col: def.color, w, fx });
        });
      }
      Audio.play('shoot'); break;
    }
    case 'clone': {
      const n = st.amount;
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; G.clones.push({ x: p.x + Math.cos(a) * 60, y: p.y + Math.sin(a) * 60, t: w.evolved ? 1e9 : def.range * st.dur, cd: 0, st, w, ang: a }); }
      if (w.evolved) { const mine = G.clones.filter(c => c.w === w); while (mine.length > st.amount + 2) { const c = mine.shift(); c.t = 0; } }
      break;
    }
    case 'nova': {
      const n = st.amount, base = w.evolved ? G.spiralAng : Math.random() * 6.28; if (w.evolved) G.spiralAng += 0.3;
      G.fx.push({ type: 'portal', x: p.x, y: p.y, t: 0.4, T: 0.4, col: def.color });
      for (let i = 0; i < n; i++) { const a = base + i * Math.PI * 2 / n; mkProj({ vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed, r: st.area, dmg: st.dmg, pierce: st.pierce, life: st.range / st.speed, icon: def.picon || 'banana', col: def.color, w, glow: true }); }
      Audio.play('shoot'); break;
    }
    case 'spiral': {
      const arms = st.amount + (w.evolved ? 3 : 0);
      for (let i = 0; i < arms; i++) { const a = G.spiralAng + i * Math.PI * 2 / arms; mkProj({ vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed, r: st.area, dmg: st.dmg, pierce: st.pierce, life: st.range / st.speed, icon: def.picon || 'banana', col: def.color, w, glow: true, vr: 12 }); }
      G.spiralAng += 0.42; break;
    }
  }
}
function randomEnemyNear(x, y, r) {
  const l = []; for (const e of G.enemies) if (!e.dead && Math.abs(e.x - x) < r && Math.abs(e.y - y) < r) l.push(e);
  return l.length ? l[(Math.random() * l.length) | 0] : null;
}
function spawnOrbit(w, st, dur) {
  const n = st.amount * (w.evolved ? 2 : 1);
  G.zones.push({ type: 'orbit', wuid: w.uid, w, n, R: st.range * G.S.area, r: st.area * (w.evolved ? 1.2 : 1), spd: w.def.speed * (w.evolved ? 1.3 : 1), ang: 0, t: dur, dmg: st.dmg, col: w.def.color, hitT: {}, rehit: 0.4, follow: true });
}
function later(d, fn) { G.later.push({ t: G.time + d, fn }); }

function beamDamage(z) {
  const p = G.p, cx = Math.cos(z.ang), cy = Math.sin(z.ang);
  for (const e of G.enemies) {
    if (e.dead) continue; const dx = e.x - p.x, dy = e.y - p.y, along = dx * cx + dy * cy; if (along < 0 || along > z.len) continue;
    const perp = Math.abs(dx * cy - dy * cx); if (perp < z.wid + e.r) damageEnemy(e, z.dmg, { col: z.col, w: z.w, fx: z.fx });
  }
}
function areaDamage(x, y, r, dmg, o = {}) {
  for (const e of G.enemies) { if (e.dead) continue; const dx = e.x - x, dy = e.y - y; if (dx * dx + dy * dy < (r + e.r) * (r + e.r)) damageEnemy(e, dmg, o); }
}
function explosion(x, y, r, dmg, col, o = {}) {
  areaDamage(x, y, r, dmg, { col, w: o.w, fx: o.fx, knock: 120 });
  G.fx.push({ type: 'boom', x, y, r, t: 0.4, T: 0.4, col });
  for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 220; part(x, y, Math.cos(a) * s, Math.sin(a) * s, 0.5, 3 + Math.random() * 5, i % 3 ? col : '#fff', 0); }
  if (o.meteor) { for (let i = 0; i < 6; i++) part(x, y, (Math.random() - 0.5) * 100, -80 - Math.random() * 80, 0.8, 5, '#5a4a4a', 1); }
  if (o.hurtPlayer) { const dx = G.p.x - x, dy = G.p.y - y; if (dx * dx + dy * dy < (r + 14) ** 2) hurtPlayer(o.hurtPlayer); }
  G.shake = Math.max(G.shake, Math.min(10, r / 10)); Audio.play('boom');
}

// ================== DANO ==================
function damageEnemy(e, dmg, o = {}) {
  if (e.dead || e.spawnT > 0) return;
  let crit = Math.random() < G.S.crit + (o.crit || 0);
  if (crit) dmg *= 2;
  if (G.dmgBuffT > 0) dmg *= 2;
  dmg *= (0.9 + Math.random() * 0.2);
  if (e.armorMult) dmg *= e.armorMult;
  G.stats.dmg += Math.min(dmg, Math.max(0, e.hp)); e.hp -= dmg; e.flash = 0.1;
  if (G.S.lifesteal) healPlayer(dmg * G.S.lifesteal);
  if (o.lifesteal) healPlayer(dmg * o.lifesteal);
  const fx = o.fx || {};
  if (fx.burn) { e.burnT = fx.burn * G.S.dur; e.burnD = Math.max(e.burnD || 0, dmg * 0.25 * G.S.burnMult); }
  if (fx.poison) { e.poisonT = fx.poison * G.S.dur; e.poisonD = Math.max(e.poisonD || 0, dmg * 0.3); }
  if ((fx.freeze || (G.S.freezeChance && Math.random() < G.S.freezeChance)) && !e.boss) e.freezeT = Math.max(e.freezeT, (fx.freeze || 1) * G.S.dur * (o.w?.evolved && o.w.def.id === 'congelante' ? 2 : 1));
  if (fx.slow) { e.slowT = 0.6; }
  if (fx.stun && !e.boss) e.stunT = fx.stun;
  if (!o.noKnock && !e.boss && !e.mini) { const k = (o.knock || 25) / (e.r / 14); const dx = e.x - G.p.x, dy = e.y - G.p.y, d = Math.hypot(dx, dy) || 1; e.kx += dx / d * k; e.ky += dy / d * k; }
  if (!o.silent || crit || Math.random() < 0.15) addText(e.x + (Math.random() - 0.5) * 10, e.y - e.r, Math.round(dmg), crit ? '#ffe14a' : '#fff', crit ? 1.35 : 1);
  if (!o.silent) Audio.play('hit');
  if (Math.random() < 0.3) part(e.x, e.y, (Math.random() - 0.5) * 160, (Math.random() - 0.5) * 160, 0.3, 3, o.col || '#fff', 0);
  if (e.hp <= 0) killEnemy(e, o);
}
function killEnemy(e, o = {}) {
  if (e.dead) return; e.dead = true; G.kills++;
  save.bestiary[e.def.id] = (save.bestiary[e.def.id] || 0) + 1;
  G.supCharge = Math.min(100, G.supCharge + (e.boss ? 30 : e.mini ? 15 : 0.4) * G.S.charge);
  // efeitos de morte
  const col = e.def.art.col;
  for (let i = 0; i < (e.boss || e.mini ? 40 : 7); i++) { const a = Math.random() * 6.28, s = 50 + Math.random() * (e.boss ? 400 : 160); part(e.x, e.y, Math.cos(a) * s, Math.sin(a) * s, 0.5 + Math.random() * 0.3, 3 + Math.random() * (e.boss ? 10 : 4), i % 2 ? col : (e.def.art.slime || '#fff'), 0); }
  G.fx.push({ type: 'poof', x: e.x, y: e.y, r: e.r * 1.4, t: 0.3, T: 0.3, col });
  // drops
  const xpv = e.def.xp * (e.elite ? 5 : 1) * (G.event?.id === 'eclipse' ? 2 : 1);
  if (!e.noDrop) dropXp(e.x, e.y, xpv);
  const L = G.S.luck;
  if (e.golden) for (let i = 0; i < 3 + (Math.random() * 3 | 0); i++) dropPick(e.x + (Math.random() - 0.5) * 30, e.y + (Math.random() - 0.5) * 30, 'coin');
  else if (Math.random() < 0.035 * L || e.elite) dropPick(e.x, e.y, 'coin');
  if (!G.mods.semcura && Math.random() < 0.005 * L) dropPick(e.x, e.y, 'heal');
  if (Math.random() < 0.0018 * L) dropPick(e.x, e.y, 'magnet');
  if (Math.random() < 0.0015 * L) dropPick(e.x, e.y, 'bomb');
  if (e.elite) dropPick(e.x, e.y, Math.random() < 0.5 ? 'heal' : 'coin');
  // comportamentos ao morrer
  if (e.def.beh === 'exploder') { explosion(e.x, e.y, 70, 30 * G.S.might, '#ff7a2a', {}); if (e.def.freezeBoom) areaDamage(e.x, e.y, 80, 1, { fx: { freeze: 1.5 } }); }
  if (e.def.beh === 'splitter' && !e.child) for (let i = 0; i < 3; i++) { const c = spawnEnemy(e.def.split, e.x + (Math.random() - 0.5) * 30, e.y + (Math.random() - 0.5) * 30); if (c) { c.child = true; c.spawnT = 0; } }
  if (e.mini) { G.minisKilled++; save.minis++; dropPick(e.x, e.y, 'chest'); G.shake = 14; Audio.play('boom'); if (G.mini === e) G.mini = null; UI.banner('MINI-CHEFÃO DERROTADO!', e.def.name, '#ffd21f'); }
  if (e.boss) onBossKilled(e);
}
function onBossKilled(e) {
  G.shake = 24; Audio.play('boom'); later(0.3, () => Audio.play('win'));
  for (let i = 0; i < 25; i++) dropPick(e.x + (Math.random() - 0.5) * 140, e.y + (Math.random() - 0.5) * 140, 'coin');
  dropPick(e.x, e.y, 'chest');
  for (let k = 0; k < 6; k++) later(k * 0.15, () => explosion(e.x + (Math.random() - 0.5) * 120, e.y + (Math.random() - 0.5) * 120, 80, 0, '#ffd21f'));
  if (G.boss === e) G.boss = null;
  const w = save.worlds[G.wid];
  if (e.def.kind === 'boss') {
    if (G.p.hp / G.S.maxhp < 0.1) G.newAch.push('sec_low');
    if (G.weapons.length === 1) G.newAch.push('sec_one');
    G.bossDead = true; G.bossKilledAt = G.time;
    w.clear[G.diff.id] = true;
    G.newAch.push('boss_w' + G.wid);
    if (G.diff.id >= 1) G.newAch.push('clear_hard');
    if (G.diff.id >= 2) G.newAch.push('clear_night');
    if (G.wid < 3 && !save.worlds[G.wid + 1].unlocked) { save.worlds[G.wid + 1].unlocked = true; G.newAch.push('reach_w' + (G.wid + 1)); G.unlockedWorld = G.wid + 1; }
    if (!save.worlds[4].unlocked && [1, 2, 3].every(k => save.worlds[k].clear.some(Boolean))) { save.worlds[4].unlocked = true; G.newAch.push('reach_w4'); G.unlockedWorld = 4; }
    writeSave();
    const showV = () => { if (!G || G.result) return; if (STATE === 'play') UI.showVictory(); else later(0.4, showV); }; later(2.2, showV);
  } else {
    w.secret = true; G.secretDead = true; G.newAch.push('secret_any');
    if ([1, 2, 3].every(k => save.worlds[k].secret)) G.newAch.push('secret_all');
    writeSave();
    UI.banner('CHEFÃO SECRETO DERROTADO!', e.def.name, '#ff6bff');
    later(2.5, () => { if (G && STATE === 'play') endRun('secret'); });
  }
}

function hurtPlayer(dmg) {
  const p = G.p;
  if (p.iframe > 0 || p.invuln > 0 || STATE !== 'play') return;
  if (Math.random() < G.S.dodge) { addText(p.x, p.y - 30, 'esquiva!', '#7fe8ff', 1); p.iframe = 0.3; return; }
  if (p.shield) { p.shield = false; p.shieldT = G.S.shieldCd; p.iframe = 0.6; G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 40, t: 0.3, T: 0.3, col: '#7fc8ff' }); Audio.play('zap'); return; }
  dmg = Math.max(1, dmg - G.S.armor);
  p.hp -= dmg; p.iframe = 0.45; p.hurtT = 0.25; G.hitFlash = 0.25; G.shake = Math.max(G.shake, 7); G.tookDmg = true;
  addText(p.x, p.y - 30, '-' + Math.round(dmg), '#ff4a5a', 1.2); Audio.play('hurt');
  for (let i = 0; i < 6; i++) part(p.x, p.y, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, 0.4, 4, '#ff4a5a', 0);
  if (p.hp <= 0) {
    if (metaLvl('revive') && !p.revived) {
      p.revived = true; p.hp = G.S.maxhp * 0.5; p.invuln = 3; UI.banner('SEGUNDA CASCA!', 'Você reviveu', '#7dff4a');
      areaDamage(p.x, p.y, 300, 9999, { knock: 300 }); G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 300, t: 0.6, T: 0.6, col: '#7dff4a' }); return;
    }
    p.hp = 0; playerDie();
  }
}
// pula 1 minuto da partida (lançamento Relógio Adiantado ou relógio achado no mapa)
function skipMinute(dmg, R, big, sub) {
  const p = G.p;
  const J = G.wid === 4 ? 20 : 60; // no mundo rápido (3 min) o relógio pula 20 segundos
  G.time += J; G.skipped = (G.skipped || 0) + 1; G.nextClock += J;
  for (const l of G.later) l.t += J; for (const e of G.enemies) if (e.shockEnd) e.shockEnd += J;
  G.zones.push({ type: 'ring', x: p.x, y: p.y, r: 20, R, cur: 20, t: 0.6, T: 0.6, dmg, col: '#ffd21f', hit: new Set(), fx: { freeze: big ? 4 : 1.5 } });
  if (big) { G.freezeAll = 4; healPlayer(G.S.maxhp * 0.2); }
  G.fx.push({ type: 'flash', t: 0.4, T: 0.4, col: '#fff3a0' }); G.shake = 8;
  UI.banner(J === 60 ? '+1 MINUTO!' : '+' + J + ' SEGUNDOS!', sub, '#ffd21f'); Audio.play('evolve');
}
function shockEnemy(e, dps, w) {
  // paralisa por 10s (chefões só 1,5s) e dá choque a cada segundo
  e.stunT = Math.max(e.stunT, e.boss ? 1.5 : e.mini ? 3 : 10); e.shockEnd = G.time + 10; Audio.play('zap');
  G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 26, t: 0.3, T: 0.3, col: '#7fe8ff' });
  damageEnemy(e, dps, { col: '#7fe8ff', w, noKnock: true });
  const eid = e.id;
  for (let k = 1; k <= 10; k++) later(k, () => { if (!e.dead && e.id === eid && e.shockEnd && G.time < e.shockEnd + 0.5) damageEnemy(e, dps, { col: '#7fe8ff', w, noKnock: true, silent: k % 3 !== 0 }); });
}
function healPlayer(v) { G.p.hp = Math.min(G.S.maxhp, G.p.hp + v); }
function playerDie() {
  STATE = 'dying'; G.dieT = 1.6; Audio.play('die'); Audio.stopMusic();
  for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 300; part(G.p.x, G.p.y, Math.cos(a) * s, Math.sin(a) * s, 1, 4 + Math.random() * 5, i % 2 ? '#ffd83a' : '#fff', 0); }
}

// ================== PICKUPS ==================
function dropXp(x, y, v) {
  if (G.pickups.length > 500) { // funde com uma gema próxima
    let best = null, bd = 1e12; for (const q of G.pickups) if (q.type === 'xp') { const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < bd) { bd = d; best = q; } }
    if (best) { best.v += v; return; }
  }
  G.pickups.push({ type: 'xp', x, y, v, mag: false, t: 0 });
}
function dropPick(x, y, type) { G.pickups.push({ type, x, y, v: 1, mag: false, t: 0 }); }
function collect(q) {
  const p = G.p;
  switch (q.type) {
    case 'xp': gainXp(q.v); Audio.play('xp'); break;
    case 'coin': G.coins += 1; Audio.play('coin'); break;
    case 'heal': healPlayer(G.S.maxhp * 0.3); addText(p.x, p.y - 30, '+vida', '#7dff4a', 1.1); Audio.play('pick'); break;
    case 'magnet': for (const k of G.pickups) if (k.type === 'xp') k.mag = true; Audio.play('pick'); break;
    case 'bomb': for (const e of enemiesOnScreen()) damageEnemy(e, e.boss || e.mini ? 300 * G.S.might : e.hp + 1, { silent: true }); G.fx.push({ type: 'flash', t: 0.3, T: 0.3, col: '#fff' }); Audio.play('boom'); G.shake = 15; break;
    case 'chest': openChest(); break;
    case 'shroom': applyShroom(); break;
    case 'clockpick': skipMinute(60 * G.S.might * (1 + G.level * 0.05), 320, false, 'Você achou um Relógio Adiantado no mapa!'); break;
  }
}
function gainXp(v) {
  G.xp += v * G.S.growth * (G.xpM || 1);
  while (G.xp >= G.xpNext) { G.xp -= G.xpNext; G.level++; G.xpNext = Math.floor(5 + G.level * 4 + G.level * G.level * 0.35); G.lvQueue++; }
}

// ================== EVOLUÇÃO / ESCOLHAS ==================
function evoReady() {
  const out = [];
  for (const w of G.weapons) if (!w.evolved && !w.fused && w.lvl >= 8 && G.passives[w.def.evo.with]) out.push(w);
  return out;
}
function fusionReady() {
  const out = [];
  for (const f of FUSIONS) { const a = G.weapons.find(w => w.id === f.a && w.evolved), b = G.weapons.find(w => w.id === f.b && w.evolved); if (a && b) out.push(f); }
  return out;
}
function evolveWeapon(w) {
  w.evolved = true; G.evolvesRun++; save.evolves++; save.evoSeen[w.id] = true; G.newAch.push('evolve');
  onWeaponChanged(w); Audio.play('evolve'); G.fx.push({ type: 'flash', t: 0.6, T: 0.6, col: '#ffe14a' });
  UI.banner('EVOLUÇÃO!', w.def.evo.name, '#ffd21f');
}
function fuseWeapons(f) {
  const a = G.weapons.find(w => w.id === f.a), b = G.weapons.find(w => w.id === f.b);
  const subs = [a, b].map(w => ({ ...w, t: 0, mult: f.power / 2 + 0.5, uid: uid++, fusedFreeze: f.id === 'tempestade_glacial' }));
  G.zones = G.zones.filter(z => z.wuid !== a.uid && z.wuid !== b.uid);
  G.weapons = G.weapons.filter(w => w !== a && w !== b);
  const nw = { id: f.id, def: { id: f.id, name: f.name, color: f.color, icon: f.icon, type: 'fusion', lv: [] }, lvl: 8, evolved: true, fused: subs, uid: uid++, t: 0 };
  G.weapons.push(nw); for (const s of subs) if (s.def.type === 'orbit') spawnOrbit(s, wstats(s), Infinity);
  save.evoSeen[f.id] = true; G.newAch.push('fusion');
  Audio.play('evolve'); G.fx.push({ type: 'flash', t: 0.9, T: 0.9, col: '#ff6bff' }); UI.banner('FUSÃO LENDÁRIA!', f.name, '#ff6bff'); UI.hudWeapons();
}
function buildChoices(n) {
  const opts = [];
  for (const f of fusionReady()) opts.push({ kind: 'fusion', f, w: 1000 });
  for (const w of evoReady()) opts.push({ kind: 'evo', wp: w, w: 1000 });
  for (const w of G.weapons) if (!w.evolved && !w.fused && w.lvl < (w.def.maxLv || 8)) opts.push({ kind: 'wlvl', wp: w, w: 10 });
  if (G.weapons.length < 6) for (const d of WEAPONS) if (save.weapons[d.id] && !G.weapons.find(w => w.id === d.id) && !G.weapons.some(w => w.fused && FUSIONS.find(f => f.id === w.id && (f.a === d.id || f.b === d.id)))) opts.push({ kind: 'wnew', d, w: 5 });
  const pc = Object.keys(G.passives).length;
  for (const p of PASSIVES) { if (p.xmas && !xOwn('p_' + p.id)) continue; const l = G.passives[p.id] || 0; if (l > 0 && l < p.max) opts.push({ kind: 'plvl', p, w: 8 }); else if (!l && pc < 6) opts.push({ kind: 'pnew', p, w: 4 + (G.S.luck - 1) * 4 }); }
  const out = [];
  while (out.length < n && opts.length) {
    const tot = opts.reduce((s, o) => s + o.w, 0); let r = Math.random() * tot, i = 0;
    for (; i < opts.length; i++) { r -= opts[i].w; if (r <= 0) break; }
    out.push(opts.splice(Math.min(i, opts.length - 1), 1)[0]);
  }
  if (!out.length) { out.push({ kind: 'heal' }, { kind: 'gold' }); }
  return out;
}
function applyChoice(c) {
  switch (c.kind) {
    case 'wnew': addWeapon(c.d.id); break;
    case 'wlvl': c.wp.lvl++; onWeaponChanged(c.wp); break;
    case 'pnew': case 'plvl': G.passives[c.p.id] = (G.passives[c.p.id] || 0) + 1; computeStats(); if (c.p.id === 'bolha' && !G.p.shield) { G.p.shield = true; } refreshPersist(); UI.hudWeapons(); break;
    case 'evo': evolveWeapon(c.wp); break;
    case 'fusion': fuseWeapons(c.f); break;
    case 'heal': healPlayer(G.S.maxhp * 0.4); break;
    case 'gold': G.coins += 25; break;
  }
}
function refreshPersist() { for (const w of G.weapons) if (w.def.type === 'orbit' && w.evolved) onWeaponChanged(w); }
function openChest() {
  G.chestsOpened++; Audio.play('chest');
  const res = [];
  const evo = fusionReady()[0] || evoReady()[0];
  if (evo) { if (evo.a) { fuseWeapons(evo); res.push({ txt: evo.name, icon: evo.icon, col: evo.color, tag: 'FUSÃO' }); } else { evolveWeapon(evo); res.push({ txt: evo.def.evo.name, icon: evo.def.icon, col: evo.def.color, tag: 'EVOLUÇÃO' }); } }
  const n = (evo ? 1 : (Math.random() < 0.15 * G.S.luck ? 5 : Math.random() < 0.4 * G.S.luck ? 3 : 1)) + (xOwn('b_saco') ? 1 : 0);
  for (let i = 0; i < n; i++) {
    const c = buildChoices(1)[0]; if (!c || c.kind === 'evo' || c.kind === 'fusion') continue;
    applyChoice(c); res.push(choiceInfo(c));
  }
  const gold = 10 + (Math.random() * 30 | 0); G.coins += gold; res.push({ txt: `+${gold} moedas`, icon: 'star', col: '#ffd21f', tag: 'OURO' });
  UI.showChest(res);
}
function choiceInfo(c) {
  switch (c.kind) {
    case 'wnew': return { txt: c.d.name, icon: c.d.icon, col: c.d.color, tag: 'NOVO', desc: c.d.desc, lvl: 1 };
    case 'wlvl': return { txt: c.wp.def.name, icon: c.wp.def.icon, col: c.wp.def.color, tag: 'NÍVEL ' + (c.wp.lvl + (STATE === 'levelup' ? 1 : 0)), desc: lvlDesc(c.wp), lvl: c.wp.lvl };
    case 'pnew': case 'plvl': return { txt: c.p.name, icon: c.p.icon, col: c.p.color, tag: c.kind === 'pnew' ? 'NOVO' : 'NÍVEL ' + ((G.passives[c.p.id] || 0) + 1), desc: c.p.desc };
    case 'evo': return { txt: c.wp.def.evo.name, icon: c.wp.def.icon, col: c.wp.def.color, tag: 'EVOLUÇÃO', desc: c.wp.def.evo.desc, gold: true };
    case 'fusion': return { txt: c.f.name, icon: c.f.icon, col: c.f.color, tag: 'FUSÃO LENDÁRIA', desc: c.f.desc, gold: true };
    case 'heal': return { txt: 'Banana Split', icon: 'heart', col: '#ff4f7a', tag: 'CURA', desc: 'Recupera 40% da vida.' };
    case 'gold': return { txt: 'Saco de Moedas', icon: 'star', col: '#ffd21f', tag: 'OURO', desc: '+25 moedas.' };
  }
}
function lvlDesc(w) {
  const k = w.def.lv[w.lvl - 1];
  return { dmg: '+30% de dano.', amount: '+1 projétil.', cd: '-14% de recarga.', area: '+15% de área.', pierce: '+1 perfuração.', dur: '+25% de duração.' }[k] || 'Mais poder.';
}

// ================== INIMIGOS ==================
function spawnEnemy(id, x, y, opts = {}) {
  const def = ENEMY_BY_ID[id]; if (!def) return null;
  const t = G.time * (G.ts || 1), D = G.diff;
  let hpM = D.hp * (1 + t / 130 + (t / 260) ** 2) * (G.infinite ? 1 + (t - 600) / 100 : 1);
  if (def.kind === 'boss' || def.kind === 'secret') hpM = D.hp * Math.max(1, 1 + (G.level - 15) * 0.07);
  if (def.kind === 'mini') hpM = D.hp * (1 + t / 300) * Math.max(1, 1 + (G.level - 10) * 0.04);
  if (G.wid === 3) hpM *= def.kind === 'boss' || def.kind === 'secret' ? 1.7 : 1.6;
  if (G.wid === 4) hpM *= def.kind === 'boss' || def.kind === 'secret' ? 1.9 : 1.8;
  const elite = opts.elite || (def.kind === 'normal' && Math.random() < 0.012 + t / 60000);
  const e = {
    id: uid++, def, x, y, kx: 0, ky: 0, hp: def.hp * hpM * (elite ? 4 : 1), r: def.r * (elite ? 1.35 : 1), spd: def.spd * (G.mods.turbo ? 1.25 : 1) * (0.9 + Math.random() * 0.2),
    dmg: def.dmg * D.dmg * (1 + t / 600) * (G.wid === 3 ? 1.35 : G.wid === 4 ? 1.45 : 1), flash: 0, freezeT: 0, slowT: 0, stunT: 0, burnT: 0, poisonT: 0, tickT: 0, hitT: {}, ph: Math.random() * 6.28, t: Math.random() * 3, state: 0, st: 0,
    elite, boss: def.kind === 'boss' || def.kind === 'secret', mini: def.kind === 'mini', spawnT: def.kind === 'boss' || def.kind === 'secret' ? 1.6 : 0, golden: !!opts.golden, noDrop: !!opts.noDrop,
  };
  e.maxhp = e.hp;
  if (opts.vx !== undefined) { e.fixedV = { x: opts.vx, y: opts.vy }; e.life = opts.life || 8; }
  if (e.boss || e.mini) { e.pat = null; e.patT = 1.5; e.phase = 0; }
  if (!G.seen[id]) { G.seen[id] = true; }
  G.enemies.push(e); G.spawnedTotal++;
  return e;
}
function spawnPos(extra = 0) {
  const a = Math.random() * Math.PI * 2, d = Math.hypot(viewW(), viewH()) / 2 + 50 + extra;
  return [G.p.x + Math.cos(a) * d, G.p.y + Math.sin(a) * d];
}
function worldPool() {
  const all = ENEMIES.filter(e => e.world === G.wid);
  const normals = all.filter(e => e.kind === 'normal'), specials = all.filter(e => e.kind === 'special');
  const t = G.time * (G.ts || 1);
  const kN = Math.min(normals.length, 3 + Math.floor(t / 45)), kS = t < 50 ? 0 : Math.min(specials.length, 1 + Math.floor((t - 50) / 70));
  return { normals: normals.slice(0, kN), specials: specials.slice(0, kS) };
}
function director(dt) {
  const t = G.time, cap = IS_TOUCH ? 230 : 330;
  // mini-chefões
  if (t >= G.nextMini && G.miniIdx < 3 && !G.bossSpawned) {
    const id = G.world.minis[G.miniIdx++]; const [x, y] = spawnPos(); const m = spawnEnemy(id, x, y); G.mini = m;
    UI.banner('MINI-CHEFÃO!', m.def.name, '#ff8a3a'); Audio.play('warn'); G.nextMini += 150 / G.ts;
  }
  // chefão principal
  if (t >= G.bossAt && !G.bossSpawned) {
    G.bossSpawned = true; const [x, y] = [G.p.x, G.p.y - 260];
    const b = spawnEnemy(G.world.boss, x, y); G.boss = b; bossEntry(b);
  }
  // chefão secreto (modo infinito)
  if (G.infinite && !G.secretSpawned && t >= G.secretAt) {
    G.secretSpawned = true; const b = spawnEnemy(G.world.secret, G.p.x, G.p.y - 260); G.boss = b; bossEntry(b, true);
  }
  // relógio adiantado no mapa: a cada 3 minutos, 50% de chance
  if (t >= G.nextClock) {
    G.nextClock = t + 180;
    if (Math.random() < 0.5 && !(G.boss && !G.boss.dead && G.boss.def.kind === 'secret')) {
      G.pickups = G.pickups.filter(q => q.type !== 'clockpick');
      let x = 0, y = 0;
      for (let k = 0; k < 12; k++) { const a = Math.random() * 6.28, d = 450 + Math.random() * 300; x = G.p.x + Math.cos(a) * d; y = G.p.y + Math.sin(a) * d; let ok = !nearTower(x, y, 90); for (const c of nearChunks(x, y, 120)) for (const o of c.obs) if (Math.hypot(o.x - x, o.y - y) < o.r + 60) ok = false; if (ok) break; }
      G.pickups.push({ type: 'clockpick', x, y, v: 1, t: 0 });
      UI.toast('⏱️ Relógio Adiantado apareceu!', 'Siga a seta dourada: pegue para pular 1 minuto.');
    }
  }
  // eventos
  if (!G.sigDone && t >= 240 / G.ts && !G.event && !(G.boss && !G.boss.dead)) { G.sigDone = true; startEvent(SIGNATURE_EVENT[G.wid]); }
  if (t >= G.nextEvent && !G.event && !(G.boss && !G.boss.dead)) startEvent();
  // cerco
  if (t >= G.nextSiege && !G.boss) { G.nextSiege += (150 + Math.random() * 60) / G.ts; siege(); }
  // hordas normais
  const bossOn = G.boss && !G.boss.dead;
  const ts_ = t * G.ts;
  let rate = (1.0 + ts_ / 45 + (ts_ / 160) ** 2) * (G.wid === 1 ? 1 : G.wid === 3 ? 1.15 : G.wid === 4 ? 1.2 : 0.85) * G.diff.spawn * (G.mods.horda ? 1.6 : 1) * G.S.curse * (bossOn ? 0.35 : 1) * (G.infinite ? 1.4 : 1);
  if (G.event?.id === 'nevasca') rate *= 1.3;
  G.spawnAcc += rate * dt;
  const pool = worldPool();
  while (G.spawnAcc >= 1) {
    G.spawnAcc -= 1; if (G.enemies.length >= cap) { G.spawnAcc = 0; break; }
    const useS = pool.specials.length && Math.random() < 0.12;
    const def = useS ? pool.specials[(Math.random() * pool.specials.length) | 0] : pool.normals[(Math.random() * pool.normals.length) | 0];
    const [x, y] = spawnPos();
    if (def.beh === 'swarm') { const n = 4 + (Math.random() * 5 | 0); for (let i = 0; i < n; i++) spawnEnemy(def.id, x + (Math.random() - 0.5) * 70, y + (Math.random() - 0.5) * 70); }
    else spawnEnemy(def.id, x, y);
  }
}
function siege() {
  const pool = worldPool(), def = pool.normals[(Math.random() * pool.normals.length) | 0], n = 26, d = Math.hypot(viewW(), viewH()) / 2 + 30;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; spawnEnemy(def.id, G.p.x + Math.cos(a) * d, G.p.y + Math.sin(a) * d); }
  UI.banner('CERCO!', 'Os monstros te cercaram', '#c06bff');
}
function bossEntry(b, secret) {
  G.shake = 20; Audio.play('roar'); Audio.startMusic(G.world.music, true);
  UI.bossIntro(b.def, secret);
  G.fx.push({ type: 'flash', t: 0.5, T: 0.5, col: secret ? '#ff6bff' : '#ff3a3a' });
}

function updateEnemies(dt) {
  const p = G.p, ev = G.event?.id;
  const spdMul = ev === 'eclipse' ? 1.3 : ev === 'nevasca' ? 0.85 : 1;
  const target = p.invis > 0 ? null : p;
  for (const e of G.enemies) {
    if (e.dead) continue;
    if (e.spawnT > 0) { e.spawnT -= dt; continue; }
    e.flash = Math.max(0, e.flash - dt); e.t += dt;
    // status
    if (e.burnT > 0 || e.poisonT > 0) {
      e.tickT -= dt; if (e.burnT > 0) e.burnT -= dt; if (e.poisonT > 0) e.poisonT -= dt;
      if (e.tickT <= 0) { e.tickT = 0.5; const d = (e.burnT > 0 ? e.burnD : 0) + (e.poisonT > 0 ? e.poisonD : 0); if (d > 0) { damageEnemy(e, d, { silent: true, noKnock: true }); if (e.dead) continue; part(e.x, e.y - e.r, (Math.random() - 0.5) * 30, -60, 0.5, 4, e.burnT > 0 ? '#ff8a1a' : '#7dff4a', 0); } }
    }
    let frozen = e.freezeT > 0 || e.stunT > 0 || G.freezeAll > 0 && !e.boss;
    if (e.freezeT > 0) e.freezeT -= dt; if (e.stunT > 0) e.stunT -= dt; if (e.slowT > 0) e.slowT -= dt;
    // empurrão
    e.x += e.kx * dt * 8; e.y += e.ky * dt * 8; e.kx *= 1 - Math.min(1, dt * 8); e.ky *= 1 - Math.min(1, dt * 8);
    if (frozen) continue;
    const spd = e.spd * spdMul * (e.slowT > 0 ? 0.5 : 1);
    if (e.fixedV) { e.x += e.fixedV.x * dt; e.y += e.fixedV.y * dt; e.life -= dt; if (e.life <= 0) e.dead = true; continueContact(e); continue; }
    const tx = target ? target.x : e.x + Math.cos(e.ph) * 100, ty = target ? target.y : e.y + Math.sin(e.ph) * 100;
    if (!target) e.ph += dt * 0.5;
    let dx = tx - e.x, dy = ty - e.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    if (e.boss || e.mini) { bossAI(e, dt, dx, dy, d, spd); continueContact(e); continue; }
    if (e.golden) { e.x -= dx * spd * 1.1 * dt; e.y -= dy * spd * 1.1 * dt; e.life = (e.life ?? 14) - dt; if (e.life <= 0) e.dead = true; continue; }
    switch (e.def.beh) {
      case 'chase': case 'splitter': e.x += dx * spd * dt; e.y += dy * spd * dt; break;
      case 'swarm': e.x += (dx + Math.sin(e.t * 3 + e.ph) * 0.5) * spd * dt; e.y += (dy + Math.cos(e.t * 3 + e.ph) * 0.5) * spd * dt; break;
      case 'zigzag': { const s = Math.sin(e.t * 5 + e.ph) * 0.9; e.x += (dx - dy * s) * spd * dt; e.y += (dy + dx * s) * spd * dt; break; }
      case 'dasher': {
        if (e.state === 0) { e.x += dx * spd * 0.7 * dt; e.y += dy * spd * 0.7 * dt; e.st -= dt; if (e.st <= 0 && d < 380) { e.state = 1; e.st = 0.55; e.dx = dx; e.dy = dy; } }
        else if (e.state === 1) { e.st -= dt; e.wind = true; if (e.st <= 0) { e.state = 2; e.st = 0.5; e.wind = false; } }
        else { e.x += e.dx * spd * 3.6 * dt; e.y += e.dy * spd * 3.6 * dt; e.st -= dt; if (e.st <= 0) { e.state = 0; e.st = 2 + Math.random() * 2; } }
        break;
      }
      case 'ranged': {
        const want = 250; const m = d > want + 40 ? 1 : d < want - 40 ? -0.8 : 0;
        e.x += (dx * m - dy * 0.3) * spd * dt; e.y += (dy * m + dx * 0.3) * spd * dt;
        e.st -= dt; if (e.st <= 0 && d < 520 && target) { e.st = e.def.shot.cd * (0.8 + Math.random() * 0.4); const n = e.def.shot.burst || 1; for (let i = 0; i < n; i++) later(i * 0.15, () => !e.dead && ebullet(e.x, e.y, Math.atan2(p.y - e.y, p.x - e.x), e.def.shot.spd, e.def.shot.dmg * G.diff.dmg * (1 + G.time * (G.ts || 1) / 600), e.def.shot.col, e.def.shot.r || 7)); }
        break;
      }
      case 'exploder': {
        if (e.state === 0) { e.x += dx * spd * dt; e.y += dy * spd * dt; if (d < e.r + 40) { e.state = 1; e.st = 0.6; } }
        else { e.st -= dt; e.wind = true; if (e.st <= 0) { e.dead = true; G.kills++; explosion(e.x, e.y, 75, 0, '#ff5a1a', { hurtPlayer: e.dmg }); if (e.def.freezeBoom) G.fx.push({ type: 'ring', x: e.x, y: e.y, r: 80, t: 0.3, T: 0.3, col: '#bfe9ff' }); dropXp(e.x, e.y, e.def.xp); } }
        break;
      }
      case 'summoner': {
        const want = 300; const m = d > want + 50 ? 1 : d < want - 50 ? -0.7 : 0.2;
        e.x += dx * m * spd * dt; e.y += dy * m * spd * dt;
        e.st -= dt; if (e.st <= 0 && d < 600) { e.st = 5 + Math.random() * 2; for (let i = 0; i < 3; i++) { const c = spawnEnemy(e.def.summon, e.x + (Math.random() - 0.5) * 60, e.y + (Math.random() - 0.5) * 60, { noDrop: Math.random() < 0.5 }); } G.fx.push({ type: 'ring', x: e.x, y: e.y, r: 50, t: 0.35, T: 0.35, col: e.def.art.eyeCol || '#c06bff' }); }
        break;
      }
    }
    continueContact(e);
  }
}
function continueContact(e) {
  const p = G.p, dx = p.x - e.x, dy = p.y - e.y, rr = e.r + 14;
  if (dx * dx + dy * dy < rr * rr && p.invis <= 0) hurtPlayer(e.dmg);
}
function ebullet(x, y, a, spd, dmg, col, r = 7) { G.ebul.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, dmg, col, r, life: 5 }); }

// ---------- IA de chefões ----------
function bossAI(e, dt, dx, dy, d, spd) {
  const p = G.p, def = e.def;
  const pats = def.phases ? def.phases[e.phase] : def.patterns;
  // troca de fase
  if (def.phases) { const np = e.hp < e.maxhp * 0.33 ? 2 : e.hp < e.maxhp * 0.66 ? 1 : 0; if (np > e.phase) { e.phase = np; e.pat = null; e.patT = 1.2; G.shake = 16; Audio.play('roar'); UI.banner('FASE ' + (np + 1) + '!', def.name + ' ficou furioso!', '#ff3a5a'); G.fx.push({ type: 'ring', x: e.x, y: e.y, r: 200, t: 0.5, T: 0.5, col: '#ff3a5a' }); for (const z of enemiesOnScreen()) if (!z.boss) z.kx += 0; } }
  const rage = 1 + e.phase * 0.2;
  if (!e.pat) {
    // persegue até o próximo ataque
    e.x += dx * spd * 0.8 * rage * dt; e.y += dy * spd * 0.8 * rage * dt;
    e.patT -= dt;
    if (e.patT <= 0) { e.pat = pats[(Math.random() * pats.length) | 0]; e.pst = 0; e.pstep = 0; e.wind = false; }
    return;
  }
  e.pst += dt; const bd = def.dmg * G.diff.dmg * 0.6, col = def.kind === 'secret' ? '#ff6bff' : def.world === 2 ? '#7fe8ff' : def.world === 3 ? '#ff7a1a' : '#b06bff';
  const done = (cool = 1.6) => { e.pat = null; e.patT = cool / rage; e.wind = false; };
  switch (e.pat) {
    case 'charge':
      if (e.pstep === 0) { e.wind = true; e.cdx = dx; e.cdy = dy; e.telegraph = { ang: Math.atan2(dy, dx), len: 420 }; if (e.pst > 0.7 / rage) { e.pstep = 1; e.pst = 0; e.wind = false; e.telegraph = null; Audio.play('roar'); } }
      else { e.x += e.cdx * spd * 5 * dt; e.y += e.cdy * spd * 5 * dt; if (Math.random() < 0.5) part(e.x, e.y + e.r * 0.6, (Math.random() - 0.5) * 80, -40, 0.4, 6, '#d8c8b8', 0); if (e.pst > 0.75) done(); }
      break;
    case 'slam':
      if (e.pstep === 0) { e.jump = Math.sin(Math.min(1, e.pst / 0.6) * Math.PI) * 80; e.x += dx * spd * 1.5 * dt; e.y += dy * spd * 1.5 * dt; if (e.pst > 0.6) { e.jump = 0; e.pstep = 1; G.shake = 14; Audio.play('boom');
        G.zones.push({ type: 'eshock', x: e.x, y: e.y, r: e.r, R: 360, t: 0.9, T: 0.9, dmg: bd * 1.2, col, hit: false });
        for (let i = 0; i < 16; i++) part(e.x, e.y + e.r * 0.5, (Math.random() - 0.5) * 300, -Math.random() * 120, 0.6, 7, '#a08a7a', 1); } }
      else if (e.pst > 0.6) done();
      break;
    case 'radial': {
      const waves = 2 + e.phase;
      if (e.pst > e.pstep * 0.45 && e.pstep < waves) { const n = 14 + e.phase * 4; for (let i = 0; i < n; i++) ebullet(e.x, e.y, i / n * Math.PI * 2 + e.pstep * 0.2, 170 + e.phase * 30, bd, col, 9); e.pstep++; Audio.play('shoot'); }
      if (e.pstep >= waves && e.pst > waves * 0.45 + 0.3) done();
      break; }
    case 'spiral':
      e.x += dx * spd * 0.2 * dt; e.y += dy * spd * 0.2 * dt;
      e.sp = (e.sp || 0) + dt; if (e.sp > 0.07) { e.sp = 0; const arms = 3 + e.phase; for (let i = 0; i < arms; i++) ebullet(e.x, e.y, e.pst * 2.6 + i * Math.PI * 2 / arms, 190, bd * 0.8, col, 8); }
      if (e.pst > 2.6) done(1.2);
      break;
    case 'aimed':
      if (e.pst > e.pstep * 0.5 && e.pstep < 3 + e.phase) { const a = Math.atan2(p.y - e.y, p.x - e.x); for (let i = -2; i <= 2; i++) ebullet(e.x, e.y, a + i * 0.18, 260, bd, col, 9); e.pstep++; Audio.play('shoot'); }
      if (e.pstep >= 3 + e.phase && e.pst > 2) done();
      break;
    case 'summon':
      if (e.pstep === 0) { e.wind = true; if (e.pst > 0.6) { e.pstep = 1; const n = 5 + e.phase * 2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; spawnEnemy(def.summon, e.x + Math.cos(a) * (e.r + 40), e.y + Math.sin(a) * (e.r + 40)); } G.fx.push({ type: 'ring', x: e.x, y: e.y, r: e.r + 60, t: 0.4, T: 0.4, col }); } }
      else if (e.pst > 1) done();
      break;
    case 'rain':
      if (e.pstep === 0) { e.pstep = 1; const n = 7 + e.phase * 3; for (let i = 0; i < n; i++) { const tx = p.x + (Math.random() - 0.5) * 420, ty = p.y + (Math.random() - 0.5) * 420, dl = 0.9 + i * 0.08; G.fx.push({ type: 'warn', x: tx, y: ty, r: 55, t: dl, T: dl, col: '#ff3a3a', enemy: true }); later(dl, () => { explosion(tx, ty, 55, 0, def.world === 2 ? '#bfe9ff' : '#ff6a1a', { hurtPlayer: bd * 1.3, meteor: true }); }); } }
      if (e.pst > 1.8) done();
      break;
  }
}

// ================== EVENTOS ==================
const SIGNATURE_EVENT = { 1: 'cogumelos', 2: 'avalanche', 3: 'erupcao', 4: 'gravidade' };
function startEvent(forced) {
  const list = G.world.events.concat(SIGNATURE_EVENT[G.wid]); const id = forced || list[(Math.random() * list.length) | 0];
  G.nextEvent = G.time + (75 + Math.random() * 45) / (G.ts || 1);
  const names = { estouro: ['ESTOURO DA MANADA!', 'Ratos em disparada!'], nevasca: ['NEVASCA!', 'Visibilidade reduzida e mais monstros'], meteoros: ['CHUVA DE METEOROS!', 'Cuidado com o céu!'], eclipse: ['ECLIPSE!', 'Monstros mais rápidos, experiência em dobro'], horda_dourada: ['HORDA DOURADA!', 'Caçe os monstros dourados!'], bau: ['BAÚ SECRETO!', 'Siga a seta para encontrá-lo'], chuva_moedas: ['CHUVA DE MOEDAS!', 'Pegue todas!'], cogumelos: ['COGUMELOS MÁGICOS!', 'Pegue os cogumelos brilhantes para ganhar poderes!'], avalanche: ['AVALANCHE!', 'Desvie das bolas de neve gigantes!'], erupcao: ['ERUPÇÃO VULCÂNICA!', 'Gêiseres de lava por toda parte!'], gravidade: ['BURACOS NEGROS!', 'Eles puxam tudo! Não caia no centro!'] };
  UI.banner(names[id][0], names[id][1], '#7fe8ff'); Audio.play('warn');
  switch (id) {
    case 'estouro': { const dir = Math.random() < 0.5 ? 1 : -1; const pool = worldPool().normals; const def = pool[(Math.random() * Math.min(3, pool.length)) | 0];
      for (let i = 0; i < 24; i++) spawnEnemy(def.id, G.p.x - dir * (viewW() / 2 + 60 + (i % 3) * 40), G.p.y - 300 + i * 26, { vx: dir * 260, vy: 0, life: 9 }); break; }
    case 'nevasca': case 'eclipse': case 'meteoros': G.event = { id, t: 20 }; break;
    case 'horda_dourada': { const pool = worldPool().normals; for (let i = 0; i < 14; i++) { const [x, y] = spawnPos(-80); const e = spawnEnemy(pool[(Math.random() * pool.length) | 0].id, x, y, { golden: true }); if (e) { e.hp = e.maxhp = e.hp * 2; e.life = 16; } } break; }
    case 'bau': { const a = Math.random() * 6.28, d = 550 + Math.random() * 250; G.pickups.push({ type: 'chest', x: G.p.x + Math.cos(a) * d, y: G.p.y + Math.sin(a) * d, v: 1, secret: true, t: 0 }); break; }
    case 'cogumelos': for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, d = 160 + Math.random() * 200; G.pickups.push({ type: 'shroom', x: G.p.x + Math.cos(a) * d, y: G.p.y + Math.sin(a) * d, v: 1, t: 0 }); } break;
    case 'avalanche': G.event = { id, t: 14 }; break;
    case 'erupcao': G.event = { id, t: 16 }; break;
    case 'gravidade': G.event = { id, t: 15, holes: [0, 1, 2].map(i => { const a = i * 2.1 + Math.random(), d = 260 + Math.random() * 120; return { x: G.p.x + Math.cos(a) * d, y: G.p.y + Math.sin(a) * d, tick: 0 }; }) }; break;
    case 'chuva_moedas': for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, d = 60 + Math.random() * 260; dropPick(G.p.x + Math.cos(a) * d, G.p.y + Math.sin(a) * d, 'coin'); } break;
  }
}
function updateEvent(dt) {
  if (!G.event) return; G.event.t -= dt;
  if (G.event.id === 'meteoros' && Math.random() < dt * 2.5) { const tx = G.p.x + (Math.random() - 0.5) * viewW(), ty = G.p.y + (Math.random() - 0.5) * viewH(); G.fx.push({ type: 'warn', x: tx, y: ty, r: 60, t: 1, T: 1, col: '#ff3a3a', enemy: true }); later(1, () => explosion(tx, ty, 60, 60 * G.S.might, '#ff6a1a', { hurtPlayer: 15 * G.diff.dmg, meteor: true })); }
  if (G.event.id === 'avalanche' && Math.random() < dt * 3.2) {
    const x = G.cam.x + (Math.random() - 0.5) * viewW(), y = G.cam.y - viewH() / 2 - 40;
    G.fx.push({ type: 'warn', x, y: G.cam.y - viewH() / 2 + 40, r: 30, t: 0.6, T: 0.6, col: '#ffffff', enemy: true });
    later(0.6, () => G.ebul.push({ x, y, vx: (Math.random() - 0.5) * 60, vy: 330 + Math.random() * 120, dmg: 16 * G.diff.dmg, col: '#f4fbff', r: 26, life: 6, snow: true }));
  }
  if (G.event.id === 'erupcao' && Math.random() < dt * 3.5) {
    const tx = G.p.x + (Math.random() - 0.5) * viewW() * 0.8, ty = G.p.y + (Math.random() - 0.5) * viewH() * 0.8;
    G.fx.push({ type: 'warn', x: tx, y: ty, r: 70, t: 0.9, T: 0.9, col: '#ff3a3a', enemy: true });
    later(0.9, () => { explosion(tx, ty, 70, 80 * G.S.might, '#ff5a1a', { hurtPlayer: 18 * G.diff.dmg, meteor: true }); G.fx.push({ type: 'pillar', x: tx, y: ty, r: 40, t: 0.5, T: 0.5, col: '#ff8a1a' }); });
  }
  if (G.event.id === 'gravidade') updateHoles(dt);
  if (G.event.t <= 0) G.event = null;
}
function applyShroom() {
  const kinds = [['forca', 'FORÇA DE COGUMELO!', 'Dano em dobro por 15s'], ['turbo', 'TURBO!', '+50% de velocidade por 15s'], ['ima', 'SUPER ÍMÃ!', 'Toda a experiência vem até você'], ['escudo', 'INVENCÍVEL!', '6 segundos sem levar dano']];
  const k = kinds[(Math.random() * kinds.length) | 0];
  if (k[0] === 'forca') G.dmgBuffT = 15; if (k[0] === 'turbo') G.spdBuffT = 15; if (k[0] === 'escudo') G.p.invuln = 6;
  if (k[0] === 'ima') for (const q of G.pickups) if (q.type === 'xp') q.mag = true;
  UI.banner(k[1], k[2], '#ff7ab8'); Audio.play('pick');
}

// ================== PODER SUPREMO ==================
function useSupreme() {
  if (!G || STATE !== 'play' || G.supCharge < 100) return;
  G.supCharge = 0; G.supUses++; save.supremes++; Audio.play('supreme');
  const sup = G.char.supreme, p = G.p, base = 60 * G.S.might * (1 + G.level * 0.06), col = G.char.body;
  UI.banner(sup.name.toUpperCase() + '!', G.char.name, '#ffd21f', true);
  G.fx.push({ type: 'flash', t: 0.35, T: 0.35, col: '#fff' }); G.shake = 12;
  const scr = () => enemiesOnScreen();
  switch (sup.id) {
    case 'rain': case 'arrows': { const n = sup.id === 'rain' ? 45 : 90; for (let i = 0; i < n; i++) later(i * (sup.id === 'rain' ? 0.035 : 0.02), () => { const e = randomEnemyOnScreen(); const x = e ? e.x : G.cam.x + (Math.random() - 0.5) * viewW(), y = e ? e.y : G.cam.y + (Math.random() - 0.5) * viewH(); G.fx.push({ type: 'drop', x, y, t: 0.25, T: 0.25, col: sup.id === 'rain' ? '#ffd83a' : '#8a5a2a' }); later(0.25, () => explosion(x, y, sup.id === 'rain' ? 60 : 35, base * (sup.id === 'rain' ? 1.4 : 0.8), sup.id === 'rain' ? '#ffd83a' : '#ffb21a')); }); break; }
    case 'dash': p.invuln = 4; p.dash = 4; break;
    case 'rebirth': healPlayer(9999); p.invuln = 2; for (let k = 1; k <= 3; k++) later(k * 0.25, () => { const n = 8 + k * 5; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; explosion(p.x + Math.cos(a) * k * 130, p.y + Math.sin(a) * k * 130, 75, base * 1.8, i % 2 ? '#ff5a1a' : '#ffd21f', { fx: { burn: 4 } }); } }); break;
    case 'tentacles': G.zones.push({ type: 'sbeams', t: 6, T: 6, ang: 0, n: 8, len: 330, wid: 28, dmg: base * 0.55, col: '#8a5ad8', tick: 0, tickT: 0.12, follow: true }); break;
    case 'curse': for (const e of scr()) { G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 40, t: 0.5, T: 0.5, col: '#ffd21f' }); if (!e.boss && !e.mini && e.hp < base * 2.5) { e.golden = true; killEnemy(e); dropPick(e.x, e.y, 'coin'); } else damageEnemy(e, base * 3, { silent: true }); } G.fx.push({ type: 'flash', t: 0.5, T: 0.5, col: '#ffe08a' }); break;
    case 'rainbow': { const cs = ['#ff4f7a', '#ffb21a', '#ffe14a', '#7dff4a', '#4fb3ff', '#c06bff']; for (let k = 0; k < 3; k++) later(k * 0.25, () => { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + k * 0.2; mkProj({ vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, r: 14, dmg: base * 0.9, pierce: 2, life: 2, icon: 'star', col: cs[i % 6], vr: 8, glow: true, homing: randomEnemyOnScreen() || null, turn: 6 }); } Audio.play('shoot'); }); break; }
    case 'titanquake': for (let k = 1; k <= 4; k++) later(k * 0.22, () => { G.shake = 18; G.fx.push({ type: 'ring', x: p.x, y: p.y, r: k * 150, t: 0.5, T: 0.5, col: '#c8a03a' }); for (const e of scr()) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < k * 150 && d >= (k - 1) * 150) { damageEnemy(e, base * 3, { silent: true }); if (!e.boss) e.stunT = 1.5; } } Audio.play('boom'); }); break;
    case 'reap': { let n = 0; for (const e of scr()) { G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6, r: 40, t: 0.3, T: 0.3, col: '#d8e0f0' }); if (!e.boss && !e.mini) { killEnemy(e); n++; } else damageEnemy(e, base * 6); } healPlayer(n * 2); break; }
    case 'judgment': p.invuln = 4; for (const e of scr()) { const ex = e.x, ey = e.y; later(Math.random() * 0.6, () => { G.fx.push({ type: 'pillar', x: ex, y: ey, r: 45, t: 0.4, T: 0.4, col: '#fff6b0' }); areaDamage(ex, ey, 70, base * 3.5); }); } break;
    case 'thunder': for (let i = 0; i < 80; i++) later(i * 0.035, () => { const e = randomEnemyOnScreen(); if (!e) return; G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 26, t: 0.25, T: 0.25, col: '#fff15a' }); areaDamage(e.x, e.y, 50, base * 1.4, { col: '#fff15a' }); if (i % 4 === 0) Audio.play('zap'); }); break;
    case 'prism': for (let k = 0; k < 3; k++) later(k * 0.3, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + k * 0.26; mkProj({ vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 14, dmg: base, pierce: 1, life: 1.2, icon: 'gem', col: '#7fe8ff', vr: 10, glow: true, split: 3, gen: 0 }); } Audio.play('zap'); }); break;
    case 'moonfall': G.zones.push({ type: 'sdark', t: 5, T: 5, tick: 0, tickT: 0.35, dmg: base * 0.5 }); for (let i = 0; i < 24; i++) later(0.3 + i * 0.16, () => { const e = randomEnemyOnScreen(); const x = e ? e.x : p.x + (Math.random() - 0.5) * 600, y = e ? e.y : p.y + (Math.random() - 0.5) * 500; G.fx.push({ type: 'warn', x, y, r: 90, t: 0.35, T: 0.35, col: '#c8c8ff' }); later(0.35, () => explosion(x, y, 95, base * 2.2, '#c8c8ff')); }); break;
    case 'bigbang': { p.invuln = 5; healPlayer(9999); G.fx.push({ type: 'flash', t: 1, T: 1, col: '#ffffff' }); G.shake = 30;
      for (let k = 1; k <= 5; k++) later(k * 0.15, () => G.fx.push({ type: 'ring', x: p.x, y: p.y, r: k * 220, t: 0.7, T: 0.7, col: ['#ff6bff', '#7fe8ff', '#ffe14a', '#3affe0', '#ffffff'][k - 1] }));
      for (const e of enemiesOnScreen(200)) { if (e.boss || e.mini) damageEnemy(e, base * 15); else killEnemy(e); }
      for (let i = 0; i < 30; i++) dropPick(p.x + (Math.random() - 0.5) * 500, p.y + (Math.random() - 0.5) * 400, i % 6 ? 'coin' : 'heal'); Audio.play('boom'); break; }
    case 'presents': for (let i = 0; i < 26; i++) later(i * 0.07, () => { const e = randomEnemyOnScreen(); const x = e ? e.x : p.x + (Math.random() - 0.5) * 500, y = e ? e.y : p.y + (Math.random() - 0.5) * 400; G.fx.push({ type: 'gift', x, y, t: 0.45, T: 0.45, col: ['#e8243a', '#3ac85a', '#4fb3ff', '#ffd21f'][i % 4] }); later(0.45, () => { explosion(x, y, 85, base * 1.6, i % 2 ? '#3ac85a' : '#e8243a'); if (i % 7 === 0) dropPick(x, y, 'heal'); else if (i % 3 === 0) dropPick(x, y, 'coin'); }); }); break;
    case 'sleigh': for (let k = 0; k < 3; k++) later(k * 0.55, () => { const y = p.y + (k - 1) * 130, dir = k % 2 ? -1 : 1; G.fx.push({ type: 'sleigh', x: p.x, y, dir, t: 0.9, T: 0.9 }); Audio.play('zap'); for (const e of scr()) if (Math.abs(e.y - y) < 85) { damageEnemy(e, base * 2.4, { silent: true }); if (!e.boss) { e.kx += dir * 140; e.stunT = 0.8; } } }); break;
    case 'toys': for (let k = 0; k < 3; k++) later(k * 0.3, () => { for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + k * 0.17; mkProj({ vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, r: 16, dmg: base * 0.9, pierce: 4, life: 1.3, icon: 'cane', col: '#ff3a4a', vr: 12, glow: true }); } Audio.play('shoot'); }); break;
    case 'blizzard': G.freezeAll = 6; for (const e of scr()) { damageEnemy(e, base * 2, { silent: true }); e.freezeT = 6; } G.fx.push({ type: 'flash', t: 0.8, T: 0.8, col: '#dff4ff' }); G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 600, t: 0.7, T: 0.7, col: '#bfe9ff' }); break;
    case 'decree': G.freezeAll = 3; for (const e of scr()) damageEnemy(e, base * 3, { silent: true }); for (let i = 0; i < 20; i++) dropPick(p.x + (Math.random() - 0.5) * 400, p.y + (Math.random() - 0.5) * 400, 'coin'); break;
    case 'cannon': for (let k = 0; k < 3; k++) later(k * 0.3, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + k * 0.25; mkProj({ vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 18, dmg: base, pierce: 1, life: 1.2, icon: 'plasma', col: '#3a3a4a', explode: 80, vr: 0 }); } Audio.play('boom'); }); break;
    case 'beams': G.zones.push({ type: 'sbeams', t: 5, T: 5, ang: 0, n: 4, len: 650, wid: 22, dmg: base * 0.5, col: '#ff3a5a', tick: 0, tickT: 0.12, follow: true }); break;
    case 'freeze': G.freezeAll = 5; for (const e of scr()) { damageEnemy(e, base * 1.5, { silent: true }); e.freezeT = 5; } G.fx.push({ type: 'flash', t: 0.6, T: 0.6, col: '#bfe9ff' }); break;
    case 'eruption': for (let k = 1; k <= 3; k++) later(k * 0.3, () => { const n = 6 + k * 4; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; explosion(p.x + Math.cos(a) * k * 120, p.y + Math.sin(a) * k * 120, 70, base * 1.5, '#ff5a1a', { fx: { burn: 3 } }); } }); break;
    case 'eclipse': G.zones.push({ type: 'sdark', t: 6, T: 6, tick: 0, tickT: 0.3, dmg: base * 0.6 }); break;
    case 'drain': { let n = 0; for (const e of scr()) { damageEnemy(e, base * 2, { silent: true }); n++; G.fx.push({ type: 'bolt', pts: [[e.x, e.y], [p.x, p.y]], t: 0.3, T: 0.3, col: '#d02a4a', w: 2 }); } healPlayer(G.S.maxhp * Math.min(0.6, n * 0.02)); break; }
    case 'midas': for (const e of scr()) { if (e.boss || e.mini) damageEnemy(e, base * 4); else { e.golden = true; killEnemy(e); dropPick(e.x, e.y, 'coin'); } } G.fx.push({ type: 'flash', t: 0.5, T: 0.5, col: '#ffd21f' }); break;
    case 'comets': for (let i = 0; i < 16; i++) later(i * 0.12, () => { const e = randomEnemyOnScreen(); const x = e ? e.x : p.x + (Math.random() - 0.5) * 500, y = e ? e.y : p.y + (Math.random() - 0.5) * 500; G.fx.push({ type: 'warn', x, y, r: 90, t: 0.4, T: 0.4, col: '#5affd2' }); later(0.4, () => explosion(x, y, 90, base * 2, '#5affd2')); }); break;
    case 'slash': for (let k = 0; k < 3; k++) later(k * 0.25, () => { const a = [0, Math.PI / 4, -Math.PI / 4][k]; G.fx.push({ type: 'bigslash', x: p.x, y: p.y, ang: a, t: 0.35, T: 0.35 }); for (const e of scr()) { const dx = e.x - p.x, dy = e.y - p.y; if (Math.abs(dx * Math.sin(a) - dy * Math.cos(a)) < 120) damageEnemy(e, base * 3); } Audio.play('zap'); }); break;
    case 'water': for (const e of scr()) { const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy) || 1; damageEnemy(e, base, { noKnock: true, silent: true }); if (!e.boss) { e.kx += dx / d * 120; e.ky += dy / d * 120; e.stunT = 1; } } G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 500, t: 0.6, T: 0.6, col: '#4fb3ff' }); break;
    case 'possess': p.invis = 5; p.invuln = 5; G.zones.push({ type: 'sdark', t: 5, T: 5, tick: 0, tickT: 0.4, dmg: base * 0.4, light: true }); break;
    case 'goal': mkProj({ kind: 'bounce', vx: 380, vy: 300, r: 60, dmg: base * 1.5, pierce: 9999, life: 6, icon: 'ball', col: '#ffb3f0', vr: 6, rehit: 0.3, screenBounce: true }); break;
    case 'chain': { let from = p, hit = new Set(); for (let i = 0; i < 30; i++) { const e = nearestEnemy(from.x, from.y, 400, hit); if (!e) break; hit.add(e.id); const ex = e.x, ey = e.y, f = from; later(i * 0.08, () => { G.fx.push({ type: 'bolt', pts: [[f.x, f.y], [ex, ey]], t: 0.2, T: 0.2, col: '#7dff4a', w: 3 }); explosion(ex, ey, 70, base * 1.6, '#7dff4a', { fx: { poison: 3 } }); }); from = { x: ex, y: ey }; } break; }
    case 'breath': G.zones.push({ type: 'cone', ang: Math.atan2(p.aimY, p.aimX), follow: true, t: 3, tick: 0, tickT: 0.1, range: 420, half: 0.5, dmg: base * 0.8, col: '#ff5a1a', fx: { burn: 3 }, big: true }); break;
    case 'storm': for (let i = 0; i < 45; i++) later(i * 0.06, () => { const e = randomEnemyOnScreen(); if (!e) return; G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 30, t: 0.3, T: 0.3, col: '#fff15a' }); areaDamage(e.x, e.y, 45, base * 1.3, { col: '#fff15a' }); Audio.play('zap'); }); break;
    case 'ascend': healPlayer(9999); p.invuln = 5; for (let i = 0; i < 30; i++) later(i * 0.05, () => { const e = randomEnemyOnScreen(); if (!e) return; G.fx.push({ type: 'pillar', x: e.x, y: e.y, r: 45, t: 0.4, T: 0.4, col: '#fff6b0' }); areaDamage(e.x, e.y, 60, base * 3); }); break;
  }
}

// ================== MAPA (chunks) ==================
const CHUNK = 640;
const OBST_TYPES = { 1: ['tree', 'tree', 'bush', 'bigshroom', 'rock'], 2: ['pine', 'pine', 'icepillar', 'icerock', 'icerock'], 3: ['vrock', 'vrock', 'minivolcano', 'obsidian', 'vrock'], 4: ['asteroid', 'asteroid', 'cspire', 'alienplant', 'asteroid'] };
function getChunk(cx, cy) {
  const k = cx * 73856093 ^ cy * 19349663; if (G.chunks.has(k)) return G.chunks.get(k);
  const R = rng((cx * 928371 + cy * 123457 + G.wid * 777) | 0 || 7);
  const ch = { obs: [], deco: [], haz: [] }, w = G.wid;
  const n = 3 + (R() * 4 | 0);
  for (let i = 0; i < n; i++) {
    const x = cx * CHUNK + R() * CHUNK, y = cy * CHUNK + R() * CHUNK;
    if (Math.hypot(x, y) < 220 || nearTower(x, y, 190)) continue;
    const type = OBST_TYPES[w][(R() * 5) | 0], r = (type === 'bush' ? 30 : type === 'tree' ? 50 : type === 'pine' ? 44 : 30 + R() * 20);
    const vk = type + '_' + (R() * 3 | 0);
    if (!SPRITES.ob[vk]) SPRITES.ob[vk] = makeObstacleSprite(w, type, r, (R() * 1e6) | 0);
    ch.obs.push({ x, y, R: r, r: r * (type === 'tree' || type === 'pine' ? 0.4 : 0.62), spr: SPRITES.ob[vk], type, puff: 0 });
  }
  const hz = R();
  if (hz < 0.45) {
    const x = cx * CHUNK + 100 + R() * (CHUNK - 200), y = cy * CHUNK + 100 + R() * (CHUNK - 200);
    if (Math.hypot(x, y) > 300 && !nearTower(x, y, 330)) ch.haz.push({ x, y, rx: 70 + R() * 70, ry: 45 + R() * 40, type: w === 1 ? 'swamp' : w === 2 ? 'ice' : w === 4 ? 'void' : 'lava', ph: R() * 6 });
  }
  for (let i = 0; i < 14; i++) ch.deco.push({ x: cx * CHUNK + R() * CHUNK, y: cy * CHUNK + R() * CHUNK, k: (R() * 4) | 0, s: 0.7 + R() * 0.6 });
  G.chunks.set(k, ch); return ch;
}
function nearChunks(x, y, rad) {
  const out = [], c0x = Math.floor((x - rad) / CHUNK), c1x = Math.floor((x + rad) / CHUNK), c0y = Math.floor((y - rad) / CHUNK), c1y = Math.floor((y + rad) / CHUNK);
  for (let cx = c0x; cx <= c1x; cx++) for (let cy = c0y; cy <= c1y; cy++) out.push(getChunk(cx, cy));
  return out;
}

// ================== PARTÍCULAS / TEXTOS ==================
function part(x, y, vx, vy, life, size, col, grav) { if (G.parts.length > 700) return; G.parts.push({ x, y, vx, vy, life, max: life, size, col, grav }); }
function addText(x, y, txt, col, sc) { if (G.texts.length > 70) G.texts.shift(); G.texts.push({ x, y, txt, col, sc, t: 0.8 }); }

// ================== ATUALIZAÇÃO ==================
function update(dt) {
  if (STATE === 'dying') { G.dieT -= dt; updateParts(dt); G.p.anim += dt; if (G.dieT <= 0) endRun('dead'); return; }
  if (STATE !== 'play') return;
  G.time += dt;
  const p = G.p, S = G.S;
  // ---- movimento do jogador ----
  let ix = 0, iy = 0; const K = input.keys;
  if (K.ArrowLeft || K.KeyA) ix -= 1; if (K.ArrowRight || K.KeyD) ix += 1; if (K.ArrowUp || K.KeyW) iy -= 1; if (K.ArrowDown || K.KeyS) iy += 1;
  if (input.jActive) { ix = input.jx; iy = input.jy; }
  const il = Math.hypot(ix, iy); if (il > 1) { ix /= il; iy /= il; }
  let onHaz = null;
  const chunks = nearChunks(p.x, p.y, Math.max(viewW(), viewH()) * 0.7);
  for (const c of chunks) for (const h of c.haz) { const dx = (p.x - h.x) / h.rx, dy = (p.y - h.y) / h.ry; if (dx * dx + dy * dy < 1) onHaz = h.type; }
  if (G.dmgBuffT > 0) G.dmgBuffT -= dt; if (G.spdBuffT > 0) G.spdBuffT -= dt;
  let spd = S.speed * (G.spdBuffT > 0 ? 1.5 : 1) * (p.dash > 0 ? 1.8 : 1) * (onHaz === 'swamp' ? 0.7 : onHaz === 'void' ? 0.65 : 1) * (G.event?.id === 'nevasca' ? 0.8 : 1);
  const acc = onHaz === 'ice' ? 2.2 : 16;
  p.vx += (ix * spd - p.vx) * Math.min(1, acc * dt); p.vy += (iy * spd - p.vy) * Math.min(1, acc * dt);
  p.x += p.vx * dt; p.y += p.vy * dt;
  p.moving = il > 0.1;
  if (p.moving) { p.aimX = ix; p.aimY = iy; if (Math.abs(ix) > 0.1) p.facing = ix > 0 ? 1 : -1; p.anim += dt * (spd / 150) * 10; p.stillT = 0; }
  else { p.stillT += dt; if (p.stillT >= 20) G.newAch.push('sec_still'); }
  if (onHaz === 'lava' && !S.lavaImmune) { G.lavaT = (G.lavaT || 0) - dt; if (G.lavaT <= 0) { G.lavaT = 0.5; hurtPlayer(6 * G.diff.dmg); } }
  // colisão com obstáculos
  const obsNear = [];
  for (const c of chunks) for (const o of c.obs) if (Math.abs(o.x - p.x) < 700 && Math.abs(o.y - p.y) < 600) obsNear.push(o);
  if (!S.phase) for (const o of obsNear) { const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy), m = o.r + 14; if (d < m && d > 0) { p.x = o.x + dx / d * m; p.y = o.y + dy / d * m; } }
  // timers
  p.iframe = Math.max(0, p.iframe - dt); p.invuln = Math.max(0, p.invuln - dt); p.invis = Math.max(0, p.invis - dt); p.hurtT = Math.max(0, p.hurtT - dt);
  if (G.freezeAll > 0) G.freezeAll -= dt;
  if (p.dash > 0) { p.dash -= dt; G.dashTick = (G.dashTick || 0) - dt; if (G.dashTick <= 0) { G.dashTick = 0.15; areaDamage(p.x, p.y, 130, 40 * S.might * (1 + G.level * 0.06), { col: '#c06bff' }); G.fx.push({ type: 'slash', x: p.x, y: p.y, ang: Math.random() * 6.28, r: 110, t: 0.2, T: 0.2, col: '#2a2a3a' }); } }
  if (S.regen) healPlayer(S.regen * dt);
  updateTowers(dt);
  if (S.shieldCd && !p.shield) { p.shieldT -= dt; if (p.shieldT <= 0) p.shield = true; }
  // ---- armas ----
  for (const w of G.weapons) {
    const list = w.fused || [w];
    for (const s of list) {
      s.t -= dt;
      if (s.t <= 0) { const st = wstats(s); s.t = s.def.type === 'orbit' ? st.cd * 0.6 + st.dur : st.cd; if (!(s.def.type === 'orbit' && s.evolved)) fireWeapon(s); }
    }
  }
  // clones
  for (const c of G.clones) {
    c.t -= dt; c.ang += dt * 1.2; const tx = p.x + Math.cos(c.ang) * 70, ty = p.y + Math.sin(c.ang) * 70; c.x += (tx - c.x) * Math.min(1, dt * 4); c.y += (ty - c.y) * Math.min(1, dt * 4);
    c.cd -= dt; if (c.cd <= 0) { c.cd = c.w.evolved ? 0.35 : 0.55; const e = nearestEnemy(c.x, c.y, 450); if (e) { const a = Math.atan2(e.y - c.y, e.x - c.x); mkProj({ x: c.x, y: c.y, vx: Math.cos(a) * c.st.speed, vy: Math.sin(a) * c.st.speed, r: c.st.area, dmg: c.st.dmg, pierce: c.st.pierce, life: 1.1, icon: 'banana', col: '#ffe680', w: c.w }); } }
  }
  G.clones = G.clones.filter(c => c.t > 0);
  // ---- inimigos ----
  director(dt);
  updateEnemies(dt);
  separateEnemies(obsNear);
  // ---- projéteis ----
  updateProjs(dt);
  updateZones(dt);
  // balas inimigas
  for (const b of G.ebul) {
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    const dx = b.x - p.x, dy = b.y - p.y; if (dx * dx + dy * dy < (b.r + 12) ** 2 && p.invis <= 0) { hurtPlayer(b.dmg); b.life = 0; }
  }
  G.ebul = G.ebul.filter(b => b.life > 0 && Math.abs(b.x - p.x) < 1500 && Math.abs(b.y - p.y) < 1500);
  // ---- pickups ----
  const mag2 = S.magnet * S.magnet;
  for (const q of G.pickups) {
    q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
    if (q.type === 'chest' || q.type === 'clockpick') { if (d2 < 40 * 40) { q.done = true; collect(q); } continue; }
    if (!q.mag && d2 < mag2) q.mag = true;
    if (q.mag) { const d = Math.sqrt(d2) || 1, v = 420 + q.t * 60; q.x += dx / d * v * dt; q.y += dy / d * v * dt; if (d < 18) { q.done = true; collect(q); } }
  }
  // vórtex magnético puxa gemas
  G.pickups = G.pickups.filter(q => !q.done && (q.type === 'chest' || q.type === 'clockpick' || Math.abs(q.x - p.x) < 2200 && Math.abs(q.y - p.y) < 2200));
  // limpeza
  G.enemies = G.enemies.filter(e => !e.dead && (e.boss || e.mini || Math.abs(e.x - p.x) < 1700 && Math.abs(e.y - p.y) < 1700));
  if (G.boss && G.boss.dead) G.boss = null;
  // later
  if (G.later.length) { const now = G.time, run = G.later.filter(l => l.t <= now); G.later = G.later.filter(l => l.t > now); for (const l of run) l.fn(); }
  updateEvent(dt);
  updateParts(dt);
  G.shake = Math.max(0, G.shake - dt * 30); G.hitFlash = Math.max(0, G.hitFlash - dt);
  // câmera
  G.cam.x += (p.x - G.cam.x) * Math.min(1, dt * 10); G.cam.y += (p.y - G.cam.y) * Math.min(1, dt * 10);
  // subida de nível
  if (G.lvQueue > 0 && STATE === 'play') { G.lvQueue--; Audio.play('level'); UI.showLevelUp(); }
  // conquistas em tempo real
  if (G.newAch.length) { for (const a of G.newAch) grantAch(a); G.newAch.length = 0; }
}
function separateEnemies(obs) {
  const cell = 48, grid = new Map(), E = G.enemies;
  for (const e of E) { if (e.dead) continue; const k = ((e.x / cell) | 0) * 100003 + ((e.y / cell) | 0); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(e); }
  G.grid = grid;
  for (const e of E) {
    if (e.dead || e.boss) continue;
    const cx = (e.x / cell) | 0, cy = (e.y / cell) | 0;
    for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
      const a = grid.get((cx + ox) * 100003 + cy + oy); if (!a) continue;
      for (const o of a) {
        if (o === e || o.dead) continue; const dx = e.x - o.x, dy = e.y - o.y, d2 = dx * dx + dy * dy, m = (e.r + o.r) * 0.85;
        if (d2 < m * m && d2 > 0.01) { const d = Math.sqrt(d2), push = (m - d) * 0.35; e.x += dx / d * push; e.y += dy / d * push; }
      }
    }
    for (const o of obs) { const dx = e.x - o.x, dy = e.y - o.y; if (Math.abs(dx) > 80 || Math.abs(dy) > 80) continue; const d = Math.hypot(dx, dy), m = o.r + e.r * 0.8; if (d < m && d > 0) { e.x = o.x + dx / d * m; e.y = o.y + dy / d * m; } }
  }
}
function enemiesAround(x, y, r, fn) {
  const cell = 48, g = G.grid; if (!g) return;
  const x0 = ((x - r - 70) / cell) | 0, x1 = ((x + r + 70) / cell) | 0, y0 = ((y - r - 70) / cell) | 0, y1 = ((y + r + 70) / cell) | 0;
  for (let cx = x0 - 1; cx <= x1; cx++) for (let cy = y0 - 1; cy <= y1; cy++) { const a = g.get(cx * 100003 + cy); if (a) for (const e of a) if (!e.dead) fn(e); }
}
function updateProjs(dt) {
  const p = G.p;
  for (const b of G.projs) {
    if (b.kind === 'lob') {
      b.t += dt; const k = Math.min(1, b.t / b.T); b.x = b.sx + (b.tx - b.sx) * k; b.y = b.sy + (b.ty - b.sy) * k; b.h = Math.sin(k * Math.PI) * 90; b.rot += dt * 10;
      if (k >= 1) { b.life = 0; landLob(b); } continue;
    }
    b.life -= dt; b.rot += b.vr * dt;
    if (b.homing) { const t = b.homing.dead ? (b.homing = nearestEnemy(b.x, b.y, 500)) : b.homing; if (t) { const a = Math.atan2(t.y - b.y, t.x - b.x), sp = Math.hypot(b.vx, b.vy), ca = Math.atan2(b.vy, b.vx); let da = a - ca; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283; const na = ca + Math.max(-b.turn * dt, Math.min(b.turn * dt, da)); b.vx = Math.cos(na) * sp; b.vy = Math.sin(na) * sp; } }
    if (b.kind === 'boom') { b.out -= dt; if (b.out <= 0) { const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1, sp = Math.hypot(b.vx, b.vy); b.vx += (dx / d * sp * 1.1 - b.vx) * Math.min(1, dt * 5); b.vy += (dy / d * sp * 1.1 - b.vy) * Math.min(1, dt * 5); if (d < 24 && b.out < -0.2) b.life = 0; } }
    if (b.kind === 'ghost') { b.ph += dt * 4; const s = Math.sin(b.ph) * 60; b.x += -b.vy / 170 * s * dt; b.y += b.vx / 170 * s * dt; }
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.kind === 'bounce') { const hw = viewW() / 2, hh = viewH() / 2; if (b.x < G.cam.x - hw + b.r && b.vx < 0 || b.x > G.cam.x + hw - b.r && b.vx > 0) b.vx *= -1; if (b.y < G.cam.y - hh + b.r && b.vy < 0 || b.y > G.cam.y + hh - b.r && b.vy > 0) b.vy *= -1; }
    if (b.glow && Math.random() < 0.3) part(b.x, b.y, 0, 0, 0.25, b.r * 0.5, b.col, 0);
    // colisão
    enemiesAround(b.x, b.y, b.r, e => {
      if (b.life <= 0 || e.dead) return; const dx = e.x - b.x, dy = e.y - b.y, rr = e.r + b.r; if (dx * dx + dy * dy > rr * rr) return;
      if (b.rehit) { const last = e.hitT[b.w?.uid ?? 'x'] || -9; if (G.time - last < b.rehit) return; e.hitT[b.w?.uid ?? 'x'] = G.time; }
      else { if (b.hit.has(e.id)) return; b.hit.add(e.id); }
      damageEnemy(e, b.dmg, { col: b.col, w: b.w, fx: b.fx, knock: b.knock, lifesteal: b.lifesteal, crit: b.crit });
      if (b.explode) explosion(b.x, b.y, b.explode, b.dmg * 0.6, b.col, {});
      if (b.boomOnHit) explosion(b.x, b.y, b.boomOnHit, b.dmg * 0.5, b.col, {});
      if (b.split && b.gen < (b.w?.evolved ? 2 : 1)) for (let i = 0; i < b.split; i++) { const a = i / b.split * Math.PI * 2 + Math.random(); const s = mkProj({ x: b.x, y: b.y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, r: b.r * 0.6, dmg: b.dmg * 0.5, pierce: 1, life: 0.5, icon: 'gem', col: b.col, w: b.w, split: b.split, gen: b.gen + 1 }); s.hit.add(e.id); }
      if (b.kind === 'bounce' && !b.screenBounce) { const n = nearestEnemy(b.x, b.y, 400, b.hit); if (n) { const a = Math.atan2(n.y - b.y, n.x - b.x), sp = Math.hypot(b.vx, b.vy); b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; } }
      if (--b.pierce < 0) b.life = 0;
    });
  }
  G.projs = G.projs.filter(b => b.life > 0);
}
function landLob(b) {
  const st = b.st, def = b.def, w = b.w;
  if (def.type === 'lob') { const n = w.evolved ? 3 : 1; for (let i = 0; i < n; i++) later(i * 0.12, () => explosion(b.tx + (i ? (Math.random() - 0.5) * 80 : 0), b.ty + (i ? (Math.random() - 0.5) * 80 : 0), st.area * (w.evolved ? 1.4 : 1), st.dmg, def.color, { w, fx: def.fx })); }
  else if (def.type === 'nuke') { explosion(b.tx, b.ty, st.area, st.dmg, def.color, { w }); G.fx.push({ type: 'flash', t: 0.25, T: 0.25, col: '#eaffb0' }); G.zones.push({ type: 'pool', x: b.tx, y: b.ty, r: st.area * 0.8, t: st.dur, T: st.dur, tick: 0, tickT: 0.5, dmg: st.dmg * 0.12, col: def.color, fx: def.fx, w }); }
  else if (def.type === 'pool') G.zones.push({ type: 'pool', x: b.tx, y: b.ty, r: st.area * (w.evolved ? 1.6 : 1), t: st.dur * (w.evolved ? 1.6 : 1), T: st.dur, tick: 0, tickT: 0.4, dmg: st.dmg, col: def.color, fx: def.fx, w });
  else if (def.type === 'blackhole') G.zones.push({ type: 'hole', x: b.tx, y: b.ty, r: st.area * (w.evolved ? 1.6 : 1), t: st.dur, T: st.dur, tick: 0, tickT: 0.25, dmg: st.dmg, col: def.color, w });
}
function updateZones(dt) {
  const p = G.p;
  for (const z of G.zones) {
    z.t -= dt; if (z.follow) { z.x = p.x; z.y = p.y; }
    switch (z.type) {
      case 'cone': {
        if (z.big) { z.ang = Math.atan2(p.aimY, p.aimX); }
        z.tick -= dt; for (let i = 0; i < 3; i++) { const a = z.ang + (Math.random() - 0.5) * z.half * 2, s = z.range * (2 + Math.random()); part(p.x, p.y, Math.cos(a) * s, Math.sin(a) * s, 0.35, 5 + Math.random() * 6, Math.random() < 0.5 ? z.col : '#ffd21f', 0); }
        if (z.tick <= 0) { z.tick = z.tickT; enemiesAround(p.x, p.y, z.range, e => { const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy); if (d > z.range + e.r) return; let da = Math.atan2(dy, dx) - z.ang; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283; if (Math.abs(da) < z.half) damageEnemy(e, z.dmg, { col: z.col, fx: z.fx, w: z.w, silent: true }); }); }
        break; }
      case 'beam': if (z.tickT < 50) { z.tick -= dt; if (z.tick <= 0) { z.tick = z.tickT; const t = nearestEnemy(p.x, p.y, z.len); if (t) z.ang = Math.atan2(t.y - p.y, t.x - p.x); beamDamage(z); } } break;
      case 'sbeams': z.ang += dt * 1.6; z.tick -= dt; if (z.tick <= 0) { z.tick = z.tickT; for (let i = 0; i < z.n; i++) beamDamage({ ang: z.ang + i * Math.PI * 2 / z.n, len: z.len, wid: z.wid, dmg: z.dmg, col: z.col }); } break;
      case 'orbit': {
        z.ang += z.spd * dt;
        for (let i = 0; i < z.n; i++) {
          const a = z.ang + i * Math.PI * 2 / z.n, ox = p.x + Math.cos(a) * z.R, oy = p.y + Math.sin(a) * z.R;
          enemiesAround(ox, oy, z.r, e => { const dx = e.x - ox, dy = e.y - oy; if (dx * dx + dy * dy > (e.r + z.r) ** 2) return; const k = z.wuid + ':' + i, last = e.hitT[k] || -9; if (G.time - last < z.rehit) return; e.hitT[k] = G.time; damageEnemy(e, z.dmg, { col: z.col, w: z.w, knock: 60 }); });
        }
        break; }
      case 'tornado': {
        if (z.chase) { const t = nearestEnemy(z.x, z.y, 500); if (t) { const a = Math.atan2(t.y - z.y, t.x - z.x); z.vx += Math.cos(a) * 200 * dt; z.vy += Math.sin(a) * 200 * dt; const sp = Math.hypot(z.vx, z.vy), m = 160; if (sp > m) { z.vx *= m / sp; z.vy *= m / sp; } } }
        else { const a = Math.atan2(z.vy, z.vx) + (Math.random() - 0.5) * dt * 4, sp = Math.hypot(z.vx, z.vy); z.vx = Math.cos(a) * sp; z.vy = Math.sin(a) * sp; }
        z.x += z.vx * dt; z.y += z.vy * dt; z.ph += dt * 12;
        enemiesAround(z.x, z.y, z.r, e => { const dx = z.x - e.x, dy = z.y - e.y, d = Math.hypot(dx, dy); if (d > z.r + e.r) return; if (!e.boss) { e.x += dx * dt * 3; e.y += dy * dt * 3; } const last = z.hitT[e.id] || -9; if (G.time - last < z.rehit) return; z.hitT[e.id] = G.time; damageEnemy(e, z.dmg, { col: z.col, w: z.w, noKnock: true }); });
        break; }
      case 'ring': case 'eshock': {
        const k = 1 - z.t / z.T; z.cur = z.r + (z.R - z.r) * k;
        if (z.type === 'ring' && z.R) enemiesAround(z.x, z.y, z.cur, e => { if (z.hit.has(e.id)) return; const d = Math.hypot(e.x - z.x, e.y - z.y); if (d < z.cur + e.r) { z.hit.add(e.id); damageEnemy(e, z.dmg, { col: z.col, w: z.w, fx: z.fx, knock: z.knock }); } });
        if (z.type === 'eshock' && !z.hit) { const d = Math.hypot(p.x - z.x, p.y - z.y); if (Math.abs(d - z.cur) < 22) { z.hit = true; hurtPlayer(z.dmg); } }
        break; }
      case 'pool': case 'hole': {
        z.tick -= dt;
        if (z.type === 'hole') enemiesAround(z.x, z.y, z.r, e => { if (e.boss) return; const dx = z.x - e.x, dy = z.y - e.y, d = Math.hypot(dx, dy); if (d < z.r + e.r && d > 4) { e.x += dx / d * 140 * dt; e.y += dy / d * 140 * dt; } });
        if (z.tick <= 0) { z.tick = z.tickT; areaDamage(z.x, z.y, z.r, z.dmg, { col: z.col, w: z.w, fx: z.fx, noKnock: true, silent: true }); }
        break; }
      case 'etrap': {
        enemiesAround(z.x, z.y, z.r, e => { if (z.t <= 0 || e.dead || e.spawnT > 0) return; if (Math.hypot(e.x - z.x, e.y - z.y) < z.r + e.r * 0.7) { z.t = 0; if (z.w.def.mine) { explosion(z.x, z.y, z.w.def.mine * G.S.area * (z.w.evolved ? 1.5 : 1), z.dmg * (z.w.evolved ? 2 : 1), z.col, { w: z.w, fx: z.w.def.fx }); return; } shockEnemy(e, z.dmg * (z.w.evolved ? 2 : 1), z.w); if (z.w.evolved) { let k = 0; enemiesAround(e.x, e.y, 150, o => { if (o !== e && !o.dead && k < 4) { k++; G.fx.push({ type: 'bolt', pts: [[e.x, e.y], [o.x, o.y]], t: 0.25, T: 0.25, col: '#7fe8ff', w: 3 }); shockEnemy(o, z.dmg * 2, z.w); } }); } } });
        break; }
      case 'sdark': z.tick -= dt; if (z.tick <= 0) { z.tick = z.tickT; for (const e of enemiesOnScreen()) damageEnemy(e, z.dmg, { silent: true, noKnock: true }); } break;
    }
  }
  G.zones = G.zones.filter(z => z.t > 0);
  for (const f of G.fx) f.t -= dt; G.fx = G.fx.filter(f => f.t > 0);
}
function updateParts(dt) {
  for (const q of G.parts) { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 1 - dt * 3; q.vy *= 1 - dt * 3; if (q.grav) q.vy += 400 * dt; }
  G.parts = G.parts.filter(q => q.life > 0);
  for (const t of G.texts) { t.t -= dt; t.y -= 40 * dt; } G.texts = G.texts.filter(t => t.t > 0);
}

// ================== FIM DE PARTIDA / CONQUISTAS ==================
function grantAch(id) {
  if (save.ach[id]) return; const a = ACHIEVEMENTS.find(a => a.id === id); if (!a) return;
  save.ach[id] = true; save.coins += a.reward; save.totalCoins += a.reward; writeSave();
  UI.toast('Conquista: ' + a.name, a.reward ? '+' + a.reward + ' moedas' : a.desc);
  checkCharUnlocks();
}
function checkGlobalAch() {
  const s = save;
  if (s.runs >= 1) grantAch('first_run');
  if (s.kills >= 100) grantAch('kill_100'); if (s.kills >= 1000) grantAch('kill_1000'); if (s.kills >= 5000) grantAch('kill_5000'); if (s.kills >= 20000) grantAch('kill_20000');
  if (s.minis >= 1) grantAch('mini_1'); if (s.minis >= 15) grantAch('mini_15');
  if (s.totalCoins >= 1000) grantAch('coins_1000'); if (s.totalCoins >= 10000) grantAch('coins_10000');
  const nc = Object.keys(s.chars).length; if (nc >= 5) grantAch('chars_5'); if (nc >= 10) grantAch('chars_10'); if (nc >= 20) grantAch('chars_20');
  if (WEAPONS.every(w => w.xmas || s.weapons[w.id])) grantAch('weapons_all');
  if (s.deaths >= 10) grantAch('die_10'); if (s.supremes >= 25) grantAch('supreme_25');
  checkCharUnlocks();
}
// Bônus ao desbloquear uma banana: um lançamento novo; se todos já estiverem liberados, uma melhoria permanente; senão, moedas
function grantUnlockBonus() {
  const lockedW = WEAPONS.filter(w => !save.weapons[w.id] && !w.xmas).sort((a, b) => a.cost - b.cost);
  if (lockedW.length) { const pick = lockedW[Math.floor(Math.random() * Math.min(3, lockedW.length))]; save.weapons[pick.id] = true; return { kind: 'weapon', text: 'Lançamento grátis: ' + pick.name, icon: pick.icon, col: pick.color }; }
  const ups = META_UPGRADES.filter(u => metaLvl(u.id) < u.max);
  if (ups.length) { const u = ups[Math.floor(Math.random() * ups.length)]; save.upgrades[u.id] = metaLvl(u.id) + 1; return { kind: 'upgrade', text: 'Melhoria grátis: ' + u.name + ' (nível ' + save.upgrades[u.id] + ')', icon: 'star', col: '#7dff4a' }; }
  save.coins += 500; save.totalCoins += 500; return { kind: 'coins', text: '+500 moedas', icon: 'star', col: '#ffd21f' };
}
function unlockChar(c) {
  save.chars[c.id] = true; save.weapons[c.weapon] = true;
  const bonus = grantUnlockBonus(); writeSave();
  UI.unlockReveal && UI.unlockReveal(c, bonus);
}
function checkCharUnlocks() {
  for (const c of CHARACTERS) if (!save.chars[c.id] && c.unlock.ach && save.ach[c.unlock.ach]) unlockChar(c);
  writeSave();
}
function endRun(reason) {
  if (!G || G.result) return;
  const won = reason === 'win' || reason === 'secret' || G.bossDead;
  const coinMult = G.diff.coins + Object.keys(G.mods).filter(k => G.mods[k]).reduce((s, k) => s + MODIFIERS.find(m => m.id === k).coins, 0);
  const earned = Math.round(G.coins * G.S.greed * coinMult + (won ? 100 * G.wid * G.diff.coins : 0) + G.kills * 0.05);
  save.coins += earned; save.totalCoins += earned; save.kills += G.kills; save.runs++;
  if (reason === 'dead') save.deaths++;
  save.best.time = Math.max(save.best.time, G.time); save.best.level = Math.max(save.best.level, G.level);
  // conquistas da partida
  if (G.time >= 300) grantAch('survive_5'); if (G.time >= 600) grantAch('survive_10');
  if (G.level >= 20) grantAch('level_20'); if (G.level >= 40) grantAch('level_40');
  if (G.chestsOpened >= 5) grantAch('sec_chests'); if (G.coins >= 500) grantAch('sec_rich');
  for (const a of G.newAch) grantAch(a);
  // missões diárias
  ensureDaily();
  const add = { kills: G.kills, coins: G.coins, minis: G.minisKilled, supremes: G.supUses, chests: G.chestsOpened, evolves: G.evolvesRun };
  for (const m of save.daily.missions) {
    const tpl = DAILY_TEMPLATES.find(t => t.id === m.tpl);
    if (tpl.best) m.prog = Math.max(m.prog, tpl.stat === 'bestTime' ? Math.floor(G.time / 60) : G.level);
    else m.prog += add[tpl.stat] || 0;
  }
  checkGlobalAch();
  writeSave();
  const modsOn = Object.keys(G.mods).filter(k => G.mods[k]).length;
  const score = Math.round((G.kills + G.time * 3 + G.level * 25 + (G.bossDead ? 3000 * G.wid : 0) + (G.secretDead ? 8000 : 0)) * [1, 1.5, 2.2][G.diff.id] * (1 + modsOn * 0.1));
  const entry = { score, char: G.char.id, world: G.wid, diff: G.diff.id, time: Math.floor(G.time), kills: G.kills, level: G.level, won, at: Date.now() };
  save.ranking = (save.ranking || []).concat(entry).sort((a, b) => b.score - a.score).slice(0, 20);
  const pos = save.ranking.indexOf(entry) + 1;
  const newBest = pos === 1;
  writeSave();
  if (typeof Rank !== 'undefined') Rank.submit(entry);
  G.result = { reason, won, earned, time: G.time, kills: G.kills, level: G.level, coinsRaw: G.coins, dmg: G.stats.dmg, score, pos, newBest, entry };
  STATE = 'over'; Audio.stopMusic(); if (won) Audio.play('win');
  UI.showResult(G.result);
}
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function ensureDaily() {
  const k = todayKey(); if (save.daily && save.daily.date === k) return;
  const R = rng(k.split('-').reduce((s, x) => s * 37 + +x, 7)); const pool = DAILY_TEMPLATES.slice(); const missions = [];
  for (let i = 0; i < 3; i++) { const t = pool.splice((R() * pool.length) | 0, 1)[0]; missions.push({ tpl: t.id, tier: i, prog: 0, claimed: false }); }
  save.daily = { date: k, missions }; writeSave();
}
function continueInfinite() {
  G.infinite = true; G.secretAt = G.time + 150 / (G.ts || 1); STATE = 'play'; Audio.startMusic(G.world.music);
  UI.banner('MODO INFINITO', 'Um chefão secreto se aproxima...', '#ff6bff');
}
