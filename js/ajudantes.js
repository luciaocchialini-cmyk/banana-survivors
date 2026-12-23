// BANANA SURVIVORS — BANANAS AJUDANTES + BALANCEAMENTO DAS ESCOLHAS
// Os 200 lançamentos de banana não são lançadores: quando você pega, vira uma banana
// que anda com você segurando uma sniper e atira o ataque dela. Só 3 níveis.
// Eles aparecem no máximo 3 vezes por partida como novidade, e as escolhas variam mais.
'use strict';
const AJ_MAX_OFFERS = 3;
for (const w of WEAPONS) if (w.l2) w.maxLv = 3;
(function () {
  // ---------- níveis das ajudantes (3 evoluções) ----------
  const LV = [{ d: 1, cd: 1, a: 0, ar: 1 }, { d: 1.6, cd: 0.88, a: 0, ar: 1.1 }, { d: 2.4, cd: 0.75, a: 1, ar: 1.2 }];
  const oWs = wstats;
  wstats = function (w, def = w.def) {
    if (!def || !def.l2) return oWs(w, def);
    const L = w.lvl; w.lvl = 1; const s = oWs(w, def); w.lvl = L;
    const k = LV[Math.max(0, Math.min(2, L - 1))];
    s.dmg *= k.d; s.cd *= k.cd; s.amount += k.a; s.area *= k.ar;
    return s;
  };
  const oDesc = lvlDesc;
  lvlDesc = function (w) {
    if (!w.def.l2) return oDesc.apply(this, arguments);
    return w.lvl <= 1 ? 'Nível 2 de 3: +60% de dano e atira mais rápido' : 'Nível 3 de 3 (máximo): dano dobrado, mais área e +1 tiro';
  };
  const oInfo = choiceInfo;
  choiceInfo = function (c) {
    const r = oInfo(c);
    if (r && c.kind === 'wnew' && c.d.l2) { r.tag = 'NOVA AJUDANTE · ' + (W_RARITY[c.d.rarity] || W_RARITY.comum).name.toUpperCase(); r.desc = 'Uma banana com sniper anda com você e ataca: ' + c.d.desc; }
    if (r && c.kind === 'wlvl' && c.wp.def.l2) r.tag = 'AJUDANTE · NÍVEL ' + (c.wp.lvl + 1) + '/3';
    return r;
  };

  // ---------- balanceamento das escolhas ----------
  const oWeight = wnewWeight;
  wnewWeight = function (d) {
    let w = oWeight(d);
    if (d.l2) {
      if ((G.ajOffers || 0) >= AJ_MAX_OFFERS) return 0;
      const own = G.ajOwned || (G.ajOwned = WEAPONS.filter(x => x.l2 && save.weapons[x.id]).length);
      w *= Math.min(1.5, 14 / Math.max(1, own)); // muitas compradas não tomam conta das escolhas
    }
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
    let out = oBuild.apply(this, arguments);
    // nada de dois lançamentos novos do mesmo tipo na mesma escolha
    const types = new Set();
    out = out.filter(o => { if (o.kind !== 'wnew') return true; const t = o.d.l2 ? 'l2' : o.d.type; if (types.has(t)) return false; types.add(t); return true; });
    while (out.length < n) out.push(out.some(o => o.kind === 'heal') ? { kind: 'gold' } : { kind: 'heal' });
    if (n > 1) {
      for (const o of out) if (o.kind === 'wnew') {
        if (o.d.l2) G.ajOffers = (G.ajOffers || 0) + 1;
        const r = save.recentOff || (save.recentOff = []); r.push(o.d.id); if (r.length > 30) r.splice(0, r.length - 30);
      }
    }
    return out;
  };

  // ---------- as bananas ajudantes no mapa ----------
  const cid = w => 'p2_' + w.def.id.slice(3);
  function sync() {
    G.aj = G.aj || {};
    const list = G.weapons.filter(w => w.def.l2);
    list.forEach((w, i) => {
      let c = G.aj[w.uid];
      if (!c) { const p = G.p; c = G.aj[w.uid] = { x: p.x + 40, y: p.y + 10, a: 0, flash: 0, anim: Math.random() * 6, proxy: Object.create(G.p), base: G.p }; }
      if (c.base !== G.p) { c.proxy = Object.create(G.p); c.base = G.p; }
      c.slot = i; c.n = list.length;
    });
    for (const k in G.aj) if (!list.find(w => String(w.uid) === k)) delete G.aj[k];
    return list;
  }
  const oUpdate = update;
  update = function (dt) {
    const r = oUpdate.apply(this, arguments);
    if (typeof STATE !== 'undefined' && STATE === 'play' && G && G.p && G.weapons) {
      const p = G.p, list = sync();
      for (const w of list) {
        const c = G.aj[w.uid], ang = Math.PI * 0.75 + (c.slot - (c.n - 1) / 2) * 0.9 + (p.facing < 0 ? Math.PI * 0.5 : 0);
        const tx = p.x + Math.cos(ang) * 78, ty = p.y + Math.sin(ang) * 42 + 6;
        const dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy);
        if (d > 600) { c.x = tx; c.y = ty; }
        const k = Math.min(1, dt * 6); c.x += dx * k; c.y += dy * k; c.moving = d > 6; if (c.moving) c.anim += dt * 12;
        const t = nearestEnemy(c.x, c.y, 650); if (t) c.a = Math.atan2(t.y - (c.y - 18), t.x - c.x);
        c.flash = Math.max(0, c.flash - dt);
      }
    }
    return r;
  };
  const oFire = fireWeapon;
  fireWeapon = function (w) {
    if (!w.def.l2 || !G.aj || !G.aj[w.uid]) return oFire.apply(this, arguments);
    const c = G.aj[w.uid], real = G.p;
    c.proxy.x = c.x + Math.cos(c.a) * 26; c.proxy.y = c.y - 18 + Math.sin(c.a) * 26;
    G.p = c.proxy;
    try { return oFire.apply(this, arguments); } finally { G.p = real; c.flash = 0.14; }
  };
  function drawAj(c, w) {
    const id = cid(w); if (!CH_BY_ID[id]) return;
    const bob = c.moving ? Math.abs(Math.sin(c.anim)) * 3 : Math.sin(RT * 3 + c.slot) * 1;
    const face = Math.cos(c.a) < 0;
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ell(ctx, c.x, c.y + 3, 12, 5); ctx.fill();
    const f1 = c.moving ? Math.sin(c.anim) * 4 : 0;
    for (const [ox, ph] of [[-5, f1], [5, -f1]]) { ell(ctx, c.x + ox + ph * 0.5, c.y + 1 - Math.max(0, ph) * 0.3, 4, 3); fs(ctx, '#f4f4f8', 2); }
    drawSpr(charSprite(id), c.x, c.y - 22 - bob, 0.7, face, c.moving ? Math.sin(c.anim) * 0.06 : 0, 1);
    // sniper
    ctx.save(); ctx.translate(c.x + (face ? -4 : 4), c.y - 16 - bob); ctx.rotate(c.a);
    ctx.lineCap = 'round';
    rrect(ctx, -6, -3, 38, 6, 2); fs(ctx, '#2a2a3a', 2);
    rrect(ctx, 30, -2, 14, 4, 1); fs(ctx, '#1a1024', 1.5);
    rrect(ctx, 6, -9, 14, 5, 2); fs(ctx, '#5a6a8a', 1.5);
    circ(ctx, 20, -6.5, 2); fs(ctx, '#7ae8ff', 0);
    rrect(ctx, -10, -2, 8, 9, 2); fs(ctx, '#6a4a2a', 1.5);
    if (c.flash > 0) { ctx.globalAlpha = c.flash / 0.14; star(ctx, 48, 0, 9, 4, 6); fs(ctx, '#ffe14a', 0); circ(ctx, 48, 0, 4); fs(ctx, '#ffffff', 0); }
    ctx.restore();
    // nível
    if (w.lvl > 1) { ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#1a1024'; const s = '★'.repeat(w.lvl - 1); ctx.strokeText(s, c.x, c.y - 48 - bob); ctx.fillStyle = '#ffd21f'; ctx.fillText(s, c.x, c.y - 48 - bob); }
  }
  const oDraw = drawPlayer;
  drawPlayer = function () {
    const list = G.aj ? G.weapons.filter(w => w.def.l2 && G.aj[w.uid]) : [];
    for (const w of list) if (G.aj[w.uid].y <= G.p.y) drawAj(G.aj[w.uid], w);
    oDraw.apply(this, arguments);
    for (const w of list) if (G.aj[w.uid].y > G.p.y) drawAj(G.aj[w.uid], w);
  };
})();
