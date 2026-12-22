// ================== CONTADOR DE VISITAS (sem cadastro, hits.sh) ==================
// Cada vez que alguém abre o jogo conta +1. Mostra o total na tela inicial.
// Se o serviço não responder, o contador some e o jogo segue normal.
'use strict';
(function () {
  const ver = document.getElementById('ver'); if (!ver) return;
  const box = document.createElement('div'); box.id = 'visitas';
  const img = new Image(); img.alt = 'visitas ao jogo'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
  img.onload = () => box.classList.add('on');
  img.onerror = () => box.remove();
  img.src = 'https://hits.sh/luciaocchialini-cmyk.github.io/banana-survivors.svg?view=total&label=' + encodeURIComponent('👥 visitas ao jogo') + '&color=ffb020&labelColor=5a2aa0';
  box.appendChild(img); ver.appendChild(box);
})();
