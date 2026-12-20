// ===== TELA DE CARREGAMENTO ANIMADA =====
// Prepara os desenhos de todos os personagens, monstros e lançamentos enquanto mostra
// foguetes, a fralda de cocô, o relógio, as bananas e os 4 mundos desfilando.
(function () {
  const box = document.getElementById('loader'); if (!box) return;
  const c = document.getElementById('ldc'), x = c.getContext('2d');
  const bar = document.getElementById('ldfill'), pct = document.getElementById('ldpct'), tip = document.getElementById('ldtip'), go = document.getElementById('ldgo');
  let W = 0, H = 0, D = 1;
  function fit() { D = Math.min(2, window.devicePixelRatio || 1); W = window.innerWidth || 800; H = window.innerHeight || 600; c.width = Math.round(W * D); c.height = Math.round(H * D); }
  fit(); window.addEventListener('resize', fit);

  // ---------- trabalho real: pré-desenhar tudo ----------
  const jobs = [];
  for (const ch of CHARACTERS) jobs.push(() => charSprite(ch.id));
  for (const e of ENEMIES) if (e.kind !== 'normal' || jobs.length % 2) jobs.push(() => enemySprite(e.id));
  for (const w of WEAPONS) jobs.push(() => iconURL(w.icon, w.color, 96));
  for (const p of PASSIVES) jobs.push(() => iconURL(p.icon, p.color, 96));
  for (const k of ['diaper', 'fastclock', 'stinksock', 'epeel', 'peel', 'banana', 'gift', 'star', 'nuke', 'bolt']) jobs.push(() => projSprite(k, '#ffd21f'));
  const total = jobs.length; let done = 0;
  const t0 = performance.now(), MIN = 3.2; // segundos mínimos de animação
  const ready = [];

  const TIPS = [
    'Dica: fique em cima da Torre da Sorte para girar o dado!',
    'Dica: o Relógio Adiantado pula 1 minuto da partida.',
    'Dica: a Casca Elétrica paralisa os monstros por 10 segundos.',
    'Dica: derrote o chefão dos 3 mundos para abrir o portal secreto.',
    'Dica: a Meia Fedida explode num fedor de 30 de dano.',
    'Dica: a Banana Galáctica é a mais forte de todas!',
    'Dica: evolua um lançamento no nível 8 com o item certo.',
    'Dica: a Lojinha de Natal tem itens que só existem lá.',
  ];
  let tipI = (Math.random() * TIPS.length) | 0, tipT = 0; tip.textContent = TIPS[tipI];

  // ---------- cena ----------
  const WORLD_COLS = [['#4f9a3a', '#3f8a30', 'Floresta'], ['#d8eefa', '#b8daf0', 'Gelo'], ['#4a2a26', '#ff6a1a', 'Vulcão'], ['#1c1240', '#3affe0', 'Cosmos']];
  const ITEMS = [['diaper', '#8a5a2a'], ['fastclock', '#ffd21f'], ['stinksock', '#9ad83a'], ['epeel', '#7fe8ff'], ['banana', '#ffe14a'], ['peel', '#ffe14a'], ['gift', '#3ac85a'], ['star', '#ffd21f']];
  const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 1.8, p: Math.random() * 6 }));
  const flyers = [], rockets = [], smoke = [];
  let T = 0, spawnF = 0, spawnR = 1.2, scroll = 0, finished = false, closing = 0;

  function circ(cx, cy, r) { x.beginPath(); x.arc(cx, cy, Math.max(0.1, r), 0, Math.PI * 2); }
  function rocket(r) {
    x.save(); x.translate(r.x, r.y); x.rotate(r.a + Math.PI / 2); const s = r.s;
    // chama
    const fl = 1 + Math.sin(T * 40 + r.p) * 0.25;
    x.fillStyle = '#ff6a1a'; x.beginPath(); x.moveTo(-s * 0.22, s * 0.55); x.quadraticCurveTo(0, s * (1.25 * fl), s * 0.22, s * 0.55); x.fill();
    x.fillStyle = '#ffe14a'; x.beginPath(); x.moveTo(-s * 0.12, s * 0.55); x.quadraticCurveTo(0, s * (0.95 * fl), s * 0.12, s * 0.55); x.fill();
    // aletas
    x.fillStyle = r.col; x.strokeStyle = '#1a1024'; x.lineWidth = s * 0.06; x.lineJoin = 'round';
    for (const k of [-1, 1]) { x.beginPath(); x.moveTo(k * s * 0.25, s * 0.1); x.lineTo(k * s * 0.5, s * 0.6); x.lineTo(k * s * 0.2, s * 0.5); x.closePath(); x.fill(); x.stroke(); }
    // corpo
    x.beginPath(); x.moveTo(0, -s * 0.75); x.quadraticCurveTo(s * 0.36, -s * 0.3, s * 0.28, s * 0.5); x.lineTo(-s * 0.28, s * 0.5); x.quadraticCurveTo(-s * 0.36, -s * 0.3, 0, -s * 0.75); x.closePath();
    x.fillStyle = '#f4f0ff'; x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0, -s * 0.75); x.quadraticCurveTo(s * 0.2, -s * 0.55, s * 0.24, -s * 0.38); x.lineTo(-s * 0.24, -s * 0.38); x.quadraticCurveTo(-s * 0.2, -s * 0.55, 0, -s * 0.75); x.fillStyle = r.col; x.fill(); x.stroke();
    // janela com banana piloto
    circ(0, -s * 0.05, s * 0.2); x.fillStyle = '#9adfff'; x.fill(); x.stroke();
    if (r.pilot) { x.save(); circ(0, -s * 0.05, s * 0.18); x.clip(); x.rotate(-(r.a + Math.PI / 2)); const ps = s * 0.55; x.drawImage(r.pilot.c, -ps / 2, -ps / 2 - s * 0.02, ps, ps); x.restore(); }
    x.restore();
  }
  function bigClock(cx, cy, R) {
    x.save(); x.globalAlpha = 0.18; x.translate(cx, cy);
    circ(0, 0, R); x.fillStyle = '#ffd21f'; x.fill(); circ(0, 0, R * 0.86); x.fillStyle = '#2a1060'; x.fill();
    x.strokeStyle = '#ffd21f'; x.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.lineWidth = R * 0.04; x.beginPath(); x.moveTo(Math.cos(a) * R * 0.7, Math.sin(a) * R * 0.7); x.lineTo(Math.cos(a) * R * 0.8, Math.sin(a) * R * 0.8); x.stroke(); }
    const a1 = T * 6, a2 = T * 0.6; x.lineWidth = R * 0.05; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a1) * R * 0.65, Math.sin(a1) * R * 0.65); x.stroke();
    x.lineWidth = R * 0.08; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a2) * R * 0.45, Math.sin(a2) * R * 0.45); x.stroke();
    x.restore();
  }
  function worldStrip(y0, h) {
    // 4 mundos lado a lado, rolando
    const pw = Math.max(260, W * 0.5), total = pw * 4; const off = scroll % total;
    for (let k = -1; k < Math.ceil(W / pw) + 2; k++) {
      const idx = ((Math.floor((k * pw + off) / pw) % 4) + 4) % 4, px = k * pw - (off % pw);
      const wc = WORLD_COLS[idx];
      const g = x.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, wc[0]); g.addColorStop(1, '#120a26'); x.fillStyle = g; x.fillRect(px, y0, pw + 1, h);
      x.save(); x.beginPath(); x.rect(px, y0 - h, pw, h * 2); x.clip();
      for (let i = 0; i < 4; i++) {
        const dx = px + pw * (0.12 + i * 0.25), by = y0 + 4;
        if (idx === 0) { x.fillStyle = '#7a4a2a'; x.fillRect(dx - 5, by - 30, 10, 30); x.fillStyle = i % 2 ? '#3fa03c' : '#2f8a34'; circ(dx, by - 40, 22); x.fill(); x.fillStyle = '#ffd83a'; circ(dx + 8, by - 34, 5); x.fill(); }
        else if (idx === 1) { x.fillStyle = '#9ae0ff'; x.beginPath(); x.moveTo(dx - 16, by); x.lineTo(dx - 4, by - 50); x.lineTo(dx + 4, by - 26); x.lineTo(dx + 12, by - 44); x.lineTo(dx + 18, by); x.fill(); x.fillStyle = '#fff'; x.fillRect(dx - 18, by - 3, 36, 4); }
        else if (idx === 2) { x.fillStyle = '#3a201c'; x.beginPath(); x.moveTo(dx - 30, by); x.lineTo(dx - 9, by - 42); x.lineTo(dx + 9, by - 42); x.lineTo(dx + 30, by); x.fill(); x.fillStyle = '#ff6a1a'; x.fillRect(dx - 9, by - 44, 18, 5); if ((T * 3 + i) % 1 < 0.5) { x.fillStyle = 'rgba(255,140,30,0.7)'; circ(dx, by - 52 - ((T * 40 + i * 9) % 20), 4); x.fill(); } }
        else { x.fillStyle = '#5a4a7a'; circ(dx, by - 16, 15); x.fill(); x.fillStyle = '#3a2a5a'; circ(dx - 4, by - 19, 4); x.fill(); x.fillStyle = '#3affe0'; x.beginPath(); x.moveTo(dx + 22, by); x.lineTo(dx + 27, by - 34); x.lineTo(dx + 32, by); x.fill(); }
      }
      x.fillStyle = 'rgba(255,255,255,0.85)'; x.font = `${Math.round(h * 0.16)}px "Lilita One", sans-serif`; x.textAlign = 'center'; x.fillText(wc[2], px + pw / 2, y0 + h * 0.62);
      x.restore();
    }
    x.fillStyle = '#1a1024'; x.fillRect(0, y0 - 3, W, 5);
  }
  function parade(y) {
    // todos os personagens marchando, monstros e chefões correndo atrás
    if (!ready.length) return;
    const gap = Math.max(70, H * 0.1), sz = Math.max(64, H * 0.13), n = Math.ceil(W / gap) + 2, sp = T * 70;
    for (let i = 0; i < n; i++) {
      const L = n * gap, k = i + Math.floor((i * gap + sp) / L) * n, px = W + gap - ((i * gap + sp) % L);
      const item = ready[((k % ready.length) + ready.length) % ready.length];
      const hop = Math.abs(Math.sin(T * 7 + k)) * sz * 0.12;
      x.fillStyle = 'rgba(0,0,0,0.25)'; x.beginPath(); x.ellipse(px, y + 2, sz * 0.22, sz * 0.06, 0, 0, Math.PI * 2); x.fill();
      const s = item.big ? sz * 1.25 : sz; x.save(); x.translate(px, y - s * 0.38 - hop); if (!item.enemy) x.scale(-1, 1); x.rotate(Math.sin(T * 7 + k) * 0.08); x.drawImage(item.spr.c, -s / 2, -s / 2, s, s); x.restore();
    }
  }

  function frame(now) {
    if (!box.isConnected) return;
    const dt = Math.min(0.05, (now - (frame.last || now)) / 1000); frame.last = now; T += dt;
    // trabalho em lotes (sem travar a animação)
    const until = performance.now() + 10;
    while (done < total && performance.now() < until) { try { jobs[done](); } catch (e) { } done++; }
    if ((frame.n = (frame.n || 0) + 1) % 20 === 1) { ready.length = 0; const bs = ENEMIES.filter(e => (e.kind === 'boss' || e.kind === 'mini') && SPRITES.en[e.id]); let b = 0; CHARACTERS.forEach((ch, i) => { if (!SPRITES.ch[ch.id]) return; ready.push({ spr: SPRITES.ch[ch.id] }); if (i % 3 === 2 && bs.length) { const e = bs[b++ % bs.length]; ready.push({ spr: SPRITES.en[e.id], enemy: true, big: e.kind === 'boss' }); } }); }
    const el = (performance.now() - t0) / 1000;
    const prog = Math.min(done / total, el / MIN);
    bar.style.width = (prog * 100).toFixed(1) + '%'; pct.textContent = Math.floor(prog * 100) + '%';
    if (prog >= 1 && !finished) { finished = true; box.classList.add('done'); go.style.display = 'block'; }
    tipT += dt; if (tipT > 2.6) { tipT = 0; tipI = (tipI + 1) % TIPS.length; tip.style.opacity = 0; setTimeout(() => { tip.textContent = TIPS[tipI]; tip.style.opacity = 1; }, 250); }

    x.setTransform(D, 0, 0, D, 0, 0);
    // fundo
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12062e'); g.addColorStop(0.6, '#3d1f78'); g.addColorStop(1, '#22104a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.translate(W / 2, H * 0.36); x.rotate(T * 0.15);
    for (let i = 0; i < 18; i++) { x.rotate(Math.PI / 9); x.fillStyle = i % 2 ? 'rgba(255,210,31,0.07)' : 'rgba(192,107,255,0.06)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.max(W, H), -Math.max(W, H) * 0.18); x.lineTo(Math.max(W, H), Math.max(W, H) * 0.18); x.fill(); }
    x.restore();
    for (const s of stars) { x.globalAlpha = 0.4 + Math.sin(T * 3 + s.p) * 0.4; x.fillStyle = '#fff'; circ(s.x * W, s.y * H * 0.8, s.s); x.fill(); } x.globalAlpha = 1;
    bigClock(W * 0.5, H * 0.36, Math.min(W, H) * 0.3);
    // foguetes
    spawnR -= dt; if (spawnR <= 0) { spawnR = 0.9 + Math.random() * 1.3; const left = Math.random() < 0.5; const pilots = CHARACTERS.filter(ch => SPRITES.ch[ch.id]); rockets.push({ x: left ? -60 : W + 60, y: H * (0.55 + Math.random() * 0.3), vx: (left ? 1 : -1) * (220 + Math.random() * 160), vy: -(140 + Math.random() * 140), s: 50 + Math.random() * 40, col: ['#ff3a5a', '#7a4ad8', '#3ac85a', '#4fb3ff', '#ffb21a'][(Math.random() * 5) | 0], p: Math.random() * 9, pilot: pilots.length ? SPRITES.ch[pilots[(Math.random() * pilots.length) | 0].id] : null }); }
    for (const r of rockets) { r.vy += 30 * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.a = Math.atan2(r.vy, r.vx); if (Math.random() < 0.8) smoke.push({ x: r.x - Math.cos(r.a) * r.s * 0.6, y: r.y - Math.sin(r.a) * r.s * 0.6, r: 6 + Math.random() * 6, t: 1 }); }
    for (const sm of smoke) { sm.t -= dt * 1.2; sm.r += dt * 18; x.globalAlpha = Math.max(0, sm.t) * 0.5; x.fillStyle = '#e8e0ff'; circ(sm.x, sm.y, sm.r); x.fill(); } x.globalAlpha = 1;
    for (const r of rockets) rocket(r);
    for (let i = rockets.length - 1; i >= 0; i--) if (rockets[i].y < -120 || rockets[i].x < -200 || rockets[i].x > W + 200) rockets.splice(i, 1);
    for (let i = smoke.length - 1; i >= 0; i--) if (smoke[i].t <= 0) smoke.splice(i, 1);
    // itens voando: fralda, relógio, meia, casca, bananas
    spawnF -= dt; if (spawnF <= 0) { spawnF = 0.18; const it = ITEMS[(Math.random() * ITEMS.length) | 0]; flyers.push({ x: Math.random() * W, y: H + 40, vx: (Math.random() - 0.5) * 160, vy: -(380 + Math.random() * 260), r: 0, vr: (Math.random() - 0.5) * 8, s: 48 + Math.random() * 36, it }); }
    for (const f of flyers) { f.vy += 260 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.r += f.vr * dt; x.save(); x.translate(f.x, f.y); x.rotate(f.r); x.drawImage(projSprite(f.it[0], f.it[1]), -f.s / 2, -f.s / 2, f.s, f.s); x.restore(); }
    for (let i = flyers.length - 1; i >= 0; i--) if (flyers[i].y > H + 80 && flyers[i].vy > 0) flyers.splice(i, 1);
    // mundos + desfile
    const sh = Math.max(80, H * 0.16); scroll += dt * 90;
    worldStrip(H - sh, sh);
    parade(H - sh + 2);
    // fade de saída
    if (closing) { closing = Math.min(1, closing + dt * 2.5); box.style.opacity = 1 - closing; if (closing >= 1) { box.remove(); return; } }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function start() { if (!finished || closing) return; try { Audio.init(); Audio.play('level'); } catch (e) { } closing = 0.01; try { if (window.showFort) showFort(); } catch (e) { } }
  box.addEventListener('pointerdown', start);
  window.addEventListener('keydown', function k(e) { if (finished) { start(); window.removeEventListener('keydown', k); } });
})();
