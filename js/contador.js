// ================== CONTADOR DE VISITAS (sem cadastro, hits.sh) ==================
// Cada aparelho conta só UMA vez (na primeira vez que abre o jogo).
// Depois disso o número não é carregado sozinho: aparece um botão "👥 Ver visitas".
// Tocar no botão mostra o total (o serviço soma +1 ao mostrar, por isso só carrega quando pedem).
// Se o serviço não responder, o contador some e o jogo segue normal.
'use strict';
(function () {
  const ver = document.getElementById('ver'); if (!ver) return;
  const KEY = 'bs_visita_contada';
  const box = document.createElement('div'); box.id = 'visitas';
  function load() {
    const img = new Image(); img.alt = 'visitas ao jogo'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
    img.onload = () => box.classList.add('on');
    img.onerror = () => box.remove();
    img.src = 'https://hits.sh/luciaocchialini-cmyk.github.io/banana-survivors.svg?view=total&label=' + encodeURIComponent('👥 visitas ao jogo') + '&color=ffb020&labelColor=5a2aa0';
    box.innerHTML = ''; box.appendChild(img);
  }
  let counted = false; try { counted = !!localStorage.getItem(KEY); } catch (e) { counted = true; }
  if (!counted) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) { } load(); }
  else {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = '👥 Ver visitas';
    b.style.cssText = 'font:inherit;font-size:11px;background:rgba(90,42,160,.85);color:#fff;border:2px solid #1a1024;border-radius:8px;padding:2px 8px;cursor:pointer';
    b.onclick = e => { e.stopPropagation(); load(); };
    box.appendChild(b); box.classList.add('on');
  }
  ver.appendChild(box);
})();
