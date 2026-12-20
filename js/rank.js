// BANANA SURVIVORS — recordes pessoais + compartilhar pontuação + conta na nuvem (só dentro do Claude)
'use strict';

const DIFF_SHORT = ['Normal', 'Difícil', 'Pesadelo'];
const Rank = {
  db: null, uid: null, state: 'loading',
  nick() { return (save.nick || '').trim() || 'Banana Anônima'; },
  async init() {
    const timer = setTimeout(() => { if (this.state === 'loading') { this.state = 'off'; this.cloudInfo(); } }, 10000);
    try {
      const c = window.claude; if (!c || !c.use) { this.state = 'off'; clearTimeout(timer); this.cloudInfo(); return; }
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      clearTimeout(timer);
      if (!db || !user) { this.state = 'off'; this.cloudInfo(); return; }
      this.db = db; this.uid = await user.id();
      if (!this.uid) { this.db = null; this.state = 'off'; this.cloudInfo(); return; }
      this.state = 'on';
      this.cloudLoad = this.loadCloud();
    } catch (e) { clearTimeout(timer); this.state = 'off'; this.cloudInfo(); }
  },
  submit() { }, // ranking global removido: os recordes ficam só no aparelho
  saveNick() {
    const v = $('nick').value.trim().slice(0, 16);
    save.nick = v; writeSave(); Audio.play('buy'); UI.toast('Nome salvo', v || 'Banana Anônima');
    if (save.cloud) this.autoCloud();
    this.render();
  },
  // ---------- conta salva na nuvem ----------
  cloudRef() { return this.db.doc('data/users/' + this.uid + '/save'); },
  cloudTimer: null, cloudBusy: false, cloudState: '',
  async loadCloud() {
    try {
      const snap = await this.cloudRef().get(); if (!snap.exists) { this.cloudInfo(); return; }
      const d = snap.data(); let cs = null; try { cs = JSON.parse(d.json); } catch (e) { }
      if (!cs) return;
      if ((cs.savedAt || 0) > (save.savedAt || 0) || (!save.cloud && (cs.totalCoins || 0) >= (save.totalCoins || 0))) {
        if (STATE !== 'menu') { this.pendingCloud = cs; return; }
        this.applyCloud(cs);
      } else if (save.cloud && (save.savedAt || 0) > (cs.savedAt || 0)) this.autoCloud();
      this.cloudState = 'ok'; this.cloudInfo();
    } catch (e) { this.cloudInfo(); }
  },
  applyCloud(cs) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(cs)); } catch (e) { }
    loadSave(); if (!save.savedAt) save.savedAt = cs.savedAt; save.cloud = true;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { }
    ensureDaily(); checkGlobalAch(); Audio.setOpts(save.settings);
    UI.go(UI.screen && UI.screen !== 'game' ? UI.screen : 'title');
    UI.toast('Conta carregada!', 'Você continua de onde parou.');
  },
  async pushCloud() {
    if (!this.db || !this.uid) return false;
    if (this.cloudBusy) { this.cloudAgain = true; return true; }
    this.cloudBusy = true;
    try { await this.cloudRef().set({ json: JSON.stringify(save), savedAt: save.savedAt || Date.now(), nick: this.nick() }); this.cloudState = 'ok'; return true; }
    catch (e) { this.cloudState = 'err'; return false; }
    finally { this.cloudBusy = false; this.cloudInfo(); if (this.cloudAgain) { this.cloudAgain = false; this.pushCloud(); } }
  },
  autoCloud() {
    if (!save.cloud || !this.db || !this.uid) return;
    clearTimeout(this.cloudTimer); this.cloudTimer = setTimeout(() => this.pushCloud(), 2500);
  },
  async saveCloud() {
    Audio.play('click');
    if (!this.db || !this.uid) { UI.toast('Não deu para salvar', 'Entre na sua conta Claude para salvar o progresso na nuvem.'); return; }
    if (this.cloudLoad) await this.cloudLoad;
    save.cloud = true; save.savedAt = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { }
    $('cloudsave').disabled = true; $('cloudinfo').textContent = 'Salvando...';
    const ok = await this.pushCloud(); $('cloudsave').disabled = false;
    if (ok) { Audio.play('buy'); UI.toast('Conta salva!', 'Seu progresso fica guardado e é salvo sozinho daqui em diante.'); }
    else UI.toast('Não deu para salvar', 'Tente de novo em instantes.');
  },
  cloudInfo() {
    const el = $('cloudinfo'); if (!el) return;
    const box = el.parentNode; box.style.display = (this.db && this.uid) ? '' : 'none';
    if (!this.db || !this.uid) return;
    if (this.cloudState === 'err') { el.textContent = 'Erro ao salvar. Toque para tentar de novo.'; return; }
    if (save.cloud) { const d = new Date(save.savedAt || Date.now()); el.textContent = 'Conta salva · ' + d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return; }
    el.textContent = 'Toque em Salvar para guardar sua conta';
  },
  row(i, e) {
    const ch = CH_BY_ID[e.char] || CH_BY_ID.classica, w = WORLDS[(e.world || 1) - 1];
    return `<div class="rk p${i + 1}"><div class="pos">${i + 1}º</div><img src="${charPortrait(ch.id)}" alt=""><div><div class="nm">${esc(ch.name)}</div><div class="muted">${esc(w ? w.short : '')} · ${esc(DIFF_SHORT[e.diff] || '')} · ${fmtT(e.time || 0)} · NV ${esc(e.level || 0)} · ${fmtN(e.kills || 0)} abates${e.won ? ' · vitória' : ''}</div></div><div class="sc">${fmtN(e.score || 0)}</div><button class="btn sm grn rkshare" data-share="${i}" aria-label="Compartilhar esta pontuação">📤<span class="rkt"> Compartilhar</span></button></div>`;
  },
  render() {
    if (UI.screen !== 'rank') return;
    this.cloudInfo();
    const n = $('nick'); if (document.activeElement !== n) n.value = save.nick || '';
    const list = save.ranking || [];
    $('rankinfo').textContent = list.length ? 'Suas 20 melhores partidas neste aparelho. Toque em 📤 para desafiar um amigo!' : 'Suas melhores partidas aparecem aqui.';
    $('rbody').innerHTML = list.length ? list.map((r, i) => this.row(i, r)).join('') : '<p>Jogue uma partida para aparecer aqui.</p>';
  },
};
document.addEventListener('click', e => { const t = e.target.closest('[data-share]'); if (t) { const r = (save.ranking || [])[+t.dataset.share]; if (r) shareScore(r); } });
$('nicksave').onclick = () => Rank.saveNick();
$('cloudsave').onclick = () => Rank.saveCloud();
$('nick').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') Rank.saveNick(); });
Rank.init();
