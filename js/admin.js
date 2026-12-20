// BANANA SURVIVORS — ABA ADMIN: quem digitar o código secreto de 6 letras vira admin e ganha tudo do jogo.
// O código não fica escrito aqui: só uma "impressão digital" dele (PBKDF2), que não dá para transformar de volta no código.
'use strict';
const ADMIN_LOCK = { salt: 'a5a2e7733e7639abeaeceafdcf7396dc', it: 300000, hash: 'ad2fb51c95116cd2e81c7537276b06698d1b081ae72c7670d654a7f36318887a' };
const ADMIN_BACKUP = SAVE_KEY + '.antesDoAdmin'; // a conta como era antes, para poder voltar

const Admin = {
  wait: 0, busy: false,
  is() { return !!save.admin; },
  norm(s) { return String(s || '').normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 6); },
  async check(code) {
    const enc = new TextEncoder(), salt = new Uint8Array(ADMIN_LOCK.salt.match(/../g).map(h => parseInt(h, 16)));
    const key = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ADMIN_LOCK.it }, key, 256);
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('') === ADMIN_LOCK.hash;
  },
  // libera tudo (pode rodar várias vezes: coisas novas que entrarem no jogo também são liberadas)
  unlockAll() {
    for (const c of CHARACTERS) save.chars[c.id] = true;
    for (const w of WEAPONS) save.weapons[w.id] = true;
    for (const u of META_UPGRADES) save.upgrades[u.id] = Math.max(save.upgrades[u.id] || 0, u.max);
    for (const w of WORLDS) { const s = save.worlds[w.id] = save.worlds[w.id] || {}; s.unlocked = true; s.clear = DIFFICULTIES.map(() => true); s.secret = true; }
    save.season2 = true; // Desafio Final vencido
    if (!save.xmas) save.xmas = { own: {}, off: {} };
    if (!save.xmas.own) save.xmas.own = {};
    for (const it of XMAS_SHOP.s1.concat(XMAS_SHOP.s2)) save.xmas.own[it.id] = true;
    for (const a of ACHIEVEMENTS) save.ach[a.id] = true;
    for (const e of ENEMIES) save.bestiary[e.id] = Math.max(save.bestiary[e.id] || 0, 1);
    for (const w of WEAPONS) if (w.evo) save.evoSeen[w.id] = true;
    for (const f of FUSIONS) save.evoSeen[f.id] = true;
    if (typeof S2 !== 'undefined') for (const w of S2.prog().worlds) w.stars = 3;
  },
  refresh() { // chamado ao abrir o jogo e ao carregar a conta: mantém o admin com tudo
    if (!this.is()) return;
    const before = JSON.stringify(save); this.unlockAll();
    if (JSON.stringify(save) !== before) writeSave();
  },
  async tryCode() {
    const inp = $('admcode'), msg = $('admmsg'), code = this.norm(inp.value);
    if (this.busy) return;
    if (Date.now() < this.wait) { msg.textContent = 'Espere um pouquinho antes de tentar de novo.'; return; }
    if (code.length !== 6) { msg.textContent = 'O código tem 6 letras.'; Audio.play('hurt'); return; }
    if (!(window.crypto && crypto.subtle)) { msg.textContent = 'Abra o jogo pelo link oficial (https) para usar o código.'; return; }
    this.busy = true; msg.textContent = 'Verificando...'; $('admgo').disabled = true;
    let ok = false; try { ok = await this.check(code); } catch (e) { }
    this.busy = false; $('admgo').disabled = false;
    if (!ok) { this.wait = Date.now() + 3000; inp.value = ''; msg.textContent = '❌ Código errado.'; Audio.play('hurt'); return; }
    this.become();
  },
  become() {
    try { if (!localStorage.getItem(ADMIN_BACKUP)) localStorage.setItem(ADMIN_BACKUP, JSON.stringify(save)); } catch (e) { }
    save.admin = true; save.adminAt = Date.now(); this.unlockAll(); writeSave();
    Audio.play('win'); UI.coins(); this.render(); this.titleTag();
    msgBox('VOCÊ É ADMIN! 👑', `<p style="font-size:20px">Sua conta agora tem o título de <b>Admin</b> e <b>tudo</b> do jogo liberado.</p>${this.listHTML()}`, [['Uhuu!', 'grn', null]]);
  },
  listHTML() {
    const nc = CHARACTERS.length, nx = XMAS_SHOP.s1.length + XMAS_SHOP.s2.length;
    return `<ul class="admlist"><li>🍌 Todas as ${nc} bananas, até a <b>Banana Galáctica</b></li><li>🎯 Todos os lançamentos e todas as melhorias no nível máximo</li><li>🗺️ Todos os mundos liberados e vencidos em todas as dificuldades, com os chefões secretos e o Desafio Final</li><li>🌳 Temporada 2 com 3 estrelas em todos os mundos</li><li>🎄 Todos os ${nx} itens das lojinhas de Natal</li><li>🏆 Todas as conquistas e a coleção completa</li></ul>`;
  },
  leave() {
    let bk = null; try { bk = localStorage.getItem(ADMIN_BACKUP); } catch (e) { }
    msgBox('Sair do modo admin?', bk ? '<p>Sua conta volta a ser exatamente como era antes de virar admin (as moedas e recordes desde então também voltam).</p>' : '<p>Você perde o título de Admin, mas as coisas liberadas continuam na conta.</p>',
      [['Sair do admin', 'red', () => {
        if (bk) { try { localStorage.setItem(SAVE_KEY, bk); localStorage.removeItem(ADMIN_BACKUP); } catch (e) { } loadSave(); }
        save.admin = false; delete save.adminAt; writeSave(); UI.coins(); this.titleTag(); this.render(); UI.toast('Modo admin desligado', 'Sua conta voltou ao normal.');
      }], ['Ficar admin', 'grn', null]]);
  },
  render() {
    const el = $('admbody'); if (!el) return;
    if (this.is()) {
      el.innerHTML = `<div class="admcrown">👑</div><h3>Você é ADMIN!</h3><p>Sua conta tem o título de Admin e tudo liberado:</p>${this.listHTML()}<button class="btn red sm" id="admoff">Sair do modo admin</button>`;
      $('admoff').onclick = () => this.leave();
      return;
    }
    el.innerHTML = `<div class="admcrown">🔐</div><h3>Área do Admin</h3><p>Digite o código secreto de 6 letras.</p>
      <input id="admcode" class="admcode" maxlength="12" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="······" aria-label="Código de 6 letras">
      <button class="btn grn" id="admgo">Liberar</button><p id="admmsg" class="muted" aria-live="polite"></p>`;
    const inp = $('admcode');
    inp.addEventListener('input', () => { const v = this.norm(inp.value); if (inp.value !== v) inp.value = v; });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this.tryCode(); } });
    $('admgo').onclick = () => this.tryCode();
  },
  titleTag() {
    const t = $('admintag'), b = $('adminbtn'), on = this.is();
    if (t) t.hidden = !on;
    if (b) b.textContent = on ? '👑 Admin' : '🔐 Admin';
  },
};

// quando a conta é carregada de novo (por exemplo, da nuvem), o admin continua com tudo
const _loadSaveAdmin = loadSave;
loadSave = function () { _loadSaveAdmin(); Admin.refresh(); };
Admin.refresh(); Admin.titleTag();
