// BANANA SURVIVORS — arte procedural cartoon (contornos grossos, cores chapadas)
'use strict';

const OUT = '#1a1024';           // cor do contorno
const SPR = 2;                    // resolução dos sprites (px por unidade do mundo)

function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
function shade(hex, f) { // f<0 escurece, f>0 clareia
  let c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join('');
  let r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function rgba(hex, a) {
  let c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join('');
  return `rgba(${parseInt(c.slice(0, 2), 16)},${parseInt(c.slice(2, 4), 16)},${parseInt(c.slice(4, 6), 16)},${a})`;
}
function fs(ctx, fill, lw) { ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); }
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); }
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function star(ctx, x, y, r1, r2, n, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = rot + i * Math.PI / n; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  ctx.closePath();
}
// gerador pseudo-aleatório determinístico
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }

// ================== BANANAS ==================
function bananaPath(ctx, H) {
  ctx.beginPath();
  ctx.moveTo(0.02 * H, -0.45 * H);
  ctx.bezierCurveTo(-0.40 * H, -0.30 * H, -0.40 * H, 0.30 * H, 0.06 * H, 0.46 * H);
  ctx.bezierCurveTo(0.12 * H, 0.48 * H, 0.17 * H, 0.45 * H, 0.15 * H, 0.40 * H);
  ctx.bezierCurveTo(0.31 * H, 0.20 * H, 0.31 * H, -0.20 * H, 0.13 * H, -0.42 * H);
  ctx.bezierCurveTo(0.10 * H, -0.47 * H, 0.05 * H, -0.48 * H, 0.02 * H, -0.45 * H);
  ctx.closePath();
}

function drawEyes(ctx, H, face, lw) {
  const ey = -0.11 * H, ex1 = -0.14 * H, ex2 = 0.08 * H, er = 0.075 * H;
  if (face === 'cool') { // óculos escuros
    ctx.fillStyle = '#111';
    rrect(ctx, ex1 - er * 1.4, ey - er * 0.9, er * 2.7, er * 1.8, er * 0.6); fs(ctx, '#111', lw * 0.6);
    rrect(ctx, ex2 - er * 1.3, ey - er * 0.9, er * 2.6, er * 1.8, er * 0.6); fs(ctx, '#111', lw * 0.6);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ell(ctx, ex1 - er * 0.5, ey - er * 0.3, er * 0.45, er * 0.25, -0.4); ctx.fill();
    ell(ctx, ex2 - er * 0.4, ey - er * 0.3, er * 0.45, er * 0.25, -0.4); ctx.fill();
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = '#111'; ctx.beginPath(); ctx.moveTo(ex1 + er * 1.2, ey - er * 0.3); ctx.lineTo(ex2 - er * 1.2, ey - er * 0.3); ctx.stroke();
    return;
  }
  if (face === 'robot') {
    rrect(ctx, ex1 - er * 1.6, ey - er * 1.1, (ex2 - ex1) + er * 3.2, er * 2.2, er * 0.5); fs(ctx, '#3a3a4a', lw * 0.7);
    ctx.fillStyle = '#ff3a3a'; rrect(ctx, ex1 - er * 1.1, ey - er * 0.35, (ex2 - ex1) + er * 2.2, er * 0.7, er * 0.3); ctx.fill();
    ctx.fillStyle = 'rgba(255,200,200,0.9)'; rrect(ctx, ex1 - er * 0.6, ey - er * 0.2, er * 1.2, er * 0.3, er * 0.15); ctx.fill();
    return;
  }
  for (const [ex, side] of [[ex1, -1], [ex2, 1]]) {
    ell(ctx, ex, ey, er, er * 1.2); fs(ctx, '#fff', lw * 0.55);
    const px = ex + er * 0.25 * (face === 'crazy' ? side : 1), py = ey + er * 0.15;
    ctx.fillStyle = face === 'ghost' ? '#3a4a8a' : '#111'; circ(ctx, px, py, er * (face === 'crazy' ? 0.35 : 0.52)); ctx.fill();
    ctx.fillStyle = '#fff'; circ(ctx, px - er * 0.2, py - er * 0.25, er * 0.18); ctx.fill();
    // sobrancelhas
    ctx.lineWidth = lw * 0.9; ctx.strokeStyle = OUT; ctx.beginPath();
    if (face === 'angry' || face === 'evil') { /* desenhadas abaixo */ }
    else if (face === 'smug') { ctx.moveTo(ex - er * 0.9, ey - er * 1.45); ctx.lineTo(ex + er * 0.9, ey - er * 1.6); }
    else if (face !== 'ghost') { ctx.arc(ex, ey - er * 0.9, er * 0.9, -Math.PI * 0.8, -Math.PI * 0.2); }
    ctx.stroke();
  }
  // sobrancelhas bravas melhor definidas
  if (face === 'angry' || face === 'evil') {
    ctx.lineWidth = lw * 1.1; ctx.beginPath();
    ctx.moveTo(ex1 - er * 1.1, ey - er * 1.7); ctx.lineTo(ex1 + er * 0.9, ey - er * 1.05);
    ctx.moveTo(ex2 + er * 1.1, ey - er * 1.7); ctx.lineTo(ex2 - er * 0.9, ey - er * 1.05); ctx.stroke();
  }
}
function drawMouth(ctx, H, face, lw) {
  const mx = -0.03 * H, my = 0.06 * H;
  ctx.lineWidth = lw * 0.8; ctx.strokeStyle = OUT; ctx.beginPath();
  if (face === 'happy' || face === 'cool' || face === 'crazy') {
    ctx.moveTo(mx - 0.08 * H, my); ctx.quadraticCurveTo(mx, my + 0.1 * H, mx + 0.08 * H, my); ctx.closePath();
    fs(ctx, '#7a1a2a', lw * 0.7);
    ctx.fillStyle = '#ff6a8a'; ell(ctx, mx, my + 0.04 * H, 0.03 * H, 0.015 * H); ctx.fill();
  } else if (face === 'angry' || face === 'robot') {
    ctx.moveTo(mx - 0.06 * H, my + 0.03 * H); ctx.quadraticCurveTo(mx, my - 0.01 * H, mx + 0.06 * H, my + 0.03 * H); ctx.stroke();
  } else if (face === 'smug') {
    ctx.moveTo(mx - 0.06 * H, my + 0.01 * H); ctx.quadraticCurveTo(mx + 0.02 * H, my + 0.06 * H, mx + 0.08 * H, my - 0.02 * H); ctx.stroke();
  } else if (face === 'evil' || face === 'fangs') {
    ctx.moveTo(mx - 0.08 * H, my); ctx.quadraticCurveTo(mx, my + 0.08 * H, mx + 0.08 * H, my); ctx.closePath(); fs(ctx, '#3a0a1a', lw * 0.7);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(mx - 0.05 * H, my + 0.01 * H); ctx.lineTo(mx - 0.035 * H, my + 0.05 * H); ctx.lineTo(mx - 0.02 * H, my + 0.015 * H); ctx.fill();
    ctx.beginPath(); ctx.moveTo(mx + 0.05 * H, my + 0.01 * H); ctx.lineTo(mx + 0.035 * H, my + 0.05 * H); ctx.lineTo(mx + 0.02 * H, my + 0.015 * H); ctx.fill();
  } else if (face === 'ghost') {
    ell(ctx, mx, my + 0.02 * H, 0.035 * H, 0.045 * H); fs(ctx, '#3a2a5a', lw * 0.6);
  }
  if (face !== 'robot' && face !== 'ghost') { // bochechas
    ctx.fillStyle = 'rgba(255,120,90,0.35)'; ell(ctx, -0.23 * H, 0.0, 0.04 * H, 0.025 * H); ctx.fill(); ell(ctx, 0.15 * H, 0.0, 0.035 * H, 0.025 * H); ctx.fill();
  }
}

function drawAccBack(ctx, H, acc, lw) {
  if (acc === 'phoenix' || acc === 'angel') {
    const fire = acc === 'phoenix';
    for (const d of [-1, 1]) {
      ctx.save(); ctx.scale(d, 1);
      for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(0.22 * H, -0.05 * H + k * 0.03 * H); ctx.quadraticCurveTo((0.5 + k * 0.05) * H, (-0.45 + k * 0.16) * H, (0.78 - k * 0.08) * H, (-0.42 + k * 0.2) * H); ctx.quadraticCurveTo((0.5 - k * 0.04) * H, (-0.12 + k * 0.14) * H, 0.24 * H, (0.12 + k * 0.03) * H); ctx.closePath();
        fs(ctx, fire ? ['#ff3a1a', '#ff7a1a', '#ffb21a', '#ffe14a'][k] : ['#ffffff', '#f4f8ff', '#e8f0ff', '#dde8ff'][k], lw * 0.8); }
      ctx.restore();
    }
  }
  if (acc === 'kraken') {
    for (let i = 0; i < 6; i++) { const a = -0.3 + i * 0.75 + (i > 2 ? 1.1 : 0), x0 = Math.cos(a) * 0.25 * H, y0 = 0.15 * H + Math.sin(a) * 0.15 * H;
      ctx.beginPath(); ctx.moveTo(x0 - 0.05 * H, y0); ctx.quadraticCurveTo(x0 + Math.cos(a) * 0.35 * H, y0 + 0.1 * H, x0 + Math.cos(a) * 0.45 * H, y0 + 0.32 * H); ctx.quadraticCurveTo(x0 + Math.cos(a) * 0.3 * H, y0 + 0.1 * H, x0 + 0.05 * H, y0); ctx.closePath(); fs(ctx, '#6a3ab0', lw * 0.8);
      ctx.fillStyle = '#e8b8ff'; for (let k = 1; k < 4; k++) { circ(ctx, x0 + Math.cos(a) * 0.12 * k * H, y0 + 0.07 * k * H, 0.018 * H); ctx.fill(); } }
  }
  if (acc === 'reaper') {
    ctx.save(); ctx.translate(0.36 * H, 0); ctx.rotate(0.15);
    rrect(ctx, -0.025 * H, -0.7 * H, 0.05 * H, 1.25 * H, 0.02 * H); fs(ctx, '#5a3a2a', lw * 0.8);
    ctx.beginPath(); ctx.moveTo(0, -0.68 * H); ctx.quadraticCurveTo(-0.45 * H, -0.85 * H, -0.62 * H, -0.45 * H); ctx.quadraticCurveTo(-0.4 * H, -0.66 * H, 0, -0.56 * H); ctx.closePath(); fs(ctx, '#d8e0f0', lw * 0.8);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.4 * H, -0.1 * H); ctx.quadraticCurveTo(-0.52 * H, 0.35 * H, -0.36 * H, 0.52 * H); ctx.lineTo(0.36 * H, 0.52 * H); ctx.quadraticCurveTo(0.52 * H, 0.35 * H, 0.4 * H, -0.1 * H); ctx.closePath(); fs(ctx, '#1e1430', lw);
  }
  if (acc === 'galaxy') {
    const g = ctx.createRadialGradient(0, 0, 0.1 * H, 0, 0, 0.85 * H); g.addColorStop(0, 'rgba(255,80,220,0.55)'); g.addColorStop(0.5, 'rgba(80,120,255,0.35)'); g.addColorStop(1, 'rgba(40,0,120,0)');
    ctx.fillStyle = g; circ(ctx, 0, 0, 0.85 * H); ctx.fill();
    ell(ctx, 0, 0.05 * H, 0.72 * H, 0.16 * H, -0.25); ctx.lineWidth = lw * 2.6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 1.3; ctx.strokeStyle = '#7fe8ff'; ctx.stroke();
    ctx.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const a = i * 2.4, d = (0.45 + (i % 4) * 0.1) * H; star(ctx, Math.cos(a) * d, Math.sin(a) * d * 0.9, 0.025 * H + (i % 3) * 0.008 * H, 0.008 * H, 4); ctx.fill(); }
  }
  if (acc === 'reindeer') {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const d of [-1, 1]) {
      const pts = [[d * 0.1, -0.4], [d * 0.22, -0.7], [d * 0.36, -0.86]];
      for (const [lwm, col] of [[lw * 3.2, OUT], [lw * 1.8, '#9a5a2a']]) {
        ctx.lineWidth = lwm; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0] * H, pts[0][1] * H); ctx.lineTo(pts[1][0] * H, pts[1][1] * H); ctx.lineTo(pts[2][0] * H, pts[2][1] * H);
        ctx.moveTo(d * 0.18 * H, -0.62 * H); ctx.lineTo(d * 0.04 * H, -0.78 * H); ctx.moveTo(d * 0.27 * H, -0.76 * H); ctx.lineTo(d * 0.42 * H, -0.68 * H); ctx.stroke();
      }
    }
    ctx.lineCap = 'butt';
  }
  if (acc === 'vampire') {
    ctx.beginPath(); ctx.moveTo(-0.36 * H, -0.15 * H); ctx.lineTo(-0.48 * H, 0.42 * H); ctx.lineTo(-0.1 * H, 0.3 * H); ctx.lineTo(0.2 * H, 0.42 * H); ctx.lineTo(0.38 * H, -0.12 * H); ctx.closePath();
    fs(ctx, '#2a0a1a', lw); ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.08 * H); ctx.lineTo(-0.38 * H, 0.32 * H); ctx.lineTo(0.28 * H, 0.32 * H); ctx.lineTo(0.3 * H, -0.06 * H); ctx.closePath(); ctx.fillStyle = '#b01a3a'; ctx.fill();
  }
  if (acc === 'crown' || acc === 'legend') { // capa real
    if (acc === 'crown') { ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.12 * H); ctx.lineTo(-0.44 * H, 0.44 * H); ctx.lineTo(0.3 * H, 0.44 * H); ctx.lineTo(0.3 * H, -0.1 * H); ctx.closePath(); fs(ctx, '#c01a3a', lw); }
  }
  if (acc === 'dragon') {
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 0.12 * H, -0.05 * H); ctx.lineTo(s * 0.55 * H, -0.32 * H); ctx.lineTo(s * 0.48 * H, -0.05 * H); ctx.lineTo(s * 0.56 * H, 0.08 * H); ctx.lineTo(s * 0.15 * H, 0.15 * H); ctx.closePath(); fs(ctx, '#3a9a3a', lw);
    }
  }
  if (acc === 'legend') {
    const g = ctx.createRadialGradient(0, 0, 0.2 * H, 0, 0, 0.62 * H);
    g.addColorStop(0, 'rgba(255,255,200,0.6)'); g.addColorStop(1, 'rgba(255,120,255,0)'); ctx.fillStyle = g; circ(ctx, 0, 0, 0.62 * H); ctx.fill();
  }
  if (acc === 'archer') { // aljava
    ctx.save(); ctx.rotate(0.5); rrect(ctx, 0.12 * H, -0.42 * H, 0.12 * H, 0.42 * H, 0.03 * H); fs(ctx, '#8a4a1a', lw);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0.14 * H + i * 0.035 * H, -0.42 * H); ctx.lineTo(0.14 * H + i * 0.035 * H, -0.52 * H); ctx.lineWidth = lw * 0.6; ctx.stroke(); star(ctx, 0.14 * H + i * 0.035 * H, -0.54 * H, 0.03 * H, 0.012 * H, 3); fs(ctx, '#ff4a4a', lw * 0.4); }
    ctx.restore();
  }
}

