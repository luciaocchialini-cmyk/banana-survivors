// BANANA SURVIVORS — BANANAS COMPANHEIRAS + BALANCEAMENTO DAS ESCOLHAS
// As 200 bananas dos lançamentos NÃO são lançamentos na partida: são só companheiras.
// A cada 3 minutos de partida há 30% de chance de ganhar uma companheira (máximo 3).
// Ela anda com você e atira com uma sniper (tiro de bala, não banana), com o efeito dela.
'use strict';
const COMP_MAX = 3, COMP_EVERY = 180, COMP_CHANCE = 0.3;
(function () {
  // ---------- balanceamento das escolhas (bananas nunca aparecem como lançamento) ----------
  const oWeight = wnewWeight;
  wnewWeight = function (d) {
    if (d.l2) return 0;
    let w = oWeight(d);
    if (!(G.offerSeen || {})[d.id]) w *= 1.5;               // ainda não apareceu nesta partida → mais chance
    if ((save.recentOff || []).includes(d.id)) w *= 0.6;   // apareceu muito nas últimas partidas → espera a vez
    return w;
  };
  const oPick = pickW;
  pickW = function (arr) {
    for (let i = arr.length - 1; i >= 0; i--) if (!(arr[i].w > 0)) arr.splice(i, 1);
    if (!arr.length) return { kind: 'gold' };
    return oPick(arr);
  };
  const oBuild = buildChoices;
  buildChoices = function (n) {
    let out = oBuild.apply(this, arguments).filter(o => !(o.kind === 'wnew' && o.d.l2) && !(o.kind === 'wlvl' && o.wp.def.l2));
    const types = new Set();
    out = out.filter(o => { if (o.kind !== 'wnew') return true; if (types.has(o.d.type)) return false; types.add(o.d.type); return true; });
    while (out.length < n) out.push(out.some(o => o.kind === 'heal') ? { kind: 'gold' } : { kind: 'heal' });
    if (n > 1) for (const o of out) if (o.kind === 'wnew') { const r = save.recentOff || (save.recentOff = []); r.push(o.d.id); if (r.length > 30) r.splice(0, r.length - 30); }
    return out;
  };
  // nenhuma banana-lançamento entra como arma (nem por outro caminho)
  const oAdd = addWeapon;
  addWeapon = function (id) {
    const d = W_BY_ID[id];
    if (d && d.l2) { compAdd(d); return null; }
    return oAdd.apply(this, arguments);
  };

  // ---------- níveis das companheiras (3) ----------
  const LV = [{ d: 1, cd: 1 }, { d: 1.7, cd: 0.85 }, { d: 2.6, cd: 0.7 }];
  function compStats(c) {
    const s = wstats({ def: c.def, lvl: 1, id: c.def.id }), k = LV[c.lvl - 1];
    return { dmg: s.dmg * Math.max(1, s.amount) * 1.5 * k.d, cd: Math.max(0.5, Math.min(2.2, c.def.cd * 1.1)) * k.cd * G.S.cd };
  }
  function pool() {
    const have = new Set(G.comp.map(c => c.def.id)), all = WEAPONS.filter(w => w.l2 && !have.has(w.id)), own = all.filter(w => save.weapons[w.id]);
    return own.length ? own : all;
  }
  window.compAdd = function (def) {
    if (!G) return;
    G.comp = G.comp || [];
    const ex = G.comp.find(c => c.def.id === def.id);
    if (ex) { if (ex.lvl < 3) ex.lvl++; return ex; }
    if (G.comp.length >= COMP_MAX) return null;
    const p = G.p, c = { def, lvl: 1, x: p.x + 40, y: p.y + 10, a: 0, t: 1, flash: 0, anim: Math.random() * 6, tr: null };
    G.comp.push(c); return c;
  };
  function compRoll() {
    if (Math.random() >= COMP_CHANCE) { addText(G.p.x, G.p.y - 70, 'Nenhuma companheira desta vez...', '#cfc8ff', 1); return; }
    if (G.comp.length < COMP_MAX) {
      const list = pool(); if (!list.length) return;
      const d = list[Math.random() * list.length | 0], c = compAdd(d);
      const nm = (CH_BY_ID['p2_' + d.id.slice(3)] || d).name;
      UI.banner('NOVA COMPANHEIRA!', nm + ' entrou no seu time (' + G.comp.length + '/' + COMP_MAX + ')', d.color || '#ffd21f');
    } else {
      const low = G.comp.filter(c => c.lvl < 3); if (!low.length) return;
      const c = low[Math.random() * low.length | 0]; c.lvl++;
      UI.banner('COMPANHEIRA EVOLUIU!', (CH_BY_ID['p2_' + c.def.id.slice(3)] || c.def).name + ' · nível ' + c.lvl + '/3', c.def.color || '#ffd21f');
    }
    Audio.play('evolve');
  }
  // ---------- as companheiras no mapa ----------
  const oStart = startRun;
  startRun = function () { const r = oStart.apply(this, arguments); if (G) { G.comp = []; G.compT = COMP_EVERY; } return r; };
  const oUpdate = update;
  update = function (dt) {
    const r = oUpdate.apply(this, arguments);
    if (typeof STATE === 'undefined' || STATE !== 'play' || !G || !G.p) return r;
    G.comp = G.comp || []; if (G.compT == null) G.compT = COMP_EVERY;
    G.compT -= dt; if (G.compT <= 0) { G.compT += COMP_EVERY; compRoll(); }
    const p = G.p, n = G.comp.length;
    G.comp.forEach((c, i) => {
      const ang = Math.PI * 0.75 + (i - (n - 1) / 2) * 0.9 + (p.facing < 0 ? Math.PI * 0.5 : 0);
      const tx = p.x + Math.cos(ang) * 78, ty = p.y + Math.sin(ang) * 42 + 6, dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy);
      if (d > 600) { c.x = tx; c.y = ty; }
      const k = Math.min(1, dt * 6); c.x += dx * k; c.y += dy * k; c.moving = d > 6; if (c.moving) c.anim += dt * 12;
      c.flash = Math.max(0, c.flash - dt); if (c.tr) { c.tr.t -= dt; if (c.tr.t <= 0) c.tr = null; }
      const t = nearestEnemy(c.x, c.y, 650); if (t) c.a = Math.atan2(t.y - (c.y - 18), t.x - c.x);
      c.t -= dt;
      if (t && c.t <= 0) {
        const st = compStats(c); c.t = st.cd;
        const mx = c.x + Math.cos(c.a) * 30, my = c.y - 18 + Math.sin(c.a) * 30;
        // tiro de sniper: atravessa até 2 monstros na linha
        const ux = Math.cos(c.a), uy = Math.sin(c.a), hits = [];
        for (const e of G.enemies) { if (e.dead) continue; const ex = e.x - mx, ey = e.y - my, along = ex * ux + ey * uy; if (along < 0 || along > 700) continue; if (Math.abs(ex * uy - ey * ux) < e.r + 8) hits.push([along, e]); }
        hits.sort((a, b) => a[0] - b[0]);
        const hit = hits.slice(0, 2), end = hit.length ? hit[hit.length - 1][0] : Math.hypot(t.x - mx, t.y - my);
        hit.forEach(([, e], j) => damageEnemy(e, st.dmg * (j ? 0.6 : 1), { col: c.def.color, fx: c.def.fx || {}, knock: 40, silent: j > 0 }));
        c.tr = { x1: mx, y1: my, x2: mx + ux * end, y2: my + uy * end, t: 0.12 };
        c.flash = 0.12;
      }
    });
    return r;
  };
  function drawComp(c) {
    const id = 'p2_' + c.def.id.slice(3); if (!CH_BY_ID[id]) return;
    const bob = c.moving ? Math.abs(Math.sin(c.anim)) * 3 : Math.sin(RT * 3 + c.anim) * 1, face = Math.cos(c.a) < 0;
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ell(ctx, c.x, c.y + 3, 12, 5); ctx.fill();
    const f1 = c.moving ? Math.sin(c.anim) * 4 : 0;
    for (const [ox, ph] of [[-5, f1], [5, -f1]]) { ell(ctx, c.x + ox + ph * 0.5, c.y + 1 - Math.max(0, ph) * 0.3, 4, 3); fs(ctx, '#f4f4f8', 2); }
    drawSpr(charSprite(id), c.x, c.y - 22 - bob, 0.7, face, c.moving ? Math.sin(c.anim) * 0.06 : 0, 1);
    ctx.save(); ctx.translate(c.x + (face ? -4 : 4), c.y - 16 - bob); ctx.rotate(c.a);
    rrect(ctx, -6, -3, 38, 6, 2); fs(ctx, '#2a2a3a', 2);
    rrect(ctx, 30, -2, 14, 4, 1); fs(ctx, '#1a1024', 1.5);
    rrect(ctx, 6, -9, 14, 5, 2); fs(ctx, '#5a6a8a', 1.5);
    circ(ctx, 20, -6.5, 2); fs(ctx, '#7ae8ff', 0);
    rrect(ctx, -10, -2, 8, 9, 2); fs(ctx, '#6a4a2a', 1.5);
    if (c.flash > 0) { ctx.globalAlpha = c.flash / 0.12; star(ctx, 48, 0, 9, 4, 6); fs(ctx, '#ffe14a', 0); circ(ctx, 48, 0, 4); fs(ctx, '#ffffff', 0); }
    ctx.restore();
    if (c.lvl > 1) { ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#1a1024'; const s = '★'.repeat(c.lvl - 1); ctx.strokeText(s, c.x, c.y - 50 - bob); ctx.fillStyle = '#ffd21f'; ctx.fillText(s, c.x, c.y - 50 - bob); }
  }
  function drawTracer(c) {
    const t = c.tr; if (!t) return;
    ctx.save(); ctx.globalAlpha = t.t / 0.12; ctx.lineCap = 'round';
    ctx.lineWidth = 6; ctx.strokeStyle = c.def.color || '#ffe14a'; ctx.beginPath(); ctx.moveTo(t.x1, t.y1); ctx.lineTo(t.x2, t.y2); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
  }
  const oDraw = drawPlayer;
  drawPlayer = function () {
    const list = (G && G.comp) || [];
    for (const c of list) if (c.y <= G.p.y) drawComp(c);
    oDraw.apply(this, arguments);
    for (const c of list) if (c.y > G.p.y) drawComp(c);
    for (const c of list) drawTracer(c);
  };
})();
// aviso na tela de Lançamentos: as bananas são companheiras
(function () {
  const oR = UI.renderWeapons;
  UI.renderWeapons = function () {
    const r = oR.apply(this, arguments);
    if (L2_GRP[this.wFilter]) {
      const tabs = document.querySelector('#wgrid .wtabs');
      if (tabs && !document.querySelector('.compnote')) tabs.insertAdjacentHTML('afterend', '<div class="compnote" style="grid-column:1/-1;background:rgba(0,0,0,.25);border-radius:12px;padding:8px 10px;font-size:13px">🤝 Estas bananas são <b>companheiras</b>, não lançamentos: a cada 3 minutos de partida você tem 30% de chance de ganhar uma (no máximo 3). Ela anda com você e atira com uma sniper. Comprar aqui faz ela aparecer mais nas partidas.</div>');
    }
    return r;
  };
})();
