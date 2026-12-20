// BANANA SURVIVORS — código de backup (copiar / colar a conta inteira)
'use strict';
const Backup = {
  b64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  unb64(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; },
  async pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); },
  async make() {
    const raw = new TextEncoder().encode(JSON.stringify(save));
    if (typeof CompressionStream !== 'undefined') { try { return 'BANANA1-' + this.b64(await this.pipe(raw, new CompressionStream('deflate-raw'))); } catch (e) { } }
    return 'BANANA0-' + this.b64(raw);
  },
  async read(code) {
    code = (code || '').replace(/\s+/g, '');
    const m = code.match(/^BANANA([01])-([A-Za-z0-9_-]+)$/); if (!m) throw new Error('formato');
    let bytes = this.unb64(m[2]);
    if (m[1] === '1') bytes = await this.pipe(bytes, new DecompressionStream('deflate-raw'));
    const d = JSON.parse(new TextDecoder().decode(bytes));
    if (!d || typeof d !== 'object' || !d.chars || !d.worlds) throw new Error('conteudo');
    return d;
  },
  async copy() {
    Audio.play('click');
    const code = await this.make();
    let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { }
    msgBox('💾 Código de backup', `<p>${ok ? '<b>Copiado!</b> ' : ''}Guarde este código num lugar seguro (por exemplo, no app Notas ou mandando para você mesma no WhatsApp).</p>
      <textarea id="bkout" readonly rows="4" style="width:100%;font:12px monospace;border-radius:10px;padding:8px">${esc(code)}</textarea>
      <p class="muted" style="font-size:13px">Ele guarda tudo da sua conta de agora: moedas, bananas, evoluções, mundos, recordes e o ADMIN. Se jogar mais, copie um código novo depois.</p>`,
      [['Copiar de novo', 'grn', () => { try { navigator.clipboard.writeText(code); UI.toast('Copiado!', 'Código de backup copiado'); } catch (e) { } }], ['Fechar', 'pur']]);
    setTimeout(() => { const t = $('bkout'); if (t) { t.focus(); t.select(); } }, 60);
  },
  paste() {
    Audio.play('click');
    msgBox('📥 Colar código de backup', `<p>Cole aqui o código que você guardou. <b>A conta deste aparelho será trocada pela do código.</b></p>
      <textarea id="bkin" rows="4" placeholder="BANANA1-..." style="width:100%;font:12px monospace;border-radius:10px;padding:8px"></textarea>`,
      [['Restaurar', 'grn', () => this.restore()], ['Cancelar', 'pur']]);
    const t = $('bkin'); t.addEventListener('keydown', e => e.stopPropagation()); setTimeout(() => t.focus(), 60);
  },
  async restore() {
    const code = ($('bkin') && $('bkin').value) || '';
    let d; try { d = await this.read(code); } catch (e) {
      msgBox('📥 Código inválido', '<p>Esse código não funcionou. Confira se copiou ele inteiro, começando com <b>BANANA</b>.</p>', [['Tentar de novo', 'grn', () => this.paste()], ['Fechar', 'pur']]); return;
    }
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) { }
    loadSave(); writeSave(); for (const k in PORTRAIT) delete PORTRAIT[k]; for (const k in SPRITES.ch) delete SPRITES.ch[k];
    ensureDaily(); Audio.setOpts(save.settings); UI.coins(); if (typeof Admin !== 'undefined') Admin.badge();
    Audio.play('buy');
    msgBox('✅ Conta restaurada!', `<p>Tudo voltou: ${fmtN(save.coins)} moedas e ${CHARACTERS.filter(c => save.chars[c.id]).length} bananas.</p>`, [['Jogar!', 'grn', () => UI.go('title')]]);
  },
};
(function () {
  const nick = $('nick'), panel = nick && nick.closest('.panel');
  if (panel) panel.insertAdjacentHTML('afterend', `<div class="panel" id="bkpanel" style="margin-bottom:14px"><b style="color:var(--yel);font-size:18px">💾 Código de backup</b>
    <p class="muted" style="margin:4px 0 8px">Guarde sua conta num código. Se ela sumir ou você trocar de aparelho, é só colar o código.</p>
    <div class="row"><button class="btn sm grn" id="bkcopy">📋 Copiar meu código</button><button class="btn sm pur" id="bkpaste">📥 Colar um código</button></div></div>`);
  $('bkcopy').onclick = () => Backup.copy(); $('bkpaste').onclick = () => Backup.paste();
  // pede ao navegador para não apagar os dados do jogo quando faltar espaço
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
})();
