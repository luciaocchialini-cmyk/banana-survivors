// BANANA SURVIVORS — 15 GALÁCTICAS NOVAS: 10 do Futebol Galáctico + 5 de Desenho Animado
// Compradas SÓ com 🥉 Troféus de Bronze, ganhos na Arena 3x3 (50 cada).
'use strict';
const GX_PRICE = 50;
// [id, nome, corpo, acessório, cara, arma, stats, especial, descEsp, fx, supremo, descSup, receita, descrição, [força,vida,moedas], grupo]
const GX_LIST = [
  ['gx_camisa10', 'Banana Camisa 10 Cósmica', '#ffd84a', 'gx_jersey10', 'cool', 'futebol', { might: 0.3, amount: 2, speed: 0.15 }, 'Drible Estelar', '+30% de dano, +2 projéteis e +15% de velocidade.', { dodge: 0.12 },
    'Golaço da Galáxia', 'Chuta 16 bolas de estrela na tela inteira e depois tudo explode.', [['boom', 16, '#ffffff'], ['nuke', 2.5]], 'A craque que joga com a camisa 10 do time das estrelas. Dribla até cometa.', [175, 160, 150], 'fut'],
  ['gx_goleira', 'Banana Goleira Estelar', '#ffe04a', 'gx_gloves', 'smug', 'guardia', { hp: 80, armor: 4, regen: 1.5 }, 'Defesa Impossível', '+80 de vida, +4 de armadura e regenera muita vida.', { dodge: 0.15 },
    'Muralha Galáctica', 'Fica invencível 3s, ganha escudo e empurra todos os monstros para longe.', [['invuln', 3], ['shield'], ['rings', 3, '#3affe0']], 'Nunca levou um gol em 100 anos-luz. Suas luvas brilham como estrelas.', [150, 200, 140], 'fut'],
  ['gx_artilheira', 'Banana Artilheira Cometa', '#ffd23a', 'gx_headband', 'angry', 'cometa', { might: 0.35, cooldown: -0.15 }, 'Chute de Cometa', '+35% de dano e lança 15% mais rápido.', { burnMult: 1.5 },
    'Bomba de Cometa', 'Um chute gigante acerta o monstro mais forte e 12 cometas caem na tela.', [['lance', 14], ['boom', 12, '#ff9a2a']], 'Faz gol de qualquer lugar do campo. A bola sai pegando fogo como um cometa.', [195, 150, 140], 'fut'],
  ['gx_zagueira', 'Banana Zagueira Asteroide', '#f0c83a', 'gx_shield', 'angry', 'martelo', { hp: 70, armor: 5, might: 0.15 }, 'Carrinho Perfeito', '+70 de vida, +5 de armadura e +15% de dano.', {},
    'Carrinho Espacial', 'Varre a tela com 5 carrinhos e congela os monstros por 3s.', [['slash', 5, '#c8a03a'], ['freeze', 3]], 'Dura como um asteroide. Nenhum atacante passa por ela.', [165, 195, 130], 'fut'],
  ['gx_capita', 'Banana Capitã da Galáxia', '#ffd21f', 'gx_armband', 'smug', 'divina', { might: 0.25, luck: 0.3, hp: 50 }, 'Liderança', '+25% de dano, +30% de sorte e +50 de vida.', { lifesteal: 0.02 },
    'Grito de Guerra', 'O time inteiro aparece: 3 guardas lutam ao seu lado e a tela explode.', [['nuke', 3], ['heal', 0.3], ['shield']], 'Usa a braçadeira de capitã do time das estrelas. Quando ela grita, o time vira.', [180, 175, 160], 'fut'],
  ['gx_tecnica', 'Banana Técnica Lunar', '#ffe05a', 'gx_coach', 'cool', 'lunar', { cooldown: -0.2, growth: 0.3, area: 0.2 }, 'Estratégia Perfeita', 'Lança 20% mais rápido, +30% de experiência e +20% de área.', {},
    'Tática da Lua', 'Congela o tempo por 4s e 6 raios lunares giram em volta de você.', [['freeze', 4], ['beams', 5, '#d8e0ff', 6, 520]], 'Treina o time das estrelas da Lua. Desenha jogadas que nem os monstros entendem.', [165, 160, 170], 'fut'],
  ['gx_juiza', 'Banana Juíza Nebulosa', '#ffd84a', 'gx_referee', 'angry', 'relampago', { might: 0.25, cooldown: -0.12 }, 'Cartão Vermelho', '+25% de dano e lança 12% mais rápido.', {},
    'Expulsão Geral', 'Apita e todos os monstros da tela levam cartão vermelho: dano enorme 3 vezes.', [['slash', 3, '#ff3a3a'], ['nuke', 2]], 'Apita os jogos mais difíceis do universo. Ninguém discute com ela.', [185, 150, 140], 'fut'],
  ['gx_torcedora', 'Banana Torcedora Supernova', '#ffe24a', 'gx_fan', 'crazy', 'confete', { amount: 2, luck: 0.25, greed: 0.3 }, 'Arquibancada Lotada', '+2 projéteis, +25% de sorte e +30% de moedas.', {},
    'Ola Galáctica', 'A torcida faz a ola: 6 ondas empurram os monstros e chovem moedas.', [['rings', 6, '#ff6bff'], ['coins', 20]], 'Nunca perdeu um jogo do time. Canta tão alto que dá para ouvir em Marte.', [160, 155, 190], 'fut'],
  ['gx_mascote', 'Banana Mascote do Universo', '#ffd03a', 'gx_mascot', 'happy', 'bigbang', { hp: 60, speed: 0.15, regen: 1 }, 'Alegria do Estádio', '+60 de vida, +15% de velocidade e regenera vida.', { dodge: 0.1 },
    'Dança do Mascote', 'Dança tanto que a tela inteira explode 3 vezes e você cura 40%.', [['nuke', 2, 3], ['heal', 0.4]], 'É a mascote oficial do campeonato das estrelas. Dança em todo gol.', [160, 190, 150], 'fut'],
  ['gx_bolaouro', 'Banana Bola de Ouro Galáctica', '#ffc21a', 'gx_trophy', 'cool', 'ouro', { might: 0.3, greed: 0.5, luck: 0.3 }, 'Melhor do Universo', '+30% de dano, +50% de moedas e +30% de sorte.', {},
    'Taça Dourada', 'Uma chuva de 20 taças douradas explode nos monstros e deixa um baú.', [['boom', 20, '#ffc21a'], ['coins', 25], ['chest']], 'Ganhou a Bola de Ouro das galáxias 7 vezes. Tem uma sala só de troféus.', [185, 160, 210], 'fut'],
  ['gx_antigo', 'Banana Desenho Antigo', '#f4f0e0', 'gx_oldtoon', 'happy', 'bumerangue', { speed: 0.25, amount: 2, might: 0.2 }, 'Pernas de Borracha', '+25% de velocidade, +2 projéteis e +20% de dano.', { dodge: 0.15 },
    'Cena Maluca', 'A tela fica em preto e branco: 4 golpes cortam tudo e os monstros congelam.', [['slash', 4, '#ffffff'], ['freeze', 3]], 'Saiu de um desenho animado de 100 anos atrás. Tudo nela é em preto e branco e pula como borracha.', [170, 165, 150], 'toon'],
  ['gx_fundomar', 'Banana do Fundo do Mar', '#ffe45a', 'gx_diver', 'crazy', 'onda', { area: 0.3, regen: 1, hp: 50 }, 'Vizinhança Marinha', '+30% de área, +50 de vida e regenera vida.', {},
    'Maremoto Animado', 'Sete ondas gigantes saem de você e bolhas curam 25% da vida.', [['rings', 7, '#3ab0ff'], ['heal', 0.25]], 'Mora numa casinha no fundo do mar, com capacete de mergulho e muitos amigos peixes. Sempre otimista!', [165, 180, 155], 'toon'],
  ['gx_heroina', 'Banana Super-Heroína', '#ffd84a', 'gx_hero', 'cool', 'laser', { might: 0.35, speed: 0.2, armor: 3 }, 'Superforça', '+35% de dano, +20% de velocidade e +3 de armadura.', {},
    'Raio de Heroína', 'Raios saem dos olhos e giram pela tela, e um supersoco acerta o chefão.', [['beams', 5, '#ff3a5a', 4, 650], ['lance', 12]], 'Protege o pomar desde o primeiro episódio. Voa, tem superforça e nunca chega atrasada.', [195, 170, 145], 'toon'],
  ['gx_robozinha', 'Banana Robozinha de Desenho', '#d8e0ec', 'gx_toonbot', 'robot', 'tesla', { cooldown: -0.2, armor: 4, amount: 1 }, 'Circuitos Turbo', 'Lança 20% mais rápido, +4 de armadura e +1 projétil.', {},
    'Modo Turbo', 'Lasers giram em volta de você e mísseis caem em 14 monstros.', [['beams', 5, '#3affff', 6, 480], ['boom', 14, '#ff9a2a']], 'Robozinha de desenho de sábado de manhã. Tem um parafuso solto, mas é a mais inteligente.', [180, 170, 150], 'toon'],
  ['gx_fada', 'Banana Fada Madrinha', '#ffd8f0', 'gx_fairy', 'happy', 'magica', { luck: 0.5, regen: 1.5, might: 0.2 }, 'Desejos Mágicos', '+50% de sorte, regenera muita vida e +20% de dano.', { lifesteal: 0.02 },
    'Três Desejos', 'Realiza 3 desejos: cura 50%, chove estrela nos monstros e aparece um baú.', [['heal', 0.5], ['boom', 15, '#ff9af0'], ['chest']], 'Fada madrinha de desenho, com varinha e coroa. Realiza desejos, mas às vezes entende tudo errado.', [170, 175, 175], 'toon'],
];
const GX_BY = {};
(function () {
  for (const [id, name, body, acc, face, weapon, stats, spn, spd, fx, sn, sd, rec, desc, at, grp] of GX_LIST) {
    const c = { id, name, rarity: 'galactica', body, acc, face, gx: grp, desc, stats, weapon,
      special: { name: spn, desc: spd, fx }, supreme: { id: 'sup_' + id, name: sn, desc: sd },
      unlock: { arena: GX_PRICE, text: `Compre com ${GX_PRICE} 🥉 Troféus de Bronze na Arena 3x3 (aba Jogar).` },
      attr: { forca: at[0], vida: at[1], moedas: at[2] } };
    CHARACTERS.push(c); CH_BY_ID[id] = c; GX_BY[id] = c;
    NY_SUP[id] = rec; NY_BY[c.supreme.id] = id;
  }
})();

