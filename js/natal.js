// BANANA SURVIVORS — FESTIVO DE NATAL: batalha de cartas em tempo real, cofre contra cofre
// + 2 bananas natalinas novas (Quebra-Nozes e Estrela de Natal), ganhas no modo festivo
'use strict';

// ================== 2 BANANAS NATALINAS NOVAS ==================
(function () {
  const novas = [
    { id: 'xmas_quebranozes', name: 'Banana Quebra-Nozes', rarity: 'epica', body: '#ffd83a', acc: 'nutcracker', face: 'angry', xmas: true,
      desc: 'Soldadinho de madeira da noite de Natal. Marcha firme e quebra qualquer casca com o seu sabre.',
      stats: { armor: 2, might: 0.12, hp: 20 }, weapon: 'espada',
      special: { name: 'Marcha Firme', desc: '+2 de armadura, +12% de dano e +20 de vida.', fx: {} },
      supreme: { id: 'nutmarch', name: 'Marcha dos Soldadinhos', desc: 'Cinco golpes de sabre varrem a tela inteira e você fica invencível por 2 segundos.' },
      unlock: { fest: 1, text: 'Vença a fase 1 do 🎄 Festivo de Natal (aba Jogar).' }, attr: { forca: 112, vida: 120, moedas: 100 } },
    { id: 'xmas_estrela', name: 'Banana Estrela de Natal', rarity: 'lendaria', body: '#ffe14a', acc: 'xstar', face: 'happy', xmas: true,
      desc: 'A estrela que fica no topo da árvore. Brilha tanto que cura os amigos e cega os monstros.',
      stats: { luck: 0.2, regen: 0.6, hp: 35, greed: 0.15 }, weapon: 'xm_estrela',
      special: { name: 'Brilho da Noite Feliz', desc: '+20% de sorte, +35 de vida, regenera vida e +15% de moedas.', fx: {} },
      supreme: { id: 'starshine', name: 'Luz da Estrela-Guia', desc: 'Um clarão dourado fere a tela toda 3 vezes, congela os monstros e cura 40% da vida.' },
      unlock: { fest: 3, text: 'Vença a fase 3 do 🎄 Festivo de Natal (aba Jogar).' }, attr: { forca: 110, vida: 135, moedas: 115 } },
  ];
  for (const c of novas) { CHARACTERS.push(c); CH_BY_ID[c.id] = c; }

  // ----- desenho dos acessórios -----
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) {
    if (acc === 'xstar') {
      const g = ctx.createRadialGradient(0, -0.62 * H, 0, 0, -0.62 * H, 0.55 * H);
      g.addColorStop(0, 'rgba(255,230,90,0.85)'); g.addColorStop(1, 'rgba(255,230,90,0)');
      ctx.fillStyle = g; ctx.fillRect(-0.6 * H, -1.2 * H, 1.2 * H, 1.2 * H);
      return;
    }
    return oBack(ctx, H, acc, lw);
  };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) {
    if (acc === 'nutcracker') {
      // bigode
      for (const d of [-1, 1]) { ell(ctx, d * 0.09 * H, 0.06 * H, 0.1 * H, 0.04 * H, d * 0.35); fs(ctx, '#2a1a12', lw * 0.6); }
      // chapéu alto de soldadinho
      rrect(ctx, -0.25 * H, -0.76 * H, 0.5 * H, 0.42 * H, 0.06 * H); fs(ctx, '#1a1a2a', lw);
      rrect(ctx, -0.25 * H, -0.5 * H, 0.5 * H, 0.12 * H, 0.03 * H); fs(ctx, '#e8243a', lw * 0.8);
      ctx.fillStyle = '#ffd21f'; for (const y of [-0.7, -0.6]) { ctx.fillRect(-0.24 * H, y * H, 0.48 * H, 0.035 * H); }
      star(ctx, 0, -0.53 * H, 0.06 * H, 0.032 * H, 5); fs(ctx, '#ffd21f', lw * 0.5);
      // pluma
      ell(ctx, 0.06 * H, -0.8 * H, 0.06 * H, 0.1 * H, 0.3); fs(ctx, '#ffffff', lw * 0.7);
      // ombreiras
      for (const d of [-1, 1]) { ell(ctx, d * 0.33 * H, 0.12 * H, 0.09 * H, 0.05 * H, 0); fs(ctx, '#ffd21f', lw * 0.6); }
      // faixa
      ctx.lineWidth = lw * 1.6; ctx.strokeStyle = '#e8243a'; ctx.beginPath(); ctx.moveTo(-0.3 * H, 0.15 * H); ctx.lineTo(0.28 * H, 0.42 * H); ctx.stroke();
      return;
    }
    if (acc === 'xstar') {
      // estrela no topo
      star(ctx, 0, -0.56 * H, 0.22 * H, 0.1 * H, 5); fs(ctx, '#ffd21f', lw);
      star(ctx, 0, -0.56 * H, 0.12 * H, 0.055 * H, 5); fs(ctx, '#fff6b0', 0);
      // varinha de luz: pisca-pisca em diagonal
      ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#2a8a3a'; ctx.beginPath(); ctx.moveTo(-0.34 * H, 0.08 * H); ctx.quadraticCurveTo(0, 0.32 * H, 0.32 * H, 0.18 * H); ctx.stroke();
      const cs = ['#ff3a4a', '#4fb3ff', '#7dff4a', '#ff9af0', '#ffd21f'];
      for (let i = 0; i < 5; i++) { const t = (i + 0.5) / 5, x = (1 - t) * (1 - t) * -0.34 + 2 * (1 - t) * t * 0 + t * t * 0.32, y = (1 - t) * (1 - t) * 0.08 + 2 * (1 - t) * t * 0.32 + t * t * 0.18; circ(ctx, x * H, (y + 0.03) * H, 0.035 * H); fs(ctx, cs[i], lw * 0.4); }
      return;
    }
    return oFront(ctx, H, acc, lw, body);
  };

  // ----- poderes supremos novos -----
  const oSup = useSupreme;
  useSupreme = function () {
    if (!G || STATE !== 'play' || G.supCharge < 100) return oSup();
    const sup = G.char.supreme; if (sup.id !== 'nutmarch' && sup.id !== 'starshine') return oSup();
    G.supCharge = 0; G.supUses++; save.supremes++; Audio.play('supreme');
    const p = G.p, base = 60 * G.S.might * (1 + G.level * 0.06);
    UI.banner(sup.name.toUpperCase() + '!', G.char.name, '#ffd21f', true);
    G.fx.push({ type: 'flash', t: 0.35, T: 0.35, col: '#fff' }); G.shake = 12;
    if (sup.id === 'nutmarch') {
      p.invuln = 2;
      for (let k = 0; k < 5; k++) later(k * 0.22, () => { for (const e of enemiesOnScreen()) { G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6, r: 40, t: 0.3, T: 0.3, col: '#ff3a4a' }); damageEnemy(e, base * 1.1); } Audio.play('hit'); });
    } else {
      healPlayer(G.S.maxhp * 0.4); G.freezeAll = 3;
      for (let k = 0; k < 3; k++) later(k * 0.3, () => { G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 520, t: 0.6, T: 0.6, col: '#ffe14a' }); for (const e of enemiesOnScreen()) damageEnemy(e, base * 1.6); Audio.play('zap'); });
    }
  };
})();

