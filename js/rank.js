// BANANA SURVIVORS — placar / ranking (global compartilhado + recordes locais)
'use strict';

const DIFF_SHORT = ['Normal', 'Difícil', 'Pesadelo'];
const Rank = {
  tab: 'global', db: null, uid: null, rows: null, state: 'loading', pending: null, writeErr: false,
  nick() { return (save.nick || '').trim() || 'Banana Anônima'; },
  async init() {
    const timer = setTimeout(() => { if (this.state === 'loading') { this.state = 'off'; this.render(); } }, 10000);
    try {
      const c = window.claude; if (!c || !c.use) { this.state = 'off'; return; }
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      if (!db || !user) { this.state = 'off'; clearTimeout(timer); this.render(); return; }
      this.db = db; this.uid = await user.id();
      if (!this.uid) { this.state = 'off'; clearTimeout(timer); this.render(); return; }
      db.collection('scores').orderBy('score', 'desc').limit(50).onSnapshot(snap => {
        clearTimeout(timer); this.state = 'on';
        this.rows = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));
        this.render();
      }, () => { clearTimeout(timer); this.state = 'off'; this.render(); });
      if (this.pending) this.submit(this.pending);
      this.cloudLoad = this.loadCloud();
    } catch (e) { clearTimeout(timer); this.state = 'off'; this.render(); }
  },
  async submit(e) {
    if (!this.db || !this.uid) { this.pending = e; return; }
    this.pending = null;
    try {
      const ref = this.db.doc('scores/' + this.uid), snap = await ref.get(), cur = snap.exists ? snap.data() : null;
      if (cur && cur.score >= e.score) { if (cur.nick !== this.nick()) await ref.update({ nick: this.nick() }); return; }
      await ref.set({ nick: this.nick(), score: e.score, char: e.char, world: e.world, diff: e.diff, time: e.time, kills: e.kills, level: e.level, at: e.at });
      this.writeErr = false;
    } catch (err) { this.writeErr = true; this.render(); }
  },
  async saveNick() {
    const v = $('nick').value.trim().slice(0, 16);
    save.nick = v; writeSave(); Audio.play('buy'); UI.toast('Apelido salvo', v || 'Banana Anônima');
    if (!this.db || !this.uid) return;
    try { const ref = this.db.doc('scores/' + this.uid), snap = await ref.get(); if (snap.exists) await ref.update({ nick: this.nick() }); else if (save.ranking && save.ranking[0]) await this.submit(save.ranking[0]); }
    catch (err) { this.writeErr = true; this.render(); }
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
    if (!this.db || !this.uid) { el.textContent = this.state === 'loading' ? 'Conectando...' : 'Salvar na nuvem indisponível aqui'; return; }
    if (this.cloudState === 'err') { el.textContent = 'Erro ao salvar. Toque para tentar de novo.'; return; }
    if (save.cloud) { const d = new Date(save.savedAt || Date.now()); el.textContent = 'Conta salva · ' + d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return; }
    el.textContent = 'Toque em Salvar para guardar sua conta';
  },
  row(i, e, me) {
    const ch = CH_BY_ID[e.char] || CH_BY_ID.classica, w = WORLDS[(e.world || 1) - 1];
    const name = e.nick != null ? e.nick : ch.name;
    return `<div class="rk ${me ? 'me' : ''} p${i + 1}"><div class="pos">${i + 1}º</div><img src="${charPortrait(ch.id)}" alt=""><div><div class="nm">${esc(name)}</div><div class="muted">${esc(w ? w.short : '')} · ${esc(DIFF_SHORT[e.diff] || '')} · ${fmtT(e.time || 0)} · NV ${esc(e.level || 0)} · ${fmtN(e.kills || 0)} abates${e.won ? ' · vitória' : ''}</div></div><div class="sc">${fmtN(e.score || 0)}</div></div>`;
  },
  render() {
    if (UI.screen !== 'rank') return;
    this.cloudInfo();
    const n = $('nick'); if (document.activeElement !== n) n.value = save.nick || '';
    $('rtabs').innerHTML = [['global', 'Ranking global'], ['local', 'Meus recordes']].map(([k, t]) => `<button class="tab ${this.tab === k ? 'on' : ''}" data-rtab="${k}">${t}</button>`).join('');
    const info = $('rankinfo');
    if (this.tab === 'global') {
      if (this.state === 'loading') { info.textContent = 'Carregando o ranking...'; $('rbody').innerHTML = ''; return; }
      if (this.state === 'off') { info.textContent = 'O ranking global não está disponível aqui. Seus recordes continuam salvos em "Meus recordes".'; $('rbody').innerHTML = ''; return; }
      info.textContent = this.writeErr ? 'Seu recorde não pôde ser enviado ao ranking global (talvez você só tenha permissão de visualização).' : 'Seu melhor resultado entra no ranking global ao fim de cada partida.';
      $('rbody').innerHTML = this.rows.length ? this.rows.map((r, i) => this.row(i, r, r.id === this.uid)).join('') : '<p>Ninguém pontuou ainda. Seja a primeira banana do ranking!</p>';
    } else {
      info.textContent = 'Suas 20 melhores partidas neste aparelho.';
      const list = save.ranking || [];
      $('rbody').innerHTML = list.length ? list.map((r, i) => this.row(i, Object.assign({}, r, { nick: CH_BY_ID[r.char]?.name || 'Banana' }), false)).join('') : '<p>Jogue uma partida para aparecer aqui.</p>';
    }
  },
};
document.addEventListener('click', e => { const t = e.target.closest('[data-rtab]'); if (t) { Rank.tab = t.dataset.rtab; Audio.play('click'); Rank.render(); } });
$('nicksave').onclick = () => Rank.saveNick();
$('cloudsave').onclick = () => Rank.saveCloud();
$('nick').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') Rank.saveNick(); });
Rank.init();
