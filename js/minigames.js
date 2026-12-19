// BANANA SURVIVORS — minigames (Desafio Final da Temporada 1 e minigames da Temporada 2)
'use strict';

// ---------- caixa de mensagem genérica ----------
function msgBox(title, html, buttons) {
  $('msgt').textContent = title; $('msgb').innerHTML = html; const row = $('msgbtns'); row.innerHTML = '';
  for (const [label, cls, fn] of buttons) { const b = document.createElement('button'); b.className = 'btn ' + (cls || ''); b.textContent = label; b.onclick = () => { $('m-msg').classList.remove('on'); Audio.play('click'); fn && fn(); }; row.appendChild(b); }
  $('m-msg').classList.add('on');
}
function hideGameUI() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
  $('hud').classList.remove('on'); $('corner').style.display = 'none'; $('hint').style.display = 'none';
  document.body.dataset.screen = 'game'; UI.screen = 'game';
  ['banner', 'bossintro'].forEach(k => $(k).classList.remove('show'));
  ['m-victory', 'm-result', 'm-pause', 'm-level', 'm-chest'].forEach(k => $(k).classList.remove('on'));
}
function txt(x, str, px, py, size, col = '#fff', align = 'center', stroke = 5) {
  x.font = `${size}px "Lilita One", sans-serif`; x.textAlign = align; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.lineWidth = stroke; x.strokeStyle = OUT; x.strokeText(str, px, py); x.fillStyle = col; x.fillText(str, px, py);
}
function heartsRow(x, n, max, px, py, s = 30) {
  const img = projSprite('heart', '#ff4f7a'), off = projSprite('heart', '#4a3a5a');
  for (let i = 0; i < max; i++) x.drawImage(i < n ? img : off, px + i * (s + 2), py, s, s);
}
const lerp = (a, b, k) => a + (b - a) * k;

// ---------- entrada (um ponteiro) ----------
const MGI = { sx: 0, sy: 0, x: 0, y: 0, down: false, tap: false, moved: false, prev: {} };
function mgPointer(e, type) {
  if (STATE !== 'mg') return;
  MGI.sx = e.clientX; MGI.sy = e.clientY; MGI.moved = true;
  if (type === 'down') { MGI.down = true; MGI.tap = true; Audio.init(); }
  if (type === 'up') MGI.down = false;
}
cv.addEventListener('pointerdown', e => mgPointer(e, 'down'));
cv.addEventListener('pointermove', e => mgPointer(e, 'move'));
cv.addEventListener('pointerup', e => mgPointer(e, 'up'));
cv.addEventListener('pointercancel', e => mgPointer(e, 'up'));

// ---------- gerenciador ----------
const MG = {
  g: null, id: null, cb: null, paused: false, over: false, sc: 1, ox: 0, oy: 0,
  start(id, cb) {
    Audio.init(); this.id = id; this.cb = cb; this.paused = true;
    const def = MINIGAMES[id];
    hideGameUI(); STATE = 'mg'; this.g = def.make(); this.over = false; this.count = 3;
    $('mgpause').style.display = 'block';
    msgBox(def.name, `<p style="font-size:18px">${def.help}</p><p class="muted">${def.controls}</p>`, [['COMEÇAR!', 'grn', () => { this.paused = false; Audio.startMusic(def.music || WORLDS[2].music, true); }]]);
  },
  keyP(code) { const k = input.keys[code], p = MGI.prev[code]; return k && !p; },
  update(dt) {
    if (STATE !== 'mg' || this.paused || !this.g) return;
    const g = this.g;
    MGI.x = (MGI.sx - this.ox) / this.sc; MGI.y = (MGI.sy - this.oy) / this.sc;
    const I = { x: MGI.x, y: MGI.y, down: MGI.down, tap: MGI.tap, moved: MGI.moved,
      left: input.keys.ArrowLeft || input.keys.KeyA, right: input.keys.ArrowRight || input.keys.KeyD, up: input.keys.ArrowUp || input.keys.KeyW, downK: input.keys.ArrowDown || input.keys.KeyS,
      leftP: this.keyP('ArrowLeft') || this.keyP('KeyA'), rightP: this.keyP('ArrowRight') || this.keyP('KeyD'), jumpP: this.keyP('Space') || this.keyP('ArrowUp') || this.keyP('KeyW') };
    if (!this.over) g.update(dt, I);
    MGI.tap = false; MGI.prev = Object.assign({}, input.keys);
    if (g.done && !this.over) { this.over = true; setTimeout(() => this.finish(), 1100); Audio.play(g.win ? 'win' : 'die'); }
  },
  render(dt) {
    const g = this.g; if (!g) return;
    this.sc = Math.min(VW / g.w, VH / g.h); this.ox = (VW - g.w * this.sc) / 2; this.oy = (VH - g.h * this.sc) / 2;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#12082a'; ctx.fillRect(0, 0, VW, VH);
    ctx.save(); ctx.translate(this.ox, this.oy); ctx.scale(this.sc, this.sc);
    ctx.beginPath(); ctx.rect(0, 0, g.w, g.h); ctx.clip();
    g.render(ctx, dt || 0.016);
    if (this.over) { ctx.fillStyle = 'rgba(15,5,35,0.5)'; ctx.fillRect(0, 0, g.w, g.h); txt(ctx, g.win ? 'CONSEGUIU!' : 'NÃO FOI DESSA VEZ!', g.w / 2, g.h / 2, 54, g.win ? '#ffd21f' : '#ff8a9a', 'center', 8); }
    ctx.restore();
  },
  finish() {
    const g = this.g, def = MINIGAMES[this.id], win = g.win;
    Audio.stopMusic(); STATE = 'mgdone'; $('mgpause').style.display = 'none';
    const reward = win ? def.reward : Math.round(def.reward * 0.15);
    save.coins += reward; save.totalCoins += reward; writeSave();
    const again = () => this.start(this.id, this.cb);
    msgBox(win ? 'VITÓRIA!' : 'FIM DE JOGO', `<p style="font-size:20px">${g.resultText()}</p><p>+${reward} moedas</p>`,
      win ? [['Continuar', 'grn', () => this.exit(true)]] : [['Tentar de novo', 'grn', again], ['Sair', 'pur', () => this.exit(false)]]);
  },
  exit(win) { this.g = null; STATE = 'menu'; const cb = this.cb; this.cb = null; if (cb) cb(win); else UI.go('title'); },
  pause() {
    if (STATE !== 'mg' || this.paused) return; this.paused = true;
    msgBox('PAUSA', '<p>O minigame está pausado.</p>', [['Continuar', 'grn', () => this.paused = false], ['Desistir', 'red', () => { $('mgpause').style.display = 'none'; Audio.stopMusic(); this.exit(false); }]]);
  },
};

