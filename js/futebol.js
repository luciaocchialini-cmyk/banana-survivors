// ================== ARENA 3x3: MODO FUTEBOL BANANA ⚽ ==================
// Uma bola no meio. Encoste para conduzir, atire nela para chutar forte.
// Quem fizer 2 gols vence; se o tempo acabar, vence quem tiver mais gols.
'use strict';
AR_MODES.futebol = { n: 'Futebol Banana', i: '⚽', d: 'Leve a bola até o gol rival: encoste para conduzir e atire nela para chutar forte! Quem fizer 2 gols vence.', time: 150 };
const FB = { R: 17, GOALS: 2, MOUTH: 115, NET: 34 };
const fbGoalY = y => Math.abs(y - AR_H / 2) < FB.MOUTH;
(function () {
  // ---------- bola ----------
  const solid = (x, y, r) => {
    if (y - r < 0 || y + r > AR_H) return true;
    if ((x - r < 0 || x + r > AR_W) && !fbGoalY(y)) return true;
    return Arena.hitsWall(fbGoalY(y) ? Math.max(r + 1, Math.min(AR_W - r - 1, x)) : x, y, r);
  };
  const kick = (B, vx, vy, max) => { B.vx += vx; B.vy += vy; const s = Math.hypot(B.vx, B.vy), m = max || 1100; if (s > m) { B.vx *= m / s; B.vy *= m / s; } B.still = 0; };
  Arena.fbReset = function (all) {
    const A = this.A; A.ball = { x: AR_W / 2, y: AR_H / 2, vx: 0, vy: 0, r: FB.R, still: 0, hold: 1.2 };
    if (all) for (const u of A.units) { const [x, y] = this.spawnPos(u.team, u.slot); if (!u.dead) Object.assign(u, { x, y, kx: 0, ky: 0, dash: null, lock: 0.7 }); u.net = null; }
  };
  Arena.fbGoal = function (team) {
    const A = this.A; A.score[team]++; A.goalT = 2.2; A.goalTeam = team;
    A.fx.push({ ring: 1, x: A.ball.x, y: A.ball.y, r: 160, t: 0.6, T: 0.6, col: '#ffd21f', fill: 1 });
    Audio.play(team === A.me.team ? 'win' : 'warn'); this.goalBanner(team);
    if (A.score[team] >= FB.GOALS) { A.ball.vx = A.ball.vy = 0; return this.endTeam(team); }
    this.fbReset(true);
  };
  Arena.goalBanner = function (team) { const A = this.A; UI.banner('GOOOL!', team === A.me.team ? 'Gol do seu time! ⚽' : 'Gol dos rivais...', team === A.me.team ? '#7dff4a' : '#ff4a5a', true); };
  Arena.fbBall = function (dt) {
    const A = this.A, B = A.ball; if (!B || A.over) return;
    if (B.hold > 0) { B.hold -= dt; B.x = AR_W / 2; B.y = AR_H / 2; B.vx = B.vy = 0; return; }
    // bananas encostando conduzem a bola
    for (const u of A.units) {
      if (u.dead) continue; const dx = B.x - u.x, dy = B.y - u.y, d = Math.hypot(dx, dy) || 1, min = u.r + B.r;
      if (d < min) {
        const nx = dx / d, ny = dy / d; if (!solid(u.x + nx * min, u.y + ny * min, B.r)) { B.x = u.x + nx * min; B.y = u.y + ny * min; }
        const sp = u.dash ? 900 : Math.min(420, Math.max(270, Math.hypot(u.vx || 0, u.vy || 0) * 1.35));
        if (B.vx * nx + B.vy * ny < sp) { B.vx = nx * sp; B.vy = ny * sp; } B.last = u; B.still = 0;
      }
    }
    // tiros chutam a bola
    for (const p of A.projs) {
      if (p.lob || p.dead || p.ballHit) continue;
      if (Math.hypot(p.x - B.x, p.y - B.y) < B.r + p.r) { const s = Math.hypot(p.vx, p.vy) || 1; kick(B, p.vx / s * (p.big ? 1000 : 480), p.vy / s * (p.big ? 1000 : 480), p.big ? 1300 : 1000); B.last = p.src; p.ballHit = true; if (!p.pierce) p.dead = true; Audio.play('hit'); }
    }
    A.projs = A.projs.filter(p => !p.dead);
    // explosões e tornados empurram a bola
    for (const f of A.fx) {
      if (!f.ring || f.ballDone) continue; f.ballDone = true;
      if (!(f.fill || f.r === 220)) continue;
      const dx = B.x - f.x, dy = B.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < f.r + B.r) kick(B, dx / d * 700, dy / d * 700, 1100);
    }
    // move com quique nas paredes
    const steps = Math.ceil(Math.hypot(B.vx, B.vy) * dt / 10) || 1, sd = dt / steps;
    for (let i = 0; i < steps; i++) {
      const nx = B.x + B.vx * sd; if (solid(nx, B.y, B.r)) B.vx *= -0.75; else B.x = nx;
      const ny = B.y + B.vy * sd; if (solid(B.x, ny, B.r)) B.vy *= -0.75; else B.y = ny;
    }
    const f = Math.pow(0.45, dt); B.vx *= f; B.vy *= f; B.spin = (B.spin || 0) + (B.vx + B.vy) * dt * 0.02;
    // gol!
    if (fbGoalY(B.y)) { if (B.x < FB.NET * 0.6) return this.fbGoal(1); if (B.x > AR_W - FB.NET * 0.6) return this.fbGoal(0); }
    // bola presa: volta para o meio
    if (Math.hypot(B.vx, B.vy) < 5) { B.still += dt; if (B.still > 14 && !A.units.some(u => !u.dead && Math.hypot(u.x - B.x, u.y - B.y) < 200)) { this.fbReset(false); B.hold = 0.6; } } else B.still = 0;
  };

  // ---------- laço ----------
  const oUpd = Arena.update;
  Arena.update = function (dt) {
    const A = this.A; if (A && A.mode === 'futebol' && !A.ball) this.fbReset(false);
    if (A && A.mode === 'futebol') A.goalT = Math.max(0, (A.goalT || 0) - dt);
    oUpd.call(this, dt);
    if (this.A && this.A.mode === 'futebol' && !this.A.over) this.fbBall(dt);
  };
  const oKo = Arena.ko;
  Arena.ko = function (v, src) { oKo.call(this, v, src); if (this.A.mode === 'futebol') v.respT = 3; };
  // ---------- robôs jogadores ----------
  const oBot = Arena.bot;
  Arena.bot = function (u, dt) {
    const A = this.A, B = A.ball; if (A.mode !== 'futebol' || !B) return oBot.call(this, u, dt);
    const ai = u.ai, k = u.k, gx = u.team ? -40 : AR_W + 40, gy = AR_H / 2, own = u.team ? AR_W : 0;
    const mates = A.units.filter(v => v.team === u.team && !v.dead), db = Math.hypot(B.x - u.x, B.y - u.y);
    const closest = mates.reduce((a, v) => Math.hypot(B.x - v.x, B.y - v.y) < Math.hypot(B.x - a.x, B.y - a.y) ? v : a, u);
    const ownHalf = u.team ? B.x > AR_W / 2 : B.x < AR_W / 2, keeper = u.slot === 2 && mates.length > 1;
    const lowHp = u.hp < u.max * 0.3;
    let role = closest === u || db < 380 ? 'ball' : keeper && ownHalf ? 'guard' : 'fight';
    if (lowHp && db > 150) role = 'fight';
    if (role === 'fight') return oBot.call(this, u, dt);
    let mx = 0, my = 0;
    if (role === 'guard') { const tx = own + (B.x - own) * 0.35, ty = gy + (B.y - gy) * 0.5; [mx, my] = Math.hypot(tx - u.x, ty - u.y) > 20 ? this.steer(u, tx, ty) : [0, 0]; }
    else {
      const dgx = gx - B.x, dgy = gy - B.y, dl = Math.hypot(dgx, dgy) || 1, ux = dgx / dl, uy = dgy / dl;
      const bx = B.x - ux * (u.r + B.r + 4), by = B.y - uy * (u.r + B.r + 4);
      const ahead = (u.x - B.x) * ux + (u.y - B.y) * uy;
      if (ahead > -6) { const side = ((u.x - B.x) * -uy + (u.y - B.y) * ux) >= 0 ? 1 : -1; [mx, my] = this.steer(u, B.x - ux * 55 + -uy * 60 * side, B.y - uy * 55 + ux * 60 * side); }
      else if (Math.hypot(bx - u.x, by - u.y) > 14) [mx, my] = this.steer(u, bx, by);
      else { mx = ux; my = uy; }
      // chute forte: atira na bola quando está alinhada com o gol
      ai.react -= dt;
      const ab = Math.atan2(B.y - u.y, B.x - u.x), ag = Math.atan2(uy, ux); let da = Math.abs(ab - ag); if (da > Math.PI) da = 2 * Math.PI - da;
      if (k.atk !== 'bomba' && db < 300 && da < 0.45 && ai.react <= 0 && u.ammo >= 1 && this.los(u.x, u.y, B.x, B.y)) { if (this.shoot(u, ab, db)) ai.react = 0.5 + Math.random() * 0.4; }
    }
    // atira em rival perto
    const foes = A.units.filter(v => v.team !== u.team && !v.dead && this.visible(v, u.team));
    let t = null, td = 1e9; for (const v of foes) { const d = Math.hypot(v.x - u.x, v.y - u.y); if (d < td) { td = d; t = v; } }
    ai.react -= dt * 0.5;
    if (t && td < AR_ATK[k.atk].range * 0.75 && ai.react <= 0 && (k.atk === 'bomba' || this.los(u.x, u.y, t.x, t.y))) {
      const ang = Math.atan2(t.y - u.y, t.x - u.x) + (Math.random() - 0.5) * (0.5 - A.skill * 0.36);
      if (u.sup >= 1 && k.sup !== 'cura' && td < 300) this.useSuper(u, ang, td); else if (this.shoot(u, ang, td)) ai.react = 0.6 + (1 - A.skill) * 0.5 + Math.random() * 0.3;
    }
    if (Math.hypot(u.x - ai.lx, u.y - ai.ly) < 1 && (mx || my)) { ai.stuck += dt; if (ai.stuck > 0.4) { ai.stuck = 0; ai.unstick = 0.4; ai.ua = Math.random() * 6.28; } } else ai.stuck = 0;
    if (ai.unstick > 0) { ai.unstick -= dt; mx = Math.cos(ai.ua); my = Math.sin(ai.ua); }
    ai.lx = u.x; ai.ly = u.y;
    const ml = Math.hypot(mx, my); if (ml > 0) this.move(u, mx / ml * k.spd, my / ml * k.spd, dt);
  };

  // ---------- desenho ----------
  const drawBall = (ctx, B) => {
    ctx.save(); ctx.translate(B.x, B.y); ell(ctx, 3, B.r * 0.9, B.r, B.r * 0.4); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
    ctx.rotate(B.spin || 0); circ(ctx, 0, 0, B.r); fs(ctx, '#fff', 3);
    ctx.save(); circ(ctx, 0, 0, B.r); ctx.clip(); ctx.fillStyle = '#1a1024';
    ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; ctx.lineTo(Math.cos(a) * B.r * 0.38, Math.sin(a) * B.r * 0.38); } ctx.fill();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; circ(ctx, Math.cos(a) * B.r * 1.02, Math.sin(a) * B.r * 1.02, B.r * 0.3); ctx.fill(); }
    ctx.restore(); ctx.restore();
  };
  const oRender = Arena.render;
  Arena.render = function () {
    oRender.call(this);
    const A = this.A; if (!A || A.mode !== 'futebol' || !A.ball) return;
    const ctx = $('arcv').getContext('2d'), z = this.zoom, W = innerWidth, H = innerHeight, me = A.me;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-A.cam.x, -A.cam.y);
    // linhas do campo e gols
    ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.setLineDash([18, 14]);
    ctx.beginPath(); ctx.moveTo(AR_W / 2, 0); ctx.lineTo(AR_W / 2, AR_H); ctx.stroke(); ctx.setLineDash([]); circ(ctx, AR_W / 2, AR_H / 2, 90); ctx.stroke(); ctx.restore();
    for (const t of [0, 1]) {
      const x0 = t ? AR_W - FB.NET : 0, y0 = AR_H / 2 - FB.MOUTH, col = t === me.team ? '#3aa0ff' : '#ff4a5a';
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x0, y0, FB.NET, FB.MOUTH * 2);
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; for (let y = y0; y <= y0 + FB.MOUTH * 2; y += 12) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + FB.NET, y); ctx.stroke(); } for (let x = x0; x <= x0 + FB.NET; x += 12) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + FB.MOUTH * 2); ctx.stroke(); }
      const px = t ? AR_W - FB.NET : FB.NET; for (const py of [y0, y0 + FB.MOUTH * 2]) { circ(ctx, px, py, 9); fs(ctx, col, 3); }
      ctx.lineWidth = 8; ctx.strokeStyle = '#1a1024'; ctx.beginPath(); ctx.moveTo(px, y0); ctx.lineTo(px, y0 + FB.MOUTH * 2); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke();
      ctx.restore();
    }
    drawBall(ctx, A.ball);
    // seta para a bola quando ela está fora da tela
    const hw = W / 2 / z, hh = H / 2 / z, B = A.ball;
    if (Math.abs(B.x - A.cam.x) > hw - 20 || Math.abs(B.y - A.cam.y) > hh - 20) {
      const a = Math.atan2(B.y - A.cam.y, B.x - A.cam.x), ex = A.cam.x + Math.max(-hw + 40, Math.min(hw - 40, Math.cos(a) * 1e4)), ey = A.cam.y + Math.max(-hh + 40, Math.min(hh - 40, Math.sin(a) * 1e4));
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-8, -16); ctx.lineTo(-8, 16); ctx.closePath(); fs(ctx, '#fff', 3); ctx.rotate(-a); ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚽', -Math.cos(a) * 26, -Math.sin(a) * 26); ctx.restore();
    }
  };

  // ---------- online ----------
  if (typeof Net !== 'undefined') {
    const oSnapTick = Net.hostTick;
    Net.hostTick = function (dt) {
      const A = Arena.A; if (!A || !this.host || !this.conns.length) return;
      const before = this.snapT; oSnapTick.call(this, dt);
      if (A.mode === 'futebol' && A.ball && this.snapT > before) { const B = A.ball; this.bcast({ t: 'ball', b: [Math.round(B.x), Math.round(B.y), Math.round(B.vx), Math.round(B.vy), B.hold > 0 ? 1 : 0] }); }
    };
    const oData = Net.clientData;
    Net.clientData = function (d) {
      if (d && d.t === 'ball') { const A = Arena.A; if (A && A.client) { const b = d.b; if (!A.ball) A.ball = { r: FB.R, spin: 0 }; Object.assign(A.ball, { x: b[0], y: b[1], vx: b[2], vy: b[3], hold: b[4] }); } this.hostSeen = performance.now(); return; }
      const A = Arena.A, s0 = A && A.mode === 'futebol' && A.client ? A.score.slice() : null;
      const r = oData.call(this, d);
      if (s0 && d && d.t === 'snap' && Arena.A) { for (const t of [0, 1]) if (Arena.A.score[t] > s0[t]) { Arena.goalBanner(t); Audio.play(t === Arena.A.me.team ? 'win' : 'warn'); } }
      return r;
    };
    const oCU = Arena.clientUpdate;
    Arena.clientUpdate = function (dt) {
      oCU.call(this, dt); const A = this.A, B = A && A.ball;
      if (B && !B.hold) { B.x += B.vx * dt; B.y += B.vy * dt; const f = Math.pow(0.45, dt); B.vx *= f; B.vy *= f; B.spin = (B.spin || 0) + (B.vx + B.vy) * dt * 0.02; }
    };
  }
})();
