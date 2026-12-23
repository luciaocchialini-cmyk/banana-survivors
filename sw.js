// modo offline: guarda o jogo no aparelho. Online, sempre busca a versão mais nova primeiro.
const CACHE = 'banana-survivors-v43';
const FILES = ['./', 'index.html', 'manifest.json', 'thumb.jpg', 'og-image.png', 'og-natal.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'js/art.js', 'js/audio.js', 'js/cosmos.js', 'js/armas.js', 'js/armas_ic.js', 'js/armas_bal.js', 'js/data.js', 'js/loader.js', 'js/evolu.js', 'js/backup.js', 'js/ranked.js', 'js/admin.js', 'js/natal.js', 'js/tokens.js', 'js/mestria.js', 'js/anonovo.js', 'js/criaturas.js', 'js/arena.js', 'js/galacticos.js', 'js/online.js', 'js/divina.js', 'js/divinas2.js', 'js/futebol.js', 'js/contador.js', 'js/diario.js', 'js/lanc200.js', 'js/personagens200.js', 'js/ajudantes.js', 'js/evolucoes.js', 'js/trofeus.js', 'js/peerjs.min.js', 'js/fort.js', 'js/game.js', 'js/minigames.js', 'js/mythic.js', 'js/novos.js', 'js/rank.js', 'js/share.js', 'js/render.js', 'js/s2.js', 'js/towers.js', 'js/ui.js', 'js/xmas.js', 'js/xmasshop.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).hostname === 'hits.sh') return;
  const same = new URL(req.url).origin === self.location.origin;
  e.respondWith(fetch(req, same ? { cache: 'no-store' } : {}).then(res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
