// ================== RARIDADE DIVINA: A BANANA DIVINA ==================
// A banana central do jogo. Só a admin tem, ou quem achar o CÓDIGO SECRETO
// (1,5% de chance por partida em Mapas, Temporada 2, Festivo de Natal e Arena 3x3).
'use strict';
RARITY.divina = { name: 'Divina', color: '#ff7a1a' };
if (typeof RAR_ORDER !== 'undefined' && !RAR_ORDER.includes('divina')) RAR_ORDER.push('divina');
const DIV_ID = 'div_banana';
const DIV_CHANCE = 0.015;
(function () {
  const c = { id: DIV_ID, name: 'Banana Divina', rarity: 'divina', body: '#ffa21f', acc: 'div_divina', face: 'cool',
    desc: 'A banana central do jogo, a mais poderosa de todas. Quebra a barreira de todos os poderes.',
    stats: { might: 1.2, hp: 250, armor: 10, regen: 6, speed: 0.35, cooldown: 0.35, luck: 1, amount: 2, area: 0.5, magnet: 1.5, growth: 0.8, crit: 0.35, projSpeed: 0.4, greed: 1 },
    weapon: 'espingarda',
    special: { name: 'Quebra-Barreiras', desc: 'Ignora os limites: dano, vida, armadura, velocidade e recarga acima de todas as outras bananas. Esquiva, rouba vida, congela e anda sobre lava.', fx: { dodge: 0.25, lifesteal: 0.04, freezeChance: 0.15, phase: true, lavaImmune: true } },
    supreme: { id: 'sup_' + DIV_ID, name: 'Julgamento Divino', desc: 'Fica invencível, raios divinos giram pela tela, tudo explode 3 vezes e você cura metade da vida.' },
    unlock: { secret: true, text: 'Só existe um jeito: achar o CÓDIGO SECRETO. Ele se esconde nas partidas (Mapas, Temporada 2, Festivo de Natal e Arena 3x3) e aparece muito raramente no meio da tela. Se ele aparecer, clique rápido!' },
    attr: { forca: 500, vida: 600, moedas: 500 } };
  CHARACTERS.push(c); CH_BY_ID[DIV_ID] = c;
  NY_SUP[DIV_ID] = [['invuln', 5], ['beams', 6, '#ff7a1a', 8, 720], ['nuke', 3, 3], ['heal', 0.5], ['shield']];
  NY_BY[c.supreme.id] = DIV_ID;
  // evoluções
  TK_EL.divino = { adj: 'Divina', col: '#ff7a1a' };
  const ev = ['divino', 'explosao', 'lanca', 'chuva']; TK_CHARS[DIV_ID] = ev;
  EVOS[DIV_ID] = { token: true, el: 'divino', pows: ev.slice(1), col: '#ff7a1a', bodies: [c.body, c.body, c.body], stages: ev.slice(1).map((p, i) => ({ name: `Divina · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} Divina`, desc: TK_POW[p].d })) };
  BIOS[DIV_ID] = { de: 'O Centro de Tudo', txt: 'Antes do pomar, antes das estrelas e antes da primeira banana, ela já existia. Todas as bananas do jogo nasceram de uma faísca dela. Ela quase nunca aparece: só deixa códigos secretos escondidos para quem tem olhos atentos.', amiga: 'classica', rival: 'm_galactica', adora: 'Proteger todas as bananas e o som da espingarda.' };
  // arena: espingarda = golpe de perto, muito forte
  if (typeof AR_W_MELEE !== 'undefined') AR_W_MELEE.push('espingarda');
  const oKit = arKit;
  arKit = function (id) { const k = oKit(id); if (id === DIV_ID) Object.assign(k, { sup: 'mega', hp: 5200, dmg: 980 }); return k; };
})();