function drawAccFront(ctx, H, acc, lw, body) {
  switch (acc) {
    case 'ninja': {
      rrect(ctx, -0.36 * H, -0.27 * H, 0.66 * H, 0.08 * H, 0.03 * H); fs(ctx, '#d01a2a', lw * 0.8);
      ctx.beginPath(); ctx.moveTo(-0.32 * H, -0.24 * H); ctx.quadraticCurveTo(-0.48 * H, -0.3 * H, -0.52 * H, -0.18 * H); ctx.lineTo(-0.44 * H, -0.2 * H); ctx.quadraticCurveTo(-0.42 * H, -0.12 * H, -0.5 * H, -0.06 * H); ctx.lineTo(-0.32 * H, -0.2 * H); ctx.closePath(); fs(ctx, '#d01a2a', lw * 0.7);
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.fillStyle = '#2a2a3a'; ctx.fillRect(-0.5 * H, 0.01 * H, H, 0.14 * H); ctx.restore();
      break; }
    case 'crown': {
      ctx.beginPath(); ctx.moveTo(-0.16 * H, -0.38 * H); ctx.lineTo(-0.18 * H, -0.56 * H); ctx.lineTo(-0.09 * H, -0.47 * H); ctx.lineTo(0.0, -0.6 * H); ctx.lineTo(0.08 * H, -0.47 * H); ctx.lineTo(0.18 * H, -0.56 * H); ctx.lineTo(0.16 * H, -0.38 * H); ctx.closePath(); fs(ctx, '#ffc61a', lw);
      ctx.fillStyle = '#e0204a'; circ(ctx, 0, -0.44 * H, 0.03 * H); ctx.fill(); ctx.fillStyle = '#3ab0ff'; circ(ctx, -0.1 * H, -0.42 * H, 0.02 * H); ctx.fill(); circ(ctx, 0.1 * H, -0.42 * H, 0.02 * H); ctx.fill();
      break; }
    case 'phoenix': {
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 0.07 * H - 0.04 * H, -0.42 * H); ctx.quadraticCurveTo(i * 0.12 * H, (-0.7 - (2 - Math.abs(i)) * 0.06) * H, i * 0.11 * H + 0.03 * H, (-0.78 - (2 - Math.abs(i)) * 0.06) * H); ctx.quadraticCurveTo(i * 0.06 * H + 0.06 * H, -0.6 * H, i * 0.07 * H + 0.05 * H, -0.42 * H); ctx.closePath(); fs(ctx, ['#ffe14a', '#ffb21a', '#ff5a1a', '#ffb21a', '#ffe14a'][i + 2], lw * 0.7); }
      break; }
    case 'kraken': {
      ell(ctx, 0.14 * H, -0.11 * H, 0.1 * H, 0.09 * H); fs(ctx, '#1a1024', lw * 0.6); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(-0.32 * H, -0.28 * H); ctx.lineTo(0.34 * H, -0.02 * H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.38 * H); ctx.quadraticCurveTo(0, -0.6 * H, 0.3 * H, -0.38 * H); ctx.lineTo(0.22 * H, -0.48 * H); ctx.lineTo(0.12 * H, -0.42 * H); ctx.lineTo(0, -0.55 * H); ctx.lineTo(-0.12 * H, -0.42 * H); ctx.lineTo(-0.22 * H, -0.48 * H); ctx.closePath(); fs(ctx, '#3ac8b0', lw);
      break; }
    case 'pharaoh': {
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.42 * H); ctx.quadraticCurveTo(0, -0.66 * H, 0.3 * H, -0.42 * H); ctx.lineTo(0.42 * H, 0.2 * H); ctx.lineTo(0.28 * H, 0.22 * H); ctx.lineTo(0.24 * H, -0.24 * H); ctx.lineTo(-0.24 * H, -0.24 * H); ctx.lineTo(-0.28 * H, 0.22 * H); ctx.lineTo(-0.42 * H, 0.2 * H); ctx.closePath(); fs(ctx, '#ffd21f', lw);
      ctx.save(); ctx.clip(); ctx.fillStyle = '#2a5ac8'; for (let i = 0; i < 6; i++) ctx.fillRect(-0.5 * H, (-0.5 + i * 0.12) * H, H, 0.05 * H); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.42 * H); ctx.quadraticCurveTo(0, -0.66 * H, 0.3 * H, -0.42 * H); ctx.lineTo(0.42 * H, 0.2 * H); ctx.lineTo(0.28 * H, 0.22 * H); ctx.lineTo(0.24 * H, -0.24 * H); ctx.lineTo(-0.24 * H, -0.24 * H); ctx.lineTo(-0.28 * H, 0.22 * H); ctx.lineTo(-0.42 * H, 0.2 * H); ctx.closePath(); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.03 * H, -0.5 * H); ctx.quadraticCurveTo(0.08 * H, -0.62 * H, 0.03 * H, -0.68 * H); ctx.quadraticCurveTo(0.12 * H, -0.6 * H, 0.04 * H, -0.48 * H); fs(ctx, '#3ac85a', lw * 0.6);
      rrect(ctx, -0.04 * H, 0.22 * H, 0.08 * H, 0.18 * H, 0.03 * H); fs(ctx, '#2a5ac8', lw * 0.6);
      break; }
    case 'unicorn': {
      ctx.beginPath(); ctx.moveTo(-0.07 * H, -0.42 * H); ctx.lineTo(0.02 * H, -0.95 * H); ctx.lineTo(0.09 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#fff6a8', lw);
      ctx.save(); ctx.clip(); ctx.lineWidth = lw * 0.8; ['#ff4f7a', '#ffb21a', '#7dff4a', '#4fb3ff'].forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(-0.2 * H, (-0.48 - i * 0.12) * H); ctx.lineTo(0.2 * H, (-0.56 - i * 0.12) * H); ctx.stroke(); }); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-0.07 * H, -0.42 * H); ctx.lineTo(0.02 * H, -0.95 * H); ctx.lineTo(0.09 * H, -0.42 * H); ctx.closePath(); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      ['#ff4f7a', '#ffb21a', '#ffe14a', '#7dff4a', '#4fb3ff', '#c06bff'].forEach((c, i) => { ell(ctx, (-0.3 + i * 0.02) * H, (-0.4 + i * 0.12) * H, 0.1 * H, 0.06 * H, 0.6); fs(ctx, c, lw * 0.6); });
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 0.18 * H, -0.4 * H); ctx.lineTo(d * 0.3 * H, -0.58 * H); ctx.lineTo(d * 0.32 * H, -0.36 * H); ctx.closePath(); fs(ctx, '#ffe0f4', lw * 0.7); }
      ctx.fillStyle = '#ff9ad8'; for (const d of [-1, 1]) { circ(ctx, d * 0.22 * H, 0.04 * H, 0.05 * H); ctx.fill(); }
      break; }
    case 'titan': {
      ctx.beginPath(); ctx.moveTo(-0.32 * H, -0.3 * H); ctx.quadraticCurveTo(-0.32 * H, -0.68 * H, 0, -0.68 * H); ctx.quadraticCurveTo(0.32 * H, -0.68 * H, 0.32 * H, -0.3 * H); ctx.closePath(); fs(ctx, '#8a8aa0', lw);
      rrect(ctx, -0.36 * H, -0.36 * H, 0.72 * H, 0.1 * H, 0.04 * H); fs(ctx, '#c8a03a', lw);
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 0.28 * H, -0.5 * H); ctx.quadraticCurveTo(d * 0.6 * H, -0.55 * H, d * 0.58 * H, -0.9 * H); ctx.quadraticCurveTo(d * 0.48 * H, -0.62 * H, d * 0.22 * H, -0.6 * H); ctx.closePath(); fs(ctx, '#f4ecd8', lw); }
      rrect(ctx, -0.035 * H, -0.36 * H, 0.07 * H, 0.32 * H, 0.02 * H); fs(ctx, '#8a8aa0', lw * 0.7);
      ctx.strokeStyle = shade('#b8b8c8', -0.35); ctx.lineWidth = lw * 0.5; ctx.beginPath(); ctx.moveTo(-0.2 * H, 0.15 * H); ctx.lineTo(-0.1 * H, 0.25 * H); ctx.lineTo(-0.14 * H, 0.35 * H); ctx.moveTo(0.18 * H, -0.05 * H); ctx.lineTo(0.24 * H, 0.08 * H); ctx.stroke();
      break; }
    case 'reaper': {
      ctx.beginPath(); ctx.moveTo(-0.4 * H, 0.05 * H); ctx.quadraticCurveTo(-0.44 * H, -0.62 * H, 0.05 * H, -0.66 * H); ctx.quadraticCurveTo(0.46 * H, -0.6 * H, 0.4 * H, 0.05 * H); ctx.quadraticCurveTo(0.3 * H, -0.42 * H, 0, -0.42 * H); ctx.quadraticCurveTo(-0.3 * H, -0.42 * H, -0.4 * H, 0.05 * H); fs(ctx, '#1e1430', lw);
      break; }
    case 'angel': {
      ell(ctx, 0, -0.66 * H, 0.2 * H, 0.06 * H); ctx.lineWidth = lw * 2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw; ctx.strokeStyle = '#ffe14a'; ctx.stroke();
      ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff6a0'; ell(ctx, 0, -0.66 * H, 0.26 * H, 0.1 * H); ctx.fill(); ctx.restore();
      break; }
    case 'thunder': {
      ctx.save(); ctx.translate(0, -0.72 * H);
      for (const [x, y, r] of [[-0.18, 0.02, 0.14], [0.02, -0.06, 0.18], [0.2, 0.03, 0.13], [0, 0.08, 0.14]]) { circ(ctx, x * H, y * H, r * H); fs(ctx, '#7a7a9a', lw); }
      for (const [x, y, r] of [[-0.18, 0.02, 0.14], [0.02, -0.06, 0.18], [0.2, 0.03, 0.13], [0, 0.08, 0.14]]) { circ(ctx, x * H, y * H, r * H - lw); ctx.fillStyle = '#9a9ab8'; ctx.fill(); }
      ctx.beginPath(); ctx.moveTo(0.04 * H, 0.14 * H); ctx.lineTo(-0.06 * H, 0.3 * H); ctx.lineTo(0.02 * H, 0.3 * H); ctx.lineTo(-0.04 * H, 0.44 * H); ctx.lineTo(0.12 * H, 0.24 * H); ctx.lineTo(0.04 * H, 0.24 * H); ctx.lineTo(0.1 * H, 0.14 * H); ctx.closePath(); fs(ctx, '#ffe14a', lw * 0.6);
      ctx.restore(); break; }
    case 'crystalcrown': {
      [[-0.24, 0.16], [-0.12, 0.26], [0, 0.34], [0.12, 0.26], [0.24, 0.16]].forEach(([x, h2], i) => { ctx.beginPath(); ctx.moveTo((x - 0.06) * H, -0.4 * H); ctx.lineTo(x * H, (-0.4 - h2) * H); ctx.lineTo((x + 0.06) * H, -0.4 * H); ctx.lineTo(x * H, -0.34 * H); ctx.closePath(); fs(ctx, ['#7fe8ff', '#c06bff', '#ffffff', '#c06bff', '#7fe8ff'][i], lw * 0.7); });
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (const [x, y] of [[-0.25, 0.1], [0.28, -0.15], [-0.15, 0.36]]) { star(ctx, x * H, y * H, 0.05 * H, 0.012 * H, 4); ctx.fill(); }
      break; }
    case 'moon': {
      ctx.save(); ctx.translate(0, -0.66 * H); ctx.rotate(-0.3);
      ctx.beginPath(); ctx.arc(0, 0, 0.2 * H, 0.6, Math.PI * 2 - 0.6); ctx.arc(0.1 * H, 0, 0.15 * H, Math.PI * 2 - 0.9, 0.9, true); ctx.closePath(); fs(ctx, '#fff6c8', lw); ctx.restore();
      ctx.fillStyle = '#fff6c8'; for (const [x, y, r] of [[0.3, -0.42, 0.04], [-0.3, -0.3, 0.03], [0.32, 0.25, 0.03]]) { star(ctx, x * H, y * H, r * H, r * H * 0.35, 4); ctx.fill(); }
      break; }
    case 'galaxy': {
      ctx.save(); bananaPath(ctx, H); ctx.clip();
      const g = ctx.createLinearGradient(-0.4 * H, -0.5 * H, 0.4 * H, 0.5 * H); g.addColorStop(0, 'rgba(255,80,220,0.55)'); g.addColorStop(0.5, 'rgba(60,140,255,0.35)'); g.addColorStop(1, 'rgba(58,255,224,0.45)'); ctx.fillStyle = g; ctx.fillRect(-H, -H, 2 * H, 2 * H);
      ctx.fillStyle = '#fff'; for (let i = 0; i < 22; i++) { circ(ctx, (((i * 37) % 70) / 100 - 0.35) * H, (((i * 53) % 100) / 100 - 0.5) * H, (0.006 + (i % 3) * 0.004) * H); ctx.fill(); }
      ctx.restore(); bananaPath(ctx, H); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      drawEyes(ctx, H, 'cool', lw); drawMouth(ctx, H, 'cool', lw);
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.42, x = Math.cos(a) * 0.52 * H, y = -0.08 * H + Math.sin(a) * 0.5 * H; star(ctx, x, y, (i === 2 ? 0.13 : 0.095) * H, (i === 2 ? 0.06 : 0.042) * H, 5); fs(ctx, ['#7fe8ff', '#ff6bff', '#ffe14a', '#ff6bff', '#7fe8ff'][i], lw * 0.35); }
      break; }
    case 'santa': {
      // barba
      ctx.beginPath(); ctx.moveTo(-0.27 * H, 0.04 * H);
      for (let i = 0; i <= 8; i++) { const t = i / 8, x = -0.27 + 0.54 * t, y = 0.04 + Math.sin(t * Math.PI) * 0.36; ctx.quadraticCurveTo((x - 0.034) * H, (y + 0.07) * H, x * H, y * H); }
      ctx.quadraticCurveTo(0, -0.02 * H, -0.27 * H, 0.04 * H); fs(ctx, '#ffffff', lw);
      for (const d of [-1, 1]) { ell(ctx, d * 0.1 * H, 0.06 * H, 0.11 * H, 0.055 * H, d * -0.3); fs(ctx, '#f4f4f8', lw * 0.8); }
      ctx.fillStyle = '#ff9a9a'; circ(ctx, 0, 0.02 * H, 0.045 * H); ctx.fill();
      // gorro
      ctx.beginPath(); ctx.moveTo(-0.28 * H, -0.36 * H); ctx.quadraticCurveTo(-0.12 * H, -0.86 * H, 0.32 * H, -0.7 * H); ctx.quadraticCurveTo(0.2 * H, -0.6 * H, 0.26 * H, -0.38 * H); ctx.closePath(); fs(ctx, '#e8243a', lw);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ell(ctx, -0.1 * H, -0.56 * H, 0.05 * H, 0.12 * H, 0.5); ctx.fill();
      rrect(ctx, -0.33 * H, -0.44 * H, 0.66 * H, 0.13 * H, 0.065 * H); fs(ctx, '#ffffff', lw);
      circ(ctx, 0.33 * H, -0.7 * H, 0.08 * H); fs(ctx, '#ffffff', lw);
      break; }
    case 'reindeer': {
      ctx.save(); ctx.globalAlpha = 0.5; ctx.drawImage(xmasGlow(), -0.16 * H, -0.12 * H, 0.32 * H, 0.32 * H); ctx.restore();
      circ(ctx, 0, 0.04 * H, 0.075 * H); fs(ctx, '#ff2a3a', lw);
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; circ(ctx, -0.025 * H, 0.015 * H, 0.022 * H); ctx.fill();
      for (const d of [-1, 1]) { ell(ctx, d * 0.34 * H, -0.3 * H, 0.1 * H, 0.05 * H, d * 0.5); fs(ctx, '#b8783a', lw * 0.8); }
      ctx.lineWidth = lw * 0.9; ctx.strokeStyle = '#2a8a3a'; ctx.beginPath(); ctx.moveTo(-0.3 * H, 0.2 * H); ctx.quadraticCurveTo(0, 0.32 * H, 0.3 * H, 0.2 * H); ctx.stroke();
      circ(ctx, 0, 0.28 * H, 0.05 * H); fs(ctx, '#ffd21f', lw * 0.6);
      break; }
    case 'elf': {
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 0.3 * H, -0.2 * H); ctx.lineTo(d * 0.52 * H, -0.34 * H); ctx.lineTo(d * 0.32 * H, -0.06 * H); ctx.closePath(); fs(ctx, '#ffd83a', lw * 0.8); }
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.37 * H); ctx.quadraticCurveTo(-0.1 * H, -0.95 * H, -0.42 * H, -0.92 * H); ctx.quadraticCurveTo(0.05 * H, -0.9 * H, 0.3 * H, -0.38 * H); ctx.closePath(); fs(ctx, '#2aa84a', lw);
      ctx.save(); ctx.clip(); ctx.fillStyle = '#e8243a'; for (let i = 0; i < 3; i++) ctx.fillRect(-0.5 * H, (-0.58 - i * 0.14) * H, H, 0.05 * H); ctx.restore();
      rrect(ctx, -0.33 * H, -0.45 * H, 0.66 * H, 0.12 * H, 0.04 * H); fs(ctx, '#e8243a', lw);
      circ(ctx, -0.43 * H, -0.92 * H, 0.06 * H); fs(ctx, '#ffd21f', lw * 0.7);
      ctx.fillStyle = OUT; ctx.fillRect(-0.45 * H, -0.9 * H, 0.04 * H, 0.015 * H);
      break; }
    case 'snowman': {
      ctx.beginPath(); ctx.moveTo(0, 0.0); ctx.lineTo(0.22 * H, 0.05 * H); ctx.lineTo(0, 0.08 * H); ctx.closePath(); fs(ctx, '#ff8a1a', lw * 0.7);
      rrect(ctx, -0.34 * H, 0.14 * H, 0.68 * H, 0.12 * H, 0.06 * H); fs(ctx, '#e8243a', lw);
      ctx.save(); rrect(ctx, -0.34 * H, 0.14 * H, 0.68 * H, 0.12 * H, 0.06 * H); ctx.clip(); ctx.fillStyle = '#2aa84a'; for (let i = -4; i < 5; i += 2) ctx.fillRect(i * 0.08 * H, 0.1 * H, 0.08 * H, 0.2 * H); ctx.restore();
      rrect(ctx, -0.34 * H, 0.14 * H, 0.68 * H, 0.12 * H, 0.06 * H); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      rrect(ctx, 0.12 * H, 0.18 * H, 0.12 * H, 0.3 * H, 0.04 * H); fs(ctx, '#e8243a', lw);
      ell(ctx, 0, -0.42 * H, 0.36 * H, 0.07 * H); fs(ctx, '#2a2a3a', lw);
      rrect(ctx, -0.22 * H, -0.82 * H, 0.44 * H, 0.42 * H, 0.04 * H); fs(ctx, '#2a2a3a', lw);
      ctx.fillStyle = '#e8243a'; ctx.fillRect(-0.21 * H, -0.54 * H, 0.42 * H, 0.08 * H);
      circ(ctx, 0.12 * H, -0.5 * H, 0.05 * H); fs(ctx, '#2aa84a', lw * 0.5); circ(ctx, 0.18 * H, -0.47 * H, 0.03 * H); fs(ctx, '#e8243a', lw * 0.4);
      break; }
    case 'cowboy': {
      ell(ctx, 0, -0.4 * H, 0.42 * H, 0.08 * H, -0.08); fs(ctx, '#a0602a', lw);
      ctx.beginPath(); ctx.moveTo(-0.22 * H, -0.42 * H); ctx.quadraticCurveTo(-0.24 * H, -0.68 * H, -0.08 * H, -0.66 * H); ctx.quadraticCurveTo(0, -0.6 * H, 0.08 * H, -0.66 * H); ctx.quadraticCurveTo(0.24 * H, -0.68 * H, 0.22 * H, -0.44 * H); ctx.closePath(); fs(ctx, '#b8702e', lw);
      ctx.fillStyle = '#e02a4a'; ctx.fillRect(-0.21 * H, -0.5 * H, 0.42 * H, 0.06 * H);
      star(ctx, 0, -0.47 * H, 0.045 * H, 0.02 * H, 5); fs(ctx, '#ffd21f', lw * 0.4);
      ctx.beginPath(); ctx.moveTo(-0.3 * H, 0.06 * H); ctx.lineTo(0.3 * H, 0.06 * H); ctx.lineTo(0, 0.24 * H); ctx.closePath(); fs(ctx, '#e02a4a', lw * 0.7);
      break; }
    case 'pirate': {
      ctx.beginPath(); ctx.moveTo(-0.36 * H, -0.36 * H); ctx.quadraticCurveTo(0, -0.7 * H, 0.34 * H, -0.36 * H); ctx.quadraticCurveTo(0, -0.42 * H, -0.36 * H, -0.36 * H); fs(ctx, '#2a1a2a', lw);
      ctx.fillStyle = '#fff'; circ(ctx, 0, -0.47 * H, 0.04 * H); ctx.fill();
      ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#111'; ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.24 * H); ctx.lineTo(0.22 * H, -0.02 * H); ctx.stroke();
      ell(ctx, -0.14 * H, -0.11 * H, 0.085 * H, 0.08 * H); fs(ctx, '#111', lw * 0.5);
      break; }
    case 'robot': {
      ctx.lineWidth = lw * 0.7; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(0.05 * H, -0.45 * H); ctx.lineTo(0.1 * H, -0.6 * H); ctx.stroke();
      circ(ctx, 0.1 * H, -0.62 * H, 0.04 * H); fs(ctx, '#ff3a3a', lw * 0.6);
      for (const [x, y] of [[-0.25, 0.2], [0.15, 0.25], [-0.2, -0.3]]) { circ(ctx, x * H, y * H, 0.02 * H); fs(ctx, '#9a9aaa', lw * 0.4); }
      break; }
    case 'ice': {
      for (const [x, y, s] of [[-0.12, -0.42, 1], [0.04, -0.5, 1.3], [0.16, -0.4, 0.9]]) { ctx.beginPath(); ctx.moveTo(x * H - 0.04 * H * s, y * H + 0.06 * H); ctx.lineTo(x * H, y * H - 0.08 * H * s); ctx.lineTo(x * H + 0.04 * H * s, y * H + 0.06 * H); ctx.closePath(); fs(ctx, '#e8fbff', lw * 0.6); }
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (const [x, y] of [[-0.2, 0.2], [0.1, 0.3], [-0.25, -0.25]]) { star(ctx, x * H, y * H, 0.03 * H, 0.01 * H, 4); ctx.fill(); }
      break; }
    case 'flame': {
      const fl = (c, s) => { ctx.beginPath(); ctx.moveTo(-0.22 * H * s, -0.3 * H); ctx.quadraticCurveTo(-0.3 * H * s, -0.55 * H * s, -0.12 * H * s, -0.62 * H * s); ctx.quadraticCurveTo(-0.12 * H * s, -0.5 * H, -0.02 * H, -0.72 * H * s); ctx.quadraticCurveTo(0.08 * H * s, -0.55 * H, 0.14 * H * s, -0.64 * H * s); ctx.quadraticCurveTo(0.24 * H * s, -0.45 * H, 0.18 * H * s, -0.32 * H); ctx.closePath(); fs(ctx, c, s === 1 ? lw : 0); };
      fl('#ff4a1a', 1); fl('#ffb21a', 0.7);
      break; }
    case 'hood': {
      ctx.beginPath(); ctx.moveTo(-0.38 * H, 0.1 * H); ctx.quadraticCurveTo(-0.42 * H, -0.5 * H, 0.02 * H, -0.62 * H); ctx.quadraticCurveTo(0.2 * H, -0.7 * H, 0.38 * H, -0.62 * H); ctx.quadraticCurveTo(0.24 * H, -0.55 * H, 0.3 * H, -0.3 * H); ctx.quadraticCurveTo(0.34 * H, 0.0, 0.26 * H, 0.1 * H);
      ctx.quadraticCurveTo(0.2 * H, -0.32 * H, -0.04 * H, -0.32 * H); ctx.quadraticCurveTo(-0.3 * H, -0.3 * H, -0.38 * H, 0.1 * H); ctx.closePath(); fs(ctx, '#5a2a9a', lw);
      ctx.fillStyle = '#c06bff'; circ(ctx, 0.36 * H, -0.62 * H, 0.03 * H); ctx.fill();
      break; }
    case 'vampire': {
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.1 * H); ctx.lineTo(-0.38 * H, -0.32 * H); ctx.lineTo(-0.18 * H, -0.12 * H); fs(ctx, '#2a0a1a', lw * 0.6);
      ctx.beginPath(); ctx.moveTo(0.26 * H, -0.08 * H); ctx.lineTo(0.36 * H, -0.3 * H); ctx.lineTo(0.14 * H, -0.12 * H); fs(ctx, '#2a0a1a', lw * 0.6);
      ctx.beginPath(); ctx.moveTo(-0.02 * H, -0.45 * H); ctx.lineTo(0.03 * H, -0.32 * H); ctx.lineTo(0.08 * H, -0.44 * H); ctx.closePath(); ctx.fillStyle = '#2a1a2a'; ctx.fill();
      break; }
    case 'gold': {
      ctx.fillStyle = '#fff'; for (const [x, y, s] of [[-0.25, -0.3, 1], [0.2, 0.15, 0.8], [-0.2, 0.3, 0.7], [0.32, -0.35, 1.2]]) { star(ctx, x * H, y * H, 0.05 * H * s, 0.012 * H * s, 4); ctx.fill(); }
      break; }
    case 'astro': {
      circ(ctx, -0.03 * H, -0.14 * H, 0.36 * H); ctx.fillStyle = 'rgba(180,230,255,0.25)'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      ctx.lineWidth = lw * 0.5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(-0.03 * H, -0.14 * H, 0.3 * H, -2.6, -1.9); ctx.stroke();
      rrect(ctx, -0.3 * H, 0.17 * H, 0.52 * H, 0.08 * H, 0.03 * H); fs(ctx, '#e8e8f0', lw * 0.7);
      ctx.fillStyle = '#3a8aff'; circ(ctx, 0.1 * H, 0.21 * H, 0.02 * H); ctx.fill();
      break; }
    case 'samurai': {
      ctx.beginPath(); ctx.arc(-0.03 * H, -0.3 * H, 0.27 * H, Math.PI, 0); ctx.lineTo(0.3 * H, -0.24 * H); ctx.lineTo(-0.36 * H, -0.24 * H); ctx.closePath(); fs(ctx, '#2a2a4a', lw);
      ctx.beginPath(); ctx.moveTo(-0.08 * H, -0.5 * H); ctx.quadraticCurveTo(-0.3 * H, -0.62 * H, -0.32 * H, -0.82 * H); ctx.quadraticCurveTo(-0.16 * H, -0.62 * H, -0.0 * H, -0.54 * H);
      ctx.quadraticCurveTo(0.14 * H, -0.62 * H, 0.26 * H, -0.82 * H); ctx.quadraticCurveTo(0.24 * H, -0.62 * H, 0.04 * H, -0.5 * H); ctx.closePath(); fs(ctx, '#ffc61a', lw * 0.8);
      ctx.save(); ctx.rotate(-0.7); rrect(ctx, 0.25 * H, 0.0, 0.05 * H, 0.6 * H, 0.02 * H); fs(ctx, '#d8e0f0', lw * 0.6); rrect(ctx, 0.235 * H, -0.02 * H, 0.08 * H, 0.04 * H, 0.01 * H); fs(ctx, '#d01a2a', lw * 0.5); ctx.restore();
      break; }
    case 'fire_helmet': {
      ctx.beginPath(); ctx.arc(-0.02 * H, -0.32 * H, 0.26 * H, Math.PI, 0); ctx.closePath(); fs(ctx, '#e01a1a', lw);
      ell(ctx, -0.02 * H, -0.32 * H, 0.38 * H, 0.06 * H); fs(ctx, '#c01010', lw * 0.8);
      rrect(ctx, -0.07 * H, -0.52 * H, 0.1 * H, 0.14 * H, 0.03 * H); fs(ctx, '#ffd21f', lw * 0.6);
      break; }
    case 'archer': {
      ctx.beginPath(); ctx.moveTo(-0.32 * H, -0.28 * H); ctx.quadraticCurveTo(-0.1 * H, -0.62 * H, 0.26 * H, -0.36 * H); ctx.lineTo(0.42 * H, -0.48 * H); ctx.lineTo(0.28 * H, -0.24 * H); ctx.quadraticCurveTo(-0.02 * H, -0.3 * H, -0.32 * H, -0.28 * H); fs(ctx, '#2a8a3a', lw);
      ctx.beginPath(); ctx.moveTo(0.02 * H, -0.44 * H); ctx.quadraticCurveTo(-0.1 * H, -0.7 * H, -0.24 * H, -0.74 * H); ctx.quadraticCurveTo(-0.08 * H, -0.58 * H, 0.06 * H, -0.42 * H); fs(ctx, '#ff4a4a', lw * 0.6);
      break; }
    case 'ghost': {
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.fillStyle = 'rgba(200,210,255,0.5)';
      for (let i = 0; i < 5; i++) { circ(ctx, -0.3 * H + i * 0.13 * H, 0.46 * H, 0.07 * H); ctx.fill(); } ctx.restore();
      break; }
    case 'soccer': {
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.fillStyle = '#1a9a4a'; ctx.fillRect(-0.5 * H, 0.14 * H, H, 0.4 * H); ctx.fillStyle = '#ffd21f'; ctx.fillRect(-0.5 * H, 0.14 * H, H, 0.04 * H);
      ctx.fillStyle = '#fff'; ctx.font = `bold ${0.16 * H}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('10', -0.05 * H, 0.36 * H); ctx.restore();
      bananaPath(ctx, H); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      rrect(ctx, -0.36 * H, -0.3 * H, 0.66 * H, 0.06 * H, 0.03 * H); fs(ctx, '#fff', lw * 0.6);
      break; }
    case 'scientist': {
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.moveTo(-0.5 * H, 0.16 * H); ctx.lineTo(-0.05 * H, 0.18 * H); ctx.lineTo(-0.03 * H, 0.5 * H); ctx.lineTo(-0.5 * H, 0.5 * H); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0.5 * H, 0.16 * H); ctx.lineTo(0.03 * H, 0.18 * H); ctx.lineTo(0.05 * H, 0.5 * H); ctx.lineTo(0.5 * H, 0.5 * H); ctx.fill(); ctx.restore();
      bananaPath(ctx, H); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
      rrect(ctx, -0.3 * H, -0.33 * H, 0.56 * H, 0.05 * H, 0.02 * H); fs(ctx, '#3a3a4a', lw * 0.5);
      for (const x of [-0.15, 0.08]) { circ(ctx, x * H, -0.31 * H, 0.07 * H); fs(ctx, '#7fe8ff', lw * 0.7); }
      break; }
    case 'dragon': {
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-0.03 * H + s * 0.1 * H, -0.36 * H); ctx.quadraticCurveTo(-0.03 * H + s * 0.22 * H, -0.52 * H, -0.03 * H + s * 0.14 * H, -0.64 * H); ctx.lineTo(-0.03 * H + s * 0.03 * H, -0.4 * H); ctx.closePath(); fs(ctx, '#f4e8c8', lw * 0.7); }
      ctx.fillStyle = '#5ac03a'; for (let i = 0; i < 4; i++) { const y = -0.2 * H + i * 0.15 * H; ctx.beginPath(); ctx.moveTo(-0.32 * H + Math.abs(i - 1.5) * 0.02 * H, y); ctx.lineTo(-0.42 * H, y + 0.05 * H); ctx.lineTo(-0.3 * H, y + 0.1 * H); fs(ctx, '#ff8a2a', lw * 0.5); }
      break; }
    case 'electric': {
      ctx.beginPath(); ctx.moveTo(-0.24 * H, -0.32 * H); ctx.lineTo(-0.3 * H, -0.6 * H); ctx.lineTo(-0.14 * H, -0.44 * H); ctx.lineTo(-0.06 * H, -0.72 * H); ctx.lineTo(0.04 * H, -0.46 * H); ctx.lineTo(0.2 * H, -0.64 * H); ctx.lineTo(0.18 * H, -0.36 * H); ctx.closePath(); fs(ctx, '#fff15a', lw);
      ctx.strokeStyle = '#3affff'; ctx.lineWidth = lw * 0.6; ctx.beginPath(); ctx.moveTo(0.3 * H, 0.0); ctx.lineTo(0.4 * H, 0.05 * H); ctx.lineTo(0.35 * H, 0.1 * H); ctx.lineTo(0.46 * H, 0.16 * H); ctx.stroke();
      break; }
    case 'legend': {
      ell(ctx, 0.02 * H, -0.62 * H, 0.2 * H, 0.06 * H); ctx.lineWidth = lw * 1.6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 0.9; ctx.strokeStyle = '#ffe14a'; ctx.stroke();
      ctx.fillStyle = '#fff'; for (const [x, y] of [[-0.3, -0.3], [0.3, 0.1], [-0.28, 0.32]]) { star(ctx, x * H, y * H, 0.05 * H, 0.012 * H, 4); ctx.fill(); }
      break; }
  }
}

// Sprite de banana (corpo + rosto + acessórios). Retorna {c, flash, ox, oy, s}
function makeBananaSprite(ch, H = 64, scale = SPR) {
  const pad = H * 0.9, W = (H + pad) * scale, c = mkCanvas(W, W), ctx = c.getContext('2d');
  ctx.translate(W / 2, W / 2); ctx.scale(scale, scale);
  const lw = Math.max(2.5, H * 0.07);
  drawAccBack(ctx, H, ch.acc, lw);
  // corpo
  bananaPath(ctx, H); ctx.fillStyle = ch.body; ctx.fill();
  ctx.save(); bananaPath(ctx, H); ctx.clip();
  ctx.fillStyle = shade(ch.body, -0.22); ctx.beginPath(); ctx.ellipse(0.32 * H, 0, 0.18 * H, 0.5 * H, 0, 0, Math.PI * 2); ctx.fill(); // sombra interna
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-0.25 * H, -0.05 * H, 0.035 * H, 0.2 * H, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = shade(ch.body, -0.35); for (const [x, y] of [[-0.18, 0.24], [-0.1, 0.3], [-0.2, 0.33], [0.05, 0.28]]) { circ(ctx, x * H, y * H, 0.012 * H); ctx.fill(); }
  ctx.restore();
  bananaPath(ctx, H); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.stroke();
  // cabinho e ponta
  ctx.beginPath(); ctx.moveTo(0.0, -0.44 * H); ctx.lineTo(0.03 * H, -0.56 * H); ctx.lineTo(0.11 * H, -0.55 * H); ctx.lineTo(0.1 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#8a5a2a', lw * 0.8);
  circ(ctx, 0.1 * H, 0.45 * H, 0.04 * H); fs(ctx, '#3a2a1a', 0);
  drawEyes(ctx, H, ch.face, lw);
  drawMouth(ctx, H, ch.face, lw);
  drawAccFront(ctx, H, ch.acc, lw, ch.body);
  return { c, flash: flashOf(c), ox: W / 2 / scale, oy: W / 2 / scale, s: scale };
}

function flashOf(c) {
  const f = mkCanvas(c.width, c.height), x = f.getContext('2d');
  x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#fff'; x.fillRect(0, 0, f.width, f.height);
  return f;
}

// ================== INIMIGOS ==================
function enemyBody(ctx, a, r, lw) {
  const col = a.col, dk = shade(col, -0.3);
  switch (a.shape) {
    case 'blob': {
      ctx.beginPath(); ctx.moveTo(-r, r * 0.55); ctx.bezierCurveTo(-r * 1.15, -r * 0.4, -r * 0.6, -r * 1.05, 0, -r); ctx.bezierCurveTo(r * 0.7, -r * 1.05, r * 1.15, -r * 0.4, r, r * 0.55);
      ctx.quadraticCurveTo(r * 0.5, r * 0.85, 0, r * 0.75); ctx.quadraticCurveTo(-r * 0.5, r * 0.9, -r, r * 0.55); ctx.closePath(); fs(ctx, col, lw); break; }
    case 'round': circ(ctx, 0, 0, r * 0.85); fs(ctx, col, lw); break;
    case 'rat': {
      for (const s of [-1, 1]) { circ(ctx, s * r * 0.55, -r * 0.7, r * 0.38); fs(ctx, col, lw); circ(ctx, s * r * 0.55, -r * 0.7, r * 0.2); fs(ctx, '#d87a8a', 0); }
      ell(ctx, 0, 0, r * 0.95, r * 0.8); fs(ctx, col, lw);
      ell(ctx, 0, r * 0.35, r * 0.45, r * 0.35); fs(ctx, shade(col, 0.25), lw * 0.6);
      circ(ctx, 0, r * 0.2, r * 0.12); fs(ctx, '#d84a6a', lw * 0.5);
      ctx.lineWidth = lw * 0.5; ctx.beginPath(); ctx.moveTo(r * 0.85, r * 0.3); ctx.quadraticCurveTo(r * 1.3, r * 0.1, r * 1.2, -r * 0.4); ctx.strokeStyle = '#d87a8a'; ctx.stroke(); break; }
    case 'mushroom': {
      rrect(ctx, -r * 0.45, -r * 0.1, r * 0.9, r * 0.95, r * 0.3); fs(ctx, '#f4e8d8', lw);
      ctx.beginPath(); ctx.moveTo(-r * 1.05, -r * 0.05); ctx.bezierCurveTo(-r * 1.1, -r * 1.1, r * 1.1, -r * 1.1, r * 1.05, -r * 0.05); ctx.quadraticCurveTo(0, r * 0.2, -r * 1.05, -r * 0.05); fs(ctx, col, lw);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, s] of [[-0.5, -0.5, 0.18], [0.2, -0.7, 0.14], [0.6, -0.35, 0.12], [-0.1, -0.35, 0.1]]) { circ(ctx, x * r, y * r, s * r); ctx.fill(); }
      break; }
    case 'gorilla': {
      for (const s of [-1, 1]) { ell(ctx, s * r * 0.85, r * 0.25, r * 0.32, r * 0.55, s * 0.3); fs(ctx, dk, lw); }
      ctx.beginPath(); ctx.moveTo(-r * 0.8, r * 0.7); ctx.quadraticCurveTo(-r * 1.0, -r * 0.6, -r * 0.4, -r * 0.95); ctx.quadraticCurveTo(0, -r * 1.15, r * 0.4, -r * 0.95); ctx.quadraticCurveTo(r * 1.0, -r * 0.6, r * 0.8, r * 0.7); ctx.quadraticCurveTo(0, r * 0.95, -r * 0.8, r * 0.7); fs(ctx, col, lw);
      ell(ctx, 0, r * 0.1, r * 0.55, r * 0.5); fs(ctx, shade(col, 0.3), lw * 0.6);
      break; }
    case 'spider': {
      ctx.lineWidth = lw; ctx.strokeStyle = OUT;
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { ctx.beginPath(); const a0 = -0.7 + i * 0.45; ctx.moveTo(s * r * 0.5, 0); ctx.quadraticCurveTo(s * r * 1.2, -r * 0.6 + i * 0.4 * r, s * r * 1.25, r * (-0.2 + i * 0.4)); ctx.lineWidth = lw * 1.6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = col; ctx.stroke(); }
      ell(ctx, 0, r * 0.1, r * 0.8, r * 0.7); fs(ctx, col, lw); break; }
    case 'frog': {
      ell(ctx, 0, r * 0.15, r * 1.0, r * 0.75); fs(ctx, col, lw);
      for (const s of [-1, 1]) { circ(ctx, s * r * 0.45, -r * 0.5, r * 0.35); fs(ctx, col, lw); }
      ell(ctx, 0, r * 0.4, r * 0.6, r * 0.35); fs(ctx, shade(col, 0.35), 0);
      if (a.spots) { ctx.fillStyle = a.spots; for (const [x, y] of [[-0.7, 0.1], [0.65, 0.2], [-0.4, 0.55]]) { circ(ctx, x * r, y * r, r * 0.1); ctx.fill(); } }
      break; }
    case 'stump': {
      rrect(ctx, -r * 0.85, -r * 0.75, r * 1.7, r * 1.55, r * 0.35); fs(ctx, col, lw);
      ell(ctx, 0, -r * 0.75, r * 0.85, r * 0.25); fs(ctx, '#d8b07a', lw * 0.8);
      ctx.lineWidth = lw * 0.4; ctx.strokeStyle = '#8a5a2a'; ell(ctx, 0, -r * 0.75, r * 0.5, r * 0.14); ctx.stroke();
      ctx.strokeStyle = shade(col, -0.35); ctx.lineWidth = lw * 0.6; for (const x of [-0.5, 0.45]) { ctx.beginPath(); ctx.moveTo(x * r, -r * 0.4); ctx.lineTo(x * r + 2, r * 0.6); ctx.stroke(); }
      ctx.fillStyle = '#3ab04a'; circ(ctx, r * 0.6, -r * 0.9, r * 0.2); ctx.fill(); circ(ctx, r * 0.4, -r * 1.0, r * 0.15); ctx.fill();
      break; }
    case 'snake': {
      ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * 1.0, r * 0.6); ctx.quadraticCurveTo(-r * 0.3, -r * 0.2, r * 0.1, r * 0.5); ctx.quadraticCurveTo(r * 0.5, r * 0.9, r * 0.6, -r * 0.1);
      ctx.lineWidth = r * 0.6 + lw * 2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = r * 0.6; ctx.strokeStyle = col; ctx.stroke();
      ell(ctx, r * 0.4, -r * 0.35, r * 0.6, r * 0.5); fs(ctx, col, lw); break; }
    case 'spiky': {
      star(ctx, 0, 0, r * 1.05, r * 0.6, 6); fs(ctx, col, lw); circ(ctx, 0, 0, r * 0.6); fs(ctx, shade(col, 0.3), lw * 0.5); break; }
    case 'penguin': {
      for (const s of [-1, 1]) { ell(ctx, s * r * 0.8, r * 0.15, r * 0.22, r * 0.5, s * 0.4); fs(ctx, col, lw); }
      ell(ctx, 0, 0, r * 0.8, r * 1.0); fs(ctx, col, lw);
      ell(ctx, 0, r * 0.25, r * 0.55, r * 0.7); fs(ctx, '#f4f8ff', 0);
      for (const s of [-1, 1]) { ell(ctx, s * r * 0.3, r * 0.95, r * 0.25, r * 0.1); fs(ctx, '#ffa01a', lw * 0.5); }
      if (a.cape) { ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.3); ctx.lineTo(-r * 1.1, r * 0.95); ctx.lineTo(-r * 0.6, r * 0.8); ctx.closePath(); fs(ctx, a.cape, lw * 0.7); ctx.beginPath(); ctx.moveTo(r * 0.8, -r * 0.3); ctx.lineTo(r * 1.1, r * 0.95); ctx.lineTo(r * 0.6, r * 0.8); ctx.closePath(); fs(ctx, a.cape, lw * 0.7); }
      break; }
    case 'snowman': {
      circ(ctx, 0, r * 0.35, r * 0.75); fs(ctx, col, lw); circ(ctx, 0, -r * 0.5, r * 0.55); fs(ctx, col, lw);
      ctx.fillStyle = '#2a2a3a'; for (const y of [0.2, 0.5]) { circ(ctx, 0, y * r, r * 0.07); ctx.fill(); }
      rrect(ctx, -r * 0.4, -r * 1.25, r * 0.8, r * 0.5, 2); fs(ctx, '#2a2a3a', lw * 0.7); rrect(ctx, -r * 0.6, -r * 0.8, r * 1.2, r * 0.12, 2); fs(ctx, '#2a2a3a', lw * 0.7);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.4); ctx.lineTo(r * 0.45, -r * 0.3); ctx.lineTo(0, -r * 0.25); fs(ctx, '#ff8a1a', lw * 0.4); break; }
    case 'crystal': {
      ctx.beginPath(); ctx.moveTo(0, -r * 1.1); ctx.lineTo(r * 0.8, -r * 0.4); ctx.lineTo(r * 0.85, r * 0.5); ctx.lineTo(0, r * 0.95); ctx.lineTo(-r * 0.85, r * 0.5); ctx.lineTo(-r * 0.8, -r * 0.4); ctx.closePath(); fs(ctx, col, lw);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(0, -r * 1.1); ctx.lineTo(-r * 0.8, -r * 0.4); ctx.lineTo(-r * 0.3, -r * 0.1); ctx.closePath(); ctx.fill();
      if (a.cracks) { ctx.strokeStyle = a.cracks; ctx.lineWidth = lw * 0.6; ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.6); ctx.lineTo(-r * 0.2, r * 0.2); ctx.lineTo(-r * 0.35, -r * 0.1); ctx.moveTo(r * 0.5, r * 0.5); ctx.lineTo(r * 0.25, r * 0.1); ctx.lineTo(r * 0.5, -r * 0.3); ctx.stroke(); }
      break; }
    case 'bird': {
      ell(ctx, 0, 0, r * 0.75, r * 0.85); fs(ctx, col, lw);
      ctx.beginPath(); ctx.moveTo(-r * 0.15, r * 0.05); ctx.lineTo(0, r * 0.4); ctx.lineTo(r * 0.15, r * 0.05); ctx.closePath(); fs(ctx, '#ffb21a', lw * 0.5);
      ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.8); ctx.lineTo(-r * 0.1, -r * 1.15); ctx.lineTo(0, -r * 0.82); ctx.lineTo(r * 0.15, -r * 1.1); ctx.lineTo(r * 0.3, -r * 0.8); fs(ctx, col, lw * 0.6); break; }
    case 'ghost': {
      ctx.beginPath(); ctx.moveTo(-r * 0.85, r * 0.9); ctx.lineTo(-r * 0.85, -r * 0.2); ctx.bezierCurveTo(-r * 0.85, -r * 1.2, r * 0.85, -r * 1.2, r * 0.85, -r * 0.2); ctx.lineTo(r * 0.85, r * 0.9);
      for (let i = 0; i < 4; i++) { const x0 = r * 0.85 - i * r * 0.425; ctx.quadraticCurveTo(x0 - r * 0.21, r * 0.55, x0 - r * 0.425, r * 0.9); } ctx.closePath(); fs(ctx, col, lw); break; }
    case 'skull': {
      ctx.beginPath(); ctx.arc(0, -r * 0.15, r * 0.85, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(r * 0.45, r * 0.85); ctx.lineTo(-r * 0.45, r * 0.85); ctx.closePath(); fs(ctx, col, lw);
      ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(0, r * 0.15); ctx.lineTo(-r * 0.1, r * 0.35); ctx.lineTo(r * 0.1, r * 0.35); ctx.fill(); break; }
    case 'dragon': {
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * 0.4, -r * 0.2); ctx.lineTo(s * r * 1.45, -r * 0.95); ctx.lineTo(s * r * 1.3, -r * 0.3); ctx.lineTo(s * r * 1.5, r * 0.1); ctx.lineTo(s * r * 1.15, r * 0.2); ctx.lineTo(s * r * 1.25, r * 0.5); ctx.lineTo(s * r * 0.5, r * 0.35); ctx.closePath(); fs(ctx, shade(col, -0.25), lw); }
      ell(ctx, 0, r * 0.1, r * 0.8, r * 0.95); fs(ctx, col, lw); ell(ctx, 0, r * 0.35, r * 0.45, r * 0.55); fs(ctx, '#ffb24a', lw * 0.5);
      ell(ctx, 0, -r * 0.45, r * 0.6, r * 0.5); fs(ctx, col, lw);
      ell(ctx, 0, -r * 0.18, r * 0.35, r * 0.22); fs(ctx, shade(col, 0.15), lw * 0.6);
      ctx.fillStyle = OUT; circ(ctx, -r * 0.12, -r * 0.2, r * 0.05); ctx.fill(); circ(ctx, r * 0.12, -r * 0.2, r * 0.05); ctx.fill(); break; }
    case 'badbanana': {
      ctx.save(); ctx.scale(1, 1); const H = r * 2.1;
      bananaPath(ctx, H); fs(ctx, col, lw);
      ctx.save(); bananaPath(ctx, H); ctx.clip(); ctx.fillStyle = '#2a1a0a'; for (const [x, y, s] of [[-0.2, -0.2, 0.08], [0.1, 0.25, 0.1], [-0.15, 0.3, 0.06], [0.15, -0.3, 0.05]]) { circ(ctx, x * H, y * H, s * H); ctx.fill(); } ctx.restore();
      ctx.restore(); break; }
  }
}

function enemyFeatures(ctx, a, r, lw, kind) {
  // olhos
  const big = a.shape === 'gorilla' || a.shape === 'stump' ? 0.9 : 1;
  let ey = a.shape === 'mushroom' ? r * 0.25 : a.shape === 'snowman' ? -r * 0.55 : a.shape === 'dragon' ? -r * 0.55 : a.shape === 'snake' ? -r * 0.4 : a.shape === 'penguin' ? -r * 0.45 : a.shape === 'skull' ? -r * 0.2 : a.shape === 'badbanana' ? -r * 0.25 : -r * 0.2;
  let ex0 = a.shape === 'snake' ? r * 0.4 : a.shape === 'badbanana' ? -r * 0.08 : 0;
  const n = a.eyes || 2, er = r * (n > 3 ? 0.17 : n === 1 ? 0.38 : 0.26) * big;
  const pos = [];
  if (n === 1) pos.push([ex0, ey]);
  else if (n === 2) pos.push([ex0 - r * 0.33, ey], [ex0 + r * 0.33, ey]);
  else if (n === 3) pos.push([ex0 - r * 0.38, ey + r * 0.05], [ex0 + r * 0.38, ey + r * 0.05], [ex0, ey - r * 0.3]);
  else for (let i = 0; i < n; i++) { const row = i % 2, col = (i >> 1) - (n / 2 - 1) / 2; pos.push([ex0 + col * r * 0.42, ey - r * 0.15 + row * r * 0.3]); }
  for (const [x, y] of pos) {
    if (a.shape === 'skull') { circ(ctx, x, y, er * 1.05); fs(ctx, OUT, 0); ctx.fillStyle = a.eyeCol || '#ff6a1a'; circ(ctx, x, y + er * 0.1, er * 0.45); ctx.fill(); continue; }
    if (a.eyeCol) { circ(ctx, x, y, er); fs(ctx, OUT, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, er * 0.9); g.addColorStop(0, '#fff'); g.addColorStop(0.35, a.eyeCol); g.addColorStop(1, shade(a.eyeCol, -0.4)); ctx.fillStyle = g; circ(ctx, x, y, er * 0.8); ctx.fill(); }
    else { circ(ctx, x, y, er); fs(ctx, '#fff', lw * 0.5); ctx.fillStyle = '#111'; circ(ctx, x + er * 0.15, y + er * 0.1, er * 0.6); ctx.fill(); ctx.fillStyle = '#fff'; circ(ctx, x - er * 0.15, y - er * 0.2, er * 0.22); ctx.fill(); }
  }
  // boca
  const my = a.shape === 'mushroom' ? r * 0.6 : a.shape === 'snowman' ? -r * 0.15 : a.shape === 'penguin' ? -r * 0.15 : a.shape === 'dragon' ? -r * 0.05 : a.shape === 'snake' ? -r * 0.12 : a.shape === 'badbanana' ? r * 0.15 : r * 0.3;
  const mx = ex0;
  ctx.lineWidth = lw * 0.7; ctx.strokeStyle = OUT;
  switch (a.mouth) {
    case 'drool': ctx.beginPath(); ctx.ellipse(mx, my, r * 0.35, r * 0.22, 0, 0, Math.PI * 2); fs(ctx, '#3a0a2a', lw * 0.6);
      ctx.fillStyle = a.slime || '#5aff6a'; ctx.beginPath(); ctx.moveTo(mx - r * 0.1, my + r * 0.1); ctx.quadraticCurveTo(mx, my + r * 0.6, mx + r * 0.12, my + r * 0.1); ctx.fill(); break;
    case 'teeth': ctx.beginPath(); ctx.moveTo(mx - r * 0.42, my - r * 0.05); ctx.quadraticCurveTo(mx, my + r * 0.45, mx + r * 0.42, my - r * 0.05); ctx.closePath(); fs(ctx, '#5a0a1a', lw * 0.6);
      ctx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { const x = mx - r * 0.3 + i * r * 0.2; ctx.beginPath(); ctx.moveTo(x - r * 0.07, my - r * 0.03); ctx.lineTo(x, my + r * 0.12); ctx.lineTo(x + r * 0.07, my - r * 0.03); ctx.fill(); } break;
    case 'fangs': ctx.beginPath(); ctx.moveTo(mx - r * 0.3, my); ctx.quadraticCurveTo(mx, my + r * 0.2, mx + r * 0.3, my); ctx.stroke();
      ctx.fillStyle = '#fff'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(mx + s * r * 0.18, my + r * 0.05); ctx.lineTo(mx + s * r * 0.12, my + r * 0.3); ctx.lineTo(mx + s * r * 0.06, my + r * 0.08); fs(ctx, '#fff', lw * 0.4); } break;
    case 'frown': ctx.beginPath(); ctx.moveTo(mx - r * 0.25, my + r * 0.1); ctx.quadraticCurveTo(mx, my - r * 0.1, mx + r * 0.25, my + r * 0.1); ctx.stroke(); break;
    case 'smile': ctx.beginPath(); ctx.moveTo(mx - r * 0.35, my - r * 0.05); ctx.quadraticCurveTo(mx, my + r * 0.25, mx + r * 0.35, my - r * 0.05); ctx.stroke(); break;
    case 'o': ell(ctx, mx, my, r * 0.15, r * 0.2); fs(ctx, '#3a0a1a', lw * 0.6); break;
    case 'beak': ctx.beginPath(); ctx.moveTo(mx - r * 0.2, my - r * 0.05); ctx.lineTo(mx, my + r * 0.25); ctx.lineTo(mx + r * 0.2, my - r * 0.05); ctx.closePath(); fs(ctx, '#ffa01a', lw * 0.6); break;
    case 'tusks': ell(ctx, mx, my - r * 0.05, r * 0.45, r * 0.25); fs(ctx, shade(a.col, 0.2), lw * 0.6);
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(mx + s * r * 0.2, my + r * 0.1); ctx.lineTo(mx + s * r * 0.25, my + r * 0.7); ctx.lineTo(mx + s * r * 0.05, my + r * 0.12); fs(ctx, '#fffbe8', lw * 0.6); } break;
    case 'tongue': ctx.strokeStyle = '#e01a3a'; ctx.lineWidth = lw * 0.6; ctx.beginPath(); ctx.moveTo(mx + r * 0.3, my); ctx.lineTo(mx + r * 0.7, my + r * 0.05); ctx.lineTo(mx + r * 0.8, my - r * 0.05); ctx.moveTo(mx + r * 0.7, my + r * 0.05); ctx.lineTo(mx + r * 0.8, my + r * 0.15); ctx.stroke(); break;
  }
  // extras
  if (a.stripes) { ctx.save(); circ(ctx, 0, 0, r * 0.85); ctx.clip(); ctx.fillStyle = a.stripes; ctx.fillRect(-r, r * 0.3, r * 2, r * 0.18); ctx.fillRect(-r, r * 0.62, r * 2, r * 0.18); ctx.restore(); }
  if (a.horns) for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * 0.35, -r * 0.75); ctx.quadraticCurveTo(s * r * 0.95, -r * 1.0, s * r * 0.85, -r * 1.45); ctx.quadraticCurveTo(s * r * 0.7, -r * 1.05, s * r * 0.15, -r * 0.9); ctx.closePath(); fs(ctx, '#f4ecd8', lw * 0.8); }
  if (a.helm) { ctx.beginPath(); ctx.arc(0, -r * 0.45, r * 0.7, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(r * 0.7, -r * 0.4); ctx.lineTo(-r * 0.7, -r * 0.4); ctx.closePath(); fs(ctx, '#b8b8c8', lw * 0.8); ctx.fillStyle = OUT; ctx.font = `bold ${r * 0.3}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('x', -r * 0.35, -r * 0.6); }
  if (a.crown) { const y = a.shape === 'dragon' ? -r * 0.9 : a.shape === 'mushroom' ? -r * 0.95 : a.shape === 'badbanana' ? -r * 1.05 : -r * 0.85; ctx.beginPath(); ctx.moveTo(-r * 0.4, y); ctx.lineTo(-r * 0.45, y - r * 0.45); ctx.lineTo(-r * 0.2, y - r * 0.25); ctx.lineTo(0, y - r * 0.55); ctx.lineTo(r * 0.2, y - r * 0.25); ctx.lineTo(r * 0.45, y - r * 0.45); ctx.lineTo(r * 0.4, y); ctx.closePath(); fs(ctx, '#ffc61a', lw * 0.8); ctx.fillStyle = '#e0204a'; circ(ctx, 0, y - r * 0.15, r * 0.08); ctx.fill(); }
  if (a.wings && a.shape !== 'dragon') for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * 0.6, -r * 0.1); ctx.quadraticCurveTo(s * r * 1.5, -r * 0.9, s * r * 1.6, -r * 0.1); ctx.quadraticCurveTo(s * r * 1.3, r * 0.0, s * r * 1.2, r * 0.3); ctx.quadraticCurveTo(s * r * 1.0, r * 0.05, s * r * 0.6, r * 0.25); ctx.closePath(); fs(ctx, shade(a.col, -0.2), lw * 0.8); }
  if (a.spikes) { ctx.fillStyle = '#f4ecd8'; for (let i = 0; i < 5; i++) { const ang = -Math.PI * 0.9 + i * Math.PI * 0.2; const x = Math.cos(ang) * r * 0.85, y = Math.sin(ang) * r * 0.85; ctx.beginPath(); ctx.moveTo(x - r * 0.1, y + 2); ctx.lineTo(Math.cos(ang) * r * 1.2, Math.sin(ang) * r * 1.2); ctx.lineTo(x + r * 0.1, y + 2); fs(ctx, '#f4ecd8', lw * 0.5); } }
  if (a.flame) { ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.7); ctx.quadraticCurveTo(-r * 0.5, -r * 1.3, -r * 0.1, -r * 1.5); ctx.quadraticCurveTo(-r * 0.05, -r * 1.1, r * 0.15, -r * 1.35); ctx.quadraticCurveTo(r * 0.55, -r * 1.1, r * 0.4, -r * 0.7); ctx.closePath(); fs(ctx, '#ff8a1a', lw * 0.6); ctx.fillStyle = '#ffe14a'; ell(ctx, 0, -r * 0.95, r * 0.15, r * 0.22); ctx.fill(); }
  if (a.fuse) { ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#3a2a1a'; ctx.beginPath(); ctx.moveTo(0, -r * 0.8); ctx.quadraticCurveTo(r * 0.3, -r * 1.2, r * 0.15, -r * 1.35); ctx.stroke(); star(ctx, r * 0.15, -r * 1.4, r * 0.25, r * 0.1, 6); fs(ctx, '#ffd21f', lw * 0.4); }
  if (a.staff) { ctx.lineWidth = lw * 1.2; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(r * 1.0, r * 0.9); ctx.lineTo(r * 1.1, -r * 0.9); ctx.stroke(); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#8a5a2a'; ctx.stroke(); circ(ctx, r * 1.1, -r * 1.0, r * 0.2); fs(ctx, a.eyeCol || '#c06bff', lw * 0.6); }
  if (a.hat) { ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.75); ctx.lineTo(r * 0.1, -r * 1.8); ctx.lineTo(r * 0.7, -r * 0.75); ctx.closePath(); fs(ctx, a.hat, lw * 0.8); ctx.fillStyle = '#ffd21f'; star(ctx, 0, -r * 1.1, r * 0.15, r * 0.06, 5); ctx.fill(); }
  if (a.mask) { ctx.save(); ell(ctx, 0, 0, r * 0.8, r * 1.0); ctx.clip(); ctx.fillStyle = '#d01a2a'; ctx.fillRect(-r, ey - r * 0.25, r * 2, r * 0.15); ctx.restore(); }
  if (a.cracks && a.shape !== 'crystal') { ctx.strokeStyle = a.cracks; ctx.lineWidth = lw * 0.6; ctx.beginPath(); ctx.moveTo(-r * 0.6, r * 0.4); ctx.lineTo(-r * 0.3, r * 0.6); ctx.lineTo(-r * 0.1, r * 0.4); ctx.moveTo(r * 0.5, r * 0.2); ctx.lineTo(r * 0.7, -r * 0.1); ctx.stroke(); }
  if (a.slime && a.shape !== 'blob') { ctx.fillStyle = a.slime; ell(ctx, -r * 0.5, -r * 0.5, r * 0.15, r * 0.1); ctx.fill(); }
}

