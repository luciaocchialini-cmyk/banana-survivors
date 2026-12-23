// BANANA SURVIVORS — EVOLUÇÕES PARA TODAS AS BANANAS + VISUAL NOVO DAS EVOLUÇÕES
// Toda banana que ainda não tinha evolução ganha 3 (com moedas), com poderes do seu elemento.
// As evoluções do evento (tokens) continuam com tokens no evento e passam a ser com moedas depois.
'use strict';
const EVC_COST = {
  comum: [1500, 4000, 9000], rara: [2500, 6000, 13000], epica: [4000, 9000, 19000],
  lendaria: [6000, 14000, 28000], _alta: [9000, 20000, 40000],
};
function evcCost(id) { const r = (CH_BY_ID[id] || {}).rarity; return EVC_COST[r] || EVC_COST._alta; }
(function () {
  const POWS = Object.keys(TK_POW);
  const hash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const FX_EL = { burn: 'fogo', freeze: 'gelo', stun: 'raio', poison: 'vida', lifesteal: 'sombra', slow: 'agua' };
  const GRP_EL = { rc: ['fogo', 'vida', 'ouro'], pf: ['ouro', 'terra', 'raio'], sp: ['vento', 'terra', 'raio'], ds: ['estelar', 'luz', 'sombra'] };
  const EL_POW = { // poderes que combinam com cada elemento (o 1º é o do Despertar)
    fogo: ['explosao', 'chuva', 'onda'], gelo: ['prisao', 'rajada', 'chuva'], raio: ['rajada', 'lanca', 'prisao'],
    sombra: ['orbita', 'rajada', 'lanca'], luz: ['aura', 'lanca', 'chuva'], agua: ['onda', 'aura', 'prisao'],
    terra: ['onda', 'explosao', 'lanca'], estelar: ['lanca', 'orbita', 'chuva'], ouro: ['tesouro', 'guarda', 'chuva'],
    vento: ['rajada', 'onda', 'chuva'], vida: ['aura', 'guarda', 'explosao'], natal: ['guarda', 'rajada', 'chuva'],
  };
  const STAGE = ['Desperta', 'Ascendida', 'Suprema'];
  function elementOf(c) {
    const w = W_BY_ID[c.weapon], fx = (w && w.fx) || {};
    for (const k in FX_EL) if (fx[k]) return FX_EL[k];
    if (c.p2 && GRP_EL[c.p2]) return GRP_EL[c.p2][hash(c.id) % 3];
    const els = Object.keys(EL_POW).filter(e => e !== 'natal');
    return els[hash(c.id) % els.length];
  }
  let made = 0;
  for (const c of CHARACTERS) {
    if (EVOS[c.id]) continue;
    const el = elementOf(c), E = TK_EL[el] || TK_EL.luz, base = EL_POW[el] || EL_POW.luz;
    // um pouco de variedade: troca o 2º ou o 3º poder às vezes
    const pows = base.slice(), h = hash(c.id);
    if (h % 3 === 0) { const alt = POWS.filter(p => !pows.includes(p)); pows[1 + (h >>> 3) % 2] = alt[(h >>> 5) % alt.length]; }
    const short = c.name.replace(/^Banana\s+/, '');
    EVOS[c.id] = {
      token: true, coin: true, el, pows, col: E.col, bodies: [c.body, c.body, c.body],
      stages: pows.map((p, i) => ({ name: `${short} ${STAGE[i]}`, power: `${TK_POW[p].n} ${E.adj}`, desc: TK_POW[p].d })),
    };
    made++;
  }
  window.EVC_MADE = made;

  // ---------- compra com moedas ----------
  const useCoins = D => D && D.token && (D.coin || !tkEvent());
  const oBuy = Evo.buy;
  Evo.buy = function (id) {
    const D = EVOS[id]; if (!useCoins(D)) return oBuy.call(this, id);
    const lv = evoLvl(id); if (lv >= 3 || !save.chars[id]) return;
    const cost = evcCost(id)[lv];
    if (save.coins < cost) { UI.toast('Moedas insuficientes', 'Faltam ' + fmtN(cost - save.coins) + ' moedas.'); return; }
    save.coins -= cost; save.evo = save.evo || {}; save.evo[id] = lv + 1; writeSave();
    delete PORTRAIT[id]; for (const k in SPRITES.ch) if (k.startsWith(id + '#evo')) delete SPRITES.ch[k];
    Audio.play('evolve'); UI.coins();
    const st = D.stages[lv];
    msgBox('✨ EVOLUIU!', `<img src="${charPortrait(id)}" style="width:170px" alt=""><p><b>${esc(st.name)}</b> ${'★'.repeat(lv + 1)}</p><p>Novo poder — <b>${esc(st.power)}:</b> ${esc(st.desc)}</p>`, [['Demais!', 'grn']]);
    UI.renderChars();
  };
  const oBox = Evo.box;
  Evo.box = function (id) {
    const D = EVOS[id]; if (!useCoins(D)) return oBox.call(this, id);
    const lv = evoLvl(id), own = save.chars[id], cost = evcCost(id);
    const rows = D.stages.map((s, i) => {
      const done = lv > i, next = lv === i;
      const btn = done ? '<b style="font-size:22px;flex:none" title="Liberada">✅</b>'
        : next && own ? `<button class="btn sm grn" data-evo="${id}" ${save.coins < cost[i] ? 'disabled' : ''}>Evoluir · ${fmtN(cost[i])}</button>`
          : `<span class="muted" style="flex:none">🔒 ${fmtN(cost[i])}</span>`;
      return `<div class="evor ${done ? 'done' : ''}"><img class="evoth" src="${evoThumb(id, i + 1)}" alt=""><div><b>${'★'.repeat(i + 1)} ${esc(s.name)}</b><br><small><b>${esc(s.power)}:</b> ${esc(s.desc)}</small></div>${btn}</div>`;
    }).join('');
    return `<div class="box evobox" style="border-color:${D.col}"><b>✨ Evoluções (${lv}/3)</b> <small class="muted">os poderes se somam · elemento ${esc((TK_EL[D.el] || {}).adj || '')}</small>${rows}</div>`;
  };
})();