// ================== ESPINGARDA DIVINA (5 níveis) ==================
const ESP = {
  pel: [6, 7, 8, 10, 12], range: [240, 330, 440, 580, 0], mult: [1, 1.4, 1.9, 2.6, 3.6], pierce: [1, 1, 2, 3, 999], fan: [0.5, 0.55, 0.62, 0.7, 0.8],
  desc: ['', 'Mais alcance e mais força (+1 chumbo).', 'Alcance maior, mais força e atravessa 2 monstros.', 'Alcance enorme, muita força e atravessa 3 monstros.', 'FASE SUPREMA: atira pela tela toda, atravessa todos os monstros e envenena!'],
};
(function () {
  const def = { id: 'espingarda', name: 'Espingarda Divina', type: 'spread', color: '#ff7a1a', icon: 'shotgun', dmg: 16, cd: 1.0, speed: 680, range: 240, amount: 6, area: 9, pierce: 1, cost: 0, maxLv: 5, only: true, rarity: 'lendaria',
    lv: ['cd', 'cd', 'cd', 'cd'], desc: 'A arma da Banana Divina. Uma espingarda com 5 níveis: cada nível atira mais longe e mais forte. No nível 5 (fase suprema) atira pela tela toda, atravessa todos e envenena.',
    evo: { with: '__divina', name: 'Espingarda Suprema', desc: 'Ela já nasce suprema no nível 5.' } };
  W_BY_ID.espingarda = def;
  const oFire = fireWeapon;
  fireWeapon = function (w) {
    if (w.def.id !== 'espingarda') return oFire.apply(this, arguments);
    const L = Math.max(0, Math.min(4, w.lvl - 1)), p = G.p, { a } = aimDir(), st = wstats(w);
    const full = Math.hypot(viewW(), viewH()) * 0.62, range = L === 4 ? full : ESP.range[L] * G.S.range;
    const dmg = w.def.dmg * ESP.mult[L] * G.S.might, n = ESP.pel[L] + Math.min(4, G.S.amount), fan = ESP.fan[L], sp = w.def.speed * G.S.projSpeed;
    const sup = L === 4, col = sup ? '#7dff4a' : '#ff7a1a', fx = sup ? { poison: 4 } : {};
    const shot = ang => mkProj({ vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: (sup ? 12 : 9) * Math.sqrt(G.S.area), dmg, pierce: ESP.pierce[L], life: range / sp, icon: 'plasma', col, vr: 0, glow: sup, w, fx, knock: 50 });
    for (let i = 0; i < n; i++) shot(a - fan / 2 + fan * i / (n - 1) + (Math.random() - 0.5) * 0.05);
    if (sup) { for (let i = 0; i < 16; i++) shot(a + Math.PI / 16 + i * Math.PI * 2 / 16); G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 120, t: 0.3, T: 0.3, col: '#7dff4a' }); }
    G.fx.push({ type: 'ring', x: p.x + Math.cos(a) * 30, y: p.y + Math.sin(a) * 30, r: 30, t: 0.15, T: 0.15, col: '#ffd21f' });
    G.shake = Math.max(G.shake || 0, sup ? 4 : 2); Audio.play('boom');
  };
  const oDesc = lvlDesc;
  lvlDesc = function (w) { if (w.def.id === 'espingarda') return ESP.desc[Math.min(4, w.lvl)] || 'Mais poder.'; return oDesc.apply(this, arguments); };
  // a Divina quebra as barreiras: recarga abaixo do limite e ainda mais força
  const oCS = computeStats;
  computeStats = function () { const r = oCS.apply(this, arguments); if (G && G.char && G.char.rarity === 'divina' && G.S) { G.S.cd *= 0.7; G.S.might *= 1.25; G.S.speed *= 1.1; } return r; };
  // ícone da espingarda
  const oIcon = drawIcon;
  drawIcon = function (ctx, key, col, S) {
    if (key !== 'shotgun') return oIcon.apply(this, arguments);
    const lw = Math.max(1.5, S * 0.06); ctx.save(); ctx.translate(S / 2, S / 2); ctx.rotate(-0.55);
    rrect(ctx, -S * 0.08, -S * 0.07, S * 0.5, S * 0.1, S * 0.03); fs(ctx, '#3a3a4a', lw); rrect(ctx, -S * 0.08, S * 0.02, S * 0.46, S * 0.06, S * 0.02); fs(ctx, '#5a5a6a', lw * 0.8);
    ctx.beginPath(); ctx.moveTo(-S * 0.08, -S * 0.07); ctx.lineTo(-S * 0.42, -S * 0.02); ctx.lineTo(-S * 0.42, S * 0.14); ctx.lineTo(-S * 0.08, S * 0.08); ctx.closePath(); fs(ctx, col, lw);
    rrect(ctx, -S * 0.02, S * 0.06, S * 0.08, S * 0.12, S * 0.02); fs(ctx, '#e8102a', lw * 0.7);
    star(ctx, S * 0.3, -S * 0.22, S * 0.1, S * 0.04, 5); fs(ctx, '#ffd21f', lw * 0.6);
    ctx.restore();
  };
})();

