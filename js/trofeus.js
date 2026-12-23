// BANANA SURVIVORS — 🏆 TROFÉUS DA ARENA 3x3 (no estilo dos jogos de arena)
// Cada banana tem os próprios troféus. O total é a soma de todas. Só se ganha jogando os modos da Arena 3x3.
// Vitória dá mais troféus quando a banana tem poucos; derrota tira um pouco quando ela já tem bastante.
// O 🏆 Caminho de Troféus dá prêmios (moedas e as 15 bananas galácticas) ao chegar em cada marca.
// O total aparece no canto da tela inicial. Os troféus de bronze foram trocados por troféus.
'use strict';
function arBt(id) { const sv = Arena.sv(); return (sv.bt && sv.bt[id]) || 0; }
function arTroDelta(res, me, mode) {
  const bt = arBt(me.id);
  if (res === 'win') return (bt < 100 ? 10 : bt < 300 ? 8 : bt < 600 ? 7 : 6) + (me.kills >= 4 ? 2 : me.kills >= 2 ? 1 : 0);
  if (res === 'draw') return bt < 300 ? 1 : 0;
  return -Math.min(bt, bt < 50 ? 0 : bt < 150 ? 2 : bt < 400 ? 4 : bt < 800 ? 6 : 8);
}
function arTroApply(id, mode, dT) {
  const sv = Arena.sv(); sv.bt = sv.bt || {}; sv.mt = sv.mt || {};
  sv.bt[id] = Math.max(0, (sv.bt[id] || 0) + dT);
  if (dT > 0) sv.mt[mode] = (sv.mt[mode] || 0) + dT;
  arTroSum(); writeSave(); trPill();
}
function arTroSum() {
  const sv = Arena.sv(); let t = sv.base || 0; for (const k in sv.bt || {}) t += sv.bt[k];
  sv.troph = t; sv.best = Math.max(sv.best || 0, t); return t;
}
// ---------- Caminho de Troféus ----------
const TR_ROAD = (function () {
  const gx = GX_LIST.map(r => r[0]);
  const gxAt = [20, 50, 90, 140, 200, 270, 350, 440, 540, 650, 770, 900, 1050, 1200, 1400];
  const out = [];
  gxAt.forEach((t, i) => out.push({ t, gx: gx[i] }));
  [10, 35, 70, 115, 170, 235, 310, 395, 490, 595, 710, 835, 975, 1125, 1300, 1600, 2000, 2500].forEach((t, i) => out.push({ t, c: 200 + i * 150 }));
  return out.sort((a, b) => a.t - b.t);
})();
function trGxAt(id) { const r = TR_ROAD.find(x => x.gx === id); return r ? r.t : 0; }
function arRoadReady() { const sv = Arena.sv(), got = sv.road || {}; return TR_ROAD.some(r => !got[r.t] && sv.best >= r.t); }
const TrRoad = {
  claim(t) {
    const sv = Arena.sv(), r = TR_ROAD.find(x => x.t === t); sv.road = sv.road || {};
    if (!r || sv.road[t] || sv.best < t) return;
    sv.road[t] = 1;
    let msg;
    if (r.gx && !save.chars[r.gx]) { unlockChar(CH_BY_ID[r.gx]); msg = `<img src="${charPortrait(r.gx)}" style="width:140px" alt=""><p>A <b>${esc(CH_BY_ID[r.gx].name)}</b> agora é sua!</p>`; }
    else { const c = r.gx ? 1000 : r.c; save.coins += c; msg = `<p style="font-size:22px">🪙 <b>+${fmtN(c)}</b> moedas${r.gx ? ' (você já tinha essa galáctica)' : ''}</p>`; }
    writeSave(); UI.coins(); Audio.play('evolve');
    msgBox('🏆 PRÊMIO DO CAMINHO!', msg, [['Demais!', 'grn']]);
    if (UI.screen === 'arena' && STATE !== 'arena') Arena.renderMenu();
  },
  html() {
    const sv = Arena.sv(), got = sv.road || {}, best = sv.best || 0;
    const next = TR_ROAD.find(r => r.t > best), prev = [...TR_ROAD].reverse().find(r => r.t <= best);
    const p0 = prev ? prev.t : 0, pct = next ? Math.round((best - p0) / (next.t - p0) * 100) : 100;
    const items = TR_ROAD.map(r => {
      const ok = best >= r.t, taken = got[r.t];
      const what = r.gx ? `<img src="${charPortrait(r.gx)}" alt=""><small>${esc(CH_BY_ID[r.gx].name.replace(/^Banana /, ''))}</small>` : `<span class="trcoin">🪙</span><small>${fmtN(r.c)} moedas</small>`;
      const btn = taken ? '<span class="trok">✅</span>' : ok ? `<button class="btn sm grn" data-trclaim="${r.t}">Pegar</button>` : '<span class="trlock">🔒</span>';
      return `<div class="tri ${ok ? 'ok' : ''} ${r.gx ? 'gx' : ''} ${taken ? 'got' : ''}"><b class="trt">🏆 ${fmtN(r.t)}</b>${what}${btn}</div>`;
    }).join('');
    return `<div class="panel trroad"><div class="gxhead"><h3>🏆 Caminho de Troféus</h3><small class="muted">recorde: ${fmtN(best)} 🏆</small></div>
      <p>Ganhe troféus nos modos da Arena 3x3 e pegue os prêmios: moedas e as <b>15 bananas galácticas</b>. Os prêmios usam o seu recorde, então perder troféus não tira o que você já liberou.</p>
      ${next ? `<div class="trbar"><i style="width:${pct}%"></i><span>${fmtN(best)} / ${fmtN(next.t)} até o próximo prêmio</span></div>` : '<p><b>Você completou o caminho! 👑</b></p>'}
      <div class="trlist">${items}</div></div>`;
  },
};
// ---------- tela da Arena ----------
(function () {
  const sv0 = Arena.sv();
  // migração: troféus antigos viram "base"; bronze que sobrou vira moedas
  if (!sv0.bt) { sv0.bt = {}; sv0.base = sv0.troph || 0; }
  if (sv0.bronze) { const c = sv0.bronze * 20; save.coins += c; sv0.bronzeConv = (sv0.bronzeConv || 0) + sv0.bronze; sv0.bronze = 0; setTimeout(() => UI.toast && UI.toast('Bronze virou moedas', `Seus troféus de bronze viraram ${fmtN(c)} moedas. Agora a Arena usa 🏆 troféus!`), 2500); }
  arTroSum(); writeSave();
  const oMenu = Arena.renderMenu;
  Arena.renderMenu = function () {
    arTroSum();
    const r = oMenu.apply(this, arguments), sv = this.sv(), m = $('armenu');
    // troféus por modo
    m.querySelectorAll('.armode').forEach(b => { const id = b.dataset.armode; b.insertAdjacentHTML('beforeend', `<em class="trmode">🏆 ${fmtN((sv.mt || {})[id] || 0)} ganhos</em>`); });
    // troféus de cada banana na lista
    m.querySelectorAll('.arc[data-arch]').forEach(b => b.insertAdjacentHTML('beforeend', `<span class="trbt">🏆${fmtN(arBt(b.dataset.arch))}</span>`));
    const kit = m.querySelector('.arkit h3'); if (kit) kit.insertAdjacentHTML('beforeend', ` <small class="trbig">🏆 ${fmtN(arBt(this.pick))}</small>`);
    const st = m.querySelector('.arst'); if (st) st.insertAdjacentHTML('afterend', `<div class="arst">Vitória: <b>+${arTroDelta('win', { id: this.pick, kills: 0 })}</b> 🏆 (mais se derrubar rivais) · Derrota: <b>${arTroDelta('lose', { id: this.pick, kills: 0 })}</b></div>`);
    m.insertAdjacentHTML('beforeend', TrRoad.html());
    return r;
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-trclaim]'); if (b) { e.stopPropagation(); TrRoad.claim(+b.dataset.trclaim); } }, true);
})();
// ---------- troféus no menu inicial ----------
function trPill() {
  const v = document.getElementById('trov'); if (!v) return;
  const sv = Arena.sv(), rk = arRank(sv.troph || 0);
  v.textContent = fmtN(sv.troph || 0); document.getElementById('trrk').textContent = rk[2];
  v.parentNode.classList.toggle('ready', arRoadReady());
}
(function () {
  const corner = $('corner');
  if (corner) corner.insertAdjacentHTML('afterbegin', '<button class="coins tropill" id="tropill" title="Seus troféus da Arena 3x3"><b id="trrk">🥉</b><span id="trov">0</span><em>🏆</em></button>');
  const b = document.getElementById('tropill'); if (b) b.addEventListener('click', e => { e.stopPropagation(); if (STATE !== 'play' && STATE !== 'arena') UI.go('arena'); });
  const oCoins = UI.coins; UI.coins = function () { const r = oCoins.apply(this, arguments); trPill(); return r; };
  trPill();
})();
// botão grande de troféus na tela inicial (embaixo de Amigos)
(function () {
  const side = document.querySelector('.dlyside'); if (!side) return;
  side.insertAdjacentHTML('beforeend', '<button class="dlyb trside" id="trside" aria-label="Troféus">🏆<small id="trsidev">0</small><i id="trsideb" style="display:none">!</i></button>');
  document.getElementById('trside').addEventListener('click', e => { e.stopPropagation(); Audio.play('click'); UI.go('arena'); });
  const oP = trPill;
  trPill = function () { oP(); const v = document.getElementById('trsidev'); if (v) v.textContent = fmtN(Arena.sv().troph || 0); const bd = document.getElementById('trsideb'); if (bd) bd.style.display = arRoadReady() ? '' : 'none'; };
  trPill();
})();