// ================== MINIGAMES ==================
const MINIGAMES = {
  // ---------- DESAFIO FINAL: PISTA DAS 5.000 MOEDAS ----------
  pista: {
    name: 'Desafio Final: Pista das 5.000 Moedas', reward: 3000, music: { tempo: 150, scale: [0, 2, 4, 7, 9], root: 60, wave: 'square' },
    help: 'Corra por 5 minutos e junte <b>5.000 moedas</b>. Desvie das <b>bombas</b>! A pista acelera sem parar e nos <b>últimos 10 segundos</b> fica insana.',
    controls: 'Teclado: ← → ou A D para trocar de faixa. Toque: lado esquerdo ou direito da tela.',
    make() {
      const L = 5, W = 540, H = 860, lw = 92, x0 = (W - L * lw) / 2, lx = i => x0 + lw * i + lw / 2;
      const g = { w: W, h: H, t: 0, T: 300, coins: 0, goal: 5000, hearts: 5, lane: 2, px: lx(2), objs: [], row: 0, trail: 2, inv: 0, speed: 280, scroll: 0, shake: 0, parts: [], pops: [] };
      const spawnRow = () => {
        const last = g.T - g.t <= 10, diff = Math.min(1, g.t / 290);
        let free = [g.trail];
        if (Math.random() < 0.14) { const nt = Math.max(0, Math.min(L - 1, g.trail + (Math.random() < 0.5 ? -1 : 1))); free.push(nt); g.trail = nt; }
        const r = Math.random();
        g.objs.push({ lane: g.trail, y: -40, type: r < 0.045 ? 'bag' : r < 0.95 ? 'coin' : 'none' });
        let nb = Math.floor(0.5 + diff * 1.9 + (last ? 1.5 : 0) + Math.random() * 0.8); nb = Math.min(nb, L - free.length);
        const others = [...Array(L).keys()].filter(i => !free.includes(i)).sort(() => Math.random() - 0.5);
        for (let i = 0; i < nb; i++) g.objs.push({ lane: others[i], y: -40, type: 'bomb' });
        for (let i = nb; i < others.length; i++) { const q = Math.random(); if (q < 0.18) g.objs.push({ lane: others[i], y: -40, type: 'coin' }); else if (q < 0.19 && g.hearts < 5) g.objs.push({ lane: others[i], y: -40, type: 'heart' }); }
      };
      g.update = (dt, I) => {
        g.t += dt; const last = g.T - g.t <= 10;
        g.speed = (280 + g.t * 2.1) * (last ? 1.55 : 1);
        if (I.leftP || (I.tap && I.x < W / 2)) g.lane = Math.max(0, g.lane - 1);
        if (I.rightP || (I.tap && I.x >= W / 2)) g.lane = Math.min(L - 1, g.lane + 1);
        g.px = lerp(g.px, lx(g.lane), Math.min(1, dt * 22));
        g.scroll += g.speed * dt; g.row -= g.speed * dt;
        while (g.row <= 0) { spawnRow(); g.row += 118; }
        const py = H - 150; g.inv -= dt; g.shake = Math.max(0, g.shake - dt * 30);
        for (const o of g.objs) {
          o.y += g.speed * dt;
          const dxl = Math.abs(lx(o.lane) - g.px), bombT = o.type === 'bomb';
          if (!o.hit && Math.abs(o.y - py) < (bombT ? 26 : 36) && dxl < lw * (bombT ? 0.36 : 0.55)) {
            if (o.type === 'coin') { o.hit = true; g.coins += 5; Audio.play('coin'); }
            else if (o.type === 'bag') { o.hit = true; g.coins += 50; Audio.play('chest'); g.pops.push({ x: g.px, y: py - 50, t: 0.8, s: '+50' }); }
            else if (o.type === 'heart') { o.hit = true; g.hearts = Math.min(5, g.hearts + 1); Audio.play('pick'); }
            else if (o.type === 'bomb' && g.inv <= 0) { o.hit = true; g.hearts--; g.coins = Math.max(0, g.coins - 150); g.inv = 1; g.shake = 14; Audio.play('boom'); g.pops.push({ x: g.px, y: py - 50, t: 0.8, s: '-150', bad: true });
              for (let i = 0; i < 20; i++) g.parts.push({ x: g.px, y: py, vx: (Math.random() - 0.5) * 500, vy: (Math.random() - 0.5) * 500, t: 0.6, c: i % 2 ? '#ff7a1a' : '#ffd21f' }); }
          }
        }
        g.objs = g.objs.filter(o => o.y < H + 60 && !(o.hit && o.type !== 'bomb'));
        for (const p of g.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; } g.parts = g.parts.filter(p => p.t > 0);
        for (const p of g.pops) { p.t -= dt; p.y -= 60 * dt; } g.pops = g.pops.filter(p => p.t > 0);
        if (g.hearts <= 0 || g.t >= g.T) { g.done = true; g.win = g.hearts > 0 && g.coins >= g.goal; }
      };
      g.resultText = () => g.win ? `Você juntou ${fmtN(g.coins)} moedas! A temporada 1 está ZERADA!` : g.hearts <= 0 ? `As bombas te pegaram! Moedas: ${fmtN(g.coins)} de 5.000.` : `O tempo acabou com ${fmtN(g.coins)} de 5.000 moedas.`;
      g.render = (x) => {
        const last = g.T - g.t <= 10;
        x.save(); x.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
        x.fillStyle = '#3a201c'; x.fillRect(0, 0, W, H);
        // bordas de lava
        for (const side of [0, 1]) { const bx = side ? x0 + L * lw + 8 : 0, bw = side ? W - bx : x0 - 8; x.fillStyle = '#ff5a1a'; x.fillRect(bx, 0, bw, H); x.fillStyle = '#ffb21a'; for (let i = 0; i < 10; i++) { const yy = ((i * 120 + g.scroll * 0.9) % (H + 120)) - 60; ell(x, bx + bw / 2, yy, bw * 0.3, 18); x.fill(); } }
        x.fillStyle = '#2a1a22'; x.fillRect(x0 - 8, 0, L * lw + 16, H);
        x.fillStyle = '#4a3a48'; for (let i = 0; i < L; i++) { x.fillRect(x0 + i * lw + 4, 0, lw - 8, H); }
        x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 1; i < L; i++) for (let k = -1; k < 12; k++) x.fillRect(x0 + i * lw - 2, ((k * 90 + g.scroll) % (H + 90)) - 45, 4, 44);
        // linhas de velocidade
        x.strokeStyle = 'rgba(255,255,255,0.25)'; x.lineWidth = 2; const ns = Math.min(20, g.speed / 40); for (let i = 0; i < ns; i++) { const sx = (i * 97) % W, sy = (i * 233 + g.scroll * 2) % H; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx, sy + 30 + g.speed / 15); x.stroke(); }
        for (const o of g.objs) {
          if (o.type === 'none' || (o.hit && o.type !== 'bomb')) continue; const ox = lx(o.lane);
          if (o.type === 'coin') x.drawImage(pickSprite('coin'), ox - 20, o.y - 20, 40, 40);
          else if (o.type === 'bag') { x.drawImage(glowSprite('#ffd21f'), ox - 45, o.y - 45, 90, 90); circ(x, ox, o.y + 4, 22); fs(x, '#c88a3a', 4); x.beginPath(); x.moveTo(ox - 10, o.y - 18); x.lineTo(ox, o.y - 8); x.lineTo(ox + 10, o.y - 18); fs(x, '#c88a3a', 3); txt(x, '$', ox, o.y + 6, 22, '#ffd21f', 'center', 4); }
          else if (o.type === 'heart') x.drawImage(projSprite('heart', '#ff4f7a'), ox - 22, o.y - 22, 44, 44);
          else if (!o.hit) { circ(x, ox, o.y, 22); fs(x, '#2a2a3a', 4); x.fillStyle = 'rgba(255,255,255,0.4)'; circ(x, ox - 7, o.y - 7, 6); x.fill(); x.strokeStyle = '#8a6a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(ox + 8, o.y - 18); x.quadraticCurveTo(ox + 18, o.y - 32, ox + 12, o.y - 38); x.stroke(); star(x, ox + 12, o.y - 40, 9, 4, 6); fs(x, Math.sin(g.t * 30) > 0 ? '#ffd21f' : '#ff5a1a', 2); }
        }
        const py = H - 150, bob = Math.abs(Math.sin(g.t * 14)) * 8;
        x.fillStyle = 'rgba(0,0,0,0.3)'; ell(x, g.px, py + 26, 24, 8); x.fill();
        ctx.save(); if (g.inv > 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.4; drawSpr(charSprite(save.selChar || 'classica'), g.px, py - 10 - bob, 0.95, false, (lx(g.lane) - g.px) * 0.004); ctx.restore();
        for (const p of g.parts) { x.fillStyle = p.c; circ(x, p.x, p.y, 5 * p.t / 0.6 + 1); x.fill(); }
        for (const p of g.pops) txt(x, p.s, p.x, p.y, 30, p.bad ? '#ff5a5a' : '#ffd21f');
        x.restore();
        // HUD
        x.fillStyle = 'rgba(26,16,36,0.85)'; x.fillRect(0, 0, W, 92);
        txt(x, fmtN(Math.min(g.coins, 99999)) + ' / 5.000', 20, 28, 30, g.coins >= g.goal ? '#7dff4a' : '#ffd21f', 'left');
        x.fillStyle = OUT; x.fillRect(20, 52, W - 40, 16); x.fillStyle = g.coins >= g.goal ? '#7dff4a' : '#ffd21f'; x.fillRect(22, 54, (W - 44) * Math.min(1, g.coins / g.goal), 12);
        txt(x, fmtT(Math.max(0, g.T - g.t)), W - 20, 28, 32, last ? '#ff5a5a' : '#fff', 'right');
        heartsRow(x, g.hearts, 5, 20, 74, 22);
        txt(x, 'x' + (g.speed / 280).toFixed(1), W - 20, 80, 20, '#7fe8ff', 'right', 4);
        if (last) { x.strokeStyle = `rgba(255,40,40,${0.5 + Math.sin(g.t * 20) * 0.4})`; x.lineWidth = 14; x.strokeRect(0, 0, W, H); txt(x, 'ÚLTIMOS 10 SEGUNDOS!', W / 2, 130, 30, '#ff5a5a'); }
      };
      return g;
    },
  },

  // ---------- T2 MUNDO 1: TIRO AO ALVO ----------
  alvo: {
    name: 'Tiro ao Coco', reward: 400, help: 'Acerte <b>30 pontos</b> em 45 segundos. Alvos de coco valem 1, os dourados valem 3. <b>Não atire nas bananas amigas</b> (-5)!',
    controls: 'Clique ou toque nos alvos.',
    make() {
      const W = 900, H = 620, g = { w: W, h: H, t: 0, T: 45, score: 0, goal: 30, tg: [], sp: 0, fx: [] };
      g.update = (dt, I) => {
        g.t += dt; g.sp -= dt;
        if (g.sp <= 0) { g.sp = Math.max(0.32, 0.75 - g.t * 0.01); const r = Math.random(); g.tg.push({ x: 80 + Math.random() * (W - 160), y: 230 + Math.random() * (H - 300), r: r < 0.15 ? 26 : 38, k: r < 0.15 ? 'gold' : r < 0.32 ? 'friend' : 'coco', t: 0, life: 1.1 + Math.random() * 0.9 - g.t * 0.008 }); }
        for (const t of g.tg) t.t += dt; g.tg = g.tg.filter(t => t.t < t.life && !t.dead);
        if (I.tap) {
          let hit = false;
          for (let i = g.tg.length - 1; i >= 0; i--) { const t = g.tg[i]; if (Math.hypot(I.x - t.x, I.y - t.y) < t.r + 6) { t.dead = true; hit = true; const v = t.k === 'gold' ? 3 : t.k === 'friend' ? -5 : 1; g.score = Math.max(0, g.score + v); g.fx.push({ x: t.x, y: t.y, t: 0.6, s: (v > 0 ? '+' : '') + v, bad: v < 0 }); Audio.play(v < 0 ? 'hurt' : 'hit'); break; } }
          if (!hit) g.fx.push({ x: I.x, y: I.y, t: 0.3, s: '•' });
          Audio.play('shoot');
        }
        for (const f of g.fx) { f.t -= dt; f.y -= 50 * dt; } g.fx = g.fx.filter(f => f.t > 0);
        if (g.t >= g.T) { g.done = true; g.win = g.score >= g.goal; }
        if (g.score >= g.goal && g.t > 3) { g.done = true; g.win = true; }
      };
      g.resultText = () => `Pontuação: ${g.score} de ${g.goal}.`;
      g.render = (x) => {
        const s = x.createLinearGradient(0, 0, 0, 200); s.addColorStop(0, '#5ac8ff'); s.addColorStop(1, '#bfeaff'); x.fillStyle = s; x.fillRect(0, 0, W, 200);
        x.fillStyle = '#ffe680'; circ(x, 780, 70, 40); x.fill();
        x.fillStyle = '#2a8ad8'; x.fillRect(0, 160, W, 60); x.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 9; i++) { ell(x, (i * 110 + g.t * 30) % (W + 100) - 50, 180, 30, 4); x.fill(); }
        x.fillStyle = '#f2d38a'; x.fillRect(0, 210, W, H); x.fillStyle = '#e2bf6a'; for (let i = 0; i < 30; i++) { circ(x, (i * 137) % W, 230 + (i * 71) % (H - 230), 3); x.fill(); }
        for (const t of g.tg) {
          const k = Math.min(1, t.t / 0.15, (t.life - t.t) / 0.15), r = t.r * Math.max(0, k);
          x.fillStyle = 'rgba(0,0,0,0.2)'; ell(x, t.x, t.y + t.r, t.r, 8); x.fill();
          x.fillStyle = '#8a5a2a'; x.fillRect(t.x - 4, t.y, 8, t.r);
          if (t.k === 'friend') { drawSpr(charSprite('classica'), t.x, t.y, r / 34, false, 0); txt(x, 'NÃO!', t.x, t.y - r - 10, 16, '#ff8a9a', 'center', 4); continue; }
          circ(x, t.x, t.y, r); fs(x, t.k === 'gold' ? '#ffd21f' : '#fff', 4); circ(x, t.x, t.y, r * 0.66); fs(x, t.k === 'gold' ? '#ff9a00' : '#e02a4a', 3); circ(x, t.x, t.y, r * 0.33); fs(x, t.k === 'gold' ? '#fff3a0' : '#fff', 3);
          if (t.k === 'coco') { circ(x, t.x, t.y, r * 0.15); x.fillStyle = '#6a3a1a'; x.fill(); }
        }
        for (const f of g.fx) txt(x, f.s, f.x, f.y, 30, f.bad ? '#ff5a5a' : '#ffd21f');
        if (MGI.moved) { x.strokeStyle = '#e02a4a'; x.lineWidth = 3; circ(x, MGI.x, MGI.y, 18); x.stroke(); x.beginPath(); x.moveTo(MGI.x - 26, MGI.y); x.lineTo(MGI.x + 26, MGI.y); x.moveTo(MGI.x, MGI.y - 26); x.lineTo(MGI.x, MGI.y + 26); x.stroke(); }
        txt(x, `Pontos: ${g.score}/${g.goal}`, 20, 30, 30, '#ffd21f', 'left'); txt(x, fmtT(Math.max(0, g.T - g.t)), W - 20, 30, 30, '#fff', 'right');
      };
      return g;
    },
  },

  // ---------- T2 MUNDO 2: VOO A JATO ----------
  jato: {
    name: 'Voo a Jato Neon', reward: 500, help: 'Voe com a mochila a jato e passe por <b>20 torres de neon</b>. Você tem 3 vidas.',
    controls: 'Espaço, ↑, clique ou toque para impulsionar.',
    make() {
      const W = 900, H = 600, g = { w: W, h: H, t: 0, y: 260, vy: 0, lives: 3, inv: 0, passed: 0, goal: 20, towers: [], next: 0, parts: [], off: 0 };
      g.update = (dt, I) => {
        g.t += dt; const spd = 230 + g.passed * 6; g.off += spd * dt;
        if (I.jumpP || I.tap) { g.vy = -420; Audio.play('pick'); for (let i = 0; i < 6; i++) g.parts.push({ x: 200, y: g.y + 20, vx: -100 - Math.random() * 100, vy: 100 + Math.random() * 100, t: 0.4 }); }
        g.vy += 1300 * dt; g.y += g.vy * dt; g.inv -= dt;
        g.next -= spd * dt; if (g.next <= 0) { g.next = 330; const gap = Math.max(150, 220 - g.passed * 3.5); g.towers.push({ x: W + 40, gy: 110 + Math.random() * (H - 220 - gap) + gap / 2, gap, passed: false }); }
        let hit = g.y < 10 || g.y > H - 30;
        for (const t of g.towers) { t.x -= spd * dt; if (!t.passed && t.x < 200) { t.passed = true; g.passed++; Audio.play('coin'); }
          if (Math.abs(t.x - 220) < 50 && Math.abs(g.y - t.gy) > t.gap / 2 - 22) hit = true; }
        g.towers = g.towers.filter(t => t.x > -80);
        if (hit && g.inv <= 0) { g.lives--; g.inv = 1.6; Audio.play('hurt'); g.y = H / 2; g.vy = -200; }
        if (g.y > H - 30) { g.y = H - 30; g.vy = -300; } if (g.y < 10) { g.y = 10; g.vy = 50; }
        for (const p of g.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; } g.parts = g.parts.filter(p => p.t > 0);
        if (g.lives <= 0) { g.done = true; g.win = false; } if (g.passed >= g.goal) { g.done = true; g.win = true; }
      };
      g.resultText = () => `Torres atravessadas: ${g.passed} de ${g.goal}.`;
      g.render = (x) => {
        const s = x.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#12062a'); s.addColorStop(1, '#3a0a5a'); x.fillStyle = s; x.fillRect(0, 0, W, H);
        for (let i = 0; i < 14; i++) { const bx = ((i * 90 - g.off * 0.3) % (W + 100) + W + 100) % (W + 100) - 60, bh = 120 + (i * 53) % 200; x.fillStyle = '#1e0e3a'; x.fillRect(bx, H - bh, 70, bh); x.fillStyle = i % 2 ? '#ff4fd8' : '#4fe8ff'; for (let k = 0; k < 5; k++) x.fillRect(bx + 10 + (k % 2) * 30, H - bh + 20 + k * 22, 14, 8); }
        for (const t of g.towers) { for (const [y0, y1] of [[0, t.gy - t.gap / 2], [t.gy + t.gap / 2, H]]) { rrect(x, t.x - 40, y0, 80, y1 - y0, 8); fs(x, '#2a1a4a', 5); x.strokeStyle = '#ff4fd8'; x.lineWidth = 3; x.strokeRect(t.x - 30, y0 + 6, 60, Math.max(0, y1 - y0 - 12)); } }
        for (const p of g.parts) { x.fillStyle = p.t > 0.2 ? '#ffd21f' : '#ff5a1a'; circ(x, p.x, p.y, 6 * p.t / 0.4 + 1); x.fill(); }
        x.save(); if (g.inv > 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.4;
        rrect(x, 196, g.y - 8, 22, 34, 6); fs(x, '#8a8aa8', 3);
        drawSpr(S2.heroSprite(), 220, g.y, 0.8, false, Math.max(-0.5, Math.min(0.5, g.vy / 900))); x.restore();
        txt(x, `Torres: ${g.passed}/${g.goal}`, 20, 30, 30, '#4fe8ff', 'left'); heartsRow(x, g.lives, 3, W - 120, 14, 32);
      };
      return g;
    },
  },

  // ---------- T2 MUNDO 3: PEGA-FRUTAS ----------
  frutas: {
    name: 'Pega-Frutas do Deserto', reward: 600, help: 'Pegue <b>40 pontos</b> de frutas em 50 segundos. Abacaxi dourado vale 5. <b>Fuja dos cactos!</b> Você tem 3 vidas.',
    controls: 'Mova o mouse/dedo ou use ← →.',
    make() {
      const W = 700, H = 800, g = { w: W, h: H, t: 0, T: 50, x: W / 2, score: 0, goal: 40, lives: 3, items: [], sp: 0, fx: [], inv: 0 };
      g.update = (dt, I) => {
        g.t += dt; g.inv -= dt;
        if (I.left) g.x -= 620 * dt; if (I.right) g.x += 620 * dt;
        if (I.moved && (I.down || !IS_TOUCH)) g.x = lerp(g.x, I.x, Math.min(1, dt * 14));
        g.x = Math.max(50, Math.min(W - 50, g.x));
        g.sp -= dt; if (g.sp <= 0) { g.sp = Math.max(0.22, 0.6 - g.t * 0.008); const r = Math.random(); g.items.push({ x: 40 + Math.random() * (W - 80), y: -30, v: 220 + g.t * 6 + Math.random() * 80, k: r < 0.08 ? 'gold' : r < 0.36 ? 'cacto' : 'fruta', c: ['#ff4a4a', '#ff9a1a', '#7dff4a', '#c06bff'][(Math.random() * 4) | 0], rot: 0 }); }
        for (const it of g.items) { it.y += it.v * dt; it.rot += dt * 3;
          if (!it.hit && it.y > H - 130 && it.y < H - 70 && Math.abs(it.x - g.x) < 60) { it.hit = true;
            if (it.k === 'cacto') { if (g.inv <= 0) { g.lives--; g.inv = 1; Audio.play('hurt'); g.fx.push({ x: it.x, y: it.y, t: 0.7, s: 'AI!', bad: true }); } }
            else { const v = it.k === 'gold' ? 5 : 1; g.score += v; Audio.play(v > 1 ? 'chest' : 'coin'); g.fx.push({ x: it.x, y: it.y, t: 0.6, s: '+' + v }); } } }
        g.items = g.items.filter(it => it.y < H + 40 && !it.hit);
        for (const f of g.fx) { f.t -= dt; f.y -= 60 * dt; } g.fx = g.fx.filter(f => f.t > 0);
        if (g.lives <= 0) { g.done = true; g.win = false; } else if (g.score >= g.goal) { g.done = true; g.win = true; } else if (g.t >= g.T) { g.done = true; g.win = false; }
      };
      g.resultText = () => `Pontos: ${g.score} de ${g.goal}.`;
      g.render = (x) => {
        const s = x.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#ffb35a'); s.addColorStop(0.5, '#ffd88a'); s.addColorStop(1, '#e8a04a'); x.fillStyle = s; x.fillRect(0, 0, W, H);
        x.fillStyle = '#ff7a3a'; circ(x, 560, 140, 70); x.fill();
        x.fillStyle = '#d88a3a'; x.beginPath(); x.moveTo(0, H - 160); for (let i = 0; i <= W; i += 50) x.lineTo(i, H - 170 - Math.sin(i * 0.02) * 30); x.lineTo(W, H); x.lineTo(0, H); x.fill();
        for (const it of g.items) {
          x.save(); x.translate(it.x, it.y); x.rotate(it.rot * 0.3);
          if (it.k === 'cacto') { rrect(x, -12, -30, 24, 60, 12); fs(x, '#3a9a4a', 4); rrect(x, -30, -12, 14, 26, 7); fs(x, '#3a9a4a', 4); rrect(x, 16, -20, 14, 22, 7); fs(x, '#3a9a4a', 4); }
          else if (it.k === 'gold') { x.drawImage(glowSprite('#ffd21f'), -50, -50, 100, 100); ell(x, 0, 6, 20, 26); fs(x, '#ffd21f', 4); star(x, 0, -24, 18, 6, 6); fs(x, '#7dff4a', 3); }
          else { circ(x, 0, 0, 20); fs(x, it.c, 4); x.fillStyle = 'rgba(255,255,255,0.5)'; circ(x, -7, -7, 5); x.fill(); rrect(x, -2, -28, 4, 10, 2); fs(x, '#6a3a1a', 2); }
          x.restore();
        }
        // cesta
        x.save(); if (g.inv > 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.4;
        drawSpr(S2.heroSprite(), g.x, H - 150, 0.8, false, 0);
        x.beginPath(); x.moveTo(g.x - 60, H - 110); x.lineTo(g.x + 60, H - 110); x.lineTo(g.x + 45, H - 60); x.lineTo(g.x - 45, H - 60); x.closePath(); fs(x, '#c88a3a', 4);
        x.strokeStyle = '#8a5a2a'; x.lineWidth = 3; for (let i = -40; i <= 40; i += 20) { x.beginPath(); x.moveTo(g.x + i, H - 108); x.lineTo(g.x + i * 0.8, H - 62); x.stroke(); }
        x.restore();
        for (const f of g.fx) txt(x, f.s, f.x, f.y, 30, f.bad ? '#ff5a5a' : '#ffd21f');
        txt(x, `Pontos: ${g.score}/${g.goal}`, 20, 30, 30, '#ffd21f', 'left'); txt(x, fmtT(Math.max(0, g.T - g.t)), W - 20, 30, 30, '#fff', 'right'); heartsRow(x, g.lives, 3, 20, 54, 28);
      };
      return g;
    },
  },

  // ---------- T2 MUNDO 4: SEQUÊNCIA ROBÓTICA ----------
  sequencia: {
    name: 'Sequência Robótica', reward: 700, help: 'O robô mostra uma sequência de luzes. <b>Repita na mesma ordem!</b> Complete as 7 rodadas. Você pode errar 2 vezes.',
    controls: 'Clique/toque nos botões ou use as teclas 1 2 3 4.',
    make() {
      const W = 700, H = 720, cols = ['#ffd21f', '#7dff4a', '#4fb3ff', '#ff4fd8'], notes = [523, 659, 784, 1046];
      const pads = [[W / 2 - 150, 300], [W / 2 + 150, 300], [W / 2 - 150, 560], [W / 2 + 150, 560]];
      const g = { w: W, h: H, t: 0, round: 1, lives: 2, seq: [], pos: 0, phase: 'wait', pt: 0.8, lit: -1, litT: 0, msg: '' };
      const add = () => g.seq.push((Math.random() * 4) | 0);
      for (let i = 0; i < 3; i++) add();
      g.update = (dt, I) => {
        g.t += dt; g.litT -= dt; if (g.litT <= 0) g.lit = -1;
        const speed = Math.max(0.28, 0.6 - g.round * 0.04);
        if (g.phase === 'wait') { g.pt -= dt; if (g.pt <= 0) { g.phase = 'show'; g.pos = 0; g.pt = 0.3; g.msg = 'Observe...'; } }
        else if (g.phase === 'show') { g.pt -= dt; if (g.pt <= 0) { if (g.pos < g.seq.length) { g.lit = g.seq[g.pos]; g.litT = speed * 0.75; Audio.play('pick'); g.pos++; g.pt = speed; } else { g.phase = 'input'; g.pos = 0; g.msg = 'Sua vez!'; } } }
        else if (g.phase === 'input') {
          let p = -1;
          for (let i = 0; i < 4; i++) if (MG.keyP('Digit' + (i + 1))) p = i;
          if (I.tap) pads.forEach(([px, py], i) => { if (Math.abs(I.x - px) < 120 && Math.abs(I.y - py) < 110) p = i; });
          if (p >= 0) {
            g.lit = p; g.litT = 0.25;
            if (p === g.seq[g.pos]) { Audio.play('xp'); g.pos++; if (g.pos >= g.seq.length) { if (g.round >= 7) { g.done = true; g.win = true; return; } g.round++; add(); g.phase = 'wait'; g.pt = 0.9; g.msg = 'Perfeito!'; Audio.play('level'); } }
            else { g.lives--; Audio.play('hurt'); g.msg = 'Errou! Veja de novo.'; if (g.lives < 0) { g.done = true; g.win = false; return; } g.phase = 'wait'; g.pt = 1.1; }
          }
        }
      };
      g.resultText = () => `Rodada alcançada: ${g.round} de 7.`;
      g.render = (x) => {
        x.fillStyle = '#3a3a4a'; x.fillRect(0, 0, W, H);
        x.strokeStyle = '#2a2a3a'; x.lineWidth = 2; for (let i = 0; i < W; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
        rrect(x, 40, 150, W - 80, 540, 30); fs(x, '#5a5a6a', 6);
        pads.forEach(([px, py], i) => { const on = g.lit === i; if (on) x.drawImage(glowSprite(cols[i]), px - 160, py - 160, 320, 320); rrect(x, px - 120, py - 105, 240, 210, 26); fs(x, on ? cols[i] : shade(cols[i], -0.55), 6); txt(x, String(i + 1), px, py, 40, on ? OUT : 'rgba(255,255,255,0.5)', 'center', on ? 0 : 4); });
        // robô
        rrect(x, W / 2 - 70, 20, 140, 100, 20); fs(x, '#9a9aaa', 5); x.fillStyle = g.phase === 'input' ? '#7dff4a' : '#ff3a3a'; circ(x, W / 2 - 30, 65, 14); x.fill(); circ(x, W / 2 + 30, 65, 14); x.fill();
        txt(x, `Rodada ${g.round}/7`, 20, 40, 28, '#ffd21f', 'left'); txt(x, 'Erros: ' + Math.max(0, 2 - g.lives) + '/2', W - 20, 40, 24, '#fff', 'right'); txt(x, g.msg, W / 2, 135, 24, '#fff');
      };
      return g;
    },
  },

  // ---------- T2 MUNDO 5: NAVE BANANA ----------
  nave: {
    name: 'Nave Banana Espacial', reward: 900, help: 'Pilote a nave por <b>60 segundos</b> e destrua <b>35 asteroides</b>. Cuidado com os tiros alienígenas! 3 vidas.',
    controls: 'Mova o mouse/dedo ou use ← →. A nave atira sozinha.',
    make() {
      const W = 600, H = 860, g = { w: W, h: H, t: 0, T: 60, x: W / 2, lives: 3, inv: 0, kills: 0, goal: 35, rocks: [], shots: [], eb: [], sp: 0, fire: 0, parts: [], stars: [...Array(60)].map(() => [Math.random() * W, Math.random() * H, Math.random() * 2 + 0.5]) };
      g.update = (dt, I) => {
        g.t += dt; g.inv -= dt;
        if (I.left) g.x -= 560 * dt; if (I.right) g.x += 560 * dt;
        if (I.moved && (I.down || !IS_TOUCH)) g.x = lerp(g.x, I.x, Math.min(1, dt * 12));
        g.x = Math.max(40, Math.min(W - 40, g.x));
        g.fire -= dt; if (g.fire <= 0) { g.fire = 0.16; g.shots.push({ x: g.x - 14, y: H - 130 }, { x: g.x + 14, y: H - 130 }); }
        g.sp -= dt; if (g.sp <= 0) { g.sp = Math.max(0.3, 0.85 - g.t * 0.009); const alien = g.t > 12 && Math.random() < 0.22; g.rocks.push({ x: 40 + Math.random() * (W - 80), y: -40, vx: (Math.random() - 0.5) * 80, vy: 120 + Math.random() * 90 + g.t * 2, r: alien ? 24 : Math.random() < 0.35 ? 38 : 24, hp: alien ? 3 : 0, alien, rot: 0, fc: 1 }); g.rocks[g.rocks.length - 1].hp ||= g.rocks[g.rocks.length - 1].r > 30 ? 4 : 2; }
        for (const s of g.shots) s.y -= 760 * dt; g.shots = g.shots.filter(s => s.y > -20 && !s.dead);
        for (const r of g.rocks) {
          r.x += r.vx * dt + (r.alien ? Math.sin(g.t * 3 + r.y * 0.01) * 120 * dt : 0); r.y += r.vy * dt; r.rot += dt; if (r.x < 20 || r.x > W - 20) r.vx *= -1;
          if (r.alien) { r.fc -= dt; if (r.fc <= 0) { r.fc = 1.4; const a = Math.atan2(H - 110 - r.y, g.x - r.x); g.eb.push({ x: r.x, y: r.y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260 }); } }
          for (const s of g.shots) if (!s.dead && Math.hypot(s.x - r.x, s.y - r.y) < r.r) { s.dead = true; r.hp--; if (r.hp <= 0 && !r.dead) { r.dead = true; g.kills++; Audio.play('boom');
            for (let i = 0; i < 10; i++) g.parts.push({ x: r.x, y: r.y, vx: (Math.random() - 0.5) * 300, vy: (Math.random() - 0.5) * 300, t: 0.5, c: r.alien ? '#7dff4a' : '#a08a7a' });
            if (r.r > 30 && !r.alien) for (const d of [-1, 1]) g.rocks.push({ x: r.x, y: r.y, vx: d * 120, vy: r.vy, r: 22, hp: 1, rot: 0, fc: 9 }); } else Audio.play('hit'); }
          if (!r.dead && Math.hypot(r.x - g.x, r.y - (H - 100)) < r.r + 26 && g.inv <= 0) { g.lives--; g.inv = 1.4; r.dead = true; Audio.play('hurt'); }
        }
        g.rocks = g.rocks.filter(r => !r.dead && r.y < H + 50);
        for (const b of g.eb) { b.x += b.vx * dt; b.y += b.vy * dt; if (Math.hypot(b.x - g.x, b.y - (H - 100)) < 24 && g.inv <= 0) { g.lives--; g.inv = 1.4; b.dead = true; Audio.play('hurt'); } }
        g.eb = g.eb.filter(b => !b.dead && b.y < H + 20 && b.y > -20);
        for (const p of g.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; } g.parts = g.parts.filter(p => p.t > 0);
        for (const s of g.stars) { s[1] += s[2] * 60 * dt; if (s[1] > H) s[1] = 0; }
        if (g.lives <= 0) { g.done = true; g.win = false; } else if (g.t >= g.T) { g.done = true; g.win = g.kills >= g.goal; }
      };
      g.resultText = () => `Asteroides destruídos: ${g.kills} de ${g.goal}.`;
      g.render = (x) => {
        x.fillStyle = '#0a0420'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; for (const s of g.stars) { circ(x, s[0], s[1], s[2]); x.fill(); }
        x.fillStyle = '#5a2a9a'; circ(x, 480, 200, 70); x.fill(); x.fillStyle = '#7a4aba'; circ(x, 460, 180, 22); x.fill();
        for (const r of g.rocks) { x.save(); x.translate(r.x, r.y); x.rotate(r.rot);
          if (r.alien) drawSpr(S2.enemySprite(S2E.alien), 0, 0, 0.9, false, -r.rot);
          else { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, rr = r.r * (0.8 + ((i * 7) % 3) * 0.1); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); fs(x, '#8a7a6a', 4); x.fillStyle = '#6a5a4a'; circ(x, -r.r * 0.3, -r.r * 0.2, r.r * 0.2); x.fill(); }
          x.restore(); }
        for (const s of g.shots) { x.fillStyle = '#ffe14a'; rrect(x, s.x - 3, s.y - 10, 6, 20, 3); x.fill(); }
        for (const b of g.eb) { circ(x, b.x, b.y, 8); fs(x, '#7dff4a', 3); }
        for (const p of g.parts) { x.fillStyle = p.c; circ(x, p.x, p.y, 5); x.fill(); }
        x.save(); if (g.inv > 0 && Math.sin(g.t * 40) > 0) x.globalAlpha = 0.4;
        const sy = H - 100; x.fillStyle = '#ff8a1a'; ell(x, g.x, sy + 44, 10, 16 + Math.random() * 8); x.fill();
        x.beginPath(); x.moveTo(g.x, sy - 50); x.lineTo(g.x + 40, sy + 30); x.lineTo(g.x - 40, sy + 30); x.closePath(); fs(x, '#d8e0f0', 5);
        circ(x, g.x, sy - 4, 18); fs(x, '#7fe8ff', 4); drawSpr(S2.heroSprite(), g.x, sy - 6, 0.32, false, 0); x.restore();
        txt(x, `Asteroides: ${g.kills}/${g.goal}`, 20, 30, 28, '#ffd21f', 'left'); txt(x, fmtT(Math.max(0, g.T - g.t)), W - 20, 30, 28, '#fff', 'right'); heartsRow(x, g.lives, 3, 20, 54, 28);
      };
      return g;
    },
  },
};

// ---------- Desafio Final (fim da Temporada 1) ----------
function startFinalChallenge(after) {
  MG.start('pista', win => {
    if (win) {
      const first = !save.season2; save.season2 = true; grantAch('final_clear'); writeSave();
      msgBox('VOCÊ ZEROU BANANA SURVIVORS!', `<p style="font-size:20px">As 5.000 moedas são suas! O pomar está salvo.</p>${first ? '<p style="font-size:22px;color:var(--yel)"><b>TEMPORADA 2 DESBLOQUEADA!</b><br>Banana dos Tiros: 5 mundos novos com outra mecânica e um minigame em cada mundo.</p>' : ''}`,
        [[first ? 'Ir para a Temporada 2' : 'Menu', 'grn', () => { G = null; STATE = 'menu'; UI.go(first ? 's2' : 'title'); }]]);
      Audio.play('evolve');
    } else if (after) after(false);
    else { G = null; STATE = 'menu'; UI.go('worlds'); }
  });
}
$('mgpause').onclick = () => MG.pause();