// ================== ARTE DA DIVINA ==================
(function () {
  const ln = (ctx, w, col, pts) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const back = (ctx, H, lw) => {
    const g = ctx.createRadialGradient(0, 0, 0.15 * H, 0, 0, 0.8 * H); g.addColorStop(0, 'rgba(255,200,80,.7)'); g.addColorStop(0.6, 'rgba(255,90,20,.35)'); g.addColorStop(1, 'rgba(255,40,40,0)');
    ctx.fillStyle = g; circ(ctx, 0, 0, 0.8 * H); ctx.fill();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0.4 * H, -0.03 * H); ctx.lineTo(0.74 * H, 0); ctx.lineTo(0.4 * H, 0.03 * H); ctx.closePath(); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.55)' : 'rgba(255,60,40,.5)'; ctx.fill(); ctx.restore(); }
    // capa vermelha
    ctx.beginPath(); ctx.moveTo(-0.22 * H, -0.2 * H); ctx.quadraticCurveTo(-0.56 * H, 0.3 * H, -0.46 * H, 0.64 * H); ctx.lineTo(0.4 * H, 0.64 * H); ctx.quadraticCurveTo(0.5 * H, 0.22 * H, 0.2 * H, -0.22 * H); ctx.closePath(); fs(ctx, '#d8102a', lw);
    ctx.beginPath(); ctx.moveTo(-0.46 * H, 0.64 * H); ctx.lineTo(0.4 * H, 0.64 * H); ctx.lineTo(0.38 * H, 0.56 * H); ctx.lineTo(-0.44 * H, 0.56 * H); ctx.closePath(); fs(ctx, '#1a1024', 0);
    // asas brancas
    for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(d * 0.26 * H, -0.12 * H); ctx.rotate(d * (0.5 + k * 0.35)); ell(ctx, d * 0.24 * H, 0, 0.26 * H - k * 0.04 * H, 0.08 * H); fs(ctx, k === 2 ? '#ffd8a0' : '#fff', lw * 0.7); ctx.restore(); }
    // auréola
    ctx.save(); ctx.translate(0.02 * H, -0.74 * H); ell(ctx, 0, 0, 0.22 * H, 0.06 * H); ctx.lineWidth = lw * 2.2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 1.2; ctx.strokeStyle = '#ffd21f'; ctx.stroke(); ctx.restore();
  };
  const front = (ctx, H, lw) => {
    // coroa preta e vermelha com joia laranja
    ctx.beginPath(); ctx.moveTo(-0.2 * H, -0.42 * H); ctx.lineTo(-0.22 * H, -0.6 * H); ctx.lineTo(-0.1 * H, -0.5 * H); ctx.lineTo(0.02 * H, -0.66 * H); ctx.lineTo(0.14 * H, -0.5 * H); ctx.lineTo(0.26 * H, -0.6 * H); ctx.lineTo(0.24 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#1a1024', lw * 0.8);
    rrect(ctx, -0.21 * H, -0.46 * H, 0.46 * H, 0.06 * H, 0.02 * H); fs(ctx, '#e8102a', lw * 0.6);
    for (const [x, y] of [[-0.22, -0.6], [0.02, -0.66], [0.26, -0.6]]) { circ(ctx, x * H, y * H, 0.03 * H); fs(ctx, '#fff', lw * 0.4); }
    ctx.beginPath(); ctx.moveTo(0.02 * H, -0.58 * H); ctx.lineTo(0.07 * H, -0.52 * H); ctx.lineTo(0.02 * H, -0.46 * H); ctx.lineTo(-0.03 * H, -0.52 * H); ctx.closePath(); fs(ctx, '#ff7a1a', lw * 0.5);
    // espingarda divina
    ctx.save(); ctx.translate(0.3 * H, 0.2 * H); ctx.rotate(-0.35);
    rrect(ctx, -0.02 * H, -0.05 * H, 0.46 * H, 0.07 * H, 0.02 * H); fs(ctx, '#3a3a4a', lw * 0.7); rrect(ctx, -0.02 * H, 0.015 * H, 0.42 * H, 0.045 * H, 0.015 * H); fs(ctx, '#5a5a6a', lw * 0.6);
    ctx.beginPath(); ctx.moveTo(0, -0.05 * H); ctx.lineTo(-0.22 * H, 0.0); ctx.lineTo(-0.22 * H, 0.1 * H); ctx.lineTo(0, 0.06 * H); ctx.closePath(); fs(ctx, '#ff7a1a', lw * 0.7);
    rrect(ctx, 0.04 * H, 0.05 * H, 0.05 * H, 0.08 * H, 0.015 * H); fs(ctx, '#e8102a', lw * 0.5);
    star(ctx, 0.46 * H, -0.02 * H, 0.06 * H, 0.025 * H, 5); fs(ctx, '#ffd21f', lw * 0.4);
    ctx.restore();
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (acc === 'div_divina') return back(ctx, H, lw); return oBack.apply(this, arguments); };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) { if (acc === 'div_divina') return front(ctx, H, lw); return oFront.apply(this, arguments); };
})();