// ================== MODO FESTIVO DE NATAL ==================
const FW = 360, FH = 600, FEST_TIME = 180, FEST_DEAL = 10, FEST_VAULT = 3400;
// 20 cartas: 10 que atacam o cofre do rival e 10 que defendem o seu cofre
const FEST_CARDS = [
  // ---- ATAQUE (andam até o cofre do rival) ----
  { id: 'ninja', role: 'atk', hp: 260, dmg: 42, rate: 0.55, range: 26, spd: 105, desc: 'Rapidíssima, corta tudo no caminho.' },
  { id: 'pirata', role: 'atk', hp: 340, dmg: 40, rate: 1.1, range: 140, spd: 70, shot: '#3a3a3a', desc: 'Atira balas de canhão de longe.' },
  { id: 'samurai', role: 'atk', hp: 560, dmg: 90, rate: 1.2, range: 28, spd: 60, desc: 'Lenta, mas cada golpe é enorme.' },
  { id: 'vulcanica', role: 'atk', hp: 320, dmg: 55, rate: 1.4, range: 120, spd: 66, shot: '#ff6a1a', splash: 55, desc: 'Bolas de lava que queimam vários de uma vez.' },
  { id: 'robo', role: 'atk', hp: 1350, dmg: 95, rate: 1.5, range: 30, spd: 42, tgt: 'vault', desc: 'Tanque gigante: ignora todo mundo e vai direto no cofre.' },
  { id: 'dragao', role: 'atk', hp: 680, dmg: 55, rate: 1.1, range: 105, spd: 58, shot: '#ff3a1a', splash: 50, desc: 'Sopra fogo em área. Forte e caro de derrubar.' },
  { id: 'futebolista', role: 'atk', hp: 300, dmg: 70, rate: 1.5, range: 190, spd: 72, shot: '#ffffff', desc: 'Chuta a bola do outro lado do campo.' },
  { id: 'xmas_rena', role: 'atk', hp: 480, dmg: 150, rate: 1.3, range: 28, spd: 125, tgt: 'vault', desc: 'Dispara até o cofre e dá chifradas fortíssimas.' },
  { id: 'xmas_duende', role: 'atk', hp: 120, dmg: 24, rate: 0.6, range: 24, spd: 100, count: 3, desc: 'Vem um trio de duendes de uma vez!' },
  { id: 'xmas_quebranozes', role: 'atk', hp: 720, dmg: 72, rate: 1.0, range: 28, spd: 70, armor: 0.3, desc: 'NOVA! Soldadinho blindado: leva 30% menos dano.' },
  // ---- DEFESA (ficam paradas onde você soltar e protegem o cofre) ----
  { id: 'classica', role: 'def', hp: 460, dmg: 42, rate: 0.8, range: 26, spd: 80, desc: 'Guarda corajosa que segura quem chegar perto.' },
  { id: 'rei', role: 'def', hp: 620, dmg: 26, rate: 1.0, range: 26, spd: 60, heal: 26, desc: 'Cura as bananas amigas que estão perto dele.' },
  { id: 'congelada', role: 'def', hp: 420, dmg: 20, rate: 0.9, range: 160, spd: 60, shot: '#bfe9ff', slow: 2, desc: 'Congela os inimigos, que ficam lentos.' },
  { id: 'arqueira', role: 'def', hp: 320, dmg: 46, rate: 0.9, range: 230, spd: 60, shot: '#8a5a2a', desc: 'Flechas de longuíssimo alcance.' },
  { id: 'bombeira', role: 'def', hp: 520, dmg: 30, rate: 1.0, range: 150, spd: 60, shot: '#4fb3ff', splash: 45, knock: 30, desc: 'Jato de água que empurra os inimigos para trás.' },
  { id: 'xmas_boneco', role: 'def', hp: 1900, dmg: 30, rate: 1.0, range: 26, spd: 30, taunt: 1, desc: 'Muralha de neve: todo mundo ataca ele primeiro.' },
  { id: 'eletrica', role: 'def', hp: 380, dmg: 36, rate: 1.0, range: 170, spd: 60, shot: '#fff15a', chain: 3, desc: 'Raio que pula em 3 inimigos.' },
  { id: 'cientista', role: 'def', hp: 380, dmg: 42, rate: 1.5, range: 180, spd: 50, shot: '#7dff4a', splash: 55, desc: 'Poções explosivas em área.' },
  { id: 'xmas_noel', role: 'def', hp: 950, dmg: 70, rate: 1.8, range: 200, spd: 40, shot: '#e8243a', splash: 70, desc: 'Joga presentes explosivos e aguenta muito.' },
  { id: 'xmas_estrela', role: 'def', hp: 520, dmg: 58, rate: 1.0, range: 240, spd: 40, shot: '#ffe14a', vaultHeal: 7, desc: 'NOVA! Raio de luz de longe e conserta o seu cofre.' },
];
const FEST_STAGES = [
  { name: 'Vila do Papai Noel', foe: 'Duendes Travessos', think: [4, 6.5], skip: 0.35, vault: 2800, reward: 300, unlock: 'xmas_quebranozes', bg: ['#eef7ff', '#d3e8fb'] },
  { name: 'Fábrica de Brinquedos', foe: 'Brinquedos Rebeldes', think: [2.6, 4.2], skip: 0.12, vault: 3400, reward: 500, bg: ['#fff1f1', '#f6d8de'] },
  { name: 'Polo Norte', foe: 'Bonecos de Gelo', think: [1.6, 2.6], skip: 0, vault: 4000, reward: 800, unlock: 'xmas_estrela', bg: ['#e6fbff', '#bfe6f4'] },
];

