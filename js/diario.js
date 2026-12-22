// ================== DIÁRIO: MISSÕES DO DIA, PRESENTE DIÁRIO E CHAMAR AMIGOS ==================
// As missões são as mesmas para todo mundo no mesmo dia (bom para comparar com a turma!).
'use strict';
const DAY_URL = 'https://luciaocchialini-cmyk.github.io/banana-survivors/';
function dayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dayNum(d = new Date()) { return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); }
const MIS = {
  kills: { g: [200, 400, 700], t: n => `Derrote ${n} monstros nos Mapas`, i: '💀', v: (s, b) => save.kills - b.kills },
  runs: { g: [2, 3, 4], t: n => `Jogue ${n} partidas nos Mapas`, i: '🗺️', v: (s, b) => save.runs - b.runs },
  supremes: { g: [2, 3, 5], t: n => `Use o poder supremo ${n} vezes`, i: '⭐', v: (s, b) => save.supremes - b.supremes },
  coins: { g: [400, 800, 1500], t: n => `Ganhe ${n} moedas`, i: '🪙', v: (s, b) => save.totalCoins - b.coins },
  survive: { g: [5, 8, 12], t: n => `Sobreviva ${n} minutos em uma partida`, i: '⏱️', v: s => Math.floor((s.maxTime || 0) / 60) },
  level: { g: [12, 16, 22], t: n => `Chegue ao nível ${n} em uma partida`, i: '📈', v: s => s.maxLevel || 0 },
  rare: { g: [1, 2, 3], t: n => `Jogue ${n} ${n > 1 ? 'partidas' : 'partida'} com uma banana rara ou melhor`, i: '💎', v: s => s.rare || 0 },
  arenaPlay: { g: [2, 3, 4], t: n => `Jogue ${n} partidas na Arena 3x3`, i: '⚔️', v: (s, b) => Arena.sv().plays - b.arP },
  arenaWin: { g: [1, 2, 3], t: n => `Vença ${n} ${n > 1 ? 'partidas' : 'partida'} na Arena 3x3`, i: '🏆', v: (s, b) => Arena.sv().wins - b.arW },
  goal: { g: [1, 2, 3], t: n => `Faça ${n} ${n > 1 ? 'gols' : 'gol'} no Futebol Banana (Arena)`, i: '⚽', v: s => s.goals || 0 },
  s2: { g: [1, 2, 2], t: n => `Jogue ${n} ${n > 1 ? 'partidas' : 'partida'} da Temporada 2`, i: '🌳', v: s => s.s2 || 0 },
  fest: { g: [1, 2, 3], t: n => `Jogue ${n} ${n > 1 ? 'partidas' : 'partida'} do Festivo de Natal`, i: '🎄', v: (s, b) => Fest.sv().plays - b.fest, only: () => typeof tkEvent === 'function' && tkEvent() },
};
const GIFTS = [
  { c: 200, t: '200 moedas' }, { c: 300, t: '300 moedas' }, { br: 15, t: '15 🥉 bronze' }, { c: 500, t: '500 moedas' },
  { tk: 50, c2: 600, t: '50 💠 tokens' }, { c: 800, t: '800 moedas' }, { big: 1, c: 1500, t: 'BAÚ GRANDE: 1500 moedas + uma banana nova!' },
];
const Daily = {
  // ---------- estado do dia ----------
  st() {
    const k = dayKey(); let s = save.dmis;
    if (!s || s.day !== k) {
      const r = rng(dayNum() * 7919 + 13), types = Object.keys(MIS).filter(t => !MIS[t].only || MIS[t].only()), pick = [];
      while (pick.length < 3) { const t = types[Math.floor(r() * types.length)]; if (!pick.includes(t)) pick.push(t); }
      s = save.dmis = { day: k, m: pick.map((t, i) => ({ t, d: Math.min(2, Math.floor(r() * 3)), ok: false })), bonus: false, shared: false,
        b: { kills: save.kills, runs: save.runs, supremes: save.supremes, coins: save.totalCoins, arP: Arena.sv().plays, arW: Arena.sv().wins, fest: typeof Fest !== 'undefined' ? Fest.sv().plays : 0 } };
      writeSave();
    }
    return s;
  },
  goal(m) { return MIS[m.t].g[m.d]; },
  prog(m) { const s = this.st(); try { return Math.max(0, MIS[m.t].v(s, s.b)); } catch (e) { return 0; } },
  done(m) { return this.prog(m) >= this.goal(m); },
  reward(m) { return 200 + m.d * 100; },
  // ---------- presente ----------
  gift() { return save.gift || (save.gift = { last: '', n: 0 }); },
  giftReady() { return this.gift().last !== dayKey(); },
  // ---------- contador do botão ----------
  pending() { const s = this.st(); let n = s.m.filter(m => !m.ok && this.done(m)).length; if (s.m.every(m => m.ok) && !s.bonus) n++; if (this.giftReady()) n++; return n; },
  badge() { const n = this.pending(), b = $('dlybadge'), g = $('giftbadge'); if (b) { const m = this.st().m.filter(x => !x.ok && this.done(x)).length + (this.st().m.every(x => x.ok) && !this.st().bonus ? 1 : 0); b.textContent = m; b.style.display = m ? '' : 'none'; } if (g) g.style.display = this.giftReady() ? '' : 'none'; },
  give(o) {
    const parts = [];
    if (o.c) { save.coins += o.c; save.totalCoins += o.c; parts.push(`🪙 +${o.c}`); }
    if (o.br) { Arena.sv().bronze = (Arena.sv().bronze || 0) + o.br; parts.push(`🥉 +${o.br}`); }
    if (o.tk) { if (typeof tkEvent === 'function' && tkEvent()) { Tok.add(o.tk); parts.push(`💠 +${o.tk}`); } else if (o.c2) { save.coins += o.c2; save.totalCoins += o.c2; parts.push(`🪙 +${o.c2}`); } }
    writeSave(); UI.coins(); Audio.play('buy'); return parts.join(' · ');
  },
  // ---------- telas ----------
  openMissions() { msgBox('🎯 Missões do Dia', this.listHtml(), [['Fechar', 'pur']]); },
  refresh() { if ($('m-msg').classList.contains('on') && $('msgt').textContent.includes('Missões')) this.openMissions(); if (UI.screen === 'ach' || document.body.dataset.screen === 'ach') UI.renderAch(); },
  listHtml() {
    const s = this.st(), all = s.m.every(m => m.ok);
    const left = (() => { const n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n; return Math.floor(t / 36e5) + 'h ' + Math.floor(t / 6e4) % 60 + 'min'; })();
    const html = `<p class="muted" style="margin-top:0">As missões são as mesmas para todo mundo hoje. Novas missões em <b>${left}</b>.</p>
      ${s.m.map((m, i) => { const g = this.goal(m), p = Math.min(g, this.prog(m)), d = p >= g; return `<div class="dmis ${m.ok ? 'ok' : d ? 'ready' : ''}"><span class="dmi">${MIS[m.t].i}</span><div class="dmt"><b>${esc(MIS[m.t].t(g))}</b><div class="dbar"><i style="width:${p / g * 100}%"></i></div><small>${p}/${g}</small></div>${m.ok ? '<span class="dok">✅</span>' : `<button class="btn sm ${d ? 'grn' : ''}" data-dmis="${i}" ${d ? '' : 'disabled'}>🪙 ${this.reward(m)}</button>`}</div>`; }).join('')}
      <div class="dmis bonus ${s.bonus ? 'ok' : all ? 'ready' : ''}"><span class="dmi">🎁</span><div class="dmt"><b>Complete as 3 missões</b><small>Baú do dia: 600 moedas + 10 🥉${typeof tkEvent === 'function' && tkEvent() ? ' + 40 💠' : ''}</small></div>${s.bonus ? '<span class="dok">✅</span>' : `<button class="btn sm ${all ? 'grn' : ''}" data-dbonus="1" ${all ? '' : 'disabled'}>Abrir</button>`}</div>`;
    return html;
  },
  claimMission(i) {
    const s = this.st(), m = s.m[i]; if (!m || m.ok || !this.done(m)) return;
    m.ok = true; const r = this.give({ c: this.reward(m) }); UI.toast('✅ Missão completa!', r); this.badge(); this.refresh();
  },
  claimBonus() {
    const s = this.st(); if (s.bonus || !s.m.every(m => m.ok)) return;
    s.bonus = true; const r = this.give({ c: 600, br: 10, tk: 40 }); UI.toast('🎁 Baú do dia!', r); this.badge(); this.refresh();
  },
  openGift() {
    const g = this.gift(), ready = this.giftReady(), got = ready ? g.n % 7 : ((g.n - 1) % 7) + 1;
    const html = `<p class="muted" style="margin-top:0">Abra o jogo todo dia para pegar o próximo presente. Se faltar um dia, tudo bem: você continua de onde parou!</p>
      <div class="dgifts">${GIFTS.map((x, i) => { const has = i < got, now = ready && i === got; return `<div class="dgift ${has ? 'got' : ''} ${now ? 'now' : ''} ${x.big ? 'big' : ''}"><small>Dia ${i + 1}</small><span>${x.big ? '🎁' : x.br ? '🥉' : x.tk && typeof tkEvent === 'function' && tkEvent() ? '💠' : '🪙'}</span><b>${esc((x.tk && !(typeof tkEvent === 'function' && tkEvent()) ? '600 moedas' : x.t).replace('BAÚ GRANDE: ', ''))}</b>${has ? '<em>✅</em>' : ''}</div>`; }).join('')}</div>
      ${ready ? '' : '<p style="text-align:center"><b>Volte amanhã para o próximo presente! 🌙</b></p>'}`;
    msgBox('🎁 Presente Diário', html, ready ? [['PEGAR PRESENTE', 'grn', () => this.claimGift()], ['Depois', 'pur']] : [['Fechar', 'pur']]);
  },
  claimGift() {
    if (!this.giftReady()) return; const g = this.gift(), x = GIFTS[g.n % 7];
    g.last = dayKey(); g.n++; let r = this.give(x);
    if (x.big) { const pool = CHARACTERS.filter(c => !save.chars[c.id] && ['comum', 'rara', 'epica'].includes(c.rarity) && c.unlock.coins !== undefined); if (pool.length) { const c = pool[Math.floor(Math.random() * pool.length)]; unlockChar(c); r += ' · 🍌 ' + c.name; } else { save.coins += 1500; r += ' · 🪙 +1500'; } writeSave(); UI.coins(); }
    UI.toast('🎁 Presente do dia ' + ((g.n - 1) % 7 + 1) + '!', r); this.badge();
  },
  shareText() {
    const best = ((save.ranking || [])[0] || {}).score || 0;
    return `🍌 Vem jogar BANANA SURVIVORS comigo! Tem mais de 100 bananas, Arena 3x3 com futebol, jogo online com amigos e uma banana secreta que quase ninguém achou 👀${best ? ` Meu recorde: ${fmtN(best)} pontos. Consegue me vencer?` : ''}\n👉 ${DAY_URL}`;
  },
  openShare() {
    const s = this.st();
    const html = `<p style="margin-top:0">Mande o jogo para os seus amigos e para o grupo da escola! ${s.shared ? '' : '<b>Ganhe 🪙 150</b> na primeira vez que compartilhar hoje.'}</p>
      <div class="box dshare">${esc(this.shareText()).replace(/\n/g, '<br>')}</div>
      <div class="dshbtns"><button class="btn grn" data-dsh="share">📤 Compartilhar</button><button class="btn" data-dsh="wa" style="background:linear-gradient(#3ad870,#1aa050);color:#fff">💬 WhatsApp</button><button class="btn pur" data-dsh="copy">📋 Copiar</button></div>`;
    msgBox('📣 Chamar amigos', html, [['Fechar', 'pur']]);
  },
  shared() { const s = this.st(); if (s.shared) return; s.shared = true; const r = this.give({ c: 150 }); UI.toast('📣 Obrigada por compartilhar!', r); },
  doShare(how) {
    const t = this.shareText();
    if (how === 'wa') { window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); this.shared(); return; }
    if (how === 'share' && navigator.share) { navigator.share({ title: 'Banana Survivors', text: t }).then(() => this.shared(), () => { }); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { UI.toast('📋 Copiado!', 'Agora é só colar no grupo.'); this.shared(); }, () => UI.toast('Copie o texto', 'Selecione o texto e copie.'));
  },
};

