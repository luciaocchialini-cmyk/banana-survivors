// BANANA SURVIVORS — tela da Lojinha de Natal
'use strict';

const XShop = {
  tab: 1, cat: 'Tudo', sel: null, from: 'title',
  list() { return this.tab === 1 ? XMAS_SHOP.s1 : XMAS_SHOP.s2; },
  info(it) {
    switch (it.kind) {
      case 'char': { const c = CH_BY_ID[it.ref]; return { name: c.name, img: charPortrait(c.id), col: RARITY[c.rarity].color, desc: c.desc,
        extra: `<div class="box"><b>Lançamento inicial:</b> ${esc(W_BY_ID[c.weapon].name)}<br><b>${esc(c.special.name)}:</b> ${esc(c.special.desc)}<br><b>Supremo — ${esc(c.supreme.name)}:</b> ${esc(c.supreme.desc)}</div>`, tag: 'Banana ' + RARITY[c.rarity].name }; }
      case 'weapon': { const w = W_BY_ID[it.ref], p = P_BY_ID[w.evo.with]; return { name: w.name, img: iconURL(w.icon, w.color, 128), col: w.color, desc: w.desc,
        extra: `<div class="box"><b>Evolução:</b> ${esc(w.evo.name)} — ${esc(w.evo.desc)}<br><span class="muted">Nível 8 + ${esc(p ? p.name : '')}</span></div><p class="muted">Depois de comprado, aparece nas escolhas de nível da Temporada 1.</p>`, tag: 'Lançamento' }; }
      case 'passive': { const p = P_BY_ID[it.ref]; return { name: p.name, img: iconURL(p.icon, p.color, 128), col: p.color, desc: p.desc, extra: `<p class="muted">Item de partida: depois de comprado, pode aparecer quando você sobe de nível (até nível ${p.max}).</p>`, tag: 'Item de partida' }; }
      case 'gun': { const g = XMAS_GUNS[it.ref]; return { name: g.name, img: iconURL(g.icon, g.col, 128), col: g.col, desc: it.desc,
        extra: `<div class="stats"><div class="stat"><span>Dano</span><b>${g.dmg}${g.n > 1 ? ' x' + g.n : ''}</b></div><div class="stat"><span>Recarga</span><b>${g.cd}s</b></div></div><p class="muted">Depois de comprada, escolha ela como arma da sua banana na tela da Temporada 2.</p>`, tag: 'Arma da Temporada 2' }; }
      case 'skin': return { name: it.name, img: this.skinImg(it.id), col: it.gold ? '#ffc21a' : '#e8243a', desc: it.desc, extra: '<p class="muted">Visual da sua banana na Temporada 2 · Defenda a Árvore.</p>', tag: 'Visual' };
      default: return { name: it.name, img: iconURL(it.icon, it.col, 128), col: it.col, desc: it.desc, extra: '', tag: it.cat.replace(/s$/, '') };
    }
  },
  skinImg(id) { this.si = this.si || {}; if (this.si[id]) return this.si[id]; const src = S2.skinSprite(id).c, S = Math.round(src.width * 0.7), c = mkCanvas(S, S); c.getContext('2d').drawImage(src, (src.width - S) / 2, (src.height - S) / 2 - src.height * 0.06, S, S, 0, 0, S, S); return (this.si[id] = c.toDataURL()); },
  equipable(it) { return it.kind === 'visual' || it.kind === 'skin'; },
  isOn(it) { return it.kind === 'skin' ? save.xmas.skin === it.id : xOn(it.id); },
  countdown() {
    const now = new Date(), y = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
    const d = Math.ceil((new Date(y, 11, 25) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    return d <= 0 ? '🎅 HOJE É NATAL! Feliz Natal, banana!' : d === 1 ? '🎁 Falta só 1 dia para o Natal!' : `🎁 Faltam ${d} dias para o Natal!`;
  },
  initDeco() {
    if (this.deco) return; this.deco = true;
    $('xsnow').innerHTML = Array.from({ length: 46 }, () => { const s = 3 + Math.random() * 6; return `<i style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;--dx:${(Math.random() - 0.5) * 120}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s"></i>`; }).join('');
    const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8'];
    $('xlights').innerHTML = Array.from({ length: 22 }, (_, i) => `<b style="background:${cs[i % 5]};color:${cs[i % 5]};--y:${4 + Math.abs(Math.sin(i * 0.7)) * 10}px;--d:${(i % 4) * 0.35}s"></b>`).join('');
    $('xmascot').src = charPortrait('xmas_noel');
  },
  render() {
    this.initDeco();
    const L = this.list(), own = L.filter(it => xOwn(it.id)).length;
    $('xhtitle').textContent = this.tab === 1 ? 'Oficina do Papai Noel · Temporada 1' : 'Arsenal Natalino · Temporada 2';
    $('xcount').textContent = `${this.countdown()}  ·  ${own}/20 itens ganhos`;
    $('xtabs').innerHTML = [[1, '🍌 Temporada 1'], [2, '🔫 Temporada 2']].map(([k, t]) => `<button class="${this.tab === k ? 'on' : ''}" data-xtab="${k}">${t}</button>`).join('');
    const cats = ['Tudo', ...new Set(L.map(it => it.cat))]; if (!cats.includes(this.cat)) this.cat = 'Tudo';
    $('xcats').innerHTML = cats.map(c => `<button class="${this.cat === c ? 'on' : ''}" data-xcat="${esc(c)}">${esc(c)}</button>`).join('');
    const colors = ['#c8102e', '#1f8a3c', '#2a5ac8', '#8a3ac8', '#d87a10'];
    $('xgrid').innerHTML = L.map((it, i) => ({ it, i })).filter(({ it }) => this.cat === 'Tudo' || it.cat === this.cat).map(({ it, i }) => {
      const f = this.info(it), o = xOwn(it.id), can = save.coins >= it.price;
      const pr = o ? (this.equipable(it) ? (this.isOn(it) ? '✓ Usando' : 'Guardado') : '✓ Seu') : `<i></i>${fmtN(it.price)}`;
      return `<button class="gift ${o ? 'own' : ''} ${this.sel === it.id ? 'sel' : ''}" style="--gc:${colors[i % 5]}" data-xit="${it.id}">${o ? '' : i % 7 === 0 ? '<span class="rib">NOVO</span>' : ''}<div class="ic"><img src="${f.img}" alt=""></div><div class="nm">${esc(f.name)}</div><span class="pr ${!o && !can ? 'no' : ''}">${pr}</span></button>`;
    }).join('');
    if (!this.sel || !L.find(it => it.id === this.sel)) this.sel = L[0].id;
    this.detail();
    UI.coins();
  },
  detail() {
    const it = this.list().find(q => q.id === this.sel); if (!it) return;
    document.querySelectorAll('#xgrid .gift').forEach(b => b.classList.toggle('sel', b.dataset.xit === it.id));
    const f = this.info(it), o = xOwn(it.id);
    let act;
    if (!o) act = `<button class="btn grn" style="width:100%;font-size:22px" data-xbuy="${it.id}" ${save.coins < it.price ? 'disabled' : ''}>🎁 Comprar · ${fmtN(it.price)} moedas</button>${save.coins < it.price ? `<p class="muted" style="text-align:center">Faltam ${fmtN(it.price - save.coins)} moedas.</p>` : ''}`;
    else if (this.equipable(it)) act = `<button class="btn ${this.isOn(it) ? 'pur' : 'grn'}" style="width:100%" data-xeq="${it.id}">${this.isOn(it) ? 'Tirar' : 'Usar'}</button>`;
    else if (it.kind === 'char') act = `<button class="btn grn" style="width:100%" data-xpick="${it.ref}">Jogar com ela</button>`;
    else act = `<div class="box" style="text-align:center"><b>✓ Já é seu!</b></div>`;
    $('xdetail').innerHTML = `<img class="por" src="${f.img}" alt=""><span class="xcat">${esc(f.tag)}</span><h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p>${f.extra}${act}`;
  },
  buy(id) {
    const it = this.list().find(q => q.id === id); if (!it || xOwn(id)) return;
    if (save.coins < it.price) { UI.toast('Moedas insuficientes', 'Jogue mais partidas para juntar moedas!'); return; }
    save.coins -= it.price; save.xmas.own[id] = true;
    let reveal = null;
    if (it.kind === 'char') { const c = CH_BY_ID[it.ref]; save.chars[c.id] = true; save.weapons[c.weapon] = true; reveal = c; }
    if (it.kind === 'weapon') save.weapons[it.ref] = true;
    if (it.kind === 'skin') save.xmas.skin = id;
    if (save.xmas.off) delete save.xmas.off[id];
    if (XMAS_SHOP.s1.concat(XMAS_SHOP.s2).every(q => xOwn(q.id))) grantAch('xmas_all');
    grantAch('xmas_first');
    writeSave(); Audio.play('buy'); Audio.play('chest'); this.confetti();
    UI.toast('Presente desembrulhado!', this.info(it).name);
    this.render();
    if (reveal) UI.unlockReveal(reveal, null);
  },
  equip(id) {
    const it = this.list().find(q => q.id === id); if (!it) return;
    if (it.kind === 'skin') save.xmas.skin = save.xmas.skin === id ? null : id;
    else { save.xmas.off = save.xmas.off || {}; if (save.xmas.off[id]) delete save.xmas.off[id]; else save.xmas.off[id] = true; }
    writeSave(); Audio.play('click'); this.render();
  },
  confetti() {
    const box = $('xfx'), cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8', '#fff'];
    for (let i = 0; i < 60; i++) { const el = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 320;
      el.style.cssText = `left:50%;top:45%;background:${cs[i % cs.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 160}px;animation-delay:${Math.random() * 0.15}s`;
      box.appendChild(el); setTimeout(() => el.remove(), 1500); }
  },
};

document.addEventListener('click', e => {
  const t = e.target.closest('[data-xtab],[data-xcat],[data-xit],[data-xbuy],[data-xeq],[data-xpick]'); if (!t) return;
  if (t.dataset.xtab) { XShop.tab = +t.dataset.xtab; XShop.sel = null; XShop.cat = 'Tudo'; Audio.play('click'); XShop.render(); }
  else if (t.dataset.xcat) { XShop.cat = t.dataset.xcat; Audio.play('click'); XShop.render(); }
  else if (t.dataset.xit) { XShop.sel = t.dataset.xit; Audio.play('click'); XShop.detail(); if (innerWidth <= 820) $('xdetail').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  else if (t.dataset.xbuy) XShop.buy(t.dataset.xbuy);
  else if (t.dataset.xeq) XShop.equip(t.dataset.xeq);
  else if (t.dataset.xpick) { save.selChar = t.dataset.xpick; writeSave(); UI.go('worlds', 'play'); }
});
$('xback').onclick = () => UI.go(XShop.from === 's2' ? 's2' : 'title');

// ---------- tema de Natal no menu ----------
(function natalTheme() {
  document.body.style.setProperty('--hat', `url(${iconURL('hat', '#e8243a', 128)})`);
  const cs = ['#ff3a4a', '#ffd21f', '#4fb3ff', '#7dff4a', '#ff4fd8'];
  $('tlights').innerHTML = Array.from({ length: 22 }, (_, i) => `<b style="background:${cs[i % 5]};color:${cs[i % 5]};--y:${4 + Math.abs(Math.sin(i * 0.7)) * 10}px;--d:${(i % 4) * 0.35}s"></b>`).join('');
})();