const Fest = {
  F: null, stage: 0, drag: null, sel: -1,
  sv() { return save.fest || (save.fest = { won: [0, 0, 0], wins: 0, plays: 0 }); },
  card(id) { return FEST_CARDS.find(c => c.id === id); },
  nm(id) { return CH_BY_ID[id].name.replace('Banana ', ''); },
  open(i) { return i === 0 || save.admin || this.sv().won[i - 1]; },

  // ---------------- MENU ----------------
  renderMenu() {
    const sv = this.sv();
    $('s-fest').classList.remove('battle');
    $('fsmenu').style.display = ''; $('fsbattle').style.display = 'none';
    const stages = FEST_STAGES.map((s, i) => {
      const op = this.open(i), won = sv.won[i], u = s.unlock && CH_BY_ID[s.unlock];
      return `<button class="fsstage ${op ? '' : 'lock'}" data-fsst="${i}" ${op ? '' : 'disabled'}>
        <div class="fsn">Fase ${i + 1}${won ? ' ✅' : ''}</div><b>${esc(s.name)}</b><small>Rival: ${esc(s.foe)}</small>
        <div class="fsrw">🪙 ${s.reward}${u ? ` · <img src="${charPortrait(u.id)}" alt="">${save.chars[u.id] ? '✅' : '🎁'}` : ''}</div>
        ${op ? '' : '<div class="fslk">🔒 Vença a fase anterior</div>'}</button>`;
    }).join('');
    const row = role => FEST_CARDS.filter(c => c.role === role).map(c => `<div class="fsdk" title="${esc(c.desc)}"><img src="${charPortrait(c.id)}" alt=""><b>${esc(this.nm(c.id))}</b><small>${esc(c.desc)}</small></div>`).join('');
    $('fsmenu').innerHTML = `
      <div class="panel fshow"><h3>🎄 Batalha dos Cofres de Natal</h3>
        <p>Cada lado tem um <b>cofre de presentes</b>. A cada <b>10 segundos</b> chegam <b>3 bananas</b> diferentes na sua mão.
        <b>Arraste</b> a banana para o seu lado do campo: as de <span class="fsatk">⚔️ ATAQUE</span> marcham até o cofre do rival, as de <span class="fsdef">🛡️ DEFESA</span> ficam paradas protegendo o seu cofre.</p>
        <p class="muted">Quem destruir o cofre do outro ganha! Se acabarem os 3 minutos, ganha quem tiver mais cofre sobrando.</p></div>
      <div class="fsstages">${stages}</div>
      <div class="panel"><h3 style="margin:0 0 8px">⚔️ Bananas de Ataque <small class="muted">(10)</small></h3><div class="fsdeck">${row('atk')}</div></div>
      <div class="panel"><h3 style="margin:0 0 8px">🛡️ Bananas de Defesa <small class="muted">(10)</small></h3><div class="fsdeck">${row('def')}</div></div>
      <p class="muted" style="text-align:center">Vitórias no festivo: <b>${sv.wins}</b></p>`;
  },

  // ---------------- BATALHA ----------------
  start(i) {
    if (!this.open(i)) return;
    const st = FEST_STAGES[i]; this.stage = i;
    this.F = {
      t: 0, st, units: [], projs: [], fx: [], snow: [], over: false, aiT: 2.5, dealT: 0, shake: 0,
      vaults: [{ vault: 1, side: 0, x: FW / 2, y: FH - 64, hp: FEST_VAULT, max: FEST_VAULT, cd: 0, hit: 0 }, { vault: 1, side: 1, x: FW / 2, y: 58, hp: st.vault, max: st.vault, cd: 0, hit: 0 }],
      hand: [[], []], used: [[], []], prev: [[], []],
    };
    for (let k = 0; k < 70; k++) this.F.snow.push({ x: Math.random() * FW, y: Math.random() * FH, r: 1 + Math.random() * 2.2, v: 18 + Math.random() * 30, w: Math.random() * 6 });
    this.deal(); this.sel = -1;
    this.sv().plays++; writeSave();
    $('s-fest').classList.add('battle');
    $('fsmenu').style.display = 'none'; $('fsbattle').style.display = 'flex';
    $('fsfoe').textContent = st.foe;
    STATE = 'fest'; this.lastNow = performance.now(); $('corner').style.display = 'none';
    Audio.startMusic({ tempo: 138, scale: [0, 2, 4, 5, 7, 9, 11], root: 64, wave: 'triangle' });
    this.renderHand(); this.resize();
    UI.banner('FELIZ NATAL!', 'Destrua o cofre de presentes do rival!', '#ff3a4a', true);
  },
  deal() {
    const F = this.F;
    for (const s of [0, 1]) {
      const pool = FEST_CARDS.map((c, i) => i).filter(i => !F.prev[s].includes(i));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
      F.hand[s] = pool.slice(0, 3); F.used[s] = [false, false, false]; F.prev[s] = F.hand[s].slice();
    }
    F.dealT = FEST_DEAL; this.sel = -1;
    if (STATE === 'fest') { this.renderHand(); Audio.play('pick'); }
  },
  renderHand() {
    const F = this.F; if (!F) return;
    $('fscards').innerHTML = F.hand[0].map((ci, i) => {
      const c = FEST_CARDS[ci], u = F.used[0][i];
      return `<div class="fscard ${c.role} ${u ? 'used' : ''} ${this.sel === i ? 'sel' : ''}" data-fsc="${i}">
        <span class="fsr">${c.role === 'atk' ? '⚔️ ATAQUE' : '🛡️ DEFESA'}</span>
        <img src="${charPortrait(c.id)}" alt="" draggable="false"><b>${esc(this.nm(c.id))}${c.count ? ' ×' + c.count : ''}</b>${u ? '<i>✔</i>' : ''}</div>`;
    }).join('');
  },
  zoneOk(side, y) { return side === 0 ? y >= FH * 0.52 && y <= FH - 20 : y >= 20 && y <= FH * 0.48; },
  deploy(side, hi, x, y) {
    const F = this.F; if (!F || F.over || F.used[side][hi]) return false;
    x = Math.max(18, Math.min(FW - 18, x)); y = Math.max(20, Math.min(FH - 20, y));
    if (!this.zoneOk(side, y)) return false;
    const c = FEST_CARDS[F.hand[side][hi]]; F.used[side][hi] = true;
    const n = c.count || 1;
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, ox = n > 1 ? Math.cos(a) * 16 : 0, oy = n > 1 ? Math.sin(a) * 16 : 0;
      F.units.push({ c, side, x: x + ox, y: y + oy, post: { x: x + ox, y: y + oy }, hp: c.hp, max: c.hp, cd: 0.4, life: c.role === 'def' ? 45 : 1e9, slowT: 0, face: 1, hitT: 0, ph: Math.random() * 6, mini: n > 1 });
    }
    F.fx.push({ k: 'ring', x, y, r: 34, t: 0.4, T: 0.4, col: side ? '#ff3a5a' : '#4fb3ff' });
    for (let i = 0; i < 10; i++) F.fx.push({ k: 'spark', x, y, vx: (Math.random() - 0.5) * 160, vy: (Math.random() - 0.5) * 160, t: 0.5, T: 0.5, col: '#ffffff' });
    if (side === 0) { Audio.play('click'); this.renderHand(); }
    return true;
  },
  foes(side) { return this.F.units.filter(u => u.side !== side && u.hp > 0); },
  hurt(t, dmg, side) {
    const F = this.F;
    if (t.vault) { t.hp -= dmg; t.hit = 0.15; if (t.side === 0) F.shake = 4; }
    else { dmg *= 1 - (t.c.armor || 0); t.hp -= dmg; t.hitT = 0.12; }
    F.fx.push({ k: 'num', x: t.x + (Math.random() - 0.5) * 12, y: t.y - (t.vault ? 40 : 30), txt: Math.round(dmg), t: 0.6, T: 0.6, col: side === 0 ? '#ffd21f' : '#ff4f6a' });
  },
  splash(x, y, r, dmg, side, o) {
    const F = this.F;
    for (const e of this.foes(side)) if (Math.hypot(e.x - x, e.y - y) < r + 10) {
      this.hurt(e, dmg, side);
      if (o.slow) e.slowT = o.slow;
      if (o.knock && e.c.role === 'atk') { const d = Math.hypot(e.x - x, e.y - y) || 1; e.x += (e.x - x) / d * o.knock; e.y += (e.y - y) / d * o.knock; }
    }
    const v = F.vaults[1 - side]; if (Math.hypot(v.x - x, v.y - y) < r + 34) this.hurt(v, dmg, side);
    F.fx.push({ k: 'ring', x, y, r, t: 0.35, T: 0.35, col: o.col || '#ffb020' });
  },
  attack(u, tgt) {
    const F = this.F, c = u.c;
    u.face = tgt.x < u.x ? -1 : 1; u.atkT = 0.2;
    if (!c.shot) {
      this.hurt(tgt, c.dmg, u.side);
      F.fx.push({ k: 'slash', x: tgt.x, y: tgt.y - 10, a: Math.random() * 6, t: 0.22, T: 0.22, col: u.side ? '#ff6a7a' : '#ffffff' });
      Audio.play('hit');
    } else {
      F.projs.push({ x: u.x, y: u.y - 14, tgt, tx: tgt.x, ty: tgt.y, side: u.side, dmg: c.dmg, col: c.shot, splash: c.splash || 0, slow: c.slow || 0, chain: c.chain || 0, knock: c.knock || 0, spd: 330, beam: c.id === 'xmas_estrela' || c.id === 'eletrica' });
      Audio.play('shoot');
    }
  },
  impact(p) {
    const F = this.F, t = p.tgt;
    if (p.splash) { this.splash(p.tx, p.ty, p.splash, p.dmg, p.side, { slow: p.slow, knock: p.knock, col: p.col }); return; }
    if (!t || t.hp <= 0) return;
    this.hurt(t, p.dmg, p.side);
    if (!t.vault) { if (p.slow) t.slowT = p.slow; }
    if (p.chain) {
      let from = t; const hit = new Set([t]);
      for (let k = 1; k < p.chain; k++) {
        let best = null, bd = 95;
        for (const e of this.foes(p.side)) if (!hit.has(e)) { const d = Math.hypot(e.x - from.x, e.y - from.y); if (d < bd) { bd = d; best = e; } }
        if (!best) break; hit.add(best);
        F.fx.push({ k: 'bolt', x: from.x, y: from.y - 10, x2: best.x, y2: best.y - 10, t: 0.2, T: 0.2 });
        this.hurt(best, p.dmg * 0.7, p.side); from = best;
      }
    }
    for (let i = 0; i < 5; i++) F.fx.push({ k: 'spark', x: p.tx, y: p.ty, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 120, t: 0.3, T: 0.3, col: p.col });
  },
  ai(side, dt) {
    const F = this.F; F.aiT -= dt; if (F.aiT > 0) return;
    const st = F.st, [a, b] = st.think; F.aiT = a + Math.random() * (b - a);
    if (Math.random() < st.skip) return;
    const free = [0, 1, 2].filter(i => !F.used[side][i]); if (!free.length) return;
    const role = i => FEST_CARDS[F.hand[side][i]].role;
    const mine = y => side === 1 ? y < FH * 0.5 + 30 : y > FH * 0.5 - 30;
    const threats = this.foes(side).filter(e => mine(e.y)).sort((p, q) => side === 1 ? p.y - q.y : q.y - p.y);
    const defs = free.filter(i => role(i) === 'def'), atks = free.filter(i => role(i) === 'atk');
    const by = side === 1 ? 1 : -1, base = side === 1 ? 0 : FH;
    if (threats.length && defs.length) {
      const t = threats[0]; this.deploy(side, defs[Math.random() * defs.length | 0], t.x + (Math.random() - 0.5) * 30, base + by * Math.max(90, Math.min(240, Math.abs(base - t.y) - 50)));
    } else if (atks.length) {
      this.deploy(side, atks[Math.random() * atks.length | 0], 50 + Math.random() * (FW - 100), base + by * (150 + Math.random() * 110));
    } else if (defs.length) {
      this.deploy(side, defs[Math.random() * defs.length | 0], 90 + Math.random() * (FW - 180), base + by * (110 + Math.random() * 80));
    }
  },
  update(dt) {
    const F = this.F; if (!F || F.over) return;
    F.t += dt; F.dealT -= dt; if (F.dealT <= 0) this.deal();
    this.ai(1, dt);
    if (this.autoplay) { F.aiT2 = (F.aiT2 || 2) - dt; if (F.aiT2 <= 0) { const keep = F.aiT; F.aiT = 0; const sk = F.st.skip; F.st.skip = 0; this.ai(0, 0); F.st.skip = sk; F.aiT2 = F.aiT; F.aiT = keep; } }
    // cofres atiram bolas de neve
    for (const v of F.vaults) {
      v.cd -= dt; v.hit = Math.max(0, v.hit - dt);
      if (v.cd <= 0) {
        let best = null, bd = 175; for (const e of this.foes(v.side)) { const d = Math.hypot(e.x - v.x, e.y - v.y); if (d < bd) { bd = d; best = e; } }
        if (best) { v.cd = 0.9; F.projs.push({ x: v.x, y: v.y - 20, tgt: best, tx: best.x, ty: best.y, side: v.side, dmg: 34, col: '#ffffff', spd: 360, snow: 1 }); }
      }
    }
    // bananas
    for (const u of F.units) {
      if (u.hp <= 0) continue;
      const c = u.c; u.cd -= dt; u.hitT = Math.max(0, u.hitT - dt); u.atkT = Math.max(0, (u.atkT || 0) - dt); u.slowT = Math.max(0, u.slowT - dt);
      if (c.role === 'def') { u.life -= dt; if (u.life <= 0) { u.hp = 0; continue; } }
      if (c.heal) for (const o of F.units) if (o.side === u.side && o !== u && o.hp > 0 && Math.hypot(o.x - u.x, o.y - u.y) < 110) o.hp = Math.min(o.max, o.hp + c.heal * dt);
      if (c.vaultHeal) { const v = F.vaults[u.side]; v.hp = Math.min(v.max, v.hp + c.vaultHeal * dt); }
      const spd = c.spd * (u.slowT > 0 ? 0.5 : 1), enemyV = F.vaults[1 - u.side];
      let tgt = null, td = 1e9;
      if (c.tgt !== 'vault') {
        const aggro = c.role === 'def' ? 150 : 140;
        for (const e of this.foes(u.side)) {
          let d = Math.hypot(e.x - u.x, e.y - u.y); if (e.c.taunt && d < 160) d -= 70;
          if (c.role === 'def' && Math.hypot(e.x - u.post.x, e.y - u.post.y) > aggro + c.range) continue;
          if (d < td && d < aggro + c.range) { td = d; tgt = e; }
        }
      }
      if (!tgt && (c.role === 'atk' || Math.hypot(enemyV.x - u.x, enemyV.y - u.y) < c.range + 34)) { tgt = enemyV; }
      if (tgt) {
        const d = Math.hypot(tgt.x - u.x, tgt.y - u.y) - (tgt.vault ? 34 : 12);
        if (d <= c.range) { if (u.cd <= 0) { u.cd = c.rate; this.attack(u, tgt); } }
        else { const k = Math.min(1, spd * dt / Math.max(1, d)); u.x += (tgt.x - u.x) * k; u.y += (tgt.y - u.y) * k; u.face = tgt.x < u.x ? -1 : 1; u.moving = true; continue; }
        u.moving = false;
      } else {
        const d = Math.hypot(u.post.x - u.x, u.post.y - u.y);
        if (d > 4) { const k = Math.min(1, spd * dt / d); u.x += (u.post.x - u.x) * k; u.y += (u.post.y - u.y) * k; u.moving = true; } else u.moving = false;
      }
    }
    // empurra as bananas para não ficarem uma em cima da outra
    const us = F.units;
    for (let i = 0; i < us.length; i++) for (let j = i + 1; j < us.length; j++) {
      const a = us[i], b = us[j]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, R = (a.mini || b.mini) ? 18 : 24;
      if (d < R) { const p = (R - d) / 2; a.x -= dx / d * p; a.y -= dy / d * p; b.x += dx / d * p; b.y += dy / d * p; }
    }
    for (const u of us) { u.x = Math.max(12, Math.min(FW - 12, u.x)); u.y = Math.max(14, Math.min(FH - 14, u.y)); }
    // mortes
    for (const u of us) if (u.hp <= 0 && !u.dead) {
      u.dead = true;
      for (let i = 0; i < 12; i++) F.fx.push({ k: 'spark', x: u.x, y: u.y - 10, vx: (Math.random() - 0.5) * 180, vy: (Math.random() - 0.5) * 180 - 40, t: 0.6, T: 0.6, col: i % 2 ? '#ffffff' : (u.side ? '#ff3a5a' : '#4fb3ff') });
    }
    F.units = us.filter(u => !u.dead);
    // projéteis
    for (const p of F.projs) {
      if (p.tgt && p.tgt.hp > 0) { p.tx = p.tgt.x; p.ty = p.tgt.y - (p.tgt.vault ? 0 : 8); }
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), s = p.spd * dt;
      if (d <= s + 4) { p.done = true; this.impact(p); } else { p.x += dx / d * s; p.y += dy / d * s; }
    }
    F.projs = F.projs.filter(p => !p.done);
    for (const f of F.fx) { f.t -= dt; if (f.vx !== undefined) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 200 * dt; } }
    F.fx = F.fx.filter(f => f.t > 0);
    for (const s of F.snow) { s.y += s.v * dt; s.x += Math.sin(F.t + s.w) * 8 * dt; if (s.y > FH + 4) { s.y = -4; s.x = Math.random() * FW; } }
    F.shake = Math.max(0, F.shake - dt * 20);
    // fim de jogo
    const [mv, fv] = F.vaults;
    if (fv.hp <= 0 || mv.hp <= 0) this.finish(fv.hp <= 0 && mv.hp > 0 ? 'win' : mv.hp <= 0 && fv.hp > 0 ? 'lose' : 'draw');
    else if (F.t >= FEST_TIME) { const a = mv.hp / mv.max, b = fv.hp / fv.max; this.finish(Math.abs(a - b) < 0.005 ? 'draw' : a > b ? 'win' : 'lose'); }
  },
  finish(res) {
    const F = this.F; F.over = true; F.res = res;
    const sv = this.sv(), st = F.st; let html = '', coins = 0, unlock = null;
    if (res === 'win') {
      coins = st.reward; const first = !sv.won[this.stage]; sv.won[this.stage] = 1; sv.wins++;
      if (st.unlock && !save.chars[st.unlock]) unlock = CH_BY_ID[st.unlock];
      html = `<p style="font-size:20px">Você destruiu o cofre de <b>${esc(st.foe)}</b>! 🎁</p><p>🪙 +${coins} moedas</p>`
        + (unlock ? `<p><img src="${charPortrait(unlock.id)}" style="width:90px" alt=""><br>Você ganhou a <b style="color:var(--yel)">${esc(unlock.name)}</b>!</p>` : '')
        + (first && this.stage < 2 ? `<p class="muted">🔓 Fase ${this.stage + 2} liberada!</p>` : '');
      Audio.play('win');
    } else if (res === 'draw') {
      coins = 60; html = `<p style="font-size:20px">Empate! Os dois cofres ficaram iguais.</p><p>🪙 +${coins} moedas</p>`; Audio.play('level');
    } else {
      coins = 30; html = `<p style="font-size:20px">O seu cofre foi aberto pelos ${esc(st.foe)}... 😢</p><p>🪙 +${coins} moedas de consolação</p><p class="muted">Dica: use bananas de 🛡️ defesa quando o rival atacar!</p>`; Audio.play('die');
    }
    if (unlock) { save.chars[unlock.id] = true; save.weapons[unlock.weapon] = true; }
    save.coins += coins; writeSave();
    setTimeout(() => {
      Audio.stopMusic();
      msgBox(res === 'win' ? '🏆 VITÓRIA DE NATAL!' : res === 'draw' ? '🤝 EMPATE' : '💥 DERROTA', html, [
        ['Jogar de novo', 'grn', () => this.start(this.stage)],
        ['Voltar', 'pur', () => this.leave()],
      ]);
    }, 900);
  },
  leave() { this.F = null; STATE = 'menu'; $('corner').style.display = 'flex'; Audio.stopMusic(); UI.coins(); this.renderMenu(); },

  // ---------------- DESENHO ----------------
  resize() {
    const cv = $('fscv'), box = $('fsboard'); if (!cv || !box) return;
    const w = box.clientWidth, h = box.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!w || !h) return;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const s = Math.min(w / FW, h / FH);
    this.view = { s: s * dpr, ox: (w - FW * s) / 2 * dpr, oy: (h - FH * s) / 2 * dpr, dpr, w, h, css: s, cssox: (w - FW * s) / 2, cssoy: (h - FH * s) / 2 };
  },
  toField(cx, cy) {
    const r = $('fscv').getBoundingClientRect(), v = this.view;
    return { x: (cx - r.left - v.cssox) / v.css, y: (cy - r.top - v.cssoy) / v.css, inside: cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom };
  },
  tree(x, y, s, ctx) {
    ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x - 3 * s, y, 6 * s, 8 * s);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x, y - 34 * s + k * 10 * s); ctx.lineTo(x - (14 + k * 4) * s, y - 8 * s + k * 6 * s); ctx.lineTo(x + (14 + k * 4) * s, y - 8 * s + k * 6 * s); ctx.closePath(); ctx.fillStyle = k % 2 ? '#1e8a3a' : '#23a046'; ctx.fill(); ctx.strokeStyle = '#0f4a1f'; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x + (k - 1) * 7 * s, y - (18 - k * 5) * s, 1.8 * s, 0, 7); ctx.fill(); }
    star(ctx, x, y - 36 * s, 4 * s, 2 * s, 5); ctx.fillStyle = '#ffd21f'; ctx.fill();
  },
  vault(ctx, v) {
    const me = v.side === 0, w = 74, h = 56, x = v.x - w / 2, y = v.y - h / 2 + (v.hit ? (Math.random() - 0.5) * 3 : 0);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(v.x, v.y + h / 2 + 2, 44, 9, 0, 0, 7); ctx.fill();
    rrect(ctx, x, y, w, h, 8); ctx.fillStyle = v.hit ? '#ffffff' : me ? '#2a9a4a' : '#c8243a'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1a1024'; ctx.stroke();
    const rib = me ? '#ff3a4a' : '#ffd21f';
    ctx.fillStyle = rib; ctx.fillRect(v.x - 6, y, 12, h); ctx.fillRect(x, v.y - 6, w, 12);
    // laço
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(v.x + d * 13, y - 6, 13, 8, d * 0.4, 0, 7); ctx.fillStyle = rib; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#1a1024'; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(v.x, y - 4, 5, 0, 7); ctx.fillStyle = rib; ctx.fill(); ctx.stroke();
    // fechadura do cofre
    ctx.beginPath(); ctx.arc(v.x, v.y, 11, 0, 7); ctx.fillStyle = '#d8dde8'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(v.x, v.y, 4, 0, 7); ctx.fillStyle = '#3a3a4a'; ctx.fill();
    // neve em cima
    ctx.fillStyle = '#ffffff'; rrect(ctx, x - 2, y - 1, w + 4, 7, 4); ctx.fill();
    // vida
    const bw = 120, by = y + h + 6, f = Math.max(0, v.hp / v.max);
    rrect(ctx, v.x - bw / 2, by, bw, 16, 8); ctx.fillStyle = '#1a1024'; ctx.fill();
    rrect(ctx, v.x - bw / 2 + 2, by + 2, (bw - 4) * f, 12, 6); ctx.fillStyle = me ? '#4fb3ff' : '#ff3a5a'; ctx.fill();
    ctx.font = 'bold 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1a1024'; ctx.lineWidth = 3;
    const label = (me ? 'Seu cofre ' : 'Rival ') + Math.max(0, Math.ceil(v.hp));
    ctx.strokeText(label, v.x, by + 8.5); ctx.fillText(label, v.x, by + 8.5); ctx.textBaseline = 'alphabetic';
  },
  unit(ctx, u) {
    const sp = charSprite(u.c.id), k = (u.mini ? 30 : 42) / 64, bob = u.moving ? Math.abs(Math.sin(this.F.t * 10 + u.ph)) * 3 : Math.sin(this.F.t * 3 + u.ph) * 1;
    const col = u.side ? '#ff3a5a' : '#4fb3ff';
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(u.x, u.y + 4, 13 * (u.mini ? 0.75 : 1), 5, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.beginPath(); ctx.ellipse(u.x, u.y + 4, 15 * (u.mini ? 0.75 : 1), 6, 0, 0, 7); ctx.stroke();
    ctx.save(); ctx.translate(u.x, u.y - 14 * (u.mini ? 0.75 : 1) - bob);
    if (u.face < 0) ctx.scale(-1, 1);
    if (u.atkT) ctx.rotate(0.25);
    const W = sp.c.width / sp.s * k;
    ctx.drawImage(u.hitT ? sp.flash : sp.c, -W / 2, -W / 2, W, W);
    ctx.restore();
    if (u.slowT > 0) { ctx.fillStyle = 'rgba(160,220,255,0.45)'; ctx.beginPath(); ctx.arc(u.x, u.y - 12, 14, 0, 7); ctx.fill(); }
    // vida
    const bw = u.mini ? 20 : 28, by = u.y - (u.mini ? 34 : 44), f = Math.max(0, u.hp / u.max);
    ctx.fillStyle = '#1a1024'; ctx.fillRect(u.x - bw / 2 - 1, by - 1, bw + 2, 6);
    ctx.fillStyle = col; ctx.fillRect(u.x - bw / 2, by, bw * f, 4);
    if (u.c.role === 'def') { const lf = Math.max(0, u.life / 45); ctx.fillStyle = '#ffd21f'; ctx.fillRect(u.x - bw / 2, by + 5, bw * lf, 2); }
  },
  render() {
    const F = this.F, cv = $('fscv'); if (!F || !cv || !this.view) return;
    const ctx = cv.getContext('2d'), v = this.view;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0b1d38'; ctx.fillRect(0, 0, cv.width, cv.height);
    const sh = F.shake ? (Math.random() - 0.5) * F.shake : 0;
    ctx.setTransform(v.s, 0, 0, v.s, v.ox + sh * v.s, v.oy);
    // chão nevado
    const g = ctx.createLinearGradient(0, 0, 0, FH); g.addColorStop(0, F.st.bg[1]); g.addColorStop(0.5, F.st.bg[0]); g.addColorStop(1, F.st.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, FW, FH);
    // rio congelado no meio
    ctx.fillStyle = '#a8dcff'; ctx.fillRect(0, FH / 2 - 10, FW, 20); ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (let x = 8; x < FW; x += 38) ctx.fillRect(x, FH / 2 - 3, 18, 3);
    // caminho
    ctx.fillStyle = 'rgba(160,190,220,0.35)'; ctx.fillRect(FW / 2 - 26, 0, 52, FH);
    // área de soltar
    if (this.drag || this.sel >= 0) {
      ctx.fillStyle = 'rgba(79,179,255,0.18)'; ctx.fillRect(0, FH * 0.52, FW, FH * 0.48 - 20);
      ctx.fillStyle = 'rgba(255,58,90,0.10)'; ctx.fillRect(0, 0, FW, FH * 0.52);
      ctx.setLineDash([8, 6]); ctx.strokeStyle = '#4fb3ff'; ctx.lineWidth = 2; ctx.strokeRect(2, FH * 0.52, FW - 4, FH * 0.48 - 22); ctx.setLineDash([]);
      if (this.drag && this.drag.f) { const d = this.drag.f; const ok = this.zoneOk(0, d.y); ctx.beginPath(); ctx.arc(d.x, d.y, 22, 0, 7); ctx.fillStyle = ok ? 'rgba(125,255,74,0.35)' : 'rgba(255,58,90,0.35)'; ctx.fill(); }
    }
    // enfeites
    for (const [x, y, s] of [[22, 120, 1], [338, 170, 0.9], [24, 260, 0.8], [336, 360, 1], [20, 470, 0.9], [340, 520, 0.85], [70, 40, 0.7], [292, 566, 0.7]]) this.tree(x, y, s, ctx);
    // tudo ordenado por altura
    const list = [...F.units.map(u => ({ y: u.y, u })), ...F.vaults.map(vv => ({ y: vv.y, vv }))].sort((a, b) => a.y - b.y);
    for (const o of list) o.u ? this.unit(ctx, o.u) : this.vault(ctx, o.vv);
    // projéteis
    for (const p of F.projs) {
      if (p.beam) { ctx.strokeStyle = p.col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - (p.tx - p.x) * 0.15, p.y - (p.ty - p.y) * 0.15); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.snow ? 5 : p.splash ? 6 : 4, 0, 7); ctx.fillStyle = p.col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#1a1024'; ctx.stroke();
    }
    // efeitos
    for (const f of F.fx) {
      const a = f.t / f.T; ctx.globalAlpha = Math.max(0, a);
      if (f.k === 'ring') { ctx.strokeStyle = f.col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1.1 - a * 0.6), 0, 7); ctx.stroke(); }
      else if (f.k === 'spark') { ctx.fillStyle = f.col; ctx.fillRect(f.x - 2, f.y - 2, 4, 4); }
      else if (f.k === 'slash') { ctx.strokeStyle = f.col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, 14, f.a, f.a + 2.2); ctx.stroke(); }
      else if (f.k === 'bolt') { ctx.strokeStyle = '#fff15a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(f.x, f.y); const mx = (f.x + f.x2) / 2 + (Math.random() - 0.5) * 16, my = (f.y + f.y2) / 2 + (Math.random() - 0.5) * 16; ctx.lineTo(mx, my); ctx.lineTo(f.x2, f.y2); ctx.stroke(); }
      else if (f.k === 'num') { ctx.font = 'bold 12px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#1a1024'; ctx.fillStyle = f.col; const yy = f.y - (1 - a) * 18; ctx.strokeText(f.txt, f.x, yy); ctx.fillText(f.txt, f.x, yy); }
      ctx.globalAlpha = 1;
    }
    // neve caindo
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (const s of F.snow) { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }
  },
  hud() {
    const F = this.F; if (!F) return;
    const left = Math.max(0, FEST_TIME - F.t), m = left / 60 | 0, s = left % 60 | 0;
    $('fstime').textContent = `${m}:${String(s).padStart(2, '0')}`; $('fstime').classList.toggle('hurry', left < 30);
    $('fsbar').style.width = (Math.max(0, F.dealT) / FEST_DEAL * 100) + '%';
    $('fsnextt').textContent = `🎁 3 bananas novas em ${Math.ceil(Math.max(0, F.dealT))}s`;
  },
  tick(now) {
    let dt = Math.min(0.05, (now - (this.lastNow || now)) / 1000); this.lastNow = now;
    if (!this.F) return;
    const box = $('fsboard'); if (this.view && box && (box.clientWidth !== this.view.w || box.clientHeight !== this.view.h)) this.resize();
    if (this.paused && !$('m-confirm').classList.contains('on')) this.paused = false;
    if (!this.paused && !document.hidden) { const n = dt > 0.025 ? 2 : 1; for (let i = 0; i < n; i++) this.update(dt / n); }
    this.render(); this.hud();
  },
};

