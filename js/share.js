// Compartilhar pontuação: gera uma imagem do resultado e abre o "Compartilhar" do aparelho
'use strict';
const SHARE_URL = 'https://luciaocchialini-cmyk.github.io/banana-survivors/';

function scoreCard(e) {
  const S = 1080, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const ch = CH_BY_ID[e.char] || CH_BY_ID.classica, w = WORLDS[(e.world || 1) - 1];
  const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#7a3ad0'); g.addColorStop(1, '#22104a'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  x.save(); x.translate(S / 2, 470); for (let i = 0; i < 24; i++) { x.rotate(Math.PI / 12); x.fillStyle = i % 2 ? 'rgba(255,210,31,.10)' : 'rgba(255,255,255,.04)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(1100, -150); x.lineTo(1100, 150); x.fill(); } x.restore();
  x.strokeStyle = '#1a1024'; x.lineWidth = 28; x.strokeRect(14, 14, S - 28, S - 28); x.strokeStyle = '#ffd21f'; x.lineWidth = 12; x.strokeRect(34, 34, S - 68, S - 68);
  const txt = (t, px, y, size, col, stroke = 12, font = '"Lilita One",sans-serif') => { x.font = size + 'px ' + font; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = stroke; x.strokeStyle = '#1a1024'; x.strokeText(t, px, y); x.fillStyle = col; x.fillText(t, px, y); };
  const fit = (t, max, size) => { x.font = size + 'px "Lilita One",sans-serif'; while (size > 30 && x.measureText(t).width > max) { size -= 4; x.font = size + 'px "Lilita One",sans-serif'; } return size; };
  txt('BANANA', S / 2, 140, 96, '#ffd21f', 16); txt('SURVIVORS', S / 2, 215, 70, '#7dff4a', 14);
  try { const sp = makeBananaSprite(ch, 64, 5).c; x.drawImage(sp, S / 2 - 175, 225, 350, 350); } catch (err) { }
  const nick = (save.nick || '').trim() || 'Banana Anônima';
  const who = (save.admin ? '👑 ADMIN ' : '') + nick + ' fez';
  txt(who, S / 2, 625, fit(who, 900, 60), '#fff', 10);
  const sc = fmtN(e.score || 0) + ' pts'; txt(sc, S / 2, 750, fit(sc, 920, 140), '#ffd21f', 18);
  const info = [ch.name, w ? w.short : '', DIFF_SHORT[e.diff] || ''].filter(Boolean).join(' · ');
  txt(info, S / 2, 815, fit(info, 940, 40), '#fff', 8);
  const info2 = fmtT(e.time || 0) + ' · nível ' + (e.level || 0) + ' · ' + fmtN(e.kills || 0) + ' abates' + (e.won ? ' · VITÓRIA!' : '');
  txt(info2, S / 2, 865, fit(info2, 940, 36), '#d8c8ff', 8);
  x.save(); x.translate(S / 2, 950); x.rotate(-0.03); x.fillStyle = '#1a1024'; x.beginPath(); x.roundRect(-330, -48, 660, 96, 26); x.fill(); x.fillStyle = '#7dff4a'; x.beginPath(); x.roundRect(-322, -40, 644, 80, 22); x.fill();
  x.font = '50px "Lilita One",sans-serif'; x.textAlign = 'center'; x.fillStyle = '#1a1024'; x.fillText('CONSEGUE ME VENCER?', 0, 17); x.restore();
  x.font = '600 26px system-ui,sans-serif'; x.fillStyle = 'rgba(255,255,255,.8)'; x.textAlign = 'center'; x.fillText(SHARE_URL.replace('https://', ''), S / 2, 1035);
  return c;
}

function shareText(e) {
  const ch = CH_BY_ID[e.char] || CH_BY_ID.classica, w = WORLDS[(e.world || 1) - 1];
  return `🍌 Fiz ${fmtN(e.score || 0)} pontos no Banana Survivors com a ${ch.name}${w ? ' no mundo ' + w.short : ''}! Consegue me vencer? 😎`;
}

async function shareScore(e) {
  Audio.play('click');
  const text = shareText(e), full = text + '\n' + SHARE_URL;
  let canvas = null, file = null;
  try { canvas = scoreCard(e); const blob = await new Promise(r => canvas.toBlob(r, 'image/png')); if (blob) file = new File([blob], 'banana-survivors-pontos.png', { type: 'image/png' }); } catch (err) { }
  try {
    if (navigator.share) {
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], text: full });
      else await navigator.share({ title: 'Banana Survivors', text, url: SHARE_URL });
      UI.toast('Pontuação compartilhada!', 'Agora é ver se seu amigo te vence 😎');
      return;
    }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  // sem "Compartilhar" no aparelho: mostra a imagem e copia a mensagem
  let copied = false; try { await navigator.clipboard.writeText(full); copied = true; } catch (err) { }
  $('msgt').textContent = 'Desafie um amigo!';
  $('msgb').innerHTML = (canvas ? `<img src="${canvas.toDataURL('image/png')}" alt="Sua pontuação" style="width:min(320px,70vw);border-radius:14px;border:4px solid var(--out);display:block;margin:0 auto 10px">` : '') +
    `<p style="text-align:center">${copied ? '✅ Mensagem copiada! Cole no WhatsApp para seu amigo.' : 'Copie a mensagem abaixo e mande para seu amigo:'}</p><textarea readonly style="width:100%;min-height:90px;border-radius:12px;border:3px solid var(--out);padding:8px;font:14px system-ui" onclick="this.select()">${esc(full)}</textarea>` +
    (canvas ? '<p class="muted" style="text-align:center">Dica: segure o dedo na imagem para salvar.</p>' : '');
  $('msgbtns').innerHTML = '<button class="btn grn" id="msgok">OK</button>';
  $('msgok').onclick = () => { $('m-msg').classList.remove('on'); Audio.play('click'); };
  $('m-msg').classList.add('on');
}
