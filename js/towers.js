// ===== TORRES DA SORTE (Temporada 1) =====
// 3 torres por partida: canto inferior esquerdo, centro lá em cima e canto inferior direito.
// Fique na plataforma da torre para girar o dado: DADO FESTIVO (50%), AZAR (40%) ou SORTE (10%).
const TOWER_POS = [[-1000, 720, 'Torre do Oeste'], [0, -1050, 'Torre do Norte'], [1000, 720, 'Torre do Leste']];
const TOWER_R = 105, TOWER_BODY = 36, TOWER_CHARGE = 1.3;
const TOWER_RESULTS = {
  festivo: { name: 'DADO FESTIVO!', icon: 'gift', col: '#3ac85a' },
  azar: { name: 'AZAR!', icon: 'skull', col: '#ff3a5a' },
  sorte: { name: 'SORTE GRANDE!', icon: 'star', col: '#ffd21f' },
};
function nearTower(x, y, d) { return TOWER_POS.some(t => Math.hypot(x - t[0], y - t[1]) < d); }
function makeTowers() { return TOWER_POS.map(([x, y, name], i) => ({ i, x, y, name, used: false, charge: 0, roll: 0, res: null, face: 0 })); }

function rollTower() {
  const r = Math.random();
  return r < 0.5 ? 'festivo' : r < 0.6 ? 'sorte' : 'azar';
}

function updateTowers(dt) {
  if (!G.towers) return;
  const p = G.p;
  if (!G.towerHint && G.time > 2.5) { G.towerHint = true; UI.toast('3 Torres da Sorte no mapa!', 'Siga as setas roxas e fique na plataforma para girar o dado.'); }
  for (const t of G.towers) {
    const dx = p.x - t.x, dy = p.y - t.y, d = Math.hypot(dx, dy);
    // corpo sólido da torre
    if (d < TOWER_BODY + 14 && d > 0) { p.x = t.x + dx / d * (TOWER_BODY + 14); p.y = t.y + dy / d * (TOWER_BODY + 14); }
    if (t.roll > 0) {
      t.roll -= dt; t.faceT = (t.faceT || 0) - dt;
      if (t.faceT <= 0) { t.face = (t.face + 1) % 3; t.faceT = 0.06 + (1.6 - t.roll) * 0.05; Audio.play('click'); }
      if (t.roll <= 0) applyTowerResult(t);
      continue;
    }
    if (t.used) continue;
    if (d < TOWER_R) {
      t.charge += dt;
      if (Math.random() < dt * 20) part(t.x + (Math.random() - 0.5) * TOWER_R * 1.6, t.y + (Math.random() - 0.5) * TOWER_R, 0, -70, 0.7, 4, ['#ffd21f', '#c06bff', '#3ac85a'][(Math.random() * 3) | 0], 0);
      if (t.charge >= TOWER_CHARGE) {
        t.used = true; t.roll = 1.6; t.res = rollTower(); t.faceT = 0;
        p.invuln = Math.max(p.invuln, 2.2);
        UI.banner('GIRANDO O DADO...', t.name, '#c06bff'); Audio.play('warn');
        G.newAch.push('torre_1');
      }
    } else t.charge = Math.max(0, t.charge - dt * 0.8);
  }
}

