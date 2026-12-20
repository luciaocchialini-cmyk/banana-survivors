// BANANA SURVIVORS — renderização
'use strict';

const GROUND = {};
function groundPattern(wid) { return GROUND[wid] || (GROUND[wid] = ctx.createPattern(makeGroundPattern(WORLDS[wid - 1]), 'repeat')); }
const PICK = {};
function pickSprite(type, v) {
  let col = '#4fb3ff', key = type;
  if (type === 'xp') { col = v < 3 ? '#4fb3ff' : v < 10 ? '#7dff4a' : v < 40 ? '#c06bff' : '#ff4a5a'; key = 'xp' + col; }
  if (PICK[key]) return PICK[key];
  const S = 48, c = mkCanvas(S, S), x = c.getContext('2d'); x.translate(S / 2, S / 2);
  if (type === 'xp') { x.beginPath(); x.moveTo(0, -14); x.lineTo(10, 0); x.lineTo(0, 14); x.lineTo(-10, 0); x.closePath(); fs(x, col, 3); x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.moveTo(0, -14); x.lineTo(-10, 0); x.lineTo(-2, 0); x.fill(); }
  else if (type === 'coin') { circ(x, 0, 0, 12); fs(x, '#ffc61a', 3); circ(x, 0, 0, 7.5); x.lineWidth = 2; x.strokeStyle = '#c88a0a'; x.stroke(); x.save(); x.rotate(0.4); bananaPath(x, 11); fs(x, '#fff3a0', 1.2); x.restore(); }
  else if (type === 'heal') { x.translate(-24, -24); drawIcon(x, 'heart', '#ff4f7a', 48); }
  else if (type === 'magnet') { x.translate(-24, -24); drawIcon(x, 'magnet', '#ff3a5a', 48); }
  else if (type === 'shroom') { rrect(x, -5, -2, 10, 14, 4); fs(x, '#f4e8d8', 2.5); x.beginPath(); x.ellipse(0, -2, 15, 12, 0, Math.PI, 0); x.closePath(); fs(x, '#ff4ab8', 3); x.fillStyle = '#fff'; circ(x, -6, -7, 3); x.fill(); circ(x, 5, -9, 2.5); x.fill(); }
  else if (type === 'bomb') { x.translate(-24, -24); drawIcon(x, 'nuke', '#ffe14a', 48); }
  return (PICK[key] = c);
}
let CHEST_SPR = null;
function chestSprite() {
  if (CHEST_SPR) return CHEST_SPR;
  const S = 96, c = mkCanvas(S, S), x = c.getContext('2d'); x.translate(S / 2, S / 2);
  rrect(x, -30, -10, 60, 34, 6); fs(x, '#6b2fb3', 4);
  x.beginPath(); x.moveTo(-32, -8); x.quadraticCurveTo(0, -42, 32, -8); x.closePath(); fs(x, '#8a46d8', 4);
  rrect(x, -33, -12, 66, 8, 3); fs(x, '#ffd21f', 3); rrect(x, -6, -16, 12, 22, 3); fs(x, '#ffd21f', 3);
  circ(x, 0, 0, 3); x.fillStyle = OUT; x.fill();
  for (const sx of [-22, 22]) { rrect(x, sx - 3, -4, 6, 26, 2); fs(x, '#ffd21f', 2.5); }
  return (CHEST_SPR = c);
}

// clima em espaço de tela
const WEATHER = [];
function weather(dt) {
  if (!G) return; const xs = xOn('v_neve'), id = xs ? 2 : G.wid, ev = G.event?.id, n = ev === 'nevasca' ? 160 : id === 2 ? 50 : id === 3 ? 40 : id === 4 ? 45 : 22;
  if (xs) xmasLights();
  while (WEATHER.length < n) WEATHER.push({ x: Math.random() * VW, y: Math.random() * VH, s: 0.5 + Math.random(), ph: Math.random() * 6 });
  WEATHER.length = n;
  ctx.save();
  for (const f of WEATHER) {
    if (id === 2 || ev === 'nevasca') { f.y += (40 + 60 * f.s) * dt * (ev === 'nevasca' ? 3 : 1); f.x += (Math.sin(f.ph += dt) * 20 - (ev === 'nevasca' ? 140 : 10)) * dt; ctx.fillStyle = 'rgba(255,255,255,0.85)'; circ(ctx, f.x, f.y, 1.5 + f.s * 2); ctx.fill(); }
    else if (id === 4) { f.x -= (20 + 60 * f.s) * dt; f.y += 8 * f.s * dt; f.ph += dt * 3; ctx.globalAlpha = 0.4 + Math.sin(f.ph) * 0.35; ctx.fillStyle = f.s > 1.2 ? '#3affe0' : f.s > 0.9 ? '#ff9af0' : '#ffffff'; circ(ctx, f.x, f.y, 0.8 + f.s * 1.4); ctx.fill(); ctx.globalAlpha = 1; }
    else if (id === 3) { f.y -= (30 + 40 * f.s) * dt; f.x += Math.sin(f.ph += dt * 2) * 15 * dt; ctx.fillStyle = `rgba(255,${120 + f.s * 80 | 0},30,${0.5 + Math.sin(f.ph) * 0.3})`; circ(ctx, f.x, f.y, 1 + f.s * 1.8); ctx.fill(); }
    else { f.y += (25 + 20 * f.s) * dt; f.x += Math.sin(f.ph += dt * 1.5) * 30 * dt; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ph); ctx.fillStyle = f.s > 1 ? '#7fd34a' : '#4fae3a'; ell(ctx, 0, 0, 5 * f.s, 2.5 * f.s); ctx.fill(); ctx.restore(); }
    if (f.y > VH + 10) { f.y = -10; f.x = Math.random() * VW; } if (f.y < -10) { f.y = VH + 10; f.x = Math.random() * VW; } if (f.x < -10) f.x = VW + 10; if (f.x > VW + 10) f.x = -10;
  }
  ctx.restore();
}