function makeEnemySprite(def, scale = SPR) {
  const r = def.r, a = def.art, ext = r * 1.9, W = ext * 2 * scale;
  const c = mkCanvas(W, W), ctx = c.getContext('2d');
  ctx.translate(W / 2, W / 2); ctx.scale(scale, scale);
  const lw = Math.max(2.2, r * 0.13);
  enemyBody(ctx, a, r, lw);
  enemyFeatures(ctx, a, r, lw, def.kind);
  return { c, flash: flashOf(c), ox: ext, oy: ext, s: scale };
}

// ================== ÍCONES ==================
let _xglow = null;
function xmasGlow() { if (_xglow) return _xglow; const S = 64, c = mkCanvas(S, S), x = c.getContext('2d'), g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2); g.addColorStop(0, 'rgba(255,60,60,0.9)'); g.addColorStop(1, 'rgba(255,60,60,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S); return (_xglow = c); }
function drawIcon(ctx, key, col, S) {
  const lw = Math.max(1.5, S * 0.06), r = S * 0.36;
  ctx.save(); ctx.translate(S / 2, S / 2);
  const ban = (rot, s = 1, c = col) => { ctx.save(); ctx.rotate(rot); ctx.scale(s, s); bananaPath(ctx, S * 0.7); fs(ctx, c, lw / s); ctx.restore(); };
  switch (key) {
    case 'peel': for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(i * 2.1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * 0.6, -r * 0.4, r * 0.25, -r * 1.0); ctx.quadraticCurveTo(-r * 0.1, -r * 0.5, 0, 0); fs(ctx, col, lw); ctx.restore(); } circ(ctx, 0, 0, r * 0.25); fs(ctx, '#f4f0d8', lw); break;
    case 'bomb': ban(0.4); star(ctx, r * 0.55, -r * 0.7, r * 0.35, r * 0.15, 7); fs(ctx, '#ffd21f', lw * 0.6); break;
    case 'bolt': ctx.beginPath(); ctx.moveTo(r * 0.2, -r); ctx.lineTo(-r * 0.55, r * 0.1); ctx.lineTo(-r * 0.05, r * 0.1); ctx.lineTo(-r * 0.25, r); ctx.lineTo(r * 0.6, -r * 0.2); ctx.lineTo(r * 0.1, -r * 0.2); ctx.closePath(); fs(ctx, col, lw); break;
    case 'flake': ctx.strokeStyle = OUT; ctx.lineWidth = lw * 2.4; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); const a = i * Math.PI / 3; ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(-Math.cos(a) * r, -Math.sin(a) * r); ctx.stroke(); } ctx.strokeStyle = col; ctx.lineWidth = lw; for (let i = 0; i < 3; i++) { ctx.beginPath(); const a = i * Math.PI / 3; ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(-Math.cos(a) * r, -Math.sin(a) * r); ctx.stroke(); } break;
    case 'flame': ctx.beginPath(); ctx.moveTo(0, r); ctx.bezierCurveTo(-r, r, -r * 0.9, -r * 0.2, -r * 0.2, -r); ctx.quadraticCurveTo(-r * 0.1, -r * 0.3, r * 0.3, -r * 0.5); ctx.bezierCurveTo(r * 0.9, 0, r * 0.8, r, 0, r); fs(ctx, col, lw); ell(ctx, 0, r * 0.45, r * 0.3, r * 0.4); fs(ctx, '#ffe14a', 0); break;
    case 'big': ban(0.3, 1.25); break;
    case 'boom': ctx.beginPath(); ctx.moveTo(-r, -r * 0.2); ctx.quadraticCurveTo(0, -r * 1.1, r, -r * 0.2); ctx.lineTo(r * 0.7, r * 0.2); ctx.quadraticCurveTo(0, -r * 0.5, -r * 0.7, r * 0.2); ctx.closePath(); fs(ctx, col, lw); break;
    case 'target': circ(ctx, 0, 0, r); fs(ctx, '#fff', lw); circ(ctx, 0, 0, r * 0.65); fs(ctx, col, lw * 0.7); circ(ctx, 0, 0, r * 0.3); fs(ctx, '#fff', lw * 0.7); break;
    case 'drop': ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.3, -r * 0.4, r * 0.8, 0, r * 0.75, r * 0.35); ctx.arc(0, r * 0.35, r * 0.75, 0, Math.PI); ctx.bezierCurveTo(-r * 0.8, 0, -r * 0.3, -r * 0.4, 0, -r); fs(ctx, col, lw); break;
    case 'laser': ctx.save(); ctx.rotate(-0.6); rrect(ctx, -r * 1.1, -r * 0.18, r * 2.2, r * 0.36, r * 0.18); fs(ctx, col, lw); ctx.fillStyle = '#fff'; ctx.fillRect(-r, -r * 0.05, r * 2, r * 0.1); ctx.restore(); break;
    case 'orbit': ctx.lineWidth = lw; ctx.strokeStyle = OUT; circ(ctx, 0, 0, r * 0.75); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); for (let i = 0; i < 3; i++) { const a = i * 2.1; ctx.save(); ctx.translate(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75); ctx.scale(0.45, 0.45); ctx.rotate(a); bananaPath(ctx, S * 0.7); fs(ctx, col, lw * 2); ctx.restore(); } break;
    case 'triple': for (const a of [-0.55, 0, 0.55]) { ctx.save(); ctx.rotate(a); ctx.translate(0, -r * 0.15); ctx.scale(0.85, 0.85); bananaPath(ctx, S * 0.7); fs(ctx, col, lw * 1.5); ctx.restore(); } break;
    case 'ball': circ(ctx, 0, 0, r * 0.9); fs(ctx, '#fff', lw); star(ctx, 0, 0, r * 0.35, r * 0.3, 5); fs(ctx, OUT, 0); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 0.4; circ(ctx, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, r * 0.17); ctx.fillStyle = col; ctx.fill(); } break;
    case 'meteor': ctx.beginPath(); ctx.moveTo(r * 0.2, -r * 0.1); ctx.lineTo(-r, -r); ctx.lineTo(-r * 0.1, r * 0.2); ctx.closePath(); fs(ctx, '#ffb21a', lw * 0.6); circ(ctx, r * 0.25, r * 0.25, r * 0.55); fs(ctx, col, lw); break;
    case 'ghost': ctx.beginPath(); ctx.moveTo(-r * 0.7, r * 0.8); ctx.lineTo(-r * 0.7, 0); ctx.arc(0, 0, r * 0.7, Math.PI, 0); ctx.lineTo(r * 0.7, r * 0.8); ctx.lineTo(r * 0.35, r * 0.55); ctx.lineTo(0, r * 0.8); ctx.lineTo(-r * 0.35, r * 0.55); ctx.closePath(); fs(ctx, col, lw); ctx.fillStyle = OUT; circ(ctx, -r * 0.25, -r * 0.05, r * 0.12); ctx.fill(); circ(ctx, r * 0.25, -r * 0.05, r * 0.12); ctx.fill(); break;
    case 'magnet': ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(0, 0, r * 0.65, Math.PI, 0); ctx.lineWidth = r * 0.5 + lw * 2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = r * 0.5; ctx.strokeStyle = col; ctx.stroke(); rrect(ctx, -r * 0.9, 0, r * 0.5, r * 0.6, 2); fs(ctx, '#ddd', lw); rrect(ctx, r * 0.4, 0, r * 0.5, r * 0.6, 2); fs(ctx, '#ddd', lw); break;
    case 'plasma': circ(ctx, 0, 0, r * 0.9); fs(ctx, col, lw); circ(ctx, 0, 0, r * 0.45); fs(ctx, '#fff', 0); break;
    case 'swirl': ctx.lineWidth = lw * 1.8; ctx.strokeStyle = OUT; ctx.beginPath(); for (let i = 0; i < 40; i++) { const t = i / 40, a = t * 9, rr = r * (1 - t * 0.85); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.7 + (t - 0.5) * r); } ctx.stroke(); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke(); break;
    case 'quake': ctx.beginPath(); ctx.moveTo(-r, r * 0.3); ctx.lineTo(-r * 0.4, -r * 0.3); ctx.lineTo(0, r * 0.2); ctx.lineTo(r * 0.4, -r * 0.6); ctx.lineTo(r, r * 0.3); ctx.lineTo(r, r * 0.8); ctx.lineTo(-r, r * 0.8); ctx.closePath(); fs(ctx, col, lw); break;
    case 'gem': ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.8, -r * 0.2); ctx.lineTo(0, r); ctx.lineTo(-r * 0.8, -r * 0.2); ctx.closePath(); fs(ctx, col, lw); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(-r * 0.8, -r * 0.2); ctx.lineTo(0, -r * 0.1); ctx.fill(); break;
    case 'sun': ctx.fillStyle = col; star(ctx, 0, 0, r, r * 0.65, 10); fs(ctx, col, lw); circ(ctx, 0, 0, r * 0.5); fs(ctx, '#fff3a0', lw * 0.7); break;
    case 'moon': ctx.beginPath(); ctx.arc(0, 0, r * 0.85, Math.PI * 0.3, Math.PI * 1.7); ctx.arc(r * 0.35, 0, r * 0.65, Math.PI * 1.5, Math.PI * 0.5, true); ctx.closePath(); fs(ctx, col, lw); break;
    case 'nuke': circ(ctx, 0, 0, r); fs(ctx, '#ffe14a', lw); ctx.fillStyle = OUT; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.85, -Math.PI / 2 + i * 2.094 - 0.5, -Math.PI / 2 + i * 2.094 + 0.5); ctx.fill(); } circ(ctx, 0, 0, r * 0.22); fs(ctx, '#ffe14a', lw * 0.6); break;
    case 'bat': ctx.beginPath(); ctx.moveTo(0, -r * 0.2); ctx.quadraticCurveTo(-r * 0.6, -r * 0.8, -r, -r * 0.2); ctx.quadraticCurveTo(-r * 0.7, -r * 0.1, -r * 0.6, r * 0.3); ctx.quadraticCurveTo(-r * 0.3, 0, 0, r * 0.4); ctx.quadraticCurveTo(r * 0.3, 0, r * 0.6, r * 0.3); ctx.quadraticCurveTo(r * 0.7, -r * 0.1, r, -r * 0.2); ctx.quadraticCurveTo(r * 0.6, -r * 0.8, 0, -r * 0.2); fs(ctx, col, lw); break;
    case 'clone': ctx.save(); ctx.translate(-r * 0.3, 0); ctx.scale(0.75, 0.75); bananaPath(ctx, S * 0.7); fs(ctx, shade(col, -0.2), lw * 1.3); ctx.restore(); ctx.save(); ctx.translate(r * 0.3, 0); ctx.scale(0.75, 0.75); bananaPath(ctx, S * 0.7); fs(ctx, col, lw * 1.3); ctx.restore(); break;
    case 'hole': { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, '#000'); g.addColorStop(0.5, '#2a0a5a'); g.addColorStop(1, col); circ(ctx, 0, 0, r); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke(); break; }
    case 'cross': rrect(ctx, -r * 0.22, -r, r * 0.44, r * 2, 3); fs(ctx, col, lw); rrect(ctx, -r * 0.75, -r * 0.5, r * 1.5, r * 0.44, 3); fs(ctx, col, lw); break;
    case 'portal': for (let i = 3; i > 0; i--) { ell(ctx, 0, 0, r * i / 3, r * 1.1 * i / 3); fs(ctx, i % 2 ? col : '#2a0a4a', lw * 0.7); } break;
    case 'skull': ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.8, Math.PI * 0.8, Math.PI * 0.2); ctx.lineTo(r * 0.4, r * 0.85); ctx.lineTo(-r * 0.4, r * 0.85); ctx.closePath(); fs(ctx, '#f4ecd8', lw); ctx.fillStyle = col; circ(ctx, -r * 0.3, -r * 0.1, r * 0.22); ctx.fill(); circ(ctx, r * 0.3, -r * 0.1, r * 0.22); ctx.fill(); break;
    case 'star': star(ctx, 0, 0, r * 1.05, r * 0.45, 5); fs(ctx, col, lw); break;
    case 'muscle': ctx.beginPath(); ctx.moveTo(-r, r * 0.6); ctx.quadraticCurveTo(-r * 0.6, -r * 0.4, -r * 0.1, -r * 0.8); ctx.quadraticCurveTo(r * 0.3, -r, r * 0.2, -r * 0.5); ctx.quadraticCurveTo(r, -r * 0.4, r, r * 0.3); ctx.quadraticCurveTo(r * 0.3, r * 0.9, -r, r * 0.6); fs(ctx, '#ffd83a', lw); break;
    case 'clock': circ(ctx, 0, 0, r); fs(ctx, '#fff', lw); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.6); ctx.moveTo(0, 0); ctx.lineTo(r * 0.45, r * 0.2); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = lw * 1.2; circ(ctx, 0, 0, r * 0.85); ctx.stroke(); break;
    case 'scope': rrect(ctx, -r, -r * 0.3, r * 2, r * 0.6, r * 0.2); fs(ctx, col, lw); circ(ctx, r * 0.9, 0, r * 0.4); fs(ctx, '#7fe8ff', lw); break;
    case 'area': for (let i = 3; i > 0; i--) { circ(ctx, 0, 0, r * i / 3); fs(ctx, i % 2 ? col : '#fff3d8', lw * 0.7); } break;
    case 'heart': ctx.beginPath(); ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.3, 0, -r * 0.6, -r * 1.1, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.6, -r * 1.1, r * 1.3, 0, 0, r * 0.9); fs(ctx, col, lw); break;
    case 'shoe': ctx.beginPath(); ctx.moveTo(-r, r * 0.6); ctx.lineTo(-r * 0.9, -r * 0.5); ctx.lineTo(-r * 0.2, -r * 0.5); ctx.quadraticCurveTo(0, 0, r, r * 0.1); ctx.lineTo(r, r * 0.6); ctx.closePath(); fs(ctx, col, lw); rrect(ctx, -r, r * 0.45, r * 2, r * 0.25, 2); fs(ctx, '#fff', lw * 0.6); break;
    case 'pill': ctx.save(); ctx.rotate(0.7); rrect(ctx, -r, -r * 0.4, r * 2, r * 0.8, r * 0.4); fs(ctx, '#fff', lw); ctx.beginPath(); ctx.moveTo(0, -r * 0.4); ctx.lineTo(-r + r * 0.4, -r * 0.4); ctx.arc(-r + r * 0.4, 0, r * 0.4, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(0, r * 0.4); ctx.closePath(); fs(ctx, col, lw); ctx.restore(); break;
    case 'shield': ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.85, -r * 0.6); ctx.quadraticCurveTo(r * 0.8, r * 0.5, 0, r); ctx.quadraticCurveTo(-r * 0.8, r * 0.5, -r * 0.85, -r * 0.6); ctx.closePath(); fs(ctx, col, lw); break;
    case 'clover': ctx.fillStyle = col; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; circ(ctx, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.42); fs(ctx, col, lw); } break;
    case 'book': rrect(ctx, -r * 0.8, -r, r * 1.6, r * 2, 3); fs(ctx, col, lw); rrect(ctx, -r * 0.5, -r * 0.6, r * 1.0, r * 0.4, 2); fs(ctx, '#fff3d8', lw * 0.5); break;
    case 'crown': ctx.beginPath(); ctx.moveTo(-r, r * 0.6); ctx.lineTo(-r, -r * 0.5); ctx.lineTo(-r * 0.5, 0); ctx.lineTo(0, -r * 0.8); ctx.lineTo(r * 0.5, 0); ctx.lineTo(r, -r * 0.5); ctx.lineTo(r, r * 0.6); ctx.closePath(); fs(ctx, col, lw); break;
    case 'glasses': rrect(ctx, -r, -r * 0.35, r * 0.9, r * 0.65, r * 0.25); fs(ctx, '#111', lw); rrect(ctx, r * 0.1, -r * 0.35, r * 0.9, r * 0.65, r * 0.25); fs(ctx, '#111', lw); break;
    case 'snowball': circ(ctx, 0, 0, r); fs(ctx, '#f4fbff', lw); ctx.fillStyle = '#bfe0f8'; ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0.2, 2.6); ctx.quadraticCurveTo(0, r * 0.3, r * 0.9, r * 0.2); ctx.fill(); ctx.fillStyle = '#fff'; circ(ctx, -r * 0.35, -r * 0.35, r * 0.2); ctx.fill(); break;
    case 'lights': { ctx.lineWidth = lw * 0.8; ctx.strokeStyle = '#2a6a3a'; ctx.beginPath(); ctx.moveTo(-r * 1.1, -r * 0.5); ctx.quadraticCurveTo(0, r * 0.4, r * 1.1, -r * 0.5); ctx.stroke(); const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a']; [[-0.75, -0.15], [-0.25, 0.08], [0.25, 0.08], [0.75, -0.15]].forEach(([x, y], i) => { ctx.save(); ctx.translate(x * r, y * r); ctx.rotate(x * 0.6); rrect(ctx, -r * 0.1, -r * 0.08, r * 0.2, r * 0.16, 2); fs(ctx, '#3a3a4a', lw * 0.5); ell(ctx, 0, r * 0.32, r * 0.17, r * 0.27); fs(ctx, cs[i], lw * 0.7); ctx.fillStyle = 'rgba(255,255,255,0.6)'; circ(ctx, -r * 0.05, r * 0.25, r * 0.05); ctx.fill(); ctx.restore(); }); break; }
    case 'cane': { ctx.lineCap = 'round'; const path = () => { ctx.beginPath(); ctx.moveTo(-r * 0.1, r * 1.0); ctx.lineTo(-r * 0.1, -r * 0.3); ctx.arc(r * 0.3, -r * 0.3, r * 0.4, Math.PI, 0); ctx.lineTo(r * 0.7, -r * 0.05); }; path(); ctx.lineWidth = r * 0.46 + lw * 2; ctx.strokeStyle = OUT; ctx.stroke(); path(); ctx.lineWidth = r * 0.46; ctx.strokeStyle = '#fff'; ctx.stroke(); path(); ctx.setLineDash([r * 0.22, r * 0.22]); ctx.strokeStyle = col; ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt'; break; }
    case 'gift': rrect(ctx, -r * 0.85, -r * 0.35, r * 1.7, r * 1.25, 3); fs(ctx, col, lw); rrect(ctx, -r, -r * 0.62, r * 2, r * 0.38, 3); fs(ctx, shade(col, 0.15), lw); ctx.fillStyle = '#ffd21f'; ctx.fillRect(-r * 0.14, -r * 0.6, r * 0.28, r * 1.48); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = OUT; ctx.strokeRect(-r * 0.14, -r * 0.6, r * 0.28, r * 1.48); for (const d of [-1, 1]) { ell(ctx, d * r * 0.3, -r * 0.8, r * 0.3, r * 0.17, d * 0.5); fs(ctx, '#ffd21f', lw * 0.7); } circ(ctx, 0, -r * 0.72, r * 0.12); fs(ctx, '#ffb21a', lw * 0.5); break;
    case 'xstar': star(ctx, 0, 0, r * 1.1, r * 0.48, 5); fs(ctx, col, lw); ctx.fillStyle = 'rgba(255,255,255,0.6)'; star(ctx, -r * 0.15, -r * 0.15, r * 0.35, r * 0.15, 5); ctx.fill(); ctx.fillStyle = '#fff'; for (const [x, y, k] of [[0.9, -0.8, 0.25], [-0.95, 0.7, 0.18]]) { star(ctx, x * r, y * r, k * r, k * r * 0.25, 4); ctx.fill(); } break;
    case 'bell': ctx.beginPath(); ctx.moveTo(-r * 0.9, r * 0.6); ctx.quadraticCurveTo(-r * 0.6, r * 0.4, -r * 0.6, -r * 0.2); ctx.quadraticCurveTo(-r * 0.55, -r * 0.85, 0, -r * 0.85); ctx.quadraticCurveTo(r * 0.55, -r * 0.85, r * 0.6, -r * 0.2); ctx.quadraticCurveTo(r * 0.6, r * 0.4, r * 0.9, r * 0.6); ctx.closePath(); fs(ctx, col, lw); circ(ctx, 0, r * 0.75, r * 0.2); fs(ctx, shade(col, -0.3), lw * 0.7); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ell(ctx, -r * 0.28, -r * 0.3, r * 0.09, r * 0.28, 0.2); ctx.fill(); ctx.beginPath(); ctx.arc(0, -r * 0.95, r * 0.15, 0, Math.PI * 2); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = OUT; ctx.stroke(); for (const d of [-1, 1]) { ell(ctx, d * r * 0.3, -r * 1.0, r * 0.22, r * 0.12, d * 0.4); fs(ctx, '#e8243a', lw * 0.5); } break;
    case 'cookie': { const g = '#c8823a'; circ(ctx, 0, -r * 0.55, r * 0.38); fs(ctx, g, lw); ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.25); ctx.lineTo(-r, -r * 0.15); ctx.lineTo(-r * 0.9, r * 0.12); ctx.lineTo(-r * 0.35, r * 0.1); ctx.lineTo(-r * 0.6, r * 0.9); ctx.lineTo(-r * 0.2, r * 0.95); ctx.lineTo(0, r * 0.45); ctx.lineTo(r * 0.2, r * 0.95); ctx.lineTo(r * 0.6, r * 0.9); ctx.lineTo(r * 0.35, r * 0.1); ctx.lineTo(r * 0.9, r * 0.12); ctx.lineTo(r, -r * 0.15); ctx.lineTo(r * 0.3, -r * 0.25); ctx.closePath(); fs(ctx, g, lw); ctx.fillStyle = OUT; for (const d of [-1, 1]) { circ(ctx, d * r * 0.13, -r * 0.6, r * 0.06); ctx.fill(); } ctx.fillStyle = '#e8243a'; circ(ctx, 0, -r * 0.02, r * 0.08); ctx.fill(); ctx.fillStyle = '#2aa84a'; circ(ctx, 0, r * 0.22, r * 0.08); ctx.fill(); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -r * 0.5, r * 0.15, 0.3, 2.8); ctx.stroke(); break; }
    case 'hat': ctx.beginPath(); ctx.moveTo(-r * 0.8, r * 0.4); ctx.quadraticCurveTo(-r * 0.3, -r * 1.1, r * 0.9, -r * 0.6); ctx.quadraticCurveTo(r * 0.5, -r * 0.2, r * 0.7, r * 0.4); ctx.closePath(); fs(ctx, '#e8243a', lw); rrect(ctx, -r, r * 0.25, r * 2, r * 0.45, r * 0.22); fs(ctx, '#fff', lw); circ(ctx, r * 0.9, -r * 0.6, r * 0.25); fs(ctx, '#fff', lw); break;
    case 'diaper': { ctx.beginPath(); ctx.moveTo(-r, -r * 0.45); ctx.lineTo(r, -r * 0.45); ctx.quadraticCurveTo(r * 0.95, r * 0.35, r * 0.35, r * 0.6); ctx.quadraticCurveTo(0, r * 0.95, -r * 0.35, r * 0.6); ctx.quadraticCurveTo(-r * 0.95, r * 0.35, -r, -r * 0.45); ctx.closePath(); fs(ctx, '#ffffff', lw);
      rrect(ctx, -r * 0.95, -r * 0.6, r * 0.4, r * 0.3, r * 0.08); fs(ctx, '#7fd8ff', lw * 0.7); rrect(ctx, r * 0.55, -r * 0.6, r * 0.4, r * 0.3, r * 0.08); fs(ctx, '#7fd8ff', lw * 0.7);
      ctx.beginPath(); ctx.moveTo(-r * 0.3, r * 0.05); ctx.quadraticCurveTo(0, -r * 0.15, r * 0.3, r * 0.05); ctx.quadraticCurveTo(r * 0.15, r * 0.25, 0, r * 0.45); ctx.quadraticCurveTo(-r * 0.15, r * 0.25, -r * 0.3, r * 0.05); fs(ctx, col, lw * 0.6);
      ctx.strokeStyle = '#7dff4a'; ctx.lineWidth = lw * 0.7; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.35, -r * 0.65); ctx.quadraticCurveTo(i * r * 0.35 + r * 0.15, -r * 0.85, i * r * 0.35, -r * 1.05); ctx.stroke(); } break; }
    case 'stinksock': { ctx.save(); ctx.translate(r * 0.1, r * 0.15); ctx.scale(0.85, 0.85); ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.6); ctx.lineTo(r * 0.45, -r * 0.6); ctx.lineTo(r * 0.45, r * 0.25); ctx.quadraticCurveTo(r * 0.5, r * 0.95, -r * 0.3, r * 0.9); ctx.quadraticCurveTo(-r * 1.0, r * 0.85, -r * 0.85, r * 0.45); ctx.quadraticCurveTo(-r * 0.7, r * 0.2, -r * 0.3, r * 0.2); ctx.closePath(); fs(ctx, '#ffe680', lw);
      rrect(ctx, -r * 0.45, -r * 1.0, r * 1.05, r * 0.45, r * 0.15); fs(ctx, '#fff', lw); ctx.fillStyle = '#8a5a2a'; circ(ctx, -r * 0.45, r * 0.6, r * 0.13); ctx.fill(); circ(ctx, r * 0.15, r * 0.1, r * 0.1); ctx.fill(); ctx.restore();
      ctx.strokeStyle = col; ctx.lineWidth = lw * 1.1; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const x0 = -r * 0.75 + i * r * 0.45; ctx.beginPath(); ctx.moveTo(x0, -r * 0.55); ctx.quadraticCurveTo(x0 - r * 0.18, -r * 0.75, x0, -r * 0.9); ctx.quadraticCurveTo(x0 + r * 0.18, -r * 1.02, x0, -r * 1.15); ctx.stroke(); } break; }
    case 'fastclock': { ctx.strokeStyle = col; ctx.lineWidth = lw * 1.2; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-r * 1.05, -r * 0.4 + i * r * 0.4); ctx.lineTo(-r * 0.7, -r * 0.4 + i * r * 0.4); ctx.stroke(); }
      circ(ctx, r * 0.1, 0, r * 0.82); fs(ctx, col, lw); circ(ctx, r * 0.1, 0, r * 0.62); fs(ctx, '#fff', lw * 0.6); rrect(ctx, -r * 0.05, -r * 1.05, r * 0.3, r * 0.22, r * 0.05); fs(ctx, col, lw * 0.7);
      ctx.strokeStyle = OUT; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(r * 0.1, 0); ctx.lineTo(r * 0.1, -r * 0.45); ctx.moveTo(r * 0.1, 0); ctx.lineTo(r * 0.45, r * 0.12); ctx.stroke();
      ctx.fillStyle = '#ff3a5a'; ctx.beginPath(); ctx.moveTo(r * 0.55, -r * 0.75); ctx.lineTo(r * 0.95, -r * 0.6); ctx.lineTo(r * 0.6, -r * 0.4); ctx.closePath(); ctx.fill(); break; }
    case 'epeel': { const lw2 = lw; for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(-0.9 + i * 0.9); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * 0.35, -r * 0.4, r * 0.05, -r * 0.95); ctx.quadraticCurveTo(-r * 0.3, -r * 0.45, 0, 0); fs(ctx, '#ffe14a', lw2); ctx.restore(); }
      circ(ctx, 0, r * 0.1, r * 0.32); fs(ctx, '#f0c020', lw2);
      ctx.beginPath(); ctx.moveTo(r * 0.15, -r * 0.55); ctx.lineTo(-r * 0.25, r * 0.15); ctx.lineTo(r * 0.05, r * 0.15); ctx.lineTo(-r * 0.15, r * 0.8); ctx.lineTo(r * 0.35, -r * 0.05); ctx.lineTo(r * 0.05, -r * 0.05); ctx.closePath(); fs(ctx, col, lw2 * 0.7); break; }
    case 'sock': ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.6); ctx.lineTo(r * 0.45, -r * 0.6); ctx.lineTo(r * 0.45, r * 0.25); ctx.quadraticCurveTo(r * 0.5, r * 0.95, -r * 0.3, r * 0.9); ctx.quadraticCurveTo(-r * 1.0, r * 0.85, -r * 0.85, r * 0.45); ctx.quadraticCurveTo(-r * 0.7, r * 0.2, -r * 0.3, r * 0.2); ctx.closePath(); fs(ctx, col, lw); rrect(ctx, -r * 0.45, -r * 1.0, r * 1.05, r * 0.45, r * 0.15); fs(ctx, '#fff', lw); ctx.fillStyle = '#ffd21f'; star(ctx, 0.05 * r, r * 0.2, r * 0.18, r * 0.08, 5); ctx.fill(); break;
    case 'tree': for (let i = 0; i < 3; i++) { const y = -r * 0.6 + i * r * 0.5, w = r * (0.5 + i * 0.25); ctx.beginPath(); ctx.moveTo(0, y - r * 0.45); ctx.lineTo(w, y + r * 0.35); ctx.lineTo(-w, y + r * 0.35); ctx.closePath(); fs(ctx, '#2aa84a', lw); } rrect(ctx, -r * 0.15, r * 0.7, r * 0.3, r * 0.3, 2); fs(ctx, '#8a5a2a', lw * 0.7); star(ctx, 0, -r * 1.05, r * 0.25, r * 0.1, 5); fs(ctx, '#ffd21f', lw * 0.6); [['#e8243a', -0.3, -0.2], ['#4fb3ff', 0.25, 0.25], ['#ffd21f', -0.4, 0.6], ['#ff4fd8', 0.45, 0.65]].forEach(([c, x, y]) => { circ(ctx, x * r, y * r, r * 0.11); fs(ctx, c, lw * 0.4); }); break;
    case 'sack': ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.55); ctx.quadraticCurveTo(-r * 1.1, r * 0.1, -r * 0.8, r * 0.85); ctx.quadraticCurveTo(0, r * 1.05, r * 0.8, r * 0.85); ctx.quadraticCurveTo(r * 1.1, r * 0.1, r * 0.4, -r * 0.55); ctx.closePath(); fs(ctx, '#e8243a', lw); ctx.lineWidth = lw; ctx.strokeStyle = '#ffd21f'; ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.45); ctx.lineTo(r * 0.45, -r * 0.45); ctx.stroke(); rrect(ctx, -r * 0.35, -r * 1.0, r * 0.3, r * 0.4, 2); fs(ctx, '#4fb3ff', lw * 0.6); rrect(ctx, r * 0.02, -r * 1.05, r * 0.35, r * 0.45, 2); fs(ctx, '#7dff4a', lw * 0.6); break;
    case 'globe': circ(ctx, 0, -r * 0.15, r * 0.85); fs(ctx, 'rgba(160,220,255,0.6)', lw); ell(ctx, 0, r * 0.35, r * 0.6, r * 0.18); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -r * 0.6); ctx.lineTo(r * 0.3, r * 0.25); ctx.lineTo(-r * 0.3, r * 0.25); ctx.closePath(); fs(ctx, '#2aa84a', lw * 0.6); ctx.fillStyle = '#fff'; for (const [x, y] of [[-0.5, -0.5], [0.45, -0.6], [0.5, 0], [-0.4, 0.05], [0, -0.85]]) { circ(ctx, x * r, y * r, r * 0.06); ctx.fill(); } rrect(ctx, -r * 0.8, r * 0.6, r * 1.6, r * 0.4, 4); fs(ctx, '#c8823a', lw); break;
    case 'confetti': { const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8']; ctx.save(); ctx.rotate(-0.6); ctx.beginPath(); ctx.moveTo(-r * 0.25, r); ctx.lineTo(r * 0.25, r); ctx.lineTo(r * 0.45, -r * 0.1); ctx.lineTo(-r * 0.45, -r * 0.1); ctx.closePath(); fs(ctx, col, lw); ctx.restore(); for (let i = 0; i < 9; i++) { const a = -2.2 + i * 0.25, d = r * (0.6 + (i % 3) * 0.25); ctx.save(); ctx.translate(Math.cos(a) * d + r * 0.3, Math.sin(a) * d - r * 0.2); ctx.rotate(i); ctx.fillStyle = cs[i % 5]; ctx.fillRect(-r * 0.09, -r * 0.05, r * 0.18, r * 0.1); ctx.restore(); } break; }
    case 'skate': ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.9); ctx.lineTo(r * 0.1, -r * 0.9); ctx.lineTo(r * 0.15, -r * 0.1); ctx.quadraticCurveTo(r * 0.9, 0, r * 0.9, r * 0.35); ctx.lineTo(-r * 0.6, r * 0.35); ctx.closePath(); fs(ctx, col, lw); ctx.lineWidth = lw * 1.2; ctx.strokeStyle = '#c8d0e0'; ctx.beginPath(); ctx.moveTo(-r * 0.9, r * 0.75); ctx.lineTo(r * 0.95, r * 0.75); ctx.quadraticCurveTo(r * 1.15, r * 0.7, r * 1.05, r * 0.5); ctx.stroke(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.35); ctx.lineTo(-r * 0.4, r * 0.75); ctx.moveTo(r * 0.5, r * 0.35); ctx.lineTo(r * 0.5, r * 0.75); ctx.stroke(); break;
    case 'cocoa': rrect(ctx, -r * 0.75, -r * 0.4, r * 1.3, r * 1.3, r * 0.2); fs(ctx, col, lw); ctx.lineWidth = lw * 1.4; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.arc(r * 0.6, r * 0.25, r * 0.3, -1.3, 1.3); ctx.stroke(); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = col; ctx.stroke(); ell(ctx, -r * 0.1, -r * 0.4, r * 0.62, r * 0.16); fs(ctx, '#6a3a1a', lw * 0.6); for (const x of [-0.35, 0, 0.25]) { rrect(ctx, x * r - r * 0.11, -r * 0.62, r * 0.22, r * 0.2, 3); fs(ctx, '#fff', lw * 0.4); } ctx.lineWidth = lw * 0.6; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.8); ctx.quadraticCurveTo(-r * 0.5, -r * 1.0, -r * 0.3, -r * 1.15); ctx.moveTo(r * 0.1, -r * 0.8); ctx.quadraticCurveTo(-r * 0.1, -r * 1.0, r * 0.1, -r * 1.15); ctx.stroke(); break;
    case 'reindeer': { ctx.lineCap = 'round'; for (const d of [-1, 1]) for (const [w2, c2] of [[lw * 2.6, OUT], [lw * 1.3, '#9a5a2a']]) { ctx.lineWidth = w2; ctx.strokeStyle = c2; ctx.beginPath(); ctx.moveTo(d * r * 0.3, -r * 0.4); ctx.lineTo(d * r * 0.6, -r * 1.0); ctx.moveTo(d * r * 0.45, -r * 0.7); ctx.lineTo(d * r * 0.9, -r * 0.75); ctx.stroke(); } ctx.lineCap = 'butt'; ell(ctx, 0, r * 0.1, r * 0.6, r * 0.75); fs(ctx, '#b8783a', lw); ell(ctx, 0, r * 0.5, r * 0.4, r * 0.32); fs(ctx, '#e8c89a', lw * 0.7); ctx.fillStyle = OUT; for (const d of [-1, 1]) { circ(ctx, d * r * 0.22, -r * 0.05, r * 0.08); ctx.fill(); } circ(ctx, 0, r * 0.38, r * 0.18); fs(ctx, '#ff2a3a', lw * 0.6); break; }
    case 'snowman': circ(ctx, 0, r * 0.45, r * 0.6); fs(ctx, '#fff', lw); circ(ctx, 0, -r * 0.3, r * 0.42); fs(ctx, '#fff', lw); rrect(ctx, -r * 0.3, -r * 1.1, r * 0.6, r * 0.45, 2); fs(ctx, '#2a2a3a', lw * 0.7); ell(ctx, 0, -r * 0.66, r * 0.5, r * 0.08); fs(ctx, '#2a2a3a', lw * 0.6); ctx.fillStyle = OUT; for (const d of [-1, 1]) { circ(ctx, d * r * 0.14, -r * 0.38, r * 0.06); ctx.fill(); } ctx.beginPath(); ctx.moveTo(0, -r * 0.27); ctx.lineTo(r * 0.35, -r * 0.2); ctx.lineTo(0, -r * 0.16); ctx.closePath(); ctx.fillStyle = '#ff8a1a'; ctx.fill(); rrect(ctx, -r * 0.45, -r * 0.05, r * 0.9, r * 0.16, 3); fs(ctx, '#e8243a', lw * 0.5); ctx.fillStyle = OUT; for (const y of [0.35, 0.6]) { circ(ctx, 0, y * r, r * 0.06); ctx.fill(); } break;
    default: ban(0.3);
  }
  ctx.restore();
}
const _iconCache = {};
function iconURL(key, col, S = 64) {
  const k = key + col + S; if (_iconCache[k]) return _iconCache[k];
  const c = mkCanvas(S, S); drawIcon(c.getContext('2d'), key, col, S); return (_iconCache[k] = c.toDataURL());
}