function applyTowerResult(t) {
  const R = TOWER_RESULTS[t.res]; t.face = ['festivo', 'azar', 'sorte'].indexOf(t.res);
  G.fx.push({ type: 'ring', x: t.x, y: t.y - 60, r: 220, t: 0.6, T: 0.6, col: R.col });
  for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 220; part(t.x, t.y - 110, Math.cos(a) * v, Math.sin(a) * v - 60, 1, 5, i % 2 ? R.col : '#ffffff', 0); }
  G.shake = 10;
  if (t.res === 'sorte') {
    save.coins += 2000; save.totalCoins += 2000; G.towerGold = (G.towerGold || 0) + 2000; writeSave();
    G.fx.push({ type: 'flash', t: 0.6, T: 0.6, col: '#ffd21f' });
    for (let i = 0; i < 20; i++) addText(t.x + (Math.random() - 0.5) * 160, t.y - 80 - Math.random() * 80, '●', '#ffd21f', 1.4);
    UI.banner('SORTE GRANDE!', '+2.000 moedas direto na sua conta!', '#ffd21f', true); Audio.play('win');
    G.newAch.push('torre_sorte');
  } else if (t.res === 'festivo') {
    UI.banner('DADO FESTIVO!', 'Escolha um item a mais!', '#3ac85a', true); Audio.play('chest');
    later(0.9, () => { if (G) G.lvQueue++; });
  } else {
    // azar: perde um item aleatório (lançamento ou melhoria), mesmo que esteja no nível máximo
    const pool = [];
    if (G.weapons.length > 1) for (const w of G.weapons) pool.push({ w });
    for (const id in G.passives) if (G.passives[id] > 0) pool.push({ p: id });
    G.fx.push({ type: 'flash', t: 0.5, T: 0.5, col: '#ff3a5a' }); Audio.play('hurt');
    if (!pool.length) { UI.banner('AZAR... MAS ESCAPOU!', 'Você não tinha nada para perder.', '#ff8a9a', true); return; }
    const pick = pool[(Math.random() * pool.length) | 0];
    let name, lvl;
    if (pick.w) {
      const w = pick.w; name = w.fused ? w.def.name : w.evolved ? w.def.evo.name : w.def.name; lvl = w.fused ? 'FUSÃO' : w.evolved ? 'EVOLUÍDA' : 'nível ' + w.lvl;
      const uids = new Set([w.uid, ...(w.fused || []).map(s => s.uid)]);
      G.zones = G.zones.filter(z => !uids.has(z.wuid));
      G.clones = G.clones.filter(c => !c.w || !uids.has(c.w.uid));
      G.weapons = G.weapons.filter(x => x !== w);
    } else {
      const def = PASSIVES.find(q => q.id === pick.p); name = def ? def.name : pick.p; lvl = 'nível ' + G.passives[pick.p];
      delete G.passives[pick.p];
      if (pick.p === 'bolha') G.p.shield = false;
      computeStats(); G.p.hp = Math.min(G.p.hp, G.S.maxhp); refreshPersist();
    }
    UI.hudWeapons();
    UI.banner('AZAR!', `Você perdeu: ${name} (${lvl})`, '#ff3a5a', true);
    G.newAch.push('torre_azar');
  }
}

// ---------- buracos negros (evento do mundo secreto) ----------
function updateHoles(dt) {
  const p = G.p;
  for (const h of G.event.holes) {
    const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy) || 1;
    if (d < 420) { const f = 95 * (1 - d / 420) + 25; p.x += dx / d * f * dt; p.y += dy / d * f * dt; }
    if (d < 38) { h.tick -= dt; if (h.tick <= 0) { h.tick = 0.5; hurtPlayer(12 * G.diff.dmg); } }
    for (const e of G.enemies) {
      if (e.dead || e.boss) continue;
      const ex = h.x - e.x, ey = h.y - e.y, ed = Math.hypot(ex, ey) || 1;
      if (ed < 420) { const f = 160 * (1 - ed / 420) + 30; e.x += ex / ed * f * dt; e.y += ey / ed * f * dt; }
      if (ed < 50) damageEnemy(e, 60 * dt * G.S.might * (1 + G.level * 0.05), { silent: true, noKnock: true });
    }
  }
}

