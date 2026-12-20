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

};

// ---------- Desafio Final (fim da Temporada 1) ----------
function startFinalChallenge(after) {
  MG.start('pista', win => {
    if (win) {
      const first = !save.season2; save.season2 = true; grantAch('final_clear'); writeSave();
      msgBox('VOCÊ ZEROU BANANA SURVIVORS!', `<p style="font-size:20px">As 5.000 moedas são suas! O pomar está salvo.</p>${first ? '<p style="font-size:22px;color:var(--yel)"><b>TEMPORADA 2 DESBLOQUEADA!</b><br>Defenda a Árvore: 5 mundos novos onde você constrói torres para proteger a árvore de bananas.</p>' : ''}`,
        [[first ? 'Ir para a Temporada 2' : 'Menu', 'grn', () => { G = null; STATE = 'menu'; UI.go(first ? 's2' : 'title'); }]]);
      Audio.play('evolve');
    } else if (after) after(false);
    else { G = null; STATE = 'menu'; UI.go('worlds'); }
  });
}
$('mgpause').onclick = () => MG.pause();