// ================== CENÁRIO ==================
function makeGroundPattern(w) {
  const S = 512, c = mkCanvas(S, S), x = c.getContext('2d'), R = rng(w.id * 999);
  x.fillStyle = w.ground; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 10; i++) { x.fillStyle = i % 2 ? w.ground2 : w.ground3; x.globalAlpha = 0.35; const px = R() * S, py = R() * S, rx = 40 + R() * 70, ry = 25 + R() * 40; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { ell(x, px + ox, py + oy, rx, ry, 0); x.fill(); } }
  x.globalAlpha = 1;
  for (let i = 0; i < 70; i++) {
    const px = R() * S, py = R() * S;
    if (w.id === 1) { x.strokeStyle = w.ground3; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 3, py - 7); x.moveTo(px, py); x.lineTo(px + 3, py - 8); x.stroke(); }
    else if (w.id === 2) { x.fillStyle = 'rgba(255,255,255,0.8)'; circ(x, px, py, 1.5 + R() * 2); x.fill(); }
    else if (w.id === 4) { const q = R(); x.fillStyle = q < 0.15 ? 'rgba(58,255,224,0.8)' : q < 0.3 ? 'rgba(255,150,240,0.7)' : 'rgba(255,255,255,0.75)'; circ(x, px, py, 0.8 + R() * 1.8); x.fill(); }
    else { x.fillStyle = R() < 0.3 ? 'rgba(255,120,30,0.5)' : w.ground3; circ(x, px, py, 1.5 + R() * 2.5); x.fill(); }
  }
  if (w.id === 4) { for (let i = 0; i < 6; i++) { const px = R() * S, py = R() * S, rr = 10 + R() * 18; circ(x, px, py, rr); x.fillStyle = 'rgba(10,4,30,0.45)'; x.fill(); x.strokeStyle = 'rgba(120,80,200,0.5)'; x.lineWidth = 2; x.stroke(); } }
  if (w.id === 3) { x.strokeStyle = 'rgba(255,110,20,0.45)'; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); let px = R() * S, py = R() * S; x.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (R() - 0.5) * 50; py += (R() - 0.5) * 50; x.lineTo(px, py); } x.stroke(); } }
  return c;
}