// ================== ARTE ==================
(function () {
  const ln = (ctx, w, col, pts) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const onBody = (ctx, H, fn) => { ctx.save(); bananaPath(ctx, H); ctx.clip(); fn(); ctx.restore(); };
  const txt = (ctx, s, x, y, size, col) => { ctx.font = `bold ${size}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.22; ctx.strokeStyle = OUT; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); };
  const ball = (ctx, x, y, r, lw) => { circ(ctx, x, y, r); fs(ctx, '#fff', lw); ctx.save(); circ(ctx, x, y, r); ctx.clip(); ctx.fillStyle = OUT; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; ctx.lineTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); } ctx.fill(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; circ(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.3); ctx.fill(); } ctx.restore(); };
  const jersey = (ctx, H, col, col2, num) => onBody(ctx, H, () => { ctx.fillStyle = col; ctx.fillRect(-0.5 * H, 0.1 * H, H, 0.5 * H); ctx.fillStyle = col2; ctx.fillRect(-0.5 * H, 0.1 * H, H, 0.04 * H); if (num) txt(ctx, num, -0.03 * H, 0.27 * H, 0.15 * H, col2); });
  // brilho galáctico atrás de todas
  const galBack = (ctx, H) => { const g = ctx.createRadialGradient(0, 0, 0.2 * H, 0, 0, 0.72 * H); g.addColorStop(0, 'rgba(160,110,255,.45)'); g.addColorStop(1, 'rgba(60,40,200,0)'); ctx.fillStyle = g; circ(ctx, 0, 0, 0.72 * H); ctx.fill();
    const r = rng(9); ctx.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = (0.5 + r() * 0.15) * H; star(ctx, Math.cos(a) * d * 0.85, Math.sin(a) * d, (0.02 + r() * 0.02) * H, 0.008 * H, 4); ctx.fill(); } };
  const back = {
    gx_hero(ctx, H, lw) { ctx.beginPath(); ctx.moveTo(-0.24 * H, -0.18 * H); ctx.quadraticCurveTo(-0.6 * H, 0.3 * H, -0.5 * H, 0.62 * H); ctx.lineTo(0.42 * H, 0.62 * H); ctx.quadraticCurveTo(0.5 * H, 0.2 * H, 0.2 * H, -0.2 * H); ctx.closePath(); fs(ctx, '#e8243a', lw); },
    gx_fairy(ctx, H, lw) { for (const d of [-1, 1]) { ell(ctx, d * 0.36 * H, -0.12 * H, 0.18 * H, 0.26 * H, d * 0.5); fs(ctx, 'rgba(200,240,255,.75)', lw * 0.6); ell(ctx, d * 0.32 * H, 0.16 * H, 0.12 * H, 0.16 * H, -d * 0.4); fs(ctx, 'rgba(255,200,240,.75)', lw * 0.6); } },
    gx_fan(ctx, H, lw) { ln(ctx, lw * 0.6, '#6a3a1a', [[-0.36 * H, 0.3 * H], [-0.4 * H, -0.7 * H]]); ctx.beginPath(); ctx.moveTo(-0.4 * H, -0.7 * H); ctx.lineTo(-0.82 * H, -0.6 * H); ctx.lineTo(-0.4 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#3a8aff', lw * 0.6); star(ctx, -0.56 * H, -0.57 * H, 0.06 * H, 0.025 * H, 5); fs(ctx, '#ffd21f', 0); },
  };
  const front = {
    gx_jersey10(ctx, H, lw) { jersey(ctx, H, '#3a3aff', '#ffd21f', '10'); ball(ctx, 0.3 * H, 0.38 * H, 0.1 * H, lw * 0.5); },
    gx_gloves(ctx, H, lw) { jersey(ctx, H, '#7dff4a', '#1a1024', '1'); for (const [x, y] of [[-0.38, 0.08], [0.32, 0.04]]) { ell(ctx, x * H, y * H, 0.11 * H, 0.12 * H); fs(ctx, '#ff9a2a', lw * 0.7); ctx.fillStyle = '#fff'; ctx.fillRect((x - 0.08) * H, (y + 0.06) * H, 0.16 * H, 0.04 * H); } },
    gx_headband(ctx, H, lw) { jersey(ctx, H, '#e8243a', '#fff', '9'); rrect(ctx, -0.26 * H, -0.34 * H, 0.5 * H, 0.08 * H, 0.03 * H); fs(ctx, '#fff', lw * 0.5); ln(ctx, lw * 0.6, '#fff', [[0.22 * H, -0.3 * H], [0.36 * H, -0.24 * H]]);
      const g = ctx.createLinearGradient(0.5 * H, 0.2 * H, 0.2 * H, 0.45 * H); g.addColorStop(0, 'rgba(255,90,30,0)'); g.addColorStop(1, 'rgba(255,150,30,.9)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0.6 * H, 0.15 * H); ctx.lineTo(0.28 * H, 0.32 * H); ctx.lineTo(0.36 * H, 0.46 * H); ctx.fill(); ball(ctx, 0.3 * H, 0.4 * H, 0.09 * H, lw * 0.5); },
    gx_shield(ctx, H, lw) { jersey(ctx, H, '#2a2a3a', '#c8a03a', '4'); for (const x of [-0.14, 0.1]) { rrect(ctx, (x - 0.06) * H, 0.34 * H, 0.12 * H, 0.14 * H, 0.03 * H); fs(ctx, '#c8d0e0', lw * 0.5); } rrect(ctx, -0.22 * H, -0.5 * H, 0.46 * H, 0.14 * H, 0.06 * H); fs(ctx, '#8a7a6a', lw * 0.7); for (const x of [-0.12, 0.02, 0.14]) { circ(ctx, x * H, -0.43 * H, 0.025 * H); fs(ctx, '#5a4a3a', 0); } },
    gx_armband(ctx, H, lw) { jersey(ctx, H, '#7a1ab8', '#ffd21f', '5'); rrect(ctx, 0.12 * H, 0.0, 0.16 * H, 0.1 * H, 0.02 * H); fs(ctx, '#ffd21f', lw * 0.5); txt(ctx, 'C', 0.2 * H, 0.05 * H, 0.08 * H, '#7a1ab8'); star(ctx, 0.04 * H, -0.55 * H, 0.1 * H, 0.04 * H, 5); fs(ctx, '#ffd21f', lw * 0.5); },
    gx_coach(ctx, H, lw) { ctx.beginPath(); ctx.ellipse(0.02 * H, -0.42 * H, 0.24 * H, 0.12 * H, 0, Math.PI, 0); fs(ctx, '#2a5ac8', lw * 0.7); ell(ctx, 0.2 * H, -0.42 * H, 0.16 * H, 0.04 * H); fs(ctx, '#2a5ac8', lw * 0.6); ctx.beginPath(); ctx.arc(0.02 * H, -0.48 * H, 0.06 * H, Math.PI, 0); fs(ctx, '#d8e0ff', 0);
      rrect(ctx, 0.2 * H, 0.08 * H, 0.2 * H, 0.26 * H, 0.02 * H); fs(ctx, '#c88a4a', lw * 0.6); rrect(ctx, 0.22 * H, 0.12 * H, 0.16 * H, 0.2 * H, 0.01 * H); fs(ctx, '#fff', 0); ctx.strokeStyle = '#3a8aff'; ctx.lineWidth = 0.012 * H; for (const [a, b] of [[0.25, 0.18], [0.33, 0.26]]) { circ(ctx, a * H, b * H, 0.02 * H); ctx.stroke(); } ln(ctx, 0.012 * H, '#e8243a', [[0.26 * H, 0.26 * H], [0.34 * H, 0.18 * H]]); },
    gx_referee(ctx, H, lw) { onBody(ctx, H, () => { for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#1a1024'; ctx.fillRect((-0.5 + i * 0.125) * H, 0.1 * H, 0.125 * H, 0.5 * H); } }); ln(ctx, lw * 0.4, '#e8243a', [[-0.08 * H, 0.1 * H], [0.04 * H, 0.06 * H]]); rrect(ctx, 0.02 * H, 0.03 * H, 0.08 * H, 0.05 * H, 0.02 * H); fs(ctx, '#c8d0e0', lw * 0.4);
      ctx.save(); ctx.translate(0.36 * H, -0.06 * H); ctx.rotate(0.3); rrect(ctx, -0.05 * H, -0.08 * H, 0.1 * H, 0.15 * H, 0.015 * H); fs(ctx, '#ffd21f', lw * 0.4); ctx.translate(0.05 * H, 0.03 * H); rrect(ctx, -0.05 * H, -0.08 * H, 0.1 * H, 0.15 * H, 0.015 * H); fs(ctx, '#e8243a', lw * 0.4); ctx.restore(); },
    gx_fan(ctx, H, lw) { onBody(ctx, H, () => { for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#3a8aff'; ctx.fillRect((-0.5 + i * 0.17) * H, 0.04 * H, 0.17 * H, 0.1 * H); } }); ctx.save(); ctx.translate(0.36 * H, -0.12 * H); ctx.rotate(0.25); rrect(ctx, -0.07 * H, -0.04 * H, 0.14 * H, 0.2 * H, 0.04 * H); fs(ctx, '#ff3aaa', lw * 0.6); rrect(ctx, -0.025 * H, -0.2 * H, 0.05 * H, 0.18 * H, 0.025 * H); fs(ctx, '#ff3aaa', lw * 0.6); ctx.restore(); for (const [x, c] of [[-0.18, '#3a8aff'], [0.12, '#fff']]) { onBody(ctx, H, () => { ctx.fillStyle = c; ctx.fillRect(x * H, -0.2 * H, 0.04 * H, 0.05 * H); }); } },
    gx_mascot(ctx, H, lw) { for (const d of [-1, 1]) { circ(ctx, (0.04 + d * 0.17) * H, -0.44 * H, 0.09 * H); fs(ctx, '#ff9a2a', lw * 0.7); circ(ctx, (0.04 + d * 0.17) * H, -0.44 * H, 0.045 * H); fs(ctx, '#ffd8a0', 0); } jersey(ctx, H, '#ff9a2a', '#fff', ''); onBody(ctx, H, () => { ball(ctx, -0.04 * H, 0.27 * H, 0.08 * H, 0.01 * H); }); },
    gx_trophy(ctx, H, lw) { jersey(ctx, H, '#1a1024', '#ffc21a', '7'); ctx.beginPath(); ctx.moveTo(-0.12 * H, -0.74 * H); ctx.lineTo(0.2 * H, -0.74 * H); ctx.quadraticCurveTo(0.18 * H, -0.52 * H, 0.04 * H, -0.5 * H); ctx.quadraticCurveTo(-0.1 * H, -0.52 * H, -0.12 * H, -0.74 * H); fs(ctx, '#ffc21a', lw * 0.7); rrect(ctx, -0.04 * H, -0.5 * H, 0.16 * H, 0.06 * H, 0.015 * H); fs(ctx, '#c8901a', lw * 0.5); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc((0.04 + d * 0.16) * H, -0.67 * H, 0.05 * H, d > 0 ? -1.5 : 1.6, d > 0 ? 1.5 : 4.7); ctx.lineWidth = 0.025 * H; ctx.strokeStyle = '#ffc21a'; ctx.stroke(); } star(ctx, 0.04 * H, -0.65 * H, 0.04 * H, 0.016 * H, 5); fs(ctx, '#fff', 0); },
    gx_oldtoon(ctx, H, lw) { for (const [x, y] of [[-0.36, 0.14], [0.3, 0.1]]) { circ(ctx, x * H, y * H, 0.08 * H); fs(ctx, '#fff', lw * 0.7); ln(ctx, lw * 0.35, OUT, [[(x - 0.03) * H, (y - 0.02) * H], [(x - 0.03) * H, (y + 0.03) * H]]); ln(ctx, lw * 0.35, OUT, [[(x + 0.01) * H, (y - 0.02) * H], [(x + 0.01) * H, (y + 0.03) * H]]); } ctx.beginPath(); ctx.ellipse(0.04 * H, -0.44 * H, 0.2 * H, 0.05 * H, 0, 0, Math.PI * 2); fs(ctx, '#1a1024', lw * 0.6); rrect(ctx, -0.08 * H, -0.62 * H, 0.24 * H, 0.18 * H, 0.03 * H); fs(ctx, '#1a1024', lw * 0.6); ctx.fillStyle = '#fff'; ctx.fillRect(-0.08 * H, -0.5 * H, 0.24 * H, 0.03 * H); },
    gx_diver(ctx, H, lw) { circ(ctx, -0.02 * H, -0.08 * H, 0.32 * H); ctx.fillStyle = 'rgba(190,235,255,.35)'; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = lw * 0.4; ctx.strokeStyle = '#c8d0e0'; ctx.stroke(); ell(ctx, -0.14 * H, -0.22 * H, 0.05 * H, 0.09 * H, 0.5); fs(ctx, 'rgba(255,255,255,.6)', 0);
      rrect(ctx, -0.22 * H, 0.2 * H, 0.42 * H, 0.08 * H, 0.03 * H); fs(ctx, '#c8d0e0', lw * 0.6); star(ctx, 0.36 * H, 0.32 * H, 0.09 * H, 0.04 * H, 5); fs(ctx, '#ff7a9a', lw * 0.5);
      for (const [x, y, r] of [[0.3, -0.42, 0.035], [0.36, -0.52, 0.025], [0.28, -0.6, 0.02]]) { circ(ctx, x * H, y * H, r * H); fs(ctx, 'rgba(200,240,255,.85)', lw * 0.3); } },
    gx_hero(ctx, H, lw) { rrect(ctx, -0.26 * H, -0.17 * H, 0.46 * H, 0.1 * H, 0.04 * H); ctx.fillStyle = '#e8243a'; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'destination-over'; ctx.restore(); for (const x of [-0.14, 0.08]) { circ(ctx, x * H, -0.11 * H, 0.05 * H); fs(ctx, '#fff', 0); circ(ctx, x * H, -0.11 * H, 0.025 * H); fs(ctx, OUT, 0); }
      ctx.beginPath(); ctx.moveTo(-0.08 * H, 0.14 * H); ctx.lineTo(0.08 * H, 0.14 * H); ctx.lineTo(0.0, 0.3 * H); ctx.closePath(); fs(ctx, '#ffd21f', lw * 0.6); txt(ctx, 'B', 0, 0.19 * H, 0.08 * H, '#e8243a'); },
    gx_toonbot(ctx, H, lw) { ln(ctx, lw * 0.5, OUT, [[0.06 * H, -0.46 * H], [0.06 * H, -0.68 * H]]); circ(ctx, 0.06 * H, -0.7 * H, 0.05 * H); fs(ctx, '#ff3a4a', lw * 0.5); for (const [x, y] of [[-0.24, 0.2], [0.14, 0.32], [-0.06, 0.38]]) { circ(ctx, x * H, y * H, 0.03 * H); fs(ctx, '#8a8a9a', lw * 0.3); ln(ctx, 0.01 * H, OUT, [[(x - 0.02) * H, y * H], [(x + 0.02) * H, y * H]]); }
      onBody(ctx, H, () => { rrect(ctx, -0.18 * H, 0.08 * H, 0.26 * H, 0.14 * H, 0.03 * H); fs(ctx, '#1a1024', 0); for (let i = 0; i < 3; i++) { circ(ctx, (-0.12 + i * 0.07) * H, 0.15 * H, 0.02 * H); fs(ctx, ['#7dff4a', '#ffd21f', '#ff3a4a'][i], 0); } }); for (const d of [-1, 1]) { circ(ctx, (0.04 + d * 0.27) * H, -0.08 * H, 0.05 * H); fs(ctx, '#8a8a9a', lw * 0.5); } },
    gx_fairy(ctx, H, lw) { ctx.beginPath(); ctx.moveTo(-0.12 * H, -0.44 * H); ctx.lineTo(-0.08 * H, -0.58 * H); ctx.lineTo(-0.02 * H, -0.48 * H); ctx.lineTo(0.04 * H, -0.64 * H); ctx.lineTo(0.1 * H, -0.48 * H); ctx.lineTo(0.16 * H, -0.58 * H); ctx.lineTo(0.2 * H, -0.44 * H); ctx.closePath(); fs(ctx, '#ffd21f', lw * 0.6); circ(ctx, 0.04 * H, -0.62 * H, 0.025 * H); fs(ctx, '#ff6bff', 0);
      ln(ctx, lw * 0.6, '#c88a4a', [[0.24 * H, 0.22 * H], [0.42 * H, -0.18 * H]]); star(ctx, 0.43 * H, -0.22 * H, 0.09 * H, 0.04 * H, 5); fs(ctx, '#fff6a0', lw * 0.5); for (const [x, y] of [[0.5, -0.34], [0.34, -0.36], [0.54, -0.12]]) { star(ctx, x * H, y * H, 0.025 * H, 0.01 * H, 4); fs(ctx, '#fff', 0); } },
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (front[acc] || back[acc]) { galBack(ctx, H); if (back[acc]) back[acc](ctx, H, lw); return; } return oBack(ctx, H, acc, lw); };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) { if (front[acc]) return front[acc](ctx, H, lw); if (back[acc]) return; return oFront(ctx, H, acc, lw, body); };
})();

// ================== EVOLUÇÕES, HISTÓRIAS ==================
TK_EL.campo = { adj: 'do Campo', col: '#7dff4a' };
TK_EL.toon = { adj: 'Animada', col: '#ff9af0' };
const GX_EVO = {
  gx_camisa10: ['campo', 'rajada', 'chuva', 'lanca'], gx_goleira: ['campo', 'aura', 'guarda', 'prisao'], gx_artilheira: ['fogo', 'lanca', 'rajada', 'explosao'],
  gx_zagueira: ['terra', 'onda', 'guarda', 'prisao'], gx_capita: ['campo', 'guarda', 'aura', 'chuva'], gx_tecnica: ['estelar', 'prisao', 'orbita', 'lanca'],
  gx_juiza: ['raio', 'rajada', 'prisao', 'explosao'], gx_torcedora: ['campo', 'tesouro', 'onda', 'chuva'], gx_mascote: ['campo', 'aura', 'orbita', 'explosao'],
  gx_bolaouro: ['ouro', 'tesouro', 'lanca', 'chuva'], gx_antigo: ['toon', 'rajada', 'orbita', 'prisao'], gx_fundomar: ['agua', 'onda', 'aura', 'orbita'],
  gx_heroina: ['toon', 'lanca', 'rajada', 'explosao'], gx_robozinha: ['raio', 'orbita', 'chuva', 'guarda'], gx_fada: ['toon', 'aura', 'tesouro', 'chuva'],
};
for (const id in GX_EVO) {
  const ch = CH_BY_ID[id], [el, ...pows] = GX_EVO[id], E = TK_EL[el], short = ch.name.replace('Banana ', '');
  TK_CHARS[id] = GX_EVO[id];
  EVOS[id] = { token: true, el, pows, col: E.col, bodies: [ch.body, ch.body, ch.body], stages: pows.map((p, i) => ({ name: `${short} · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} ${E.adj}`, desc: TK_POW[p].d })) };
}
Object.assign(BIOS, {
  gx_camisa10: { de: 'Estádio dos Anéis de Saturno', txt: 'Aprendeu a driblar desviando de meteoros. Hoje é a camisa 10 do Galáctico Futebol Clube e faz gol de bicicleta em gravidade zero.', amiga: 'gx_capita', rival: 'gx_goleira', adora: 'Gol de bicicleta e torcida cantando.' },
  gx_goleira: { de: 'Gol da Via Láctea', txt: 'Treina pegando estrelas cadentes com as mãos. Diz que nenhum chute é impossível de defender, nem o da Camisa 10.', amiga: 'gx_zagueira', rival: 'gx_camisa10', adora: 'Pênaltis e luvas novas.' },
  gx_artilheira: { de: 'Cinturão de Cometas', txt: 'Chuta tão forte que a bola pega fogo como um cometa. É a maior artilheira da história das galáxias.', amiga: 'gx_camisa10', rival: 'gx_zagueira', adora: 'Gritar GOOOL até perder a voz.' },
  gx_zagueira: { de: 'Campo de Asteroides', txt: 'Cresceu no meio dos asteroides e ficou dura como eles. Se você quer passar por ela, é melhor dar a volta pela outra galáxia.', amiga: 'gx_goleira', rival: 'gx_artilheira', adora: 'Carrinho limpo e defesa perfeita.' },
  gx_capita: { de: 'Centro da Galáxia', txt: 'Foi escolhida capitã pelo time inteiro. Une todo mundo antes do jogo e nunca deixa ninguém desistir.', amiga: 'gx_camisa10', rival: 'gx_juiza', adora: 'Levantar a taça com o time.' },
  gx_tecnica: { de: 'Base Lunar', txt: 'Monta as táticas olhando as estrelas. Seu quadro tem jogadas que só fazem sentido em gravidade zero.', amiga: 'gx_capita', rival: 'gx_juiza', adora: 'Quadro de táticas e apito novo.' },
  gx_juiza: { de: 'Nebulosa do Apito', txt: 'Apita os jogos mais difíceis do universo. Já deu cartão vermelho até para um buraco negro.', amiga: 'gx_tecnica', rival: 'gx_torcedora', adora: 'Regras claras e cartões bem dados.' },
  gx_torcedora: { de: 'Arquibancada Supernova', txt: 'Vai a todos os jogos com bandeira, cachecol e luva gigante. Canta tão alto que dá para ouvir em Marte.', amiga: 'gx_mascote', rival: 'gx_juiza', adora: 'Hino do time e pipoca no estádio.' },
  gx_mascote: { de: 'Estádio dos Anéis de Saturno', txt: 'É a mascote oficial do campeonato das estrelas. Dança em cada gol e anima até o time que está perdendo.', amiga: 'gx_torcedora', rival: 'gx_tecnica', adora: 'Dancinhas e tirar foto com a torcida.' },
  gx_bolaouro: { de: 'Galeria dos Campeões', txt: 'Ganhou a Bola de Ouro das galáxias 7 vezes. Tem uma sala só de troféus, mas diz que o melhor prêmio é o time.', amiga: 'gx_capita', rival: 'gx_artilheira', adora: 'Taças brilhantes e fotos com o time.' },
  gx_antigo: { de: 'Rolo de Filme de 1928', txt: 'Saiu de um desenho animado em preto e branco de 100 anos atrás. Anda pulando como borracha e ainda acha que tudo tem trilha de piano.', amiga: 'gx_fada', rival: 'gx_robozinha', adora: 'Música de piano e trapalhadas.' },
  gx_fundomar: { de: 'Casinha no Fundo do Mar', txt: 'Mora numa casinha no fundo do mar com capacete de mergulho e muitos amigos peixes. Acorda todo dia dizendo "Hoje vai ser o melhor dia!".', amiga: 'cr_gotinha', rival: 'm_kraken', adora: 'Água-viva brilhante e cantar com os peixes.' },
  gx_heroina: { de: 'Cidade dos Quadrinhos', txt: 'Protege o pomar desde o primeiro episódio. Tem capa, máscara e um B no peito. Nunca perde, mas sempre termina o episódio com suspense.', amiga: 'gx_robozinha', rival: 'sombria', adora: 'Salvar o dia e voar entre prédios.' },
  gx_robozinha: { de: 'Laboratório do Sábado de Manhã', txt: 'Robozinha de desenho de sábado de manhã. Tem um parafuso solto que faz barulho, mas é a mais inteligente da turma.', amiga: 'gx_heroina', rival: 'gx_antigo', adora: 'Óleo quentinho e consertar coisas.' },
  gx_fada: { de: 'Castelo das Nuvens', txt: 'Fada madrinha de desenho, com varinha e coroa. Realiza desejos, mas às vezes entende tudo errado e transforma abóbora em banana.', amiga: 'gx_antigo', rival: 'm_ceifadora', adora: 'Brilho mágico e finais felizes.' },
});

// ================== TROFÉUS DE BRONZE 🥉 (Arena) E LOJA ==================
function arBronze() { return Arena.sv().bronze || 0; }
const GxShop = {
  buy(id) {
    const c = CH_BY_ID[id]; if (!c || !c.gx || save.chars[id]) return;
    if (arBronze() < GX_PRICE) { UI.toast('Troféus de Bronze insuficientes', `Faltam ${GX_PRICE - arBronze()} 🥉. Jogue na Arena 3x3 para ganhar!`); return; }
    UI.confirm(`Comprar a ${c.name} por ${GX_PRICE} 🥉 Troféus de Bronze?`, () => {
      if (arBronze() < GX_PRICE || save.chars[id]) return;
      Arena.sv().bronze = arBronze() - GX_PRICE; Audio.play('buy'); unlockChar(c); writeSave();
      if (STATE !== 'arena' && UI.screen === 'arena') Arena.renderMenu(); if (UI.screen === 'chars') UI.renderChars();
    });
  },
  html() {
    const b = arBronze(), grp = (g, t) => `<h4 class="gxg">${t}</h4><div class="gxgrid">${GX_LIST.filter(r => r[15] === g).map(r => { const id = r[0], o = save.chars[id];
      return `<div class="gxc ${o ? 'own' : ''}"><img src="${charPortrait(id)}" alt=""><b>${esc(CH_BY_ID[id].name.replace(/^Banana (?!do )/, ''))}</b>${o ? '<span class="gxok">✅ Sua</span>' : `<button class="btn sm" data-gxbuy="${id}" ${b < GX_PRICE ? 'disabled' : ''}>🥉 ${GX_PRICE}</button>`}</div>`; }).join('')}</div>`;
    return `<div class="panel gxshop"><div class="gxhead"><h3>🌌 Loja dos Galácticos</h3><div class="artro gxb"><b>🥉 ${b}</b><small>troféus de bronze</small></div></div>
      <p>Cada banana galáctica custa <b>${GX_PRICE} 🥉</b>. Toda partida da Arena dá troféus de bronze: <b>vitória +10</b>, empate +6, derrota +3 (e +1 por banana derrubada, até +5).</p>
      ${grp('fut', '⚽ Futebol Galáctico')}${grp('toon', '🎬 Desenho Animado')}</div>`;
  },
};
(function () {
  // menu da arena ganha a loja
  const oMenu = Arena.renderMenu;
  Arena.renderMenu = function () { oMenu.call(this); $('armenu').insertAdjacentHTML('beforeend', GxShop.html()); const h = $('armenu').querySelector('.arhead'); if (h) h.insertAdjacentHTML('beforeend', `<div class="artro gxb"><b>🥉 ${arBronze()}</b><small>bronze</small></div>`); };
  // prêmio de bronze no fim da partida
  const oFin = Arena.finish;
  Arena.finish = function (res) {
    const A = this.A; if (!A || A.over) return oFin.apply(this, arguments);
    const add = (res === 'win' ? 10 : res === 'draw' ? 6 : 3) + Math.min(5, A.me.kills), sv = this.sv();
    sv.bronze = (sv.bronze || 0) + add; A.bronzeAdd = add;
    const r = oFin.apply(this, arguments);
    return r;
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-gxbuy]'); if (b && !b.disabled) { e.stopPropagation(); GxShop.buy(b.dataset.gxbuy); } }, true);
  // detalhe da banana bloqueada
  const oDet = UI.charDetail;
  UI.charDetail = function (id) {
    const r = oDet.apply(this, arguments), c = CH_BY_ID[id];
    if (c && c.gx && !save.chars[id]) { const box = [...document.querySelectorAll('#chardetail .box')].find(b => b.textContent.startsWith('Como desbloquear')); if (box) box.outerHTML = `<button class="btn" style="width:100%;background:linear-gradient(#ffb03a,#e85a1a)" data-go="arena">🥉 Comprar na Arena 3x3 · ${GX_PRICE} troféus de bronze (você tem ${arBronze()})</button>`; }
    return r;
  };
  if (typeof Admin !== 'undefined' && Admin.grantAll) { const oG = Admin.grantAll; Admin.grantAll = function () { const r = oG.apply(this, arguments); Arena.sv().bronze = Math.max(arBronze(), 9999); writeSave(); return r; }; }
})();