// ---------- miniaturas das 3 formas (para ver antes de comprar) ----------
const EVO_THUMB = {};
function evoThumb(id, lv) {
  const k = id + '#' + lv; if (EVO_THUMB[k]) return EVO_THUMB[k];
  const sp = makeEvoSprite(id, lv), src = sp.c, S = Math.round(src.width * 0.7), c = mkCanvas(96, 96);
  c.getContext('2d').drawImage(src, (src.width - S) / 2, (src.height - S) / 2 - src.height * 0.03, S, S, 0, 0, 96, 96);
  return (EVO_THUMB[k] = c.toDataURL());
}

// ---------- visual novo das evoluções ----------
function evoElColor(id) { const E = EVOS[id]; return (E && E.col) || '#ffd21f'; }
makeEvoSprite = function (id, lv) {
  const E = EVOS[id], base = CH_BY_ID[id], col = evoElColor(id), el = E.el;
  const sp = makeBananaSprite(base, 64);
  const src = sp.c, W = src.width, c = mkCanvas(W, W), x = c.getContext('2d'), s = sp.s, H = 64 * s;
  const lw = H * 0.035, dark = '#1a1024';
  x.translate(W / 2, W / 2);
  // 1) aura que cresce a cada forma
  const R = H * (0.48 + lv * 0.1), g = x.createRadialGradient(0, -H * 0.05, H * 0.1, 0, -H * 0.05, R);
  g.addColorStop(0, rgba(col, 0.25 + lv * 0.12)); g.addColorStop(0.6, rgba(col, 0.12 + lv * 0.05)); g.addColorStop(1, rgba(col, 0));
  x.fillStyle = g; circ(x, 0, -H * 0.05, R); x.fill();
  // 2) raios de luz atrás (forma 2 e 3)
  if (lv >= 2) {
    x.save(); x.globalAlpha = 0.28 + lv * 0.06; const n = lv === 3 ? 14 : 10;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r1 = H * 0.2, r2 = H * (0.62 + (i % 2) * 0.1), wd = 0.09;
      x.beginPath(); x.moveTo(Math.cos(a - wd) * r1, -H * 0.05 + Math.sin(a - wd) * r1); x.lineTo(Math.cos(a) * r2, -H * 0.05 + Math.sin(a) * r2); x.lineTo(Math.cos(a + wd) * r1, -H * 0.05 + Math.sin(a + wd) * r1); x.closePath();
      x.fillStyle = i % 2 ? '#ffffff' : col; x.fill(); }
    x.restore();
  }
  // 3) asas de energia (pequenas na forma 2, grandes na forma 3)
  if (lv >= 2) for (const sd of [-1, 1]) {
    x.save(); x.scale(sd, 1); x.translate(H * 0.2, -H * 0.12);
    const big = lv >= 3, angs = big ? [-1.05, -0.62, -0.2, 0.22] : [-0.8, -0.35, 0.1], L0 = big ? 0.6 : 0.42;
    angs.forEach((ang, f) => {
      const L = H * (L0 - Math.abs(f - (angs.length - 1) / 2) * 0.05), wd = H * (big ? 0.12 : 0.095);
      x.save(); x.rotate(ang);
      x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.45, -wd, L, 0); x.quadraticCurveTo(L * 0.45, wd, 0, 0); x.closePath();
      const wg = x.createLinearGradient(0, 0, L, 0); wg.addColorStop(0, '#ffffff'); wg.addColorStop(0.35, '#ffffff'); wg.addColorStop(1, col);
      x.fillStyle = wg; x.fill(); x.lineWidth = lw * 0.8; x.strokeStyle = dark; x.lineJoin = 'round'; x.stroke();
      x.beginPath(); x.moveTo(L * 0.15, 0); x.lineTo(L * 0.8, 0); x.lineWidth = lw * 0.35; x.strokeStyle = rgba(col, 0.9); x.stroke();
      x.restore();
    });
    x.restore();
  }
  // 4) contorno brilhante da cor do elemento
  const tint = mkCanvas(W, W), tx = tint.getContext('2d');
  tx.drawImage(src, 0, 0);
  { const id = tx.getImageData(0, 0, W, W), d = id.data, cr = parseInt(col.slice(1, 3), 16), cg = parseInt(col.slice(3, 5), 16), cb = parseInt(col.slice(5, 7), 16);
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 200) { d[i] = cr; d[i + 1] = cg; d[i + 2] = cb; d[i + 3] = 255; } else d[i + 3] = 0; }
    tx.putImageData(id, 0, 0); }
  const gr = H * (0.02 + lv * 0.01);
  x.save();
  x.globalAlpha = 0.3; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.drawImage(tint, -W / 2 + Math.cos(a) * gr * 2, -W / 2 + Math.sin(a) * gr * 2); }
  x.globalAlpha = 1; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.drawImage(tint, -W / 2 + Math.cos(a) * gr, -W / 2 + Math.sin(a) * gr); }
  x.restore();
  // 5) a banana
  x.drawImage(src, -W / 2, -W / 2);
  // brilho por cima do corpo
  x.save(); x.globalCompositeOperation = 'source-atop';
  const sh = x.createLinearGradient(-H * 0.3, -H * 0.5, H * 0.3, H * 0.4);
  sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.45, `rgba(255,255,255,${0.08 + lv * 0.05})`); sh.addColorStop(0.55, 'rgba(255,255,255,0)');
  x.fillStyle = sh; x.fillRect(-W / 2, -W / 2, W, W); x.restore();
  // 6) auréola (forma 3) / coroinha de energia (forma 2)
  if (lv >= 3) {
    x.save(); x.translate(0, -H * 0.58);
    x.lineWidth = H * 0.05; x.strokeStyle = dark; x.beginPath(); x.ellipse(0, 0, H * 0.2, H * 0.055, 0, 0, Math.PI * 2); x.stroke();
    x.lineWidth = H * 0.03; x.strokeStyle = col; x.stroke();
    x.lineWidth = H * 0.01; x.strokeStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -H * 0.006, H * 0.18, H * 0.042, 0, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    x.restore();
  }
  // 7) partículas do elemento em volta
  const n = 2 + lv * 2;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i + 0.5) / n * Math.PI * 2, rx = H * (0.4 + (i % 2) * 0.07), ry = H * (0.45 + (i % 2) * 0.05);
    const px = Math.cos(a) * rx, py = -H * 0.03 + Math.sin(a) * ry, r = H * (i % 3 ? 0.035 : 0.05);
    drawElParticle(x, el, px, py, r, i % 2 ? '#ffffff' : col, dark, lw * 0.45);
  }
  // 8) selo de estrelas embaixo
  const bw = H * (0.1 + lv * 0.1);
  rrect(x, -bw / 2, H * 0.56, bw, H * 0.13, H * 0.065); fs(x, dark, 0); x.globalAlpha = 1;
  rrect(x, -bw / 2 + H * 0.012, H * 0.572, bw - H * 0.024, H * 0.106, H * 0.053); fs(x, col, 0);
  for (let i = 0; i < lv; i++) { star(x, (i - (lv - 1) / 2) * H * 0.1, H * 0.625, H * 0.045, H * 0.02, 5); fs(x, '#fff6b0', H * 0.012); }
  return { c, flash: flashOf(c), ox: sp.ox, oy: sp.oy, s };
};
function drawElParticle(x, el, px, py, r, col, dark, lw) {
  x.save(); x.translate(px, py);
  if (el === 'fogo') { x.beginPath(); x.moveTo(0, -r * 1.6); x.quadraticCurveTo(r * 1.1, -r * 0.2, 0, r); x.quadraticCurveTo(-r * 1.1, -r * 0.2, 0, -r * 1.6); x.fillStyle = col === '#ffffff' ? '#ffd23a' : col; x.fill(); x.lineWidth = lw; x.strokeStyle = dark; x.stroke(); }
  else if (el === 'gelo') { x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.rotate(Math.PI / 3); x.lineWidth = lw * 2.4; x.strokeStyle = dark; x.beginPath(); x.moveTo(-r, 0); x.lineTo(r, 0); x.stroke(); x.lineWidth = lw * 1.1; x.strokeStyle = col; x.stroke(); } }
  else if (el === 'raio') { x.beginPath(); x.moveTo(r * 0.3, -r * 1.4); x.lineTo(-r * 0.6, r * 0.1); x.lineTo(0, r * 0.1); x.lineTo(-r * 0.3, r * 1.4); x.lineTo(r * 0.6, -r * 0.2); x.lineTo(0, -r * 0.2); x.closePath(); x.fillStyle = col === '#ffffff' ? '#fff15a' : col; x.fill(); x.lineWidth = lw; x.strokeStyle = dark; x.stroke(); }
  else if (el === 'ouro') { circ(x, 0, 0, r); fs(x, '#ffc21a', lw); x.fillStyle = '#fff3a0'; circ(x, -r * 0.3, -r * 0.3, r * 0.3); x.fill(); }
  else if (el === 'vida' || el === 'natal') { x.beginPath(); x.ellipse(0, 0, r * 0.55, r * 1.1, 0.6, 0, Math.PI * 2); x.fillStyle = col === '#ffffff' ? '#b8ff8a' : col; x.fill(); x.lineWidth = lw; x.strokeStyle = dark; x.stroke(); }
  else if (el === 'agua') { x.beginPath(); x.moveTo(0, -r * 1.3); x.quadraticCurveTo(r, 0, 0, r); x.quadraticCurveTo(-r, 0, 0, -r * 1.3); x.fillStyle = col === '#ffffff' ? '#bfe8ff' : col; x.fill(); x.lineWidth = lw; x.strokeStyle = dark; x.stroke(); }
  else { star(x, 0, 0, r, r * 0.38, 4); fs(x, col, lw); }
  x.restore();
}
// limpa sprites antigos de evolução (desenhados com o visual velho)
for (const k in SPRITES.ch) if (k.includes('#evo')) delete SPRITES.ch[k];
for (const k in PORTRAIT) delete PORTRAIT[k];