// ---------- desenho ----------
const TWSPR = {};
function towerSprite(used) {
  const k = used ? 'u' : 'n'; if (TWSPR[k]) return TWSPR[k];
  const W = 150, H = 230, c = mkCanvas(W * SPR, H * SPR), x = c.getContext('2d'); x.scale(SPR, SPR); x.translate(W / 2, H - 30);
  const lw = 4, stone = used ? '#6a6a7a' : '#7a4ad8', stone2 = used ? '#56566a' : '#5a2aa8', trim = used ? '#9a9aa8' : '#ffd21f';
  x.fillStyle = 'rgba(0,0,0,0.25)'; ell(x, 0, 8, 52, 16); x.fill();
  // corpo
  x.beginPath(); x.moveTo(-38, 0); x.lineTo(-30, -120); x.lineTo(30, -120); x.lineTo(38, 0); x.closePath(); fs(x, stone, lw);
  x.save(); x.clip(); x.strokeStyle = stone2; x.lineWidth = 3;
  for (let r = 0; r < 7; r++) { const y = -r * 18; x.beginPath(); x.moveTo(-45, y); x.lineTo(45, y); x.stroke(); for (let k = -2; k <= 2; k++) { const bx = k * 22 + (r % 2 ? 11 : 0); x.beginPath(); x.moveTo(bx, y); x.lineTo(bx, y - 18); x.stroke(); } }
  x.fillStyle = 'rgba(255,255,255,0.15)'; x.fillRect(-30, -120, 14, 120); x.restore();
  x.beginPath(); x.moveTo(-38, 0); x.lineTo(-30, -120); x.lineTo(30, -120); x.lineTo(38, 0); x.closePath(); x.lineWidth = lw; x.strokeStyle = OUT; x.stroke();
  // porta e janela
  x.beginPath(); x.moveTo(-13, 0); x.lineTo(-13, -26); x.arc(0, -26, 13, Math.PI, 0); x.lineTo(13, 0); x.closePath(); fs(x, '#3a1a2a', 3);
  rrect(x, -9, -86, 18, 24, 8); fs(x, used ? '#3a3a4a' : '#ffe680', 3);
  // ameias
  rrect(x, -42, -138, 84, 20, 4); fs(x, trim, lw);
  for (let k = -2; k <= 2; k++) { rrect(x, k * 17 - 6, -150, 12, 14, 3); fs(x, trim, 3); }
  // bandeira
  x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -195); x.lineWidth = 4; x.strokeStyle = OUT; x.stroke();
  x.beginPath(); x.moveTo(2, -195); x.lineTo(34, -186); x.lineTo(2, -176); x.closePath(); fs(x, used ? '#8a8a9a' : '#ff3a5a', 3);
  if (used) { x.strokeStyle = OUT; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-20, -100); x.lineTo(-8, -70); x.lineTo(-18, -40); x.moveTo(18, -60); x.lineTo(8, -30); x.stroke(); }
  TWSPR[k] = { c, ox: W / 2, oy: H - 30, s: SPR }; return TWSPR[k];
}
function drawTowerGround(t) {
  ctx.save(); ctx.translate(t.x, t.y);
  const on = !t.used, pulse = 0.5 + Math.sin(RT * 3 + t.i) * 0.5;
  ell(ctx, 0, 0, TOWER_R, TOWER_R * 0.62); ctx.fillStyle = on ? `rgba(192,107,255,${0.18 + pulse * 0.12})` : 'rgba(60,60,80,0.25)'; ctx.fill();
  ctx.setLineDash([12, 9]); ctx.lineDashOffset = -RT * 30; ctx.lineWidth = 4; ctx.strokeStyle = on ? '#ffd21f' : '#7a7a8a'; ctx.stroke(); ctx.setLineDash([]);
  if (on && t.charge > 0) { ctx.beginPath(); ctx.ellipse(0, 0, TOWER_R + 8, TOWER_R * 0.62 + 6, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, t.charge / TOWER_CHARGE)); ctx.lineWidth = 8; ctx.strokeStyle = '#3ac85a'; ctx.stroke(); }
  ctx.restore();
}
function drawTower(t) {
  const s = towerSprite(t.used && t.roll <= 0);
  if (!t.used) ctx.drawImage(glowSprite('#c06bff'), t.x - 110, t.y - 200, 220, 220);
  ctx.drawImage(s.c, t.x - s.ox, t.y - s.oy, s.c.width / s.s, s.c.height / s.s);
  // dado flutuante
  const bob = Math.sin(RT * 3 + t.i) * 6, y = t.y - 200 + bob, sz = t.roll > 0 ? 54 + Math.sin(RT * 30) * 4 : 44;
  ctx.save(); ctx.translate(t.x, y); if (t.roll > 0) ctx.rotate(Math.sin(RT * 25) * 0.4);
  rrect(ctx, -sz / 2, -sz / 2, sz, sz, 10); fs(ctx, t.used && t.roll <= 0 ? '#dcdce6' : '#ffffff', 4);
  if (!t.used) { ctx.fillStyle = '#7a4ad8'; ctx.font = `${sz * 0.75}px "Lilita One", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 3); }
  else { const R = TOWER_RESULTS[['festivo', 'azar', 'sorte'][t.face]]; ctx.drawImage(projSprite(R.icon, R.col), -sz * 0.38, -sz * 0.38, sz * 0.76, sz * 0.76); }
  ctx.restore();
  if (!t.used) {
    ctx.font = '16px "Lilita One", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.fillStyle = '#ffd21f';
    ctx.strokeText('TORRE DA SORTE', t.x, t.y - 238 + bob); ctx.fillText('TORRE DA SORTE', t.x, t.y - 238 + bob);
  }
}
function drawHoles() {
  if (G.event?.id !== 'gravidade') return;
  const k = Math.min(1, G.event.t / 1.2, (15 - G.event.t) / 0.8 + 0.2);
  for (const h of G.event.holes) {
    ctx.save(); ctx.translate(h.x, h.y); ctx.globalAlpha = Math.max(0, k);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, 'rgba(0,0,0,0.95)'); g.addColorStop(0.35, 'rgba(60,20,120,0.6)'); g.addColorStop(1, 'rgba(60,20,120,0)');
    ctx.fillStyle = g; circ(ctx, 0, 0, 150); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.rotate(RT * 2 + i * 2.1); ctx.strokeStyle = ['#c06bff', '#3affe0', '#ff6bff'][i]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 40 + i * 22, 0, Math.PI * 1.2); ctx.stroke(); }
    circ(ctx, 0, 0, 30); fs(ctx, '#000000', 4);
    ctx.restore();
  }
}