// obstáculos (sólidos) e decorações por mundo; sprites pré-renderizados
function makeObstacleSprite(world, type, r, seed) {
  const ext = r * 2.2, W = ext * 2 * SPR, c = mkCanvas(W, W), x = c.getContext('2d'), R = rng(seed);
  x.translate(W / 2, W / 2); x.scale(SPR, SPR); const lw = Math.max(2.5, r * 0.08);
  x.fillStyle = 'rgba(0,0,0,0.22)'; ell(x, r * 0.1, r * 0.55, r * 1.0, r * 0.45); x.fill();
  switch (type) {
    case 'tree': {
      rrect(x, -r * 0.18, -r * 0.1, r * 0.36, r * 0.75, r * 0.1); fs(x, '#7a4a2a', lw);
      const cols = ['#2f8a34', '#3fa03c', '#57bb47'];
      for (let i = 0; i < 3; i++) { const yy = -r * 0.6 - i * r * 0.05; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + i; circ(x, Math.cos(a) * r * 0.45 * (1 - i * 0.25), yy + Math.sin(a) * r * 0.3 * (1 - i * 0.3), r * (0.5 - i * 0.1)); fs(x, cols[i], i === 0 ? lw : 0); } }
      x.fillStyle = 'rgba(255,255,255,0.25)'; circ(x, -r * 0.25, -r * 0.95, r * 0.15); x.fill();
      if (R() < 0.5) { x.fillStyle = '#ffd83a'; for (let i = 0; i < 3; i++) { x.save(); x.translate(r * (0.2 + i * 0.08), -r * 0.35); x.rotate(0.3 * i); bananaPath(x, r * 0.3); fs(x, '#ffd83a', lw * 0.5); x.restore(); } }
      break; }
    case 'bush': for (let k = 0; k < 5; k++) { circ(x, (k - 2) * r * 0.35, -Math.abs(k - 2) * -r * 0.1 - r * 0.1, r * 0.45); fs(x, k % 2 ? '#3fa03c' : '#2f8a34', lw); } x.fillStyle = '#ff4a8a'; for (let k = 0; k < 4; k++) { circ(x, (R() - 0.5) * r * 1.4, -r * 0.2 + (R() - 0.5) * r * 0.4, r * 0.08); x.fill(); } break;
    case 'bigshroom': rrect(x, -r * 0.2, -r * 0.3, r * 0.4, r * 0.8, r * 0.15); fs(x, '#f4e8d8', lw); x.beginPath(); x.ellipse(0, -r * 0.35, r * 0.85, r * 0.6, 0, Math.PI, 0); x.closePath(); fs(x, '#c84ad8', lw); x.fillStyle = '#fff'; circ(x, -r * 0.4, -r * 0.6, r * 0.12); x.fill(); circ(x, r * 0.25, -r * 0.7, r * 0.1); x.fill(); break;
    case 'rock': case 'vrock': case 'icerock': case 'asteroid': {
      const col = type === 'rock' ? '#8a8a9a' : type === 'vrock' ? '#3a2a2a' : type === 'asteroid' ? '#5a4a7a' : '#a8d8f0';
      x.beginPath(); const n = 7; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (0.75 + R() * 0.3); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.8 - r * 0.1); } x.closePath(); fs(x, col, lw);
      x.fillStyle = 'rgba(255,255,255,0.3)'; ell(x, -r * 0.3, -r * 0.4, r * 0.3, r * 0.15, -0.4); x.fill();
      if (type === 'asteroid') { for (let i = 0; i < 3; i++) { circ(x, (R() - 0.5) * r * 0.9, (R() - 0.5) * r * 0.6, r * (0.1 + R() * 0.1)); fs(x, '#3a2a5a', lw * 0.5); } x.fillStyle = '#3affe0'; circ(x, r * 0.35, r * 0.1, r * 0.06); x.fill(); }
      if (type === 'vrock') { x.strokeStyle = '#ff6a1a'; x.lineWidth = lw * 0.7; x.beginPath(); x.moveTo(-r * 0.4, r * 0.2); x.lineTo(-r * 0.1, -r * 0.1); x.lineTo(r * 0.2, r * 0.15); x.stroke(); }
      break; }
    case 'pine': {
      rrect(x, -r * 0.12, r * 0.1, r * 0.24, r * 0.5, 3); fs(x, '#6a4a3a', lw);
      for (let i = 0; i < 3; i++) { const y = r * 0.2 - i * r * 0.45, w = r * (0.85 - i * 0.2); x.beginPath(); x.moveTo(-w, y); x.lineTo(0, y - r * 0.75); x.lineTo(w, y); x.closePath(); fs(x, '#2a6a5a', lw); x.beginPath(); x.moveTo(-w * 0.6, y - r * 0.3); x.lineTo(0, y - r * 0.75); x.lineTo(w * 0.6, y - r * 0.3); x.quadraticCurveTo(0, y - r * 0.2, -w * 0.6, y - r * 0.3); x.fillStyle = '#fff'; x.fill(); }
      break; }
    case 'icepillar': x.beginPath(); x.moveTo(-r * 0.6, r * 0.4); x.lineTo(-r * 0.4, -r * 1.2); x.lineTo(-r * 0.05, -r * 0.6); x.lineTo(r * 0.2, -r * 1.5); x.lineTo(r * 0.6, r * 0.4); x.closePath(); fs(x, '#9ae0ff', lw); x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.moveTo(-r * 0.4, -r * 1.2); x.lineTo(-r * 0.25, r * 0.3); x.lineTo(-r * 0.5, r * 0.3); x.fill(); break;
    case 'minivolcano': x.beginPath(); x.moveTo(-r, r * 0.5); x.lineTo(-r * 0.3, -r * 0.6); x.lineTo(r * 0.3, -r * 0.6); x.lineTo(r, r * 0.5); x.closePath(); fs(x, '#4a2a22', lw); ell(x, 0, -r * 0.6, r * 0.3, r * 0.1); fs(x, '#ff6a1a', lw * 0.6); x.beginPath(); x.moveTo(-r * 0.15, -r * 0.6); x.quadraticCurveTo(-r * 0.3, 0, -r * 0.5, r * 0.3); x.lineTo(-r * 0.35, r * 0.3); x.quadraticCurveTo(-r * 0.1, 0, 0, -r * 0.55); x.fillStyle = '#ff8a1a'; x.fill(); break;
    case 'cspire': for (let i = 0; i < 3; i++) { const ox = (i - 1) * r * 0.42, hh = r * (0.8 + R() * 0.7); x.beginPath(); x.moveTo(ox - r * 0.22, r * 0.4); x.lineTo(ox - r * 0.12, -hh); x.lineTo(ox + r * 0.05, -hh - r * 0.25); x.lineTo(ox + r * 0.22, r * 0.4); x.closePath(); fs(x, ['#3affe0', '#7fe8ff', '#c06bff'][i], lw); x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.moveTo(ox - r * 0.12, -hh); x.lineTo(ox - r * 0.05, r * 0.3); x.lineTo(ox - r * 0.16, r * 0.3); x.fill(); } break;
    case 'alienplant': { for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.45; x.beginPath(); x.moveTo(0, r * 0.3); x.quadraticCurveTo(Math.cos(a) * r * 0.9 + r * 0.3, Math.sin(a) * r * 0.5, Math.cos(a) * r * 0.8, Math.sin(a) * r * 1.1); x.lineWidth = r * 0.22; x.lineCap = 'round'; x.strokeStyle = OUT; x.stroke(); x.lineWidth = r * 0.13; x.strokeStyle = '#ff6bd8'; x.stroke(); circ(x, Math.cos(a) * r * 0.8, Math.sin(a) * r * 1.1, r * 0.16); fs(x, '#3affe0', lw * 0.7); } ell(x, 0, r * 0.32, r * 0.5, r * 0.2); fs(x, '#5a2a7a', lw); break; }
    case 'obsidian': for (let i = 0; i < 3; i++) { const ox = (i - 1) * r * 0.45; x.beginPath(); x.moveTo(ox - r * 0.25, r * 0.4); x.lineTo(ox + (R() - 0.5) * r * 0.2, -r * (0.6 + R() * 0.7)); x.lineTo(ox + r * 0.25, r * 0.4); x.closePath(); fs(x, '#2a1a3a', lw); } break;
  }
  return { c, ox: ext, oy: ext, s: SPR };
}
