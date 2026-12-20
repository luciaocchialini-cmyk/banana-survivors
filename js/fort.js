// Página "Fortaleça" — 3 páginas que passam arrastando o dedo, mostradas depois do carregamento (opcional)
(function () {
  const URL_JOGO = 'https://luciaocchialini-cmyk.github.io/banana-survivors/';
  const el = document.getElementById('fort'), track = document.getElementById('ftrack');
  const dots = [...el.querySelectorAll('.fdots i')], prev = document.getElementById('fprev'), next = document.getElementById('fnext');
  const msg = document.getElementById('fmsg');
  let page = 0, open = false, imgsDone = false;

  function pics() {
    if (imgsDone) return; imgsDone = true;
    const put = (sel, id, mirror) => el.querySelectorAll(sel).forEach(img => { try { const ch = CH_BY_ID[id] || CHARACTERS[0]; img.src = makeBananaSprite(ch, 64, 4).c.toDataURL(); if (mirror) img.style.transform = 'scaleX(-1)'; } catch (e) { img.remove(); } });
    put('.fb1', 'classica'); put('.fb2', 'ninja', true); put('.fb3', 'm_galactica'); put('.fb4', 'xmas_noel'); put('.fb5', 'm_fenix', true);
  }
  function setPage(p, smooth) {
    page = Math.max(0, Math.min(2, p));
    track.scrollTo({ left: page * track.clientWidth, behavior: smooth === false ? 'auto' : 'smooth' });
    paint();
  }
  function paint() {
    dots.forEach((d, i) => d.classList.toggle('on', i === page));
    prev.style.visibility = page > 0 ? 'visible' : 'hidden';
    next.style.visibility = page < 2 ? 'visible' : 'hidden';
  }
  let st;
  track.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const p = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (p !== page) { page = p; paint(); } }, 60); }, { passive: true });
  window.addEventListener('resize', () => { if (open) setPage(page, false); });
  prev.onclick = () => setPage(page - 1); next.onclick = () => setPage(page + 1);
  dots.forEach((d, i) => d.onclick = () => setPage(i));
  el.querySelectorAll('[data-fnext]').forEach(b => b.onclick = () => setPage(page + 1));

  function say(t) { msg.textContent = t; msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop'); }
  async function copy() {
    try { await navigator.clipboard.writeText(URL_JOGO); say('✅ Link copiado! Agora é só colar para os amigos.'); }
    catch (e) { const i = document.getElementById('flink'); i.focus(); i.select(); try { document.execCommand('copy'); say('✅ Link copiado!'); } catch (e2) { say('Segure o dedo no link para copiar.'); } }
  }
  document.getElementById('fcopy').onclick = copy;
  document.getElementById('fshare').onclick = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'Banana Survivors', text: '🍌 Joga Banana Survivors comigo! É grátis:', url: URL_JOGO }); say('💛 Valeu por compartilhar!'); }
      catch (e) { if (e && e.name !== 'AbortError') copy(); }
    } else copy();
  };
  document.getElementById('flink').value = URL_JOGO;

  function close() {
    if (!open) return; open = false; el.classList.add('out');
    try { Audio.play('click'); } catch (e) { }
    setTimeout(() => { el.style.display = 'none'; el.classList.remove('out', 'on'); }, 300);
  }
  el.querySelectorAll('[data-fclose]').forEach(b => b.onclick = close);
  window.addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'ArrowRight') { setPage(page + 1); e.stopPropagation(); }
    else if (e.key === 'ArrowLeft') { setPage(page - 1); e.stopPropagation(); }
    else if (e.key === 'Escape' || (e.key === 'Enter' && page === 2)) close();
  }, true);

  window.showFort = function () {
    pics(); open = true; el.style.display = 'flex'; el.classList.add('on');
    requestAnimationFrame(() => setPage(0, false));
  };
  window.closeFort = close;
})();