// ================== CÓDIGO SECRETO ==================
const Div = {
  force: false, cur: null,
  list() { return CHARACTERS.filter(c => c.rarity === 'divina'); },
  owned() { return this.list().every(c => save.chars[c.id]); },
  // sorteia no começo de cada partida
  roll(mode) {
    this.hide(); this.cur = null;
    if (this.owned()) return;
    if (!(this.force || Math.random() < DIV_CHANCE)) return;
    const code = Array.from({ length: 8 }, () => NET_ABC[Math.random() * NET_ABC.length | 0]).join('');
    this.cur = { mode, at: this.force ? 1 : 15 + Math.random() * 45, show: 7, code, on: false };
  },
  active(mode) { return STATE === { mapas: 'play', s2: 's2', fest: 'fest', arena: 'arena' }[mode]; },
  tick(dt) {
    const c = this.cur; if (!c) return;
    if (!this.active(c.mode)) { if (c.on) this.hide(); if (STATE === 'menu') this.cur = null; return; }
    if (!c.on) { c.at -= dt; if (c.at <= 0) this.show(); return; }
    c.show -= dt; if (c.show <= 0) { this.hide(); this.cur = null; }
  },
  show() {
    const c = this.cur, b = $('divcode'); c.on = true;
    b.innerHTML = `<small>✨ CÓDIGO SECRETO ✨</small><b>${c.code.slice(0, 4)}-${c.code.slice(4)}</b><small>clique rápido!</small>`;
    b.style.left = (18 + Math.random() * 54) + '%'; b.style.top = (22 + Math.random() * 46) + '%';
    b.classList.add('on'); Audio.play('evolve');
  },
  hide() { const b = $('divcode'); if (b) b.classList.remove('on'); if (this.cur) this.cur.on = false; },
  claim() {
    const c = this.cur; if (!c || !c.on) return;
    this.hide(); this.cur = null;
    const left = this.list().filter(x => !save.chars[x.id]); if (!left.length) return;
    const got = left[Math.random() * left.length | 0];
    save.divCode = c.code; unlockChar(got);
    UI.toast('✨ CÓDIGO SECRETO!', got.id === DIV_ID ? 'Você achou a Banana Divina, a banana central do jogo!' : `Você achou a ${got.name}!`);
  },
};
(function () {
  const b = document.createElement('button'); b.id = 'divcode'; b.type = 'button'; b.setAttribute('aria-label', 'Código secreto');
  document.body.appendChild(b);
  b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); Div.claim(); });
  b.addEventListener('click', e => { e.stopPropagation(); Div.claim(); });
  let last = performance.now();
  setInterval(() => { const now = performance.now(), dt = Math.min(0.5, (now - last) / 1000); last = now; try { Div.tick(dt); } catch (e) { } }, 100);
  // ganchos nos modos
  const oRun = startRun;
  startRun = function () { const r = oRun.apply(this, arguments); Div.roll('mapas'); return r; };
  const oS2 = S2.start; S2.start = function () { const r = oS2.apply(this, arguments); Div.roll('s2'); return r; };
  const oFe = Fest.start; Fest.start = function () { const r = oFe.apply(this, arguments); if (STATE === 'fest') Div.roll('fest'); return r; };
  const oAr = Arena.start; Arena.start = function () { const r = oAr.apply(this, arguments); Div.roll('arena'); return r; };
  // detalhe da Divina bloqueada
  const oDet = UI.charDetail;
  UI.charDetail = function (id) {
    const r = oDet.apply(this, arguments);
    if (CH_BY_ID[id] && CH_BY_ID[id].rarity === 'divina' && !save.chars[id]) { const box = [...document.querySelectorAll('#chardetail .box')].find(x => x.textContent.startsWith('Como desbloquear')); if (box) box.outerHTML = `<div class="box divbox"><b>🔒 Como desbloquear:</b><br>${esc(CH_BY_ID[id].unlock.text)}<br><small>Chance de aparecer: 1,5% por partida.</small></div>`; }
    return r;
  };
})();