(function () {
  // botões redondos na tela inicial
  const t = $('s-title'); if (!t) return;
  t.insertAdjacentHTML('beforeend', `<div class="dlyside">
    <button class="dlyb" id="dlymis" aria-label="Missões do dia">🎯<small>Missões</small><i id="dlybadge" style="display:none">0</i></button>
    <button class="dlyb" id="dlygift" aria-label="Presente diário">🎁<small>Presente</small><i id="giftbadge" style="display:none">!</i></button>
    <button class="dlyb" id="dlyshare" aria-label="Chamar amigos">📣<small>Amigos</small></button></div>`);
  document.addEventListener('click', e => {
    if (e.target.closest('#dlymis')) { Audio.play('click'); Daily.openMissions(); return; }
    if (e.target.closest('#dlygift')) { Audio.play('click'); Daily.openGift(); return; }
    if (e.target.closest('#dlyshare')) { Audio.play('click'); Daily.openShare(); return; }
    const m = e.target.closest('[data-dmis]'); if (m && !m.disabled) { e.stopPropagation(); Daily.claimMission(+m.dataset.dmis); return; }
    if (e.target.closest('[data-dbonus]:not([disabled])')) { e.stopPropagation(); Daily.claimBonus(); return; }
    const sh = e.target.closest('[data-dsh]'); if (sh) { e.stopPropagation(); Daily.doShare(sh.dataset.dsh); return; }
  }, true);
  // registra o que não tem contador pronto
  const oEnd = endRun;
  endRun = function (reason) {
    try { if (G && !G.result) { const s = Daily.st(); s.maxTime = Math.max(s.maxTime || 0, G.time || 0); s.maxLevel = Math.max(s.maxLevel || 0, G.level || 0); if (G.char && G.char.rarity !== 'comum' && (G.time || 0) >= 30) s.rare = (s.rare || 0) + 1; } } catch (e) { }
    return oEnd.apply(this, arguments);
  };
  const oS2 = S2.start; S2.start = function () { const r = oS2.apply(this, arguments); try { const s = Daily.st(); s.s2 = (s.s2 || 0) + 1; writeSave(); } catch (e) { } return r; };
  if (Arena.fbGoal) { const oG = Arena.fbGoal; Arena.fbGoal = function (team) { try { const A = this.A; if (team === A.me.team && A.ball && A.ball.last === A.me) { const s = Daily.st(); s.goals = (s.goals || 0) + 1; } } catch (e) { } return oG.apply(this, arguments); }; }
  // a aba "Missões diárias" das Conquistas passa a mostrar as missões novas (valem em todos os modos)
  const oAch = UI.renderAch;
  UI.renderAch = function () { const r = oAch.apply(this, arguments); if (this.achTab === 'daily') $('abody').innerHTML = '<div class="dlist">' + Daily.listHtml() + '</div>'; return r; };
  // atualiza o selo quando volta para a tela inicial
  const oGo = UI.go;
  UI.go = function (name) { const r = oGo.apply(this, arguments); if (name === 'title') setTimeout(() => Daily.badge(), 50); return r; };
  setTimeout(() => { Daily.badge(); if (Daily.giftReady()) UI.toast('🎁 Presente do dia!', 'Toque em 🎁 Presente na tela inicial para pegar.'); }, 2500);
  setInterval(() => { if (UI.screen === 'title' || document.body.dataset.screen === 'title') Daily.badge(); }, 5000);
})();