let RT = 0;
function xmasLights() {
  const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8'], n = Math.ceil(VW / 46) + 1;
  ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#1e4a2a'; ctx.beginPath();
  for (let i = 0; i <= n; i++) { const x = i * 46, y = 6 + Math.abs(Math.sin(i * 0.5)) * 10; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  for (let i = 0; i < n; i++) { const x = i * 46 + 23, y = 14 + Math.abs(Math.sin(i * 0.5 + 0.25)) * 10, on = Math.sin(RT * 3 + i * 1.7) > -0.2, c = cs[i % 5];
    if (on) { ctx.globalAlpha = 0.6; ctx.drawImage(glowSprite(c), x - 16, y - 10, 32, 32); ctx.globalAlpha = 1; }
    ell(ctx, x, y + 6, 5, 7); fs(ctx, on ? c : shade(c, -0.5), 2); }
  ctx.restore();
}
const EVIS = 1.25; // escala visual dos inimigos
function render(dt) {
  RT += dt;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (!G || STATE === 'menu') { drawMenuBg(dt); return; }
  const p = G.p, sh = G.shake;
  ctx.save();
  ctx.translate(VW / 2, VH / 2); ctx.scale(ZOOM, ZOOM);
  ctx.translate(-G.cam.x + (Math.random() - 0.5) * sh, -G.cam.y + (Math.random() - 0.5) * sh);
  const hw = viewW() / 2 + 60, hh = viewH() / 2 + 60, L = G.cam.x - hw, T = G.cam.y - hh, Rr = G.cam.x + hw, B = G.cam.y + hh;
  ctx.fillStyle = groundPattern(G.wid); ctx.fillRect(L, T, hw * 2, hh * 2);
  const chunks = nearChunks(G.cam.x, G.cam.y, Math.max(hw, hh) + 120);
  const sortable = [];
  // perigos e decoração
  for (const c of chunks) {
    for (const h of c.haz) {
      if (h.x + h.rx < L || h.x - h.rx > Rr || h.y + h.ry < T || h.y - h.ry > B) continue;
      ctx.save(); ctx.translate(h.x, h.y);
      if (h.type === 'lava') { ell(ctx, 0, 0, h.rx + 8, h.ry + 8); fs(ctx, '#2a1612', 0); ell(ctx, 0, 0, h.rx, h.ry); fs(ctx, '#ff5a1a', 4); ctx.fillStyle = '#ffb21a'; for (let i = 0; i < 4; i++) { const a = h.ph + i * 1.7 + RT * 0.3; ell(ctx, Math.cos(a) * h.rx * 0.5, Math.sin(a * 1.3) * h.ry * 0.5, h.rx * 0.22, h.ry * 0.15); ctx.fill(); } if (Math.random() < 0.05) part(h.x + (Math.random() - 0.5) * h.rx, h.y + (Math.random() - 0.5) * h.ry, 0, -40, 0.8, 3, '#ffb21a', 0); }
      else if (h.type === 'void') { ell(ctx, 0, 0, h.rx + 6, h.ry + 6); fs(ctx, '#0a0418', 0); ell(ctx, 0, 0, h.rx, h.ry); fs(ctx, '#2a1060', 4); ctx.save(); ctx.clip(); for (let i = 0; i < 3; i++) { ctx.strokeStyle = ['#c06bff', '#3affe0', '#ff6bff'][i]; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, h.rx * (0.3 + i * 0.22), h.ry * (0.3 + i * 0.22), RT * (0.6 + i * 0.3) + h.ph, 0, Math.PI * 1.3); ctx.stroke(); } ctx.fillStyle = '#000'; ell(ctx, 0, 0, h.rx * 0.18, h.ry * 0.18); ctx.fill(); ctx.restore(); }
      else if (h.type === 'ice') { ell(ctx, 0, 0, h.rx, h.ry); fs(ctx, '#a8dcf4', 4); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ell(ctx, -h.rx * 0.3, -h.ry * 0.3, h.rx * 0.35, h.ry * 0.12, -0.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-h.rx * 0.2, 0); ctx.lineTo(h.rx * 0.1, h.ry * 0.3); ctx.lineTo(h.rx * 0.4, h.ry * 0.1); ctx.stroke(); }
      else { ell(ctx, 0, 0, h.rx, h.ry); fs(ctx, '#3a6a4a', 4); ctx.fillStyle = '#5a8a4a'; for (let i = 0; i < 4; i++) { circ(ctx, Math.cos(i * 1.6 + h.ph) * h.rx * 0.55, Math.sin(i * 1.6 + h.ph) * h.ry * 0.5, 8); ctx.fill(); } ctx.fillStyle = 'rgba(160,255,120,0.5)'; circ(ctx, Math.sin(RT + h.ph) * h.rx * 0.3, Math.cos(RT * 0.7) * h.ry * 0.3, 4); ctx.fill(); }
      ctx.restore();
    }
    for (const d of c.deco) {
      if (d.x < L || d.x > Rr || d.y < T || d.y > B) continue;
      drawDeco(d);
    }
    for (const o of c.obs) if (o.x > L - 80 && o.x < Rr + 80 && o.y > T - 80 && o.y < B + 120) sortable.push({ y: o.y, o });
  }
  if (G.towers) for (const t of G.towers) if (Math.abs(t.x - G.cam.x) < hw + 150 && Math.abs(t.y - G.cam.y) < hh + 150) drawTowerGround(t);
  drawHoles();
  // zonas no chão
  for (const z of G.zones) drawZoneUnder(z);
  for (const f of G.fx) if (f.type === 'warn') { const k = 1 - f.t / f.T; ctx.save(); ctx.globalAlpha = 0.35 + 0.3 * Math.sin(RT * 20); circ(ctx, f.x, f.y, f.r); ctx.fillStyle = rgba(f.enemy ? '#ff2a2a' : f.col, 0.3); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = f.enemy ? '#ff2a2a' : f.col; ctx.stroke(); circ(ctx, f.x, f.y, f.r * k); ctx.fillStyle = rgba(f.enemy ? '#ff2a2a' : f.col, 0.35); ctx.fill(); ctx.restore(); }
  // pickups
  for (const q of G.pickups) {
    if (q.x < L || q.x > Rr || q.y < T || q.y > B) continue;
    if (q.type === 'chest') { const b = Math.abs(Math.sin(RT * 3)) * 8; ctx.drawImage(glowSprite('#ffd21f'), q.x - 50, q.y - 50, 100, 100); ctx.drawImage(chestSprite(), q.x - 30, q.y - 34 - b, 60, 60); continue; }
    if (q.type === 'clockpick') { const b = Math.sin(RT * 4) * 6, s = 70 + Math.sin(RT * 8) * 4; ctx.drawImage(glowSprite('#ffd21f'), q.x - 75, q.y - 85, 150, 150); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, q.x, q.y + 22, 20, 7); ctx.fill(); ctx.drawImage(projSprite('fastclock', '#ffd21f'), q.x - s / 2, q.y - s / 2 - 10 + b, s, s); continue; }
    if (q.type === 'shroom') ctx.drawImage(glowSprite('#ff7ab8'), q.x - 40, q.y - 40, 80, 80);
    const s = pickSprite(q.type, q.v), sz = q.type === 'shroom' ? 40 : q.type === 'xp' ? (q.v < 3 ? 15 : q.v < 10 ? 18 : 22) : 24, bob = Math.sin(RT * 5 + q.x) * 2;
    ctx.drawImage(s, q.x - sz / 2, q.y - sz / 2 + bob, sz, sz);
  }
  // entidades ordenadas por y
  for (const e of G.enemies) if (e.x > L - 100 && e.x < Rr + 100 && e.y > T - 100 && e.y < B + 140) sortable.push({ y: e.y, e });
  for (const c of G.clones) sortable.push({ y: c.y, c });
  if (G.towers) for (const t of G.towers) if (t.x > L - 150 && t.x < Rr + 150 && t.y > T - 60 && t.y < B + 300) sortable.push({ y: t.y, tw: t });
  if (STATE !== 'dying' || G.dieT > 1.2) sortable.push({ y: p.y, p: true });
  sortable.sort((a, b) => a.y - b.y);
  for (const s of sortable) { if (s.o) drawSpr(s.o.spr, s.o.x, s.o.y - s.o.R * 0.4); else if (s.e) drawEnemy(s.e); else if (s.c) drawClone(s.c); else if (s.tw) drawTower(s.tw); else drawPlayer(); }
  if (STATE === 'dying') { const k = 1 - G.dieT / 1.6; drawSpr(charSprite(G.char.id), p.x, p.y - 26 - k * 80, 0.8 * (1 - k * 0.5), p.facing < 0, k * 12, 1 - k); }
  // projéteis
  for (const b of G.projs) {
    if (b.kind === 'lob') { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, b.x, b.y, 10, 5); ctx.fill(); ctx.save(); ctx.translate(b.x, b.y - b.h); ctx.rotate(b.rot); const sz = b.icon === 'nuke' ? 44 : 32; ctx.drawImage(projSprite(b.icon, b.col), -sz / 2, -sz / 2, sz, sz); ctx.restore(); continue; }
    if (b.x < L || b.x > Rr || b.y < T || b.y > B) continue;
    if (b.glow) { const g = b.r * 4; ctx.drawImage(glowSprite(b.col), b.x - g / 2, b.y - g / 2, g, g); }
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.kind === 'bat' ? Math.atan2(b.vy, b.vx) + Math.PI / 2 : b.kind === 'ghost' ? 0 : b.rot);
    if (b.kind === 'ghost') ctx.globalAlpha = 0.8;
    const sz = b.r * 2.6 * (b.sc || 1); ctx.drawImage(projSprite(b.icon, b.col), -sz / 2, -sz / 2, sz, sz); ctx.restore();
  }
  for (const z of G.zones) drawZoneOver(z);
  // balas inimigas
  for (const b of G.ebul) { if (b.x < L || b.x > Rr || b.y < T || b.y > B) continue; ctx.drawImage(glowSprite(b.col), b.x - b.r * 2.2, b.y - b.r * 2.2, b.r * 4.4, b.r * 4.4); circ(ctx, b.x, b.y, b.r); fs(ctx, b.col, 2.5); ctx.fillStyle = '#fff'; circ(ctx, b.x - b.r * 0.25, b.y - b.r * 0.25, b.r * 0.35); ctx.fill(); }
  for (const f of G.fx) drawFx(f);
  // partículas
  for (const q of G.parts) { const k = q.life / q.max; ctx.globalAlpha = Math.min(1, k * 1.5); ctx.fillStyle = q.col; if (q.grav) { ctx.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size); } else { circ(ctx, q.x, q.y, q.size * (0.4 + k * 0.6)); ctx.fill(); } }
  ctx.globalAlpha = 1;
  // textos de dano
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const t of G.texts) { const s = t.sc * (t.t > 0.65 ? 1 + (t.t - 0.65) * 3 : 1); ctx.font = `${Math.round(15 * s)}px "Lilita One", sans-serif`; ctx.globalAlpha = Math.min(1, t.t * 3); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.strokeText(t.txt, t.x, t.y); ctx.fillStyle = t.col; ctx.fillText(t.txt, t.x, t.y); }
  ctx.globalAlpha = 1;
  ctx.restore();

  // ===== sobreposições de tela =====
  weather(dt);
  const dark = (G.event?.id === 'eclipse' ? 0.45 : 0) + (G.zones.some(z => z.type === 'sdark' && !z.light) ? 0.5 : 0) + (G.zones.some(z => z.type === 'sdark' && z.light) ? 0.25 : 0);
  G.darkness += (dark - G.darkness) * Math.min(1, dt * 3);
  if (G.darkness > 0.01) { const g = ctx.createRadialGradient(VW / 2, VH / 2, 60, VW / 2, VH / 2, Math.max(VW, VH) * 0.6); g.addColorStop(0, 'rgba(20,0,40,0)'); g.addColorStop(1, `rgba(20,0,40,${G.darkness + 0.3})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = `rgba(30,0,60,${G.darkness * 0.5})`; ctx.fillRect(0, 0, VW, VH); }
  if (G.event?.id === 'erupcao') { ctx.fillStyle = `rgba(255,60,0,${0.12 + Math.sin(RT * 6) * 0.05})`; ctx.fillRect(0, 0, VW, VH); }
  if (G.event?.id === 'nevasca') { ctx.fillStyle = 'rgba(230,245,255,0.22)'; ctx.fillRect(0, 0, VW, VH); }
  if (G.wid === 4) { const g = ctx.createRadialGradient(VW / 2, VH / 2, Math.min(VW, VH) * 0.35, VW / 2, VH / 2, Math.max(VW, VH) * 0.75); g.addColorStop(0, 'rgba(58,255,224,0)'); g.addColorStop(1, `rgba(120,40,200,${0.28 + Math.sin(RT) * 0.06})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
  if (G.wid === 3) { const g = ctx.createLinearGradient(0, VH, 0, VH * 0.6); g.addColorStop(0, 'rgba(255,80,20,0.18)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
  const lowhp = p.hp / G.S.maxhp < 0.3 ? 0.25 + Math.sin(RT * 6) * 0.1 : 0;
  if (G.hitFlash > 0 || lowhp) { const a = Math.max(G.hitFlash * 1.6, lowhp); const g = ctx.createRadialGradient(VW / 2, VH / 2, Math.min(VW, VH) * 0.3, VW / 2, VH / 2, Math.max(VW, VH) * 0.7); g.addColorStop(0, 'rgba(255,0,40,0)'); g.addColorStop(1, `rgba(255,0,40,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
  for (const f of G.fx) if (f.type === 'flash') { ctx.fillStyle = rgba(f.col, (f.t / f.T) * 0.55); ctx.fillRect(0, 0, VW, VH); }
  // indicadores fora da tela
  for (const q of G.pickups) if (q.type === 'chest') offscreenArrow(q.x, q.y, '#ffd21f'); else if (q.type === 'clockpick') offscreenArrow(q.x, q.y, '#ffb21a');
  if (G.boss && !G.boss.dead) offscreenArrow(G.boss.x, G.boss.y, '#ff3a5a');
  if (G.mini && !G.mini.dead) offscreenArrow(G.mini.x, G.mini.y, '#ff8a3a');
  if (G.towers) for (const t of G.towers) if (!t.used) offscreenArrow(t.x, t.y - 60, '#c06bff');
  // joystick
  if (input.jActive) { ctx.globalAlpha = 0.45; circ(ctx, input.jox, input.joy, 56); fs(ctx, '#2a1450', 4); ctx.globalAlpha = 0.85; circ(ctx, input.jox + input.jx * 44, input.joy + input.jy * 44, 24); fs(ctx, '#ffd21f', 4); ctx.globalAlpha = 1; }
}

function offscreenArrow(x, y, col) {
  const sx = (x - G.cam.x) * ZOOM + VW / 2, sy = (y - G.cam.y) * ZOOM + VH / 2;
  if (sx > 0 && sx < VW && sy > 0 && sy < VH) return;
  const a = Math.atan2(sy - VH / 2, sx - VW / 2), m = 40;
  const px = Math.max(m, Math.min(VW - m, VW / 2 + Math.cos(a) * VW)), py = Math.max(m + 40, Math.min(VH - m - 60, VH / 2 + Math.sin(a) * VH));
  ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-10, -13); ctx.lineTo(-4, 0); ctx.lineTo(-10, 13); ctx.closePath();
  ctx.globalAlpha = 0.7 + Math.sin(RT * 8) * 0.3; fs(ctx, col, 3); ctx.restore();
}

function drawDeco(d) {
  const w = G.wid, x = d.x, y = d.y, s = d.s;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (w === 1) {
    if (d.k === 0) { ctx.fillStyle = '#3f8a30'; for (const a of [-0.5, 0, 0.5]) { ctx.save(); ctx.rotate(a); ell(ctx, 0, -8, 3, 9); ctx.fill(); ctx.restore(); } }
    else if (d.k === 1) { for (let i = 0; i < 5; i++) { circ(ctx, Math.cos(i * 1.26) * 4, Math.sin(i * 1.26) * 4, 3.5); ctx.fillStyle = '#fff'; ctx.fill(); } circ(ctx, 0, 0, 2.5); ctx.fillStyle = '#ffd21f'; ctx.fill(); }
    else if (d.k === 2) { rrect(ctx, -2, -4, 4, 8, 2); fs(ctx, '#f4e8d8', 1.5); ctx.beginPath(); ctx.ellipse(0, -4, 7, 5, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#d84a4a', 1.5); }
    else { for (let i = 0; i < 5; i++) { circ(ctx, Math.cos(i * 1.26) * 4, Math.sin(i * 1.26) * 4, 3.5); ctx.fillStyle = '#ff7ab8'; ctx.fill(); } circ(ctx, 0, 0, 2.5); ctx.fillStyle = '#fff'; ctx.fill(); }
  } else if (w === 2) {
    if (d.k === 0) { ell(ctx, 0, 0, 14, 6); ctx.fillStyle = '#fff'; ctx.fill(); }
    else if (d.k === 1) { ctx.strokeStyle = 'rgba(120,180,220,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-2, 3); ctx.lineTo(4, -3); ctx.lineTo(12, 1); ctx.stroke(); }
    else if (d.k === 2) { ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(0, -10); ctx.lineTo(4, 4); ctx.closePath(); fs(ctx, '#bfefff', 1.5); }
    else { ctx.fillStyle = '#8aa8c0'; ell(ctx, 0, 0, 5, 3); ctx.fill(); }
  } else if (w === 4) {
    if (d.k === 0) { ctx.globalAlpha = 0.5 + Math.sin(RT * 3 + x) * 0.5; star(ctx, 0, 0, 6, 2.5, 4); ctx.fillStyle = '#fff6b0'; ctx.fill(); ctx.globalAlpha = 1; }
    else if (d.k === 1) { ell(ctx, 0, 0, 9, 5); fs(ctx, '#120a2c', 1.5); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ell(ctx, -2, -1, 4, 2); ctx.fill(); }
    else if (d.k === 2) { ctx.fillStyle = 'rgba(58,255,224,0.7)'; circ(ctx, 0, 0, 2.5); ctx.fill(); circ(ctx, 7, 3, 1.5); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(0, -9); ctx.lineTo(4, 4); ctx.closePath(); fs(ctx, '#c06bff', 1.5); }
  } else {
    if (d.k === 0) { ctx.strokeStyle = `rgba(255,${100 + Math.sin(RT * 2 + x) * 40 | 0},20,0.7)`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-4, 4); ctx.lineTo(3, -3); ctx.lineTo(14, 2); ctx.stroke(); }
    else if (d.k === 1) { ctx.fillStyle = '#2a1a18'; ell(ctx, 0, 0, 6, 4); ctx.fill(); }
    else if (d.k === 2) { ctx.fillStyle = '#e8dcc8'; rrect(ctx, -8, -1.5, 16, 3, 1.5); ctx.fill(); circ(ctx, -8, -2, 2.5); ctx.fill(); circ(ctx, -8, 2, 2.5); ctx.fill(); circ(ctx, 8, -2, 2.5); ctx.fill(); circ(ctx, 8, 2, 2.5); ctx.fill(); }
    else { ctx.fillStyle = 'rgba(255,140,30,0.6)'; circ(ctx, 0, 0, 2.5); ctx.fill(); }
  }
  ctx.restore();
}

const LTRAIL = [];
function drawLightTrail() {
  const p = G.p; if (!LTRAIL.length || Math.hypot(LTRAIL[LTRAIL.length - 1].x - p.x, LTRAIL[LTRAIL.length - 1].y - p.y) > 26) LTRAIL.push({ x: p.x, y: p.y + 2, c: ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8'][LTRAIL.length % 5], t: RT });
  while (LTRAIL.length > 22) LTRAIL.shift();
  ctx.lineWidth = 2; ctx.strokeStyle = '#2a6a3a'; ctx.beginPath(); LTRAIL.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.stroke();
  for (let i = 0; i < LTRAIL.length; i++) { const q = LTRAIL[i], a = i / LTRAIL.length, on = Math.sin(RT * 8 + i) > -0.3; ctx.globalAlpha = a; if (on) ctx.drawImage(glowSprite(q.c), q.x - 12, q.y - 12, 24, 24); circ(ctx, q.x, q.y, 4); fs(ctx, q.c, 1.5); }
  ctx.globalAlpha = 1;
}
function drawPlayer() {
  if (xOn('v_pisca')) drawLightTrail();
  const p = G.p, spr = charSprite(G.char.id), moving = p.moving;
  const bob = moving ? Math.abs(Math.sin(p.anim)) * 5 : Math.sin(RT * 3) * 1.5, sq = moving ? 1 + Math.sin(p.anim * 2) * 0.05 : 1 + Math.sin(RT * 3) * 0.03;
  // sombra
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, p.x, p.y + 4, 18, 7); ctx.fill();
  // aura de supremo pronto
  if (G.supCharge >= 100) { ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(RT * 6) * 0.3; ctx.drawImage(glowSprite('#ffd21f'), p.x - 50, p.y - 70, 100, 100); ctx.restore(); }
  if (G.char.rarity === 'galactica') { ctx.save(); ctx.globalAlpha = 0.55 + Math.sin(RT * 3) * 0.2; ctx.drawImage(glowSprite('#c06bff'), p.x - 70, p.y - 100, 140, 140); for (let i = 0; i < 6; i++) { const a = RT * 1.5 + i * 1.047; ctx.fillStyle = ['#7fe8ff', '#ff6bff', '#ffe14a'][i % 3]; star(ctx, p.x + Math.cos(a) * 46, p.y - 30 + Math.sin(a) * 20, 6, 2.5, 4); ctx.fill(); } ctx.restore(); }
  // pés
  const f1 = moving ? Math.sin(p.anim) * 6 : 0;
  for (const [ox, ph] of [[-7, f1], [7, -f1]]) { ell(ctx, p.x + ox + ph * 0.6 * p.facing, p.y + 1 - Math.max(0, ph) * 0.4, 6, 4); fs(ctx, '#f4f4f8', 2.5); }
  let alpha = p.invis > 0 ? 0.35 : 1; if (p.invuln > 0 && Math.sin(RT * 30) > 0) alpha *= 0.6;
  const flash = false;
  const tilt = moving ? Math.sin(p.anim) * 0.07 + p.facing * 0.08 : 0;
  drawSpr(spr, p.x, p.y - 30 - bob, 0.98, p.facing < 0, tilt, alpha, flash, sq);
  if (p.hurtT > 0.12) drawSpr(spr, p.x, p.y - 30 - bob, 0.98, p.facing < 0, tilt, 0.55, true, sq);
  if (p.dash > 0) { ctx.save(); ctx.globalAlpha = 0.3; drawSpr(spr, p.x - p.vx * 0.06, p.y - 30 - p.vy * 0.06, 0.98, p.facing < 0, tilt, 0.3); ctx.restore(); }
  if (xOn('v_gorro') && !['santa', 'elf', 'snowman', 'reindeer'].includes(G.char.acc)) { ctx.save(); ctx.translate(p.x + p.facing * 2, p.y - 30 - bob - 30); ctx.scale(p.facing, 1); ctx.rotate(tilt * p.facing - 0.12); ctx.drawImage(projSprite('hat', '#e8243a'), -24, -26, 48, 48); ctx.restore(); }
  if (p.shield) { ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(RT * 4) * 0.1; circ(ctx, p.x, p.y - 24, 36); ctx.fillStyle = 'rgba(127,200,255,0.25)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#7fc8ff'; ctx.stroke(); ctx.restore(); }
}
function drawClone(c) {
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ell(ctx, c.x, c.y + 3, 12, 5); ctx.fill();
  drawSpr(charSprite(G.char.id), c.x, c.y - 16 - Math.abs(Math.sin(RT * 8 + c.ang)) * 3, 0.5, Math.cos(c.ang) < 0, 0, 0.75);
}
function drawEnemy(e) {
  const def = e.def, spr = e.golden ? goldSprite(def.id) : enemySprite(def.id), sc = e.r / def.r * EVIS;
  let yoff = 0, alpha = 1;
  if (e.spawnT > 0) { const k = e.spawnT / 1.6; yoff = -k * k * 600; }
  if (e.jump) yoff -= e.jump;
  // sombra
  const shs = e.spawnT > 0 ? 1 - e.spawnT / 1.6 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, e.x, e.y + e.r * 0.75, e.r * 0.9 * shs, e.r * 0.32 * shs); ctx.fill();
  if (e.elite || e.boss) { ctx.save(); ctx.globalAlpha = 0.45 + Math.sin(RT * 5) * 0.15; const g = e.r * 3.4; ctx.drawImage(glowSprite(e.boss ? '#ff3a5a' : '#ffd21f'), e.x - g / 2, e.y - g / 2 + yoff, g, g); ctx.restore(); }
  if (e.telegraph) { ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(RT * 25) * 0.15; ctx.translate(e.x, e.y); ctx.rotate(e.telegraph.ang); ctx.fillStyle = '#ff2a2a'; ctx.fillRect(0, -e.r * 0.6, e.telegraph.len, e.r * 1.2); ctx.restore(); }
  const frozen = e.freezeT > 0 || G.freezeAll > 0 && !e.boss;
  const t = frozen ? 0 : e.t;
  const sy = 1 + Math.sin(t * 9 + e.ph) * 0.07, flip = G.p.x < e.x;
  const wob = e.wind ? (Math.random() - 0.5) * 4 : 0;
  const flash = e.flash > 0 || (e.wind && Math.sin(RT * 40) > 0);
  drawSpr(spr, e.x + wob, e.y + yoff - (def.art.wings ? 8 + Math.sin(t * 10) * 4 : 0), sc * (e.wind && def.beh === 'exploder' ? 1 + (0.6 - e.st) * 0.5 : 1), flip, def.beh === 'zigzag' ? Math.sin(t * 5) * 0.15 : 0, alpha, flash, sy);
  if (e.shockEnd && G.time < e.shockEnd) { ctx.save(); ctx.strokeStyle = Math.sin(RT * 30) > 0 ? '#7fe8ff' : '#ffffff'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const a = RT * 7 + i * 2.1 + e.ph; ctx.beginPath(); let px = e.x + Math.cos(a) * e.r * 0.3, py = e.y + yoff + Math.sin(a) * e.r * 0.3; ctx.moveTo(px, py); for (let k = 0; k < 3; k++) { px += Math.cos(a) * e.r * 0.35 + (Math.random() - 0.5) * 8; py += Math.sin(a) * e.r * 0.35 + (Math.random() - 0.5) * 8; ctx.lineTo(px, py); } ctx.stroke(); } ctx.globalAlpha = 0.25; circ(ctx, e.x, e.y + yoff, e.r * 1.1); ctx.fillStyle = '#7fe8ff'; ctx.fill(); ctx.restore(); }
  if (frozen) { ctx.save(); ctx.globalAlpha = 0.45; circ(ctx, e.x, e.y + yoff, e.r * 1.05); ctx.fillStyle = '#9adfff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
  if (e.mini || e.elite && e.hp < e.maxhp) { const w = e.r * 2; ctx.fillStyle = OUT; ctx.fillRect(e.x - w / 2 - 2, e.y - e.r * 1.6 - 2 + yoff, w + 4, 9); ctx.fillStyle = e.mini ? '#ff8a3a' : '#ffd21f'; ctx.fillRect(e.x - w / 2, e.y - e.r * 1.6 + yoff, w * Math.max(0, e.hp / e.maxhp), 5); }
}

function drawZoneUnder(z) {
  switch (z.type) {
    case 'pool': { const k = Math.min(1, z.t / 0.5); ctx.save(); ctx.globalAlpha = 0.55 * k; circ(ctx, z.x, z.y, z.r); ctx.fillStyle = z.col; ctx.fill(); ctx.globalAlpha = 0.8 * k; ctx.lineWidth = 3; ctx.strokeStyle = shade(z.col, -0.3); ctx.stroke(); ctx.fillStyle = shade(z.col, 0.4); for (let i = 0; i < 4; i++) { const a = RT * 1.5 + i * 1.6; circ(ctx, z.x + Math.cos(a) * z.r * 0.5, z.y + Math.sin(a * 1.2) * z.r * 0.45, 4 + Math.sin(RT * 4 + i) * 2); ctx.fill(); } ctx.restore(); break; }
    case 'etrap': { const k = Math.min(1, z.t / 1, (z.T - z.t) / 0.25 + 0.3); ctx.save(); ctx.globalAlpha = k; if (Math.sin(RT * 12 + z.rot * 5) > 0.2) ctx.drawImage(glowSprite(z.col || '#7fe8ff'), z.x - z.r * 2, z.y - z.r * 2, z.r * 4, z.r * 4); ctx.translate(z.x, z.y); ctx.rotate(z.rot); const s = z.r * 2.4; ctx.drawImage(projSprite(z.w && z.w.def.picon || 'epeel', z.col || '#7fe8ff'), -s / 2, -s / 2, s, s); ctx.restore(); break; }
    case 'hole': { const k = Math.min(1, z.t / 0.4, (z.T - z.t) / 0.3 + 0.2); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(z.x, z.y, 0, z.x, z.y, z.r); g.addColorStop(0, '#000'); g.addColorStop(0.35, '#1a0640'); g.addColorStop(0.7, rgba(z.col, 0.5)); g.addColorStop(1, rgba(z.col, 0)); ctx.fillStyle = g; circ(ctx, z.x, z.y, z.r); ctx.fill();
      ctx.strokeStyle = rgba(z.col, 0.8); ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(z.x, z.y, z.r * (0.3 + i * 0.2), RT * 4 + i, RT * 4 + i + 2); ctx.stroke(); } ctx.restore(); break; }
    case 'aura': case 'vortex': { ctx.save(); const r = z.r * (1 + Math.sin(RT * 4) * 0.03); ctx.globalAlpha = 0.28; circ(ctx, z.x, z.y, r); ctx.fillStyle = z.col; ctx.fill(); ctx.globalAlpha = 0.7; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -RT * 40 * (z.type === 'vortex' ? -1 : 1); ctx.strokeStyle = z.col; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); break; }
  }
}
function drawZoneOver(z) {
  const p = G.p;
  switch (z.type) {
    case 'orbit': for (let i = 0; i < z.n; i++) { const a = z.ang + i * Math.PI * 2 / z.n, x = p.x + Math.cos(a) * z.R, y = p.y + Math.sin(a) * z.R; if (z.w.evolved) ctx.drawImage(glowSprite(z.col), x - z.r * 2, y - z.r * 2, z.r * 4, z.r * 4); ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2 + RT * 6); const sz = z.r * 2.8; ctx.drawImage(projSprite('banana', z.col), -sz / 2, -sz / 2, sz, sz); ctx.restore(); } break;
    case 'tornado': { ctx.save(); const k = Math.min(1, z.t / 0.4); ctx.globalAlpha = 0.8 * k; for (let i = 0; i < 5; i++) { const yy = z.y - i * z.r * 0.4, rr = z.r * (0.4 + i * 0.22); ell(ctx, z.x + Math.sin(z.ph + i) * 6, yy, rr, rr * 0.35); ctx.fillStyle = i % 2 ? rgba(z.col, 0.6) : 'rgba(255,255,255,0.55)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = OUT; ctx.stroke(); } ctx.restore(); break; }
    case 'beam': case 'sbeams': {
      const n = z.type === 'sbeams' ? z.n : 1, k = z.type === 'beam' ? z.t / z.T : 1;
      for (let i = 0; i < n; i++) { const a = z.ang + i * Math.PI * 2 / n; ctx.save(); ctx.translate(p.x, p.y - 20); ctx.rotate(a); ctx.globalAlpha = Math.min(1, k * 2);
        ctx.fillStyle = rgba(z.col, 0.35); ctx.fillRect(0, -z.wid * 1.6, z.len, z.wid * 3.2); ctx.fillStyle = z.col; ctx.fillRect(0, -z.wid * 0.8, z.len, z.wid * 1.6); ctx.fillStyle = '#fff'; ctx.fillRect(0, -z.wid * 0.3, z.len, z.wid * 0.6); ctx.restore(); }
      break; }
    case 'ring': case 'eshock': { const k = z.t / z.T; ctx.save(); ctx.globalAlpha = k; circ(ctx, z.x, z.y, z.cur || z.r); ctx.lineWidth = z.type === 'eshock' ? 14 : 10; ctx.strokeStyle = z.type === 'eshock' ? '#ff3a3a' : z.col; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); break; }
    case 'cone': if (z.big) { ctx.save(); ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.arc(p.x, p.y, z.range, z.ang - z.half, z.ang + z.half); ctx.closePath(); ctx.fillStyle = '#ff8a1a'; ctx.fill(); ctx.restore(); } break;
  }
}
function drawFx(f) {
  const k = f.t / f.T;
  switch (f.type) {
    case 'boom': { const r = f.r * (1.15 - k * 0.4); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.8); circ(ctx, f.x, f.y, r); ctx.fillStyle = rgba(f.col, 0.5); ctx.fill(); circ(ctx, f.x, f.y, r * 0.65 * k + r * 0.2); ctx.fillStyle = '#fff3c0'; ctx.fill(); circ(ctx, f.x, f.y, r); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); break; }
    case 'poof': { ctx.save(); ctx.globalAlpha = k * 0.45; ctx.fillStyle = shade(f.col, 0.55); for (let i = 0; i < 5; i++) { const a = i * 1.26; circ(ctx, f.x + Math.cos(a) * f.r * (1 - k) * 0.9, f.y + Math.sin(a) * f.r * (1 - k) * 0.7, f.r * 0.25 * k + 1); ctx.fill(); } ctx.restore(); break; }
    case 'bolt': { ctx.save(); ctx.globalAlpha = k; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i < f.pts.length - 1; i++) { const [x0, y0] = f.pts[i], [x1, y1] = f.pts[i + 1]; ctx.moveTo(x0, y0); for (let j = 1; j <= 5; j++) { const t = j / 5; ctx.lineTo(x0 + (x1 - x0) * t + (j < 5 ? (Math.random() - 0.5) * 22 : 0), y0 + (y1 - y0) * t + (j < 5 ? (Math.random() - 0.5) * 22 : 0)); } }
      ctx.lineWidth = f.w * 3; ctx.strokeStyle = rgba(f.col, 0.4); ctx.stroke(); ctx.lineWidth = f.w; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); break; }
    case 'slash': { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang); ctx.globalAlpha = k; ctx.beginPath(); ctx.arc(-f.r * 0.4, 0, f.r, -1.1, 1.1); ctx.arc(-f.r * 0.75, 0, f.r * 0.85, 1.0, -1.0, true); ctx.closePath(); ctx.fillStyle = f.col; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); break; }
    case 'bigslash': { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.fillRect(-1500, -6 * k - 2, 3000, 12 * k + 4); ctx.fillStyle = rgba('#ffd21f', 0.5); ctx.fillRect(-1500, -30 * k, 3000, 60 * k); ctx.restore(); break; }
    case 'pillar': { ctx.save(); ctx.globalAlpha = k; const w = f.r * (0.6 + k * 0.4); ctx.fillStyle = rgba(f.col, 0.45); ctx.fillRect(f.x - w, f.y - 700, w * 2, 700); ctx.fillStyle = '#fff'; ctx.fillRect(f.x - w * 0.35, f.y - 700, w * 0.7, 700); circ(ctx, f.x, f.y, f.r * (1.4 - k * 0.4)); ctx.fillStyle = rgba(f.col, 0.5); ctx.fill(); ctx.restore(); break; }
    case 'ring': { ctx.save(); ctx.globalAlpha = k; circ(ctx, f.x, f.y, f.r * (1.2 - k * 0.6)); ctx.lineWidth = 6; ctx.strokeStyle = f.col; ctx.stroke(); ctx.restore(); break; }
    case 'portal': { ctx.save(); ctx.globalAlpha = k; ell(ctx, f.x, f.y - 20, 34 * (1.3 - k * 0.3), 44 * (1.3 - k * 0.3)); ctx.lineWidth = 5; ctx.strokeStyle = f.col; ctx.stroke(); ctx.restore(); break; }
    case 'gift': { const y = f.y - k * 420; ctx.save(); ctx.translate(f.x, y); ctx.rotate(k * 4); ctx.drawImage(projSprite('gift', f.col), -22, -22, 44, 44); ctx.restore(); ctx.save(); ctx.globalAlpha = 1 - k; circ(ctx, f.x, f.y, 40 * (1 - k) + 10); ctx.lineWidth = 3; ctx.strokeStyle = '#ff3a3a'; ctx.stroke(); ctx.restore(); break; }
    case 'sleigh': { const w = viewW() + 400, x = f.x - f.dir * w / 2 + f.dir * (1 - k) * w, y = f.y; ctx.save(); ctx.translate(x, y); ctx.scale(f.dir, 1);
      ctx.fillStyle = 'rgba(255,240,180,0.35)'; ctx.fillRect(-700, -10, 640, 20);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = ['#ffd21f', '#fff', '#ff4f7a'][i % 3]; star(ctx, -90 - i * 45, Math.sin(RT * 10 + i) * 14, 7, 3, 4); ctx.fill(); }
      ctx.drawImage(projSprite('reindeer', '#b8783a'), 60, -60, 60, 60); ctx.drawImage(projSprite('reindeer', '#b8783a'), 120, -50, 52, 52);
      ctx.beginPath(); ctx.moveTo(-60, -20); ctx.lineTo(50, -20); ctx.quadraticCurveTo(70, -20, 60, 10); ctx.lineTo(-40, 10); ctx.quadraticCurveTo(-70, 0, -60, -20); fs(ctx, '#e8243a', 4);
      ctx.lineWidth = 4; ctx.strokeStyle = '#ffd21f'; ctx.beginPath(); ctx.moveTo(-60, 22); ctx.lineTo(70, 22); ctx.quadraticCurveTo(85, 22, 80, 8); ctx.stroke();
      drawSpr(charSprite('xmas_noel'), -5, -40, 0.6); ctx.drawImage(projSprite('sack', '#e8243a'), -60, -60, 44, 44); ctx.restore(); break; }
    case 'drop': { const y = f.y - k * 500; ctx.save(); ctx.translate(f.x, y); ctx.rotate(Math.PI); const s = 28; ctx.drawImage(projSprite('banana', f.col), -s / 2, -s / 2, s, s); ctx.restore(); break; }
  }
}

// ================== FUNDO DO MENU ==================
const MENU = { stars: [], t: 0 };
for (let i = 0; i < 90; i++) MENU.stars.push({ x: Math.random(), y: Math.random() * 0.6, s: Math.random() * 2 + 0.5, ph: Math.random() * 6 });
function drawMenuBg(dt) {
  MENU.t += dt; const t = MENU.t, w = VW, h = VH;
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a0b3a'); g.addColorStop(0.55, '#3d1f78'); g.addColorStop(1, '#170a2c'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (const s of MENU.stars) { ctx.globalAlpha = 0.5 + Math.sin(t * 2 + s.ph) * 0.4; ctx.fillStyle = '#fff'; circ(ctx, s.x * w, s.y * h, s.s); ctx.fill(); } ctx.globalAlpha = 1;
  // lua
  const mx = w * 0.62, my = h * 0.17, mr = Math.min(w, h) * 0.11;
  const mg = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 3); mg.addColorStop(0, 'rgba(220,210,255,0.5)'); mg.addColorStop(1, 'rgba(120,80,220,0)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, w, h);
  circ(ctx, mx, my, mr); ctx.fillStyle = '#efeaff'; ctx.fill(); ctx.fillStyle = 'rgba(160,150,210,0.45)'; circ(ctx, mx - mr * 0.3, my - mr * 0.2, mr * 0.2); ctx.fill(); circ(ctx, mx + mr * 0.35, my + mr * 0.25, mr * 0.15); ctx.fill(); circ(ctx, mx + mr * 0.1, my - mr * 0.45, mr * 0.1); ctx.fill();
  // nuvens
  ctx.fillStyle = 'rgba(80,50,150,0.55)'; for (let i = 0; i < 4; i++) { const cx = ((i * 0.31 + t * 0.008) % 1.3 - 0.15) * w, cy = h * (0.12 + i * 0.07); ell(ctx, cx, cy, w * 0.12, h * 0.025); ctx.fill(); ell(ctx, cx + w * 0.05, cy - h * 0.015, w * 0.07, h * 0.025); ctx.fill(); }
  // silhuetas: castelo e moinho
  const hor = h * 0.62; ctx.fillStyle = '#1e1040';
  const cx0 = w * 0.84; ctx.fillRect(cx0 - w * 0.04, hor - h * 0.3, w * 0.08, h * 0.3); for (let i = 0; i < 4; i++) ctx.fillRect(cx0 - w * 0.045 + i * w * 0.026, hor - h * 0.33, w * 0.014, h * 0.03);
  ctx.fillStyle = '#ffd25a'; ctx.globalAlpha = 0.7 + Math.sin(t * 3) * 0.2; ctx.fillRect(cx0 - w * 0.008, hor - h * 0.22, w * 0.012, h * 0.025); ctx.globalAlpha = 1;
  ctx.fillStyle = '#1e1040'; const wx = w * 0.12; ctx.beginPath(); ctx.moveTo(wx - w * 0.025, hor); ctx.lineTo(wx - w * 0.012, hor - h * 0.22); ctx.lineTo(wx + w * 0.012, hor - h * 0.22); ctx.lineTo(wx + w * 0.025, hor); ctx.fill();
  ctx.save(); ctx.translate(wx, hor - h * 0.22); ctx.rotate(t * 0.6); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.fillRect(-w * 0.006, 0, w * 0.012, h * 0.13); ctx.fillRect(w * 0.006, h * 0.03, w * 0.02, h * 0.09); } ctx.restore();
  // colinas
  const natal = document.body.classList.contains('natal');
  { const sg = ctx.createLinearGradient(0, hor - h * 0.05, 0, h); sg.addColorStop(0, natal ? '#e8f2ff' : '#24124a'); sg.addColorStop(1, natal ? '#8aa8e0' : '#24124a'); ctx.fillStyle = sg; }
  ctx.beginPath(); ctx.moveTo(0, hor); for (let x = 0; x <= w; x += 20) ctx.lineTo(x, hor - Math.sin(x * 0.008) * h * 0.03 - h * 0.02); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
  if (natal) { // neve no castelo, árvores de Natal e trenó na lua
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(cx0 - w * 0.047, hor - h * 0.335, w * 0.094, h * 0.012); for (let i = 0; i < 4; i++) ctx.fillRect(cx0 - w * 0.047 + i * w * 0.026, hor - h * 0.338, w * 0.018, h * 0.008);
    const tree = (tx, ty, sc) => { for (let i = 0; i < 3; i++) { const y = ty - sc * (0.9 - i * 0.28), ww = sc * (0.22 + i * 0.1); ctx.beginPath(); ctx.moveTo(tx, y - sc * 0.25); ctx.lineTo(tx + ww, y + sc * 0.12); ctx.lineTo(tx - ww, y + sc * 0.12); ctx.closePath(); fs(ctx, '#1f7a3a', 3); ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.moveTo(tx, y - sc * 0.25); ctx.lineTo(tx + ww * 0.35, y - sc * 0.1); ctx.lineTo(tx - ww * 0.35, y - sc * 0.1); ctx.fill(); }
      ctx.fillStyle = '#6a3a1a'; ctx.fillRect(tx - sc * 0.05, ty - sc * 0.08, sc * 0.1, sc * 0.12);
      star(ctx, tx, ty - sc * 1.15, sc * 0.09, sc * 0.04, 5); fs(ctx, '#ffd21f', 2);
      const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#ff4fd8']; for (let i = 0; i < 9; i++) { const yy = ty - sc * (0.85 - (i % 3) * 0.28) + sc * 0.05, xx = tx + ((i * 37) % 7 - 3) * sc * 0.045 * (1 + (i % 3) * 0.6); const on = Math.sin(t * 4 + i * 1.3) > -0.2; if (on) { ctx.globalAlpha = 0.7; ctx.drawImage(glowSprite(cs[i % 4]), xx - 9, yy - 9, 18, 18); ctx.globalAlpha = 1; } circ(ctx, xx, yy, Math.max(2.5, sc * 0.028)); ctx.fillStyle = on ? cs[i % 4] : shade(cs[i % 4], -0.5); ctx.fill(); } };
    const ts = Math.min(h * 0.28, w * 0.2);
    tree(w * 0.2, hor + h * 0.02, ts); tree(w * 0.9, hor + h * 0.03, ts * 0.8); tree(w * 0.06, hor + h * 0.05, ts * 0.6);
    const sl = (t * 0.06) % 1.6 - 0.3; if (sl > -0.2 && sl < 1.2) { const sx = sl * w, sy = h * 0.2 - Math.sin(sl * 3) * h * 0.05; ctx.fillStyle = '#1e1040'; ctx.globalAlpha = 0.85; for (let i = 0; i < 3; i++) { ell(ctx, sx + 30 + i * 26, sy - 4 + Math.sin(t * 8 + i) * 2, 10, 5); ctx.fill(); ctx.fillRect(sx + 34 + i * 26, sy - 14, 2, 8); } ctx.beginPath(); ctx.moveTo(sx - 24, sy - 8); ctx.lineTo(sx + 14, sy - 8); ctx.lineTo(sx + 8, sy + 4); ctx.lineTo(sx - 20, sy + 4); ctx.closePath(); ctx.fill(); ctx.fillRect(sx - 26, sy + 6, 44, 2); ctx.globalAlpha = 1; }
  }
  ctx.fillStyle = natal ? '#dfeaff' : '#1b3a22'; ctx.beginPath(); ctx.moveTo(0, h * 0.78); for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h * 0.76 - Math.sin(x * 0.012 + 1) * h * 0.02); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
  // tochas
  for (const tx of [w * 0.04, w * 0.96]) { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(tx - 4, h * 0.42, 8, h * 0.2); const fl = Math.sin(t * 12 + tx) * 4; ctx.fillStyle = '#ff7a1a'; ell(ctx, tx, h * 0.41, 10, 18 + fl); ctx.fill(); ctx.fillStyle = '#ffe14a'; ell(ctx, tx, h * 0.415, 5, 9 + fl * 0.5); ctx.fill(); ctx.drawImage(glowSprite('#ff8a1a'), tx - 60, h * 0.41 - 60, 120, 120); }
  // hordas de monstros embaixo
  const ids = ['rato', 'gosma', 'cogumelo', 'gorilinha', 'aranha', 'rato', 'gosma_mae', 'corvo', 'rato', 'toco'];
  const n = Math.ceil(w / 70) + 2;
  for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) {
    const id = ids[(i * 3 + row * 5) % ids.length], spr = enemySprite(id), def = ENEMY_BY_ID[id];
    const x = (i * 70 + row * 35 + (t * 6 * (row ? -1 : 1))) % (n * 70) - 35, side = x < w * 0.3 || x > w * 0.7;
    if (!side && row === 1) continue;
    const y = h * (0.86 + row * 0.08) + Math.sin(t * 4 + i) * 3, sc = (1.2 + row * 0.5) * 20 / def.r;
    const msc = sc * Math.min(1.4, w / 900 + 0.4); drawSpr(spr, x, y, msc, x > w / 2, 0, 0.95);
    if (natal && (i + row) % 2 === 0) { const hs = def.r * msc * 1.5; ctx.save(); ctx.translate(x, y - def.r * msc * 0.95); ctx.scale(x > w / 2 ? -1 : 1, 1); ctx.rotate(-0.2); ctx.drawImage(projSprite('hat', '#e8243a'), -hs / 2, -hs * 0.7, hs, hs); ctx.restore(); }
  }
  // corvos
  for (let i = 0; i < 3; i++) { const bx = ((t * 0.05 + i * 0.37) % 1.2 - 0.1) * w, by = h * (0.1 + i * 0.08) + Math.sin(t * 2 + i) * 10; drawSpr(enemySprite('corvo'), bx, by, 0.9, false, 0, 0.85, false, 1 + Math.sin(t * 10 + i) * 0.2); }
  // bananas heroicas
  const sel = save.selChar || 'classica', side = ['ninja', 'pirata', 'rei', 'robo', 'samurai'].filter(id => save.chars[id] && id !== sel);
  const left = side[0] || 'classica', right = side[1] || 'classica';
  let base = h * 0.7, sz = Math.min(h * 0.3, w * 0.28);
  if (document.body.dataset.screen === 'title') { // encaixa os heróis entre o logo e os botões (celular em pé)
    const mn = document.querySelector('#s-title .menu'), lg = document.querySelector('#s-title .logo');
    if (mn && lg) { const mt = mn.getBoundingClientRect().top, lb = lg.getBoundingClientRect().bottom; if (mt > 0 && mt < base + 4) { base = mt - 4; sz = Math.max(40, Math.min(sz, (mt - lb) * 0.8)); } }
  }
  const showHeroes = document.body.dataset.screen === 'title';
  if (showHeroes) {
    if (left !== sel) drawSpr(charSprite(left), w * 0.3, base - sz * 0.45 + Math.sin(t * 2.2) * 4, sz * 0.75 / 64, false, -0.05, 0.95);
    if (right !== sel && right !== left) drawSpr(charSprite(right), w * 0.7, base - sz * 0.45 + Math.sin(t * 2.2 + 1) * 4, sz * 0.75 / 64, true, 0.05, 0.95);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ell(ctx, w * 0.5, base + sz * 0.08, sz * 0.4, sz * 0.08); ctx.fill();
    drawSpr(charSprite(sel), w * 0.5, base - sz * 0.5 + Math.sin(t * 2.5) * 6, sz / 64, false, Math.sin(t * 1.5) * 0.04, 1);
    if (natal && !['santa', 'elf', 'snowman', 'reindeer', 'galaxy', 'pharaoh', 'titan', 'reaper', 'thunder', 'unicorn', 'angel', 'moon', 'phoenix', 'crystalcrown', 'kraken', 'crown', 'legend'].includes(CH_BY_ID[sel].acc)) { ctx.save(); ctx.translate(w * 0.5 + sz * 0.06, base - sz * 0.5 + Math.sin(t * 2.5) * 6 - sz * 0.5); ctx.rotate(-0.15 + Math.sin(t * 1.5) * 0.04); ctx.drawImage(projSprite('hat', '#e8243a'), -sz * 0.33, -sz * 0.33, sz * 0.66, sz * 0.66); ctx.restore(); }
  }
  if (natal) {
    if (!MENU.snow) MENU.snow = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.6, ph: Math.random() * 6 }));
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (const f of MENU.snow) { f.y += dt * 0.035 * f.s; f.x += Math.sin(t + f.ph) * dt * 0.01; if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); } circ(ctx, f.x * w, f.y * h, f.s * 1.8); ctx.fill(); }
  }
  // vinheta
  const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75); vg.addColorStop(0, 'rgba(10,0,30,0)'); vg.addColorStop(1, 'rgba(10,0,30,0.65)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
}

// ilha do mapa-múndi (tela de mundos)
function drawWorldMap(c, sel, t) {
  const x = c.getContext('2d'), W = c.width, H = c.height; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a6ad8'); g.addColorStop(1, '#0a3a9a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,0.15)'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); for (let k = 0; k <= W; k += 16) x.lineTo(k, i * H / 8 + 20 + Math.sin(k * 0.03 + t * 2 + i) * 4); x.stroke(); }
  const s = Math.min(W / 900, H / 460); x.save(); x.translate(W / 2, H / 2 + 10 * s); x.scale(s, s);
  const lw = 5;
  const blob = (pts, col, side) => { x.beginPath(); const n = pts.length, mid = i => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2]; let m = mid(n - 1); x.moveTo(m[0], m[1]); for (let i = 0; i < n; i++) { m = mid(i); x.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); } x.closePath(); x.save(); x.translate(0, 22); x.fillStyle = side; x.fill(); x.restore(); x.fillStyle = col; x.fill(); x.lineWidth = lw; x.strokeStyle = OUT; x.stroke(); };
  // regiões
  const r1 = [[-400, -60], [-360, -170], [-240, -200], [-80, -190], [-40, -60], [-90, 60], [-200, 110], [-340, 80]];
  const r2 = [[-60, -190], [100, -210], [300, -180], [390, -80], [340, 30], [160, 40], [-40, -60]];
  const r3 = [[-200, 110], [-90, 60], [-40, -60], [160, 40], [340, 30], [320, 170], [120, 210], [-120, 200]];
  const cols = [['#5ab83a', '#3a6a1a'], ['#e8f6ff', '#7aa8c8'], ['#5a332c', '#2a1410']];
  const locked = k => !save.worlds[k].unlocked;
  [r1, r2, r3].forEach((r, i) => blob(r, locked(i + 1) ? '#5a5a6a' : cols[i][0], cols[i][1]));
  x.fillStyle = 'rgba(255,255,255,0.25)';
  // detalhes
  if (!locked(1)) { for (const [a, b] of [[-330, -110], [-300, -50], [-260, -140], [-200, 20], [-150, -130], [-320, 30]]) { circ(x, a, b, 18); fs(x, '#2f8a34', 3); circ(x, a - 4, b - 6, 7); x.fillStyle = '#57bb47'; x.fill(); } }
  if (!locked(2)) { for (const [a, b] of [[250, -130], [310, -60], [200, -100]]) { x.beginPath(); x.moveTo(a - 30, b + 30); x.lineTo(a, b - 50); x.lineTo(a + 30, b + 30); x.closePath(); fs(x, '#bfe9ff', 3); x.beginPath(); x.moveTo(a - 10, b - 20); x.lineTo(a, b - 50); x.lineTo(a + 10, b - 20); x.fillStyle = '#fff'; x.fill(); } ell(x, 60, -110, 60, 22); fs(x, '#9adcf4', 3); }
  if (!locked(3)) { x.beginPath(); x.moveTo(-120, 190); x.lineTo(-70, 90); x.lineTo(-30, 90); x.lineTo(20, 190); x.closePath(); fs(x, '#4a2a22', 4); ell(x, -50, 92, 22, 7); fs(x, '#ff6a1a', 3);
    for (let i = 0; i < 3; i++) { x.globalAlpha = 0.5; circ(x, -50 + Math.sin(t + i) * 10, 70 - i * 25 - (t * 20 % 25), 12 + i * 4); x.fillStyle = '#5a4a4a'; x.fill(); x.globalAlpha = 1; }
    x.strokeStyle = '#ff7a1a'; x.lineWidth = 4; x.beginPath(); x.moveTo(60, 90); x.lineTo(120, 120); x.lineTo(180, 100); x.lineTo(260, 140); x.stroke(); }
  // caminho
  const path = [[-330, 40], [-260, -40], [-160, -100], [-60, -150], [60, -160], [180, -60], [260, -10], [220, 80], [100, 120], [0, 150], [-80, 140]];
  x.setLineDash([14, 10]); x.lineWidth = 8; x.strokeStyle = '#c8962a'; x.beginPath(); path.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.setLineDash([]);
  // portal do mundo secreto (no mar, canto inferior esquerdo)
  { const px = -360, py = 165, un = !locked(4);
    if (un) { x.setLineDash([10, 10]); x.lineWidth = 6; x.strokeStyle = '#c06bff'; x.beginPath(); x.moveTo(-80, 140); x.quadraticCurveTo(-220, 230, px, py); x.stroke(); x.setLineDash([]); }
    x.save(); x.translate(px, py);
    const pg = x.createRadialGradient(0, 0, 4, 0, 0, 70); pg.addColorStop(0, un ? '#ffffff' : '#3a3a4a'); pg.addColorStop(0.3, un ? '#c06bff' : '#2a2a3a'); pg.addColorStop(1, 'rgba(40,10,80,0)');
    x.fillStyle = pg; circ(x, 0, 0, 70); x.fill();
    for (let i = 0; i < 3; i++) { x.save(); x.rotate(t * (un ? 1.5 : 0.3) + i * 2.1); x.strokeStyle = un ? ['#3affe0', '#ff6bff', '#ffe14a'][i] : '#5a5a6a'; x.lineWidth = 4; x.beginPath(); x.ellipse(0, 0, 58 - i * 10, 30 - i * 5, 0, 0, Math.PI * 1.3); x.stroke(); x.restore(); }
    if (un) for (let i = 0; i < 6; i++) { const a = t * 0.8 + i * 1.05; star(x, Math.cos(a) * 66, Math.sin(a) * 34, 6, 2.5, 4); x.fillStyle = '#fff6b0'; x.fill(); }
    x.restore(); }
  // marcadores dos mundos
  const nodes = [[-230, -40], [170, -110], [110, 130], [-360, 165]];
  nodes.forEach(([a, b], i) => {
    const k = i + 1, cur = sel === k, wv = save.worlds[k];
    const yy = b + (cur ? Math.sin(t * 4) * 6 : 0);
    if (cur) { x.drawImage(glowSprite('#ffd21f'), a - 70, yy - 70, 140, 140); }
    circ(x, a, yy, cur ? 34 : 28); fs(x, wv.unlocked ? (wv.clear.some(Boolean) ? '#ffd21f' : '#ffffff') : '#7a7a8a', 5);
    x.fillStyle = OUT; x.font = `${cur ? 34 : 28}px "Lilita One", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(wv.unlocked ? String(k) : '?', a, yy + 2);
    if (wv.secret) { star(x, a + 26, yy - 26, 12, 5, 5); fs(x, '#ff6bff', 3); }
  });
  x.restore();
  return nodes.map(([a, b]) => [W / 2 + a * s, H / 2 + 10 * s + b * s, 40 * s]);
}
