// BANANA SURVIVORS — aba Admin (código secreto de 6 letras)
'use strict';
// Só o "resumo" (hash) do código fica aqui — o código em si não aparece no jogo.
const ADMIN_SALT = 'banana-survivors-admin-v1';
const ADMIN_HASH = '23711da9cdb6dd72cb3f5d1fd7e959857719eaae548db09d70b2f4c7ab052837';

const Admin = {
  is() { return !!save.admin; },
  async check(code) {
    if (!window.crypto || !crypto.subtle) return null;
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(ADMIN_SALT), iterations: 200000, hash: 'SHA-256' }, key, 256);
    const hex = [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
    return hex === ADMIN_HASH;
  },
  // libera absolutamente tudo
  grantAll() {
    save.admin = true;
    for (const c of CHARACTERS) save.chars[c.id] = true;
    for (const w of WEAPONS) save.weapons[w.id] = true;
    for (const u of META_UPGRADES) save.upgrades[u.id] = u.max;
    for (const k of [1, 2, 3, 4]) save.worlds[k] = Object.assign(save.worlds[k] || {}, { unlocked: true, clear: [true, true, true], secret: true });
    save.xmas = save.xmas || { own: {}, off: {} }; save.xmas.own = save.xmas.own || {};
    for (const it of [...XMAS_SHOP.s1, ...XMAS_SHOP.s2]) save.xmas.own[it.id] = true;
    save.xmas.skin = 's_ouro';
    for (const a of ACHIEVEMENTS) save.ach[a.id] = true;
    for (const e of ENEMIES) if (!save.bestiary[e.id]) save.bestiary[e.id] = 1;
    for (const w of WEAPONS) save.evoSeen[w.id] = true;
    for (const f of FUSIONS) save.evoSeen[f.id] = true;
    save.season2 = true;
    if (typeof EVOS !== 'undefined') { save.evo = save.evo || {}; for (const id in EVOS) { save.evo[id] = 3; delete PORTRAIT[id]; } }
    const td = S2.prog(); td.worlds = S2_WORLDS.map(() => ({ stars: 3 }));
    if (save.coins < 999999) { save.totalCoins += 999999 - save.coins; save.coins = 999999; }
    writeSave(); UI.coins(); Admin.badge();
  },
  badge() {
    const b = $('adminbtn'); if (!b) return;
    b.classList.toggle('on', Admin.is()); b.textContent = Admin.is() ? '👑 ADMIN' : '🔐 Admin';
  },
  open() {
    if (Admin.is()) {
      msgBox('👑 Você é ADMIN', '<p>Sua conta tem tudo liberado: todas as bananas, armas, mundos, melhorias no máximo, conquistas e a lojinha inteira.</p><p style="opacity:.8">Se chegar coisa nova no jogo, toque em "Liberar de novo".</p>',
        [['Liberar de novo', 'grn', () => { Admin.grantAll(); UI.toast('👑 ADMIN', 'Tudo liberado de novo!'); }], ['Fechar', 'pur']]);
      return;
    }
    msgBox('🔐 Admin', '<p>Digite o código de 6 letras:</p><input id="admincode" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="••••••"><p id="adminerr"></p>',
      [['Confirmar', 'grn', () => Admin.submit()], ['Cancelar', 'pur']]);
    const inp = $('admincode');
    inp.addEventListener('input', () => { inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6); });
    inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { $('m-msg').classList.remove('on'); Admin.submit(); } });
    setTimeout(() => inp.focus(), 50);
  },
  async submit() {
    const inp = $('admincode'), code = ((inp && inp.value) || '').toUpperCase();
    if (code.length !== 6) { msgBox('🔐 Admin', '<p>O código tem 6 letras.</p>', [['Tentar de novo', 'grn', () => Admin.open()], ['Fechar', 'pur']]); return; }
    UI.toast('🔐 Admin', 'Verificando…');
    const ok = await Admin.check(code);
    if (ok === null) { msgBox('🔐 Admin', '<p>Este navegador não consegue verificar o código. Abra o jogo pelo link https.</p>', [['OK', 'pur']]); return; }
    if (!ok) { Audio.play('hurt'); msgBox('🔐 Admin', '<p>Código errado.</p>', [['Tentar de novo', 'grn', () => Admin.open()], ['Fechar', 'pur']]); return; }
    Admin.grantAll(); Audio.play('buy');
    msgBox('👑 Agora você é ADMIN!', '<p>Tudo foi liberado: todas as bananas (até as míticas e galácticas), todas as armas, os 4 mundos zerados em todas as dificuldades, a Temporada 2 com 3 estrelas, melhorias no máximo, todas as evoluções, todas as conquistas e a lojinha de Natal inteira — e 999.999 moedas.</p>',
      [['Demais!', 'grn']]);
  },
};
(function () {
  const b = document.createElement('button');
  b.id = 'adminbtn'; b.className = 'btn sm pur'; b.type = 'button';
  b.onclick = () => { Audio.play('click'); Admin.open(); };
  const t = $('s-title'); if (t) t.appendChild(b);
  Admin.badge();
})();