// ================== TELAS, BOTÕES E ARRASTAR ==================
(function () {
  // tela do festivo
  const sec = document.createElement('section'); sec.className = 'screen'; sec.id = 's-fest';
  sec.innerHTML = `<div class="topbar fstb"><button class="btn back pur" data-go="jogar" aria-label="Voltar">‹</button><h2>🎄 Festivo</h2></div>
    <div class="wrap" id="fsmenu" style="max-width:760px;display:flex;flex-direction:column;gap:12px"></div>
    <div id="fsbattle" style="display:none">
      <div class="fstop"><button class="btn sm red" id="fsquit" aria-label="Sair">✕</button><div class="fsvs"><span class="fsme">Você</span><b id="fstime">3:00</b><span class="fsfoe" id="fsfoe">Rival</span></div></div>
      <div id="fsboard"><canvas id="fscv"></canvas></div>
      <div class="fshand"><div class="fsnext"><div id="fsbar"></div><span id="fsnextt"></span></div><div id="fscards"></div></div>
    </div>`;
  document.body.appendChild(sec);
  // tela "Jogar" com as 3 opções
  const js = document.createElement('section'); js.className = 'screen'; js.id = 's-jogar';
  js.innerHTML = `<div class="topbar"><button class="btn back pur" data-go="title" aria-label="Voltar">‹</button><h2>Jogar</h2></div>
    <div class="jgopts">
      <button class="jgo jfest" data-jg="fest"><span class="jnew">NOVO!</span><div class="ji">🎄</div><b>Festivo de Natal</b><small>Batalha de cartas: ataque o cofre do rival e defenda o seu!</small></button>
      <button class="jgo jmap" data-jg="mapas"><div class="ji">🗺️</div><b>Jogar Mapas</b><small>Sobreviva às hordas nos mundos da Temporada 1.</small></button>
      <button class="jgo js2" data-jg="s2"><div class="ji">🌳</div><b>Temporada 2</b><small>Defenda a Árvore com torres.</small></button>
    </div>`;
  document.body.appendChild(js);
  // botão JOGAR do menu agora abre a escolha
  const play = document.querySelector('#s-title .menu .play');
  if (play) { play.dataset.go = 'jogar'; delete play.dataset.mode; }
  const oGo = UI.go;
  UI.go = function (name, mode) {
    oGo.call(this, name, mode);
    if (name === 'fest') Fest.renderMenu();
  };
  document.addEventListener('click', e => {
    const j = e.target.closest('[data-jg]');
    if (j) { const k = j.dataset.jg; if (k === 'fest') UI.go('fest'); else if (k === 'mapas') UI.go('chars', 'play'); else { Audio.init(); Audio.play('click'); UI.go('s2'); } return; }
    const st = e.target.closest('[data-fsst]'); if (st && !st.disabled) { Audio.init(); Fest.start(+st.dataset.fsst); return; }
    if (e.target.closest('#fsquit')) { Fest.paused = true; UI.confirm('Sair da batalha? Ela não vai contar.', () => { Fest.paused = false; Fest.leave(); }); }
  });
  // arrastar as cartas para o campo
  const ghost = document.createElement('div'); ghost.id = 'fsghost'; document.body.appendChild(ghost);
  document.addEventListener('pointerdown', e => {
    const c = e.target.closest('.fscard'); if (!c || !Fest.F || Fest.F.over) return;
    const i = +c.dataset.fsc; if (Fest.F.used[0][i]) return;
    e.preventDefault();
    Fest.drag = { i, pid: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
    ghost.innerHTML = `<img src="${charPortrait(FEST_CARDS[Fest.F.hand[0][i]].id)}" alt="">`;
    ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
  });
  document.addEventListener('pointermove', e => {
    const d = Fest.drag; if (!d || d.pid !== e.pointerId) return;
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 8) { d.moved = true; ghost.style.display = 'block'; }
    ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
    const f = Fest.toField(e.clientX, e.clientY); d.f = f.inside ? f : null;
  });
  const up = e => {
    const d = Fest.drag; if (!d || d.pid !== e.pointerId) return;
    Fest.drag = null; ghost.style.display = 'none';
    if (!d.moved) { Fest.sel = Fest.sel === d.i ? -1 : d.i; Fest.renderHand(); return; } // tocou: seleciona a carta
    const f = Fest.toField(e.clientX, e.clientY);
    if (f.inside && Fest.deploy(0, d.i, f.x, f.y)) Fest.sel = -1;
    else if (f.inside) UI.toast('🎄 Aqui não!', 'Solte a banana no SEU lado do campo (parte de baixo).');
  };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  // tocou na carta e depois no campo
  document.addEventListener('pointerdown', e => {
    if (e.target.id !== 'fscv' || Fest.sel < 0 || !Fest.F) return;
    const f = Fest.toField(e.clientX, e.clientY);
    if (Fest.deploy(0, Fest.sel, f.x, f.y)) Fest.sel = -1; else UI.toast('🎄 Aqui não!', 'Solte a banana no SEU lado do campo (parte de baixo).');
  });
  window.addEventListener('resize', () => Fest.resize());
  // laço: quando está no festivo, só ele roda
  const oFrame = frame;
  frame = function (now) {
    if (STATE === 'fest') { try { Fest.tick(now); } catch (err) { console.error(err); } requestAnimationFrame(frame); return; }
    Fest.lastNow = now;
    return oFrame(now);
  };
  // admin também ganha o festivo completo
  if (typeof Admin !== 'undefined' && Admin.grantAll) {
    const oG = Admin.grantAll;
    Admin.grantAll = function () { const r = oG.apply(this, arguments); const s = Fest.sv(); s.won = [1, 1, 1]; for (const st of FEST_STAGES) if (st.unlock) { save.chars[st.unlock] = true; save.weapons[CH_BY_ID[st.unlock].weapon] = true; } writeSave(); return r; };
  }
})();