// ---------- brilho animado em volta da banana evoluída na partida ----------
(function () {
  const oDraw = drawPlayer;
  drawPlayer = function () {
    const ev = G && G.evo;
    if (ev && ev.lv >= 2 && typeof RT !== 'undefined') {
      const p = G.p, col = evoElColor(ev.id), n = ev.lv === 3 ? 6 : 4;
      ctx.save();
      for (let i = 0; i < n; i++) {
        const a = RT * 1.6 + i / n * Math.PI * 2, rr = 34 + Math.sin(RT * 3 + i) * 4;
        const px = p.x + Math.cos(a) * rr, py = p.y - 28 + Math.sin(a) * rr * 0.55;
        ctx.globalAlpha = 0.55 + Math.sin(RT * 5 + i) * 0.3;
        star(ctx, px, py, 5, 2, 4); ctx.fillStyle = i % 2 ? '#ffffff' : col; ctx.fill();
      }
      ctx.restore();
    }
    return oDraw.apply(this, arguments);
  };
  // selo de evolução na carta da banana
  const oRC = UI.renderChars;
  UI.renderChars = function () {
    const r = oRC.apply(this, arguments);
    const grid = document.getElementById('chargrid') || document;
    grid.querySelectorAll('[data-ch]').forEach(el => {
      const lv = evoLvl(el.dataset.ch); if (!lv || el.querySelector('.evotag')) return;
      el.insertAdjacentHTML('beforeend', `<span class="evotag" style="background:${evoElColor(el.dataset.ch)}">${'★'.repeat(lv)}</span>`);
    });
    return r;
  };
})();
