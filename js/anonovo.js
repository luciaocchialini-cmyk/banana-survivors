// BANANA SURVIVORS — ANO NOVO 🎆: 30 bananas da virada, vendidas SÓ com tokens 💠 na Lojinha de Ano Novo
// Cada uma tem arte própria, lançamento inicial, especial, supremo, 3 evoluções (tokens), maestria e história.
'use strict';
const NY_PRICE = { comum: 500, rara: 800, epica: 1200, lendaria: 2000, mitica: 3000 };
function nyOpen() { return typeof tkEvent === 'function' ? tkEvent() : true; } // a lojinha segue o evento dos tokens

// ================== AS 30 BANANAS ==================
// [id, nome, raridade, corpo, acessório, cara, lançamento, stats, especial, fx, supremo, descSupremo, descrição, [força,vida,moedas]]
const NY_LIST = [
  ['ny_fogos', 'Banana Fogos', 'comum', '#ffd23a', 'nyrocket', 'crazy', 'fogueteira', { might: 0.1, cooldown: -0.05 }, 'Pavio Curto', '+10% de dano e lança 5% mais rápido.', {}, 'Show de Fogos', '12 fogos explodem em cima dos monstros da tela.', 'Nasceu dentro de uma caixa de fogos de artifício e nunca mais parou de estourar.', [112, 95, 100]],
  ['ny_confete', 'Banana Confete', 'comum', '#ffe04a', 'nyconfetti', 'happy', 'confete', { amount: 1, area: 0.05 }, 'Chuva Colorida', '+1 projétil e +5% de área.', {}, 'Tempestade de Confete', 'Uma chuva de papel picado corta todos os monstros da tela 3 vezes.', 'Joga confete em tudo: na festa, no café da manhã e nos monstros.', [100, 100, 104]],
  ['ny_chapeu', 'Banana Chapéu de Festa', 'comum', '#ffd84a', 'nyhat', 'happy', 'tripla', { luck: 0.1, hp: 10 }, 'Convidada de Honra', '+10% de sorte e +10 de vida.', {}, 'Festa Surpresa', 'Três anéis de festa empurram os monstros e você ganha um escudo.', 'Nunca perdeu uma festa. Chega primeiro e é a última a sair.', [102, 106, 102]],
  ['ny_lingua', 'Banana Língua de Sogra', 'comum', '#ffd03a', 'nyblower', 'crazy', 'chicote', { area: 0.15 }, 'Prrrrrrr!', '+15% de área dos golpes.', {}, 'Sopro da Sogra', 'Um sopro gigante empurra tudo para longe e congela por 2s.', 'Assopra a língua de sogra tão alto que espanta monstro do outro lado do pomar.', [104, 98, 100]],
  ['ny_serpentina', 'Banana Serpentina', 'comum', '#ffdc40', 'nystreamer', 'happy', 'ioio', { speed: 0.1, magnet: 0.2 }, 'Enrolada', '+10% de velocidade e +20% de ímã.', {}, 'Laço de Serpentina', 'Fitas coloridas giram em volta de você por 5 segundos cortando tudo.', 'Vive enrolada em fitas coloridas. Às vezes se enrola tanto que precisa de ajuda para sair.', [100, 100, 106]],
  ['ny_balao', 'Banana Balão', 'comum', '#ffe24a', 'nyballoon', 'happy', 'bumerangue', { speed: 0.08, hp: 15 }, 'Levinha', '+8% de velocidade e +15 de vida.', { dodge: 0.05 }, 'Estouro dos Balões', '10 balões estouram nos monstros e você fica invencível 2s.', 'Segurou tantos balões numa festa que saiu voando e foi parar no pomar.', [98, 108, 100]],
  ['ny_estrelinha', 'Banana Estrelinha', 'rara', '#ffe45a', 'nysparkler', 'happy', 'estelar', { might: 0.08, luck: 0.12 }, 'Faísca da Sorte', '+8% de dano e +12% de sorte.', { burnMult: 1.2 }, 'Faíscas Mágicas', '16 faíscas caem do céu e curam 15% da sua vida.', 'Acende uma estrelinha a cada desejo. Já acendeu tantas que perdeu a conta.', [110, 104, 108]],
  ['ny_contagem', 'Banana Contagem Regressiva', 'rara', '#ffd03a', 'nycount', 'cool', 'polvora', { cooldown: -0.1 }, '10, 9, 8...', 'Lança 10% mais rápido.', {}, '3, 2, 1... JÁ!', 'Conta até 3 e explode a tela inteira com dano enorme.', 'Sabe exatamente quantos segundos faltam para tudo. Nunca se atrasou na vida.', [118, 100, 100]],
  ['ny_relogio', 'Banana Relógio da Meia-Noite', 'rara', '#ffd848', 'nyclock', 'cool', 'relogio', { cooldown: -0.06, armor: 1 }, 'Badaladas', 'Lança 6% mais rápido e +1 de armadura.', {}, 'Doze Badaladas', 'O tempo para: os monstros congelam 4s e levam 12 golpes.', 'É o relógio da praça. Quando bate meia-noite, todo mundo grita "Feliz Ano Novo!".', [108, 112, 100]],
  ['ny_calendario', 'Banana Calendário', 'rara', '#ffe050', 'nycal', 'smug', 'frisbee', { growth: 0.1, greed: 0.1 }, 'Ano Novinho', '+10% de experiência e +10% de moedas.', {}, 'Virada de Página', 'Páginas gigantes voam pela tela e você ganha um baú.', 'Guarda todas as datas importantes. Seu dia favorito é 1º de janeiro, claro.', [102, 104, 116]],
  ['ny_dj', 'Banana DJ', 'rara', '#ffd23a', 'nydj', 'cool', 'arcoiris', { area: 0.12, speed: 0.06 }, 'Batida Forte', '+12% de área e +6% de velocidade.', {}, 'Drop do Grave', 'Cinco batidas fazem a tela tremer, empurram e machucam os monstros.', 'Toca na maior festa de Réveillon do pomar. Quando o grave cai, até os monstros dançam.', [114, 100, 104]],
  ['ny_purpurina', 'Banana Purpurina', 'rara', '#ffe86a', 'nyglitter', 'happy', 'cristal', { luck: 0.15, magnet: 0.25 }, 'Brilho Grudento', '+15% de sorte e +25% de ímã.', {}, 'Explosão de Glitter', 'Purpurina cega os monstros (congela 3s) e causa dano na tela.', 'Onde ela passa fica tudo brilhando por semanas. Ninguém consegue tirar a purpurina.', [104, 102, 112]],
  ['ny_bolo', 'Banana Bolo de Festa', 'rara', '#ffd848', 'nycake', 'happy', 'bolo', { hp: 30, regen: 0.4 }, 'Fatia Extra', '+30 de vida e regenera vida.', {}, 'Parabéns pra Você', 'Velas explodem em volta e você recupera 35% da vida.', 'Faz bolo para todo mundo no Ano Novo. A cobertura é de banana, claro.', [98, 128, 100]],
  ['ny_pipoca', 'Banana Pipoca', 'rara', '#ffe24a', 'nypopcorn', 'crazy', 'pipoca', { amount: 1, cooldown: -0.04 }, 'Ploc Ploc', '+1 projétil e lança 4% mais rápido.', {}, 'Panela Estourando', '20 pipocas estouram em cima dos monstros.', 'Assiste aos fogos comendo pipoca. Fica tão animada que as pipocas pulam sozinhas.', [112, 100, 102]],
  ['ny_disco', 'Banana Globo de Discoteca', 'epica', '#d8e0ec', 'nydisco', 'cool', 'laser', { might: 0.12, area: 0.1 }, 'Luzes da Pista', '+12% de dano e +10% de área.', {}, 'Pista de Dança', 'Raios de luz giram em volta de você por 5 segundos.', 'Vive pendurada no teto do salão. Quando gira, espalha luz colorida em todo mundo.', [122, 108, 108]],
  ['ny_karaoke', 'Banana Karaokê', 'epica', '#ffd03a', 'nymic', 'happy', 'onda', { area: 0.15, hp: 20 }, 'Voz Potente', '+15% de área e +20 de vida.', {}, 'Nota Altíssima', 'Um agudo enorme empurra, machuca e congela os monstros por 2s.', 'Canta no karaokê até o amanhecer. A nota mais alta já trincou um vidro.', [116, 116, 104]],
  ['ny_uvas', 'Banana 12 Uvas', 'epica', '#ffd84a', 'nygrapes', 'smug', 'estilingue', { luck: 0.2, amount: 1 }, '12 Desejos', '+20% de sorte e +1 projétil.', {}, 'Doze Desejos', '12 uvas explodem nos monstros e cada uma pode soltar uma moeda.', 'Come 12 uvas à meia-noite e faz um desejo para cada uma. Ninguém sabe os desejos.', [114, 108, 118]],
  ['ny_ondas', 'Banana Sete Ondas', 'epica', '#ffe04a', 'nysurf', 'happy', 'tsunami', { speed: 0.12, regen: 0.3 }, 'Pulando Ondinhas', '+12% de velocidade e regenera vida.', { dodge: 0.06 }, 'Sete Ondas', 'Sete ondas gigantes saem de você, uma atrás da outra.', 'Pula sete ondinhas na praia toda virada de ano para dar sorte.', [116, 114, 104]],
  ['ny_lentilha', 'Banana Lentilha da Sorte', 'epica', '#ffd23a', 'nylentil', 'smug', 'ouro', { greed: 0.3, luck: 0.1 }, 'Prato da Fartura', '+30% de moedas e +10% de sorte.', {}, 'Fartura', 'Uma chuva de moedas e um baú aparecem perto de você.', 'Diz que quem come lentilha na virada fica rico. Já tem um cofre cheio.', [104, 108, 140]],
  ['ny_praia', 'Banana Réveillon na Praia', 'epica', '#ffe25a', 'nybeach', 'cool', 'pistolagua', { speed: 0.1, cooldown: -0.08 }, 'Pé na Areia', '+10% de velocidade e lança 8% mais rápido.', {}, 'Maré Alta', 'Ondas empurram os monstros e você fica com escudo e cura 20%.', 'Passa a virada de branco, na areia, vendo os fogos refletindo no mar.', [116, 110, 108]],
  ['ny_champanhe', 'Banana Champanhe de Uva', 'epica', '#ffd848', 'nybottle', 'crazy', 'bolha', { might: 0.1, area: 0.12 }, 'Borbulhante', '+10% de dano e +12% de área. (É suco de uva!)', {}, 'Rolha Voadora', 'POP! A rolha explode no maior monstro e as bolhas acertam a tela toda.', 'Uma garrafa de suco de uva com gás. Quando a rolha voa, a festa começa.', [120, 104, 106]],
  ['ny_lanterna', 'Banana Lanterna da Sorte', 'epica', '#ffd040', 'nylantern', 'happy', 'flamejante', { luck: 0.15, regen: 0.3 }, 'Luz que Guia', '+15% de sorte e regenera vida.', { burnMult: 1.3 }, 'Lanternas no Céu', '10 lanternas sobem e caem como bolas de fogo nos monstros.', 'Solta lanternas de papel no céu para iluminar o caminho do ano novo.', [118, 110, 110]],
  ['ny_fogosdourados', 'Banana Fogos Dourados', 'lendaria', '#ffc21a', 'nygoldspark', 'cool', 'meteoro', { might: 0.18, amount: 1 }, 'Chuva de Ouro', '+18% de dano e +1 projétil.', {}, 'Grande Final', '20 fogos dourados explodem na tela e deixam moedas.', 'É o último fogo da noite, o maior e mais bonito. Todo mundo espera por ela.', [132, 110, 120]],
  ['ny_primeirosol', 'Banana Primeiro Sol', 'lendaria', '#ffb52a', 'nysun', 'happy', 'solar', { regen: 0.8, hp: 30, might: 0.1 }, 'Amanhecer', 'Regenera muita vida, +30 de vida e +10% de dano.', {}, 'Nascer do Sol', 'Luz quente fere a tela toda 3 vezes e cura 40% da vida.', 'Acorda bem cedo no dia 1º para ver o primeiro sol do ano nascer.', [124, 140, 108]],
  ['ny_ampulheta', 'Banana Ampulheta', 'lendaria', '#ffd84a', 'nyhourglass', 'smug', 'ampulheta', { cooldown: -0.12, growth: 0.1 }, 'Areia do Tempo', 'Lança 12% mais rápido e +10% de experiência.', {}, 'Tempo Parado', 'Congela o tempo por 5s, cura 20% e acerta todos os monstros.', 'Vira a ampulheta e o tempo obedece. Já fez um minuto durar uma hora.', [122, 120, 112]],
  ['ny_desejo', 'Banana Desejo', 'lendaria', '#fff0a0', 'nywish', 'happy', 'cometa', { luck: 0.3, greed: 0.15 }, 'Pedido Atendido', '+30% de sorte e +15% de moedas.', { dodge: 0.08 }, 'Estrela Cadente', 'Estrelas cadentes caem na tela, você ganha escudo e um baú.', 'Nasceu de um pedido feito numa estrela cadente. Realiza um desejo por ano.', [120, 118, 130]],
  ['ny_neon', 'Banana Neon', 'lendaria', '#2a2050', 'nyneon', 'cool', 'plasma', { might: 0.15, speed: 0.12 }, 'Luz Elétrica', '+15% de dano e +12% de velocidade.', {}, 'Rave de Neon', 'Lasers de neon giram em volta de você e a tela pisca de dano.', 'Só aparece quando as luzes se apagam. Brilha rosa, azul e verde no escuro.', [130, 108, 110]],
  ['ny_rainha', 'Banana Rainha da Virada', 'mitica', '#ffd21f', 'nyqueen', 'smug', 'divina', { might: 0.2, hp: 40, greed: 0.2, armor: 1 }, 'Majestade da Festa', '+20% de dano, +40 de vida, +20% de moedas e +1 de armadura.', { lifesteal: 0.02 }, 'Coroação do Ano', 'Fogos reais explodem a tela, você fica invencível e ganha moedas.', 'Foi coroada na virada mais famosa de todas. Comanda a festa do pomar inteiro.', [140, 145, 140]],
  ['ny_cometa', 'Banana Cometa do Ano Novo', 'mitica', '#fff4b0', 'nycomet', 'cool', 'constelacao', { speed: 0.2, might: 0.18, amount: 1 }, 'Rastro Brilhante', '+20% de velocidade, +18% de dano e +1 projétil.', { dodge: 0.08 }, 'Passagem do Cometa', 'Cometas atravessam a tela, depois tudo congela e explode.', 'Passa pelo céu só uma vez por ano, bem na hora da virada.', [145, 130, 130]],
  ['ny_eterna', 'Banana Meia-Noite Eterna', 'mitica', '#24245a', 'nymidnight', 'evil', 'eclipse', { might: 0.22, cooldown: -0.1, hp: 30 }, 'Noite Sem Fim', '+22% de dano, lança 10% mais rápido e +30 de vida.', { lifesteal: 0.03 }, 'Meia-Noite Para Sempre', 'A tela escurece, os monstros congelam 4s e levam golpes de estrelas.', 'Ficou presa no segundo exato da meia-noite. Para ela, o Ano Novo nunca acaba.', [150, 135, 125]],
];
// receitas dos supremos (golpes combinados)
const NY_SUP = {
  ny_fogos: [['boom', 12, '#ff5a3a']], ny_confete: [['slash', 3, '#ff6bff']], ny_chapeu: [['rings', 3, '#4fb3ff'], ['shield']],
  ny_lingua: [['rings', 1, '#ff3a8a', 600], ['freeze', 2]], ny_serpentina: [['beams', 5, '#7dff4a', 8, 260]], ny_balao: [['boom', 10, '#ff4a6a'], ['invuln', 2]],
  ny_estrelinha: [['boom', 16, '#ffe14a'], ['heal', 0.15]], ny_contagem: [['nuke', 3]], ny_relogio: [['freeze', 4], ['slash', 12, '#ffd21f']],
  ny_calendario: [['slash', 4, '#ffffff'], ['chest']], ny_dj: [['rings', 5, '#c26bff']], ny_purpurina: [['freeze', 3], ['slash', 2, '#ff9af0']],
  ny_bolo: [['rings', 2, '#ff9af0'], ['heal', 0.35]], ny_pipoca: [['boom', 20, '#fff6d0']], ny_disco: [['beams', 5, '#bfe9ff', 6, 600]],
  ny_karaoke: [['rings', 2, '#ff5aa0'], ['freeze', 2]], ny_uvas: [['boom', 12, '#8a3ad8'], ['coins', 12]], ny_ondas: [['rings', 7, '#3ab0ff']],
  ny_lentilha: [['coins', 30], ['chest']], ny_praia: [['rings', 3, '#3ab0ff'], ['shield'], ['heal', 0.2]], ny_champanhe: [['lance', 8], ['slash', 2, '#e0d0ff']],
  ny_lanterna: [['boom', 10, '#ff6a1a']], ny_fogosdourados: [['boom', 20, '#ffc21a'], ['coins', 15]], ny_primeirosol: [['nuke', 1.6, 3], ['heal', 0.4]],
  ny_ampulheta: [['freeze', 5], ['heal', 0.2], ['slash', 2, '#ffd84a']], ny_desejo: [['boom', 14, '#fff0a0'], ['shield'], ['chest']],
  ny_neon: [['beams', 6, '#ff3aff', 6, 520], ['slash', 3, '#3affff']], ny_rainha: [['nuke', 3.5], ['invuln', 3], ['coins', 20]],
  ny_cometa: [['boom', 14, '#bfe9ff'], ['freeze', 3], ['nuke', 2.5]], ny_eterna: [['freeze', 4], ['boom', 18, '#9a8aff'], ['heal', 0.15]],
};
const NY_BY = {};
(function () {
  for (const [id, name, rarity, body, acc, face, weapon, stats, spn, spd, fx, sn, sd, desc, at] of NY_LIST) {
    const c = { id, name, rarity, body, acc, face, ny: true, desc, stats, weapon,
      special: { name: spn, desc: spd, fx }, supreme: { id: 'ny_' + id.slice(3), name: sn, desc: sd },
      unlock: { ny: NY_PRICE[rarity], text: 'Compre na 🎆 Lojinha de Ano Novo com ' + NY_PRICE[rarity] + ' tokens 💠 (só até 07/01).' },
      attr: { forca: at[0], vida: at[1], moedas: at[2] } };
    CHARACTERS.push(c); CH_BY_ID[id] = c; NY_BY[c.supreme.id] = id;
  }
})();

// ================== ARTE DOS ACESSÓRIOS ==================
(function () {
  const ln = (ctx, w, col, pts) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const onBody = (ctx, H, fn) => { ctx.save(); bananaPath(ctx, H); ctx.clip(); fn(); ctx.restore(); };
  const RB = ['#ff3a5a', '#4fb3ff', '#7dff4a', '#ffd21f', '#ff6bff', '#ff9a2a'];
  const back = {
    nyballoon(ctx, H, lw) {
      const bs = [[-0.42, -0.72, '#ff3a5a'], [-0.12, -0.86, '#4fb3ff'], [0.2, -0.74, '#ffd21f']];
      for (const [x, y] of bs) ln(ctx, lw * 0.35, '#3a2a3a', [[x * H, y * H + 0.14 * H], [-0.28 * H, 0.1 * H]]);
      for (const [x, y, c] of bs) { ell(ctx, x * H, y * H, 0.13 * H, 0.16 * H); fs(ctx, c, lw * 0.7); ell(ctx, (x - 0.04) * H, (y - 0.06) * H, 0.03 * H, 0.05 * H, -0.4); fs(ctx, 'rgba(255,255,255,.7)', 0); }
    },
    nysurf(ctx, H, lw) {
      ell(ctx, 0.3 * H, -0.08 * H, 0.14 * H, 0.56 * H, 0.35); fs(ctx, '#3ab0ff', lw);
      ctx.save(); ell(ctx, 0.3 * H, -0.08 * H, 0.14 * H, 0.56 * H, 0.35); ctx.clip(); ctx.fillStyle = '#fff'; ctx.save(); ctx.translate(0.3 * H, -0.08 * H); ctx.rotate(0.35); ctx.fillRect(-0.02 * H, -0.6 * H, 0.04 * H, 1.2 * H); ctx.restore(); ctx.restore();
    },
    nylantern(ctx, H, lw) {
      ln(ctx, lw * 0.6, '#6a3a1a', [[0.32 * H, 0.3 * H], [0.36 * H, -0.62 * H], [0.5 * H, -0.62 * H]]);
      ell(ctx, 0.5 * H, -0.4 * H, 0.14 * H, 0.17 * H); fs(ctx, '#e8243a', lw * 0.8);
      ctx.fillStyle = 'rgba(255,220,90,.55)'; ell(ctx, 0.5 * H, -0.4 * H, 0.08 * H, 0.12 * H); ctx.fill();
      for (const y of [-0.58, -0.24]) { rrect(ctx, 0.42 * H, (y - 0.02) * H, 0.16 * H, 0.04 * H, 0.01 * H); fs(ctx, '#ffd21f', lw * 0.4); }
      ln(ctx, lw * 0.5, '#ffd21f', [[0.5 * H, -0.22 * H], [0.5 * H, -0.12 * H]]);
    },
    nysun(ctx, H) {
      const g = ctx.createRadialGradient(0, -0.1 * H, 0.1 * H, 0, -0.1 * H, 0.85 * H);
      g.addColorStop(0, 'rgba(255,190,60,.9)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(Math.cos(a - 0.13) * 0.3 * H, -0.1 * H + Math.sin(a - 0.13) * 0.3 * H); ctx.lineTo(Math.cos(a) * 0.82 * H, -0.1 * H + Math.sin(a) * 0.82 * H); ctx.lineTo(Math.cos(a + 0.13) * 0.3 * H, -0.1 * H + Math.sin(a + 0.13) * 0.3 * H); ctx.fill(); }
      circ(ctx, 0, -0.1 * H, 0.5 * H); ctx.fill();
    },
    nyqueen(ctx, H, lw) {
      ctx.beginPath(); ctx.moveTo(-0.3 * H, -0.2 * H); ctx.quadraticCurveTo(-0.56 * H, 0.3 * H, -0.42 * H, 0.6 * H); ctx.lineTo(0.42 * H, 0.6 * H); ctx.quadraticCurveTo(0.52 * H, 0.2 * H, 0.26 * H, -0.2 * H); ctx.closePath(); fs(ctx, '#7a1ab8', lw);
      rrect(ctx, -0.44 * H, 0.52 * H, 0.88 * H, 0.08 * H, 0.03 * H); fs(ctx, '#fff', lw * 0.5);
      ctx.fillStyle = '#1a1024'; for (let i = 0; i < 6; i++) { circ(ctx, (-0.36 + i * 0.145) * H, 0.56 * H, 0.012 * H); ctx.fill(); }
    },
    nycomet(ctx, H) {
      const g = ctx.createLinearGradient(-0.2 * H, -0.2 * H, -0.9 * H, 0.7 * H);
      g.addColorStop(0, 'rgba(190,233,255,.9)'); g.addColorStop(0.5, 'rgba(160,140,255,.5)'); g.addColorStop(1, 'rgba(160,140,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0.05 * H, -0.48 * H); ctx.quadraticCurveTo(-0.7 * H, -0.2 * H, -0.92 * H, 0.75 * H); ctx.quadraticCurveTo(-0.2 * H, 0.3 * H, 0.25 * H, -0.2 * H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; for (const [x, y] of [[-0.5, 0.1], [-0.7, 0.5], [-0.35, -0.15], [-0.62, 0.25]]) { star(ctx, x * H, y * H, 0.04 * H, 0.015 * H, 4); ctx.fill(); }
    },
    nyneon(ctx, H) {
      ctx.save(); ctx.shadowColor = '#ff3aff'; ctx.shadowBlur = 0.2 * H; bananaPath(ctx, H); ctx.lineWidth = 0.08 * H; ctx.strokeStyle = '#ff3aff'; ctx.stroke(); ctx.restore();
    },
    nymidnight(ctx, H) {
      const g = ctx.createRadialGradient(0, 0, 0.2 * H, 0, 0, 0.75 * H); g.addColorStop(0, 'rgba(80,70,200,.6)'); g.addColorStop(1, 'rgba(40,30,120,0)');
      ctx.fillStyle = g; circ(ctx, 0, 0, 0.75 * H); ctx.fill();
    },
    nygoldspark(ctx, H) {
      const g = ctx.createRadialGradient(0, -0.62 * H, 0, 0, -0.62 * H, 0.4 * H); g.addColorStop(0, 'rgba(255,210,60,.8)'); g.addColorStop(1, 'rgba(255,210,60,0)');
      ctx.fillStyle = g; circ(ctx, 0, -0.62 * H, 0.4 * H); ctx.fill();
    },
  };
  const front = {
    nyrocket(ctx, H, lw) {
      ctx.save(); ctx.translate(0.1 * H, -0.56 * H); ctx.rotate(0.35);
      // chama
      ell(ctx, 0, 0.2 * H, 0.06 * H, 0.1 * H); fs(ctx, '#ff9a2a', 0); ell(ctx, 0, 0.18 * H, 0.03 * H, 0.06 * H); fs(ctx, '#fff15a', 0);
      rrect(ctx, -0.07 * H, -0.14 * H, 0.14 * H, 0.3 * H, 0.03 * H); fs(ctx, '#e8243a', lw * 0.8);
      ctx.fillStyle = '#fff'; ctx.fillRect(-0.07 * H, -0.02 * H, 0.14 * H, 0.04 * H);
      ctx.beginPath(); ctx.moveTo(-0.08 * H, -0.14 * H); ctx.lineTo(0, -0.28 * H); ctx.lineTo(0.08 * H, -0.14 * H); ctx.closePath(); fs(ctx, '#ffd21f', lw * 0.8);
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 0.07 * H, 0.06 * H); ctx.lineTo(d * 0.14 * H, 0.17 * H); ctx.lineTo(d * 0.07 * H, 0.15 * H); ctx.closePath(); fs(ctx, '#4fb3ff', lw * 0.6); }
      ctx.restore();
    },
    nyconfetti(ctx, H, lw) {
      const r = rng(7); onBody(ctx, H, () => { for (let i = 0; i < 26; i++) { ctx.save(); ctx.translate((r() - 0.5) * 0.7 * H, (r() * 0.6 + 0.12) * H); ctx.rotate(r() * 6); ctx.fillStyle = RB[i % 6]; ctx.fillRect(-0.02 * H, -0.01 * H, 0.04 * H, 0.02 * H); ctx.restore(); } });
      const r2 = rng(3); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate((r2() - 0.5) * 1.0 * H, (-0.5 - r2() * 0.1) * H + (i % 3) * 0.07 * H); ctx.rotate(r2() * 6); rrect(ctx, -0.03 * H, -0.015 * H, 0.06 * H, 0.03 * H, 0.005 * H); fs(ctx, RB[i % 6], lw * 0.25); ctx.restore(); }
    },
    nyhat(ctx, H, lw) {
      ctx.save(); ctx.translate(0.05 * H, -0.42 * H); ctx.rotate(0.15);
      ctx.beginPath(); ctx.moveTo(-0.17 * H, 0); ctx.lineTo(0, -0.38 * H); ctx.lineTo(0.17 * H, 0); ctx.closePath(); fs(ctx, '#4fb3ff', lw);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-0.17 * H, 0); ctx.lineTo(0, -0.38 * H); ctx.lineTo(0.17 * H, 0); ctx.closePath(); ctx.clip();
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#ffd21f' : '#ff3a8a'; ctx.beginPath(); ctx.moveTo(-0.3 * H, (-0.05 - i * 0.1) * H); ctx.lineTo(0.3 * H, (-0.11 - i * 0.1) * H); ctx.lineTo(0.3 * H, (-0.15 - i * 0.1) * H); ctx.lineTo(-0.3 * H, (-0.09 - i * 0.1) * H); ctx.fill(); }
      ctx.restore();
      for (let i = 0; i < 6; i++) { circ(ctx, Math.cos(i) * 0.05 * H, -0.4 * H + Math.sin(i) * 0.04 * H, 0.04 * H); fs(ctx, RB[i], 0); }
      ctx.restore();
      ln(ctx, lw * 0.3, '#fff', [[-0.12 * H, -0.42 * H], [-0.2 * H, -0.05 * H]]);
    },
    nyblower(ctx, H, lw) {
      ctx.lineCap = 'round';
      ln(ctx, 0.11 * H, OUT, [[-0.02 * H, 0.06 * H], [0.42 * H, 0.0]]);
      ln(ctx, 0.08 * H, '#ff3a8a', [[-0.02 * H, 0.06 * H], [0.42 * H, 0.0]]);
      for (let i = 0; i < 4; i++) ln(ctx, 0.02 * H, '#ffd21f', [[(0.08 + i * 0.09) * H, (0.08 - i * 0.012) * H], [(0.08 + i * 0.09) * H, (0.02 - i * 0.012) * H]]);
      ctx.beginPath(); ctx.arc(0.46 * H, -0.06 * H, 0.07 * H, Math.PI * 0.5, Math.PI * 2.1); ctx.lineWidth = 0.08 * H; ctx.strokeStyle = '#ff3a8a'; ctx.stroke();
      ell(ctx, -0.04 * H, 0.08 * H, 0.06 * H, 0.04 * H); fs(ctx, '#fff', lw * 0.5);
    },
    nystreamer(ctx, H, lw) {
      onBody(ctx, H, () => { for (let k = 0; k < 3; k++) { ctx.lineWidth = 0.045 * H; ctx.strokeStyle = RB[k * 2]; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = (-0.4 + i * 0.04) * H, y = (0.1 + k * 0.13 + Math.sin(i * 1.2 + k) * 0.04 + i * 0.006) * H; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } });
      for (let k = 0; k < 2; k++) { ctx.lineWidth = 0.04 * H; ctx.strokeStyle = RB[k * 2 + 1]; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const a = i * 0.5, x = (0.12 - k * 0.2 + Math.cos(a) * 0.06) * H, y = (-0.46 - i * 0.025 + Math.sin(a) * 0.03) * H; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    },
    nysparkler(ctx, H, lw) {
      ln(ctx, lw * 0.6, '#8a8a9a', [[0.2 * H, 0.2 * H], [0.42 * H, -0.3 * H]]);
      const g = ctx.createRadialGradient(0.42 * H, -0.32 * H, 0, 0.42 * H, -0.32 * H, 0.2 * H); g.addColorStop(0, 'rgba(255,240,150,.95)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; circ(ctx, 0.42 * H, -0.32 * H, 0.2 * H); ctx.fill();
      for (let i = 0; i < 10; i++) { const a = i * 0.63; ln(ctx, 0.012 * H, i % 2 ? '#fff' : '#ffd21f', [[0.42 * H + Math.cos(a) * 0.05 * H, -0.32 * H + Math.sin(a) * 0.05 * H], [0.42 * H + Math.cos(a) * 0.17 * H, -0.32 * H + Math.sin(a) * 0.17 * H]]); }
      star(ctx, 0.42 * H, -0.32 * H, 0.06 * H, 0.025 * H, 6); fs(ctx, '#fff', 0);
    },
    nycount(ctx, H, lw) {
      rrect(ctx, -0.22 * H, 0.1 * H, 0.38 * H, 0.2 * H, 0.03 * H); fs(ctx, '#1a1024', lw * 0.7);
      ctx.fillStyle = '#ff3a4a'; ctx.font = `bold ${0.15 * H}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('3·2·1', -0.03 * H, 0.205 * H);
      ell(ctx, -0.03 * H, -0.47 * H, 0.08 * H, 0.03 * H); fs(ctx, '#ff3a4a', lw * 0.5);
    },
    nyclock(ctx, H, lw) {
      for (const d of [-1, 1]) { circ(ctx, d * 0.13 * H, -0.68 * H, 0.06 * H); fs(ctx, '#ffd21f', lw * 0.6); }
      circ(ctx, 0.02 * H, -0.56 * H, 0.17 * H); fs(ctx, '#fff8e0', lw);
      ctx.fillStyle = OUT; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(ctx, 0.02 * H + Math.cos(a) * 0.13 * H, -0.56 * H + Math.sin(a) * 0.13 * H, 0.012 * H); ctx.fill(); }
      ln(ctx, lw * 0.55, OUT, [[0.02 * H, -0.56 * H], [0.02 * H, -0.68 * H]]); ln(ctx, lw * 0.4, '#e8243a', [[0.02 * H, -0.56 * H], [0.03 * H, -0.7 * H]]);
    },
    nycal(ctx, H, lw) {
      rrect(ctx, -0.16 * H, -0.78 * H, 0.34 * H, 0.32 * H, 0.03 * H); fs(ctx, '#fff', lw * 0.8);
      rrect(ctx, -0.16 * H, -0.78 * H, 0.34 * H, 0.09 * H, 0.03 * H); fs(ctx, '#e8243a', lw * 0.8);
      ctx.fillStyle = '#fff'; ctx.font = `bold ${0.06 * H}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2027', 0.01 * H, -0.735 * H);
      ctx.fillStyle = OUT; ctx.font = `bold ${0.17 * H}px sans-serif`; ctx.fillText('1', 0.01 * H, -0.58 * H);
      for (const d of [-0.08, 0.1]) { ln(ctx, lw * 0.4, '#8a8a9a', [[d * H, -0.82 * H], [d * H, -0.75 * H]]); }
    },
    nydj(ctx, H, lw) {
      ctx.beginPath(); ctx.arc(-0.03 * H, -0.12 * H, 0.33 * H, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 0.07 * H; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 0.04 * H; ctx.strokeStyle = '#ff3a8a'; ctx.stroke();
      for (const x of [-0.34, 0.27]) { rrect(ctx, (x - 0.06) * H, -0.24 * H, 0.13 * H, 0.2 * H, 0.05 * H); fs(ctx, '#1a1a2a', lw * 0.7); circ(ctx, (x + 0.005) * H, -0.14 * H, 0.035 * H); fs(ctx, '#3affff', 0); }
    },
    nyglitter(ctx, H) {
      const r = rng(11); onBody(ctx, H, () => { for (let i = 0; i < 30; i++) { star(ctx, (r() - 0.5) * 0.7 * H, (r() - 0.45) * 0.9 * H, (0.015 + r() * 0.02) * H, 0.006 * H, 4); ctx.fillStyle = ['#fff', '#ff9af0', '#bfe9ff', '#ffd21f'][i % 4]; ctx.fill(); } });
      for (const [x, y, s] of [[-0.42, -0.4, 0.07], [0.34, -0.5, 0.05], [0.38, 0.1, 0.06], [-0.44, 0.2, 0.045]]) { star(ctx, x * H, y * H, s * H, s * 0.3 * H, 4); fs(ctx, '#fff', 0); }
    },
    nycake(ctx, H, lw) {
      rrect(ctx, -0.18 * H, -0.62 * H, 0.38 * H, 0.18 * H, 0.03 * H); fs(ctx, '#ff9ac8', lw * 0.8);
      ctx.beginPath(); ctx.moveTo(-0.18 * H, -0.58 * H); for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo((-0.18 + i * 0.063 - 0.03) * H, -0.5 * H, (-0.18 + i * 0.063) * H, -0.58 * H); ctx.lineTo(0.2 * H, -0.62 * H); ctx.lineTo(-0.18 * H, -0.62 * H); fs(ctx, '#fff', 0);
      for (const x of [-0.1, 0.01, 0.12]) { rrect(ctx, (x - 0.015) * H, -0.74 * H, 0.03 * H, 0.12 * H, 0.01 * H); fs(ctx, '#4fb3ff', lw * 0.35); ell(ctx, x * H, -0.78 * H, 0.022 * H, 0.04 * H); fs(ctx, '#ffb020', 0); }
      circ(ctx, 0.01 * H, -0.52 * H, 0.025 * H); fs(ctx, '#e8243a', 0);
    },
    nypopcorn(ctx, H, lw) {
      for (let i = 0; i < 7; i++) { circ(ctx, (-0.14 + i * 0.05) * H, (-0.66 - (i % 2) * 0.05) * H, 0.06 * H); fs(ctx, '#fff8e0', lw * 0.4); }
      ctx.beginPath(); ctx.moveTo(-0.2 * H, -0.64 * H); ctx.lineTo(0.22 * H, -0.64 * H); ctx.lineTo(0.17 * H, -0.42 * H); ctx.lineTo(-0.15 * H, -0.42 * H); ctx.closePath(); fs(ctx, '#fff', lw * 0.8);
      ctx.save(); ctx.clip(); ctx.fillStyle = '#e8243a'; for (let i = 0; i < 4; i++) ctx.fillRect((-0.19 + i * 0.11) * H, -0.66 * H, 0.055 * H, 0.26 * H); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-0.2 * H, -0.64 * H); ctx.lineTo(0.22 * H, -0.64 * H); ctx.lineTo(0.17 * H, -0.42 * H); ctx.lineTo(-0.15 * H, -0.42 * H); ctx.closePath(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = OUT; ctx.stroke();
    },
    nydisco(ctx, H, lw) {
      ln(ctx, lw * 0.4, '#8a8a9a', [[0.02 * H, -0.86 * H], [0.02 * H, -0.74 * H]]);
      circ(ctx, 0.02 * H, -0.6 * H, 0.15 * H); fs(ctx, '#c8d0e0', lw * 0.8);
      ctx.save(); circ(ctx, 0.02 * H, -0.6 * H, 0.15 * H); ctx.clip();
      for (let x = -0.15; x < 0.18; x += 0.05) for (let y = -0.76; y < -0.44; y += 0.05) { ctx.fillStyle = ['#fff', '#9aa8c0', '#bfe9ff', '#ff9af0'][Math.abs(Math.round(x * 100 + y * 60)) % 4]; ctx.fillRect(x * H + 0.003 * H, y * H + 0.003 * H, 0.044 * H, 0.044 * H); }
      ctx.restore();
      onBody(ctx, H, () => { for (let i = 0; i < 5; i++) { ctx.fillStyle = ['rgba(255,90,200,.35)', 'rgba(90,200,255,.35)', 'rgba(255,240,90,.35)'][i % 3]; circ(ctx, (-0.2 + i * 0.1) * H, (0.12 + (i % 2) * 0.15) * H, 0.07 * H); ctx.fill(); } });
    },
    nymic(ctx, H, lw) {
      ln(ctx, lw * 1.2, OUT, [[0.22 * H, 0.26 * H], [0.36 * H, -0.02 * H]]); ln(ctx, lw * 0.7, '#3a3a4a', [[0.22 * H, 0.26 * H], [0.36 * H, -0.02 * H]]);
      circ(ctx, 0.38 * H, -0.07 * H, 0.08 * H); fs(ctx, '#c8d0e0', lw * 0.7);
      ctx.fillStyle = OUT; ctx.font = `bold ${0.16 * H}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('♪', -0.4 * H, -0.32 * H); ctx.fillText('♫', 0.38 * H, -0.34 * H);
    },
    nygrapes(ctx, H, lw) {
      ctx.beginPath(); ctx.ellipse(-0.04 * H, 0.04 * H, 0.27 * H, 0.17 * H, 0, 0.15, Math.PI - 0.15); ctx.lineWidth = lw * 0.3; ctx.strokeStyle = '#2a8a3a'; ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = 0.2 + i * (Math.PI - 0.4) / 11; circ(ctx, -0.04 * H + Math.cos(a) * 0.27 * H, 0.04 * H + Math.sin(a) * 0.17 * H, 0.038 * H); fs(ctx, i % 2 ? '#8a3ad8' : '#6a2ab0', lw * 0.35); }
      ell(ctx, 0.14 * H, -0.5 * H, 0.06 * H, 0.03 * H, -0.4); fs(ctx, '#2a8a3a', lw * 0.4);
    },
    nysurf(ctx, H, lw) {
      for (let i = 0; i < 7; i++) { const a = i * 0.45 - 1.35; circ(ctx, 0.02 * H + Math.sin(a) * 0.2 * H, -0.42 * H - Math.cos(a) * 0.08 * H, 0.045 * H); fs(ctx, ['#ff6bff', '#fff', '#ffd21f'][i % 3], lw * 0.3); }
      onBody(ctx, H, () => { ctx.fillStyle = 'rgba(60,170,255,.85)'; ctx.beginPath(); ctx.moveTo(-0.5 * H, 0.5 * H); for (let i = 0; i <= 10; i++) ctx.lineTo((-0.5 + i * 0.1) * H, (0.34 + Math.sin(i * 1.4) * 0.03) * H); ctx.lineTo(0.5 * H, 0.5 * H); ctx.fill(); });
    },
    nylentil(ctx, H, lw) {
      ell(ctx, 0.3 * H, 0.2 * H, 0.16 * H, 0.06 * H); fs(ctx, '#6a3a1a', lw * 0.6);
      ctx.beginPath(); ctx.ellipse(0.3 * H, 0.2 * H, 0.16 * H, 0.12 * H, 0, 0, Math.PI); fs(ctx, '#c8102e', lw * 0.8);
      ctx.fillStyle = '#ffd21f'; ctx.fillRect(0.16 * H, 0.24 * H, 0.28 * H, 0.025 * H);
      const r = rng(5); for (let i = 0; i < 12; i++) { ell(ctx, (0.18 + r() * 0.24) * H, (0.17 + r() * 0.04) * H, 0.018 * H, 0.012 * H); fs(ctx, '#a86a2a', 0); }
      circ(ctx, 0.42 * H, 0.0, 0.035 * H); fs(ctx, '#ffd21f', lw * 0.35);
    },
    nybeach(ctx, H, lw) {
      for (const x of [-0.14, 0.08]) { ell(ctx, x * H, -0.11 * H, 0.1 * H, 0.07 * H); fs(ctx, '#1a1024', lw * 0.5); ell(ctx, (x - 0.03) * H, -0.13 * H, 0.03 * H, 0.015 * H, -0.3); fs(ctx, 'rgba(255,255,255,.6)', 0); }
      ln(ctx, lw * 0.5, '#1a1024', [[-0.04 * H, -0.12 * H], [-0.02 * H, -0.12 * H]]);
      for (let i = 0; i < 9; i++) { const a = 0.25 + i * (Math.PI - 0.5) / 8; circ(ctx, -0.03 * H + Math.cos(a) * 0.24 * H, 0.1 * H + Math.sin(a) * 0.14 * H, 0.045 * H); fs(ctx, ['#ff6bff', '#ffd21f', '#ff9a2a'][i % 3], lw * 0.3); }
    },
    nybottle(ctx, H, lw) {
      ctx.save(); ctx.translate(0.36 * H, 0.08 * H); ctx.rotate(-0.4);
      rrect(ctx, -0.07 * H, -0.08 * H, 0.14 * H, 0.26 * H, 0.04 * H); fs(ctx, '#2a7a3a', lw * 0.8);
      rrect(ctx, -0.03 * H, -0.2 * H, 0.06 * H, 0.14 * H, 0.02 * H); fs(ctx, '#2a7a3a', lw * 0.6);
      rrect(ctx, -0.07 * H, 0.0, 0.14 * H, 0.08 * H, 0.01 * H); fs(ctx, '#ffd21f', lw * 0.4);
      ctx.fillStyle = '#7a1ab8'; ctx.font = `bold ${0.05 * H}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('UVA', 0, 0.06 * H);
      rrect(ctx, -0.03 * H, -0.32 * H, 0.06 * H, 0.06 * H, 0.015 * H); fs(ctx, '#d8b07a', lw * 0.4);
      ctx.restore();
      for (const [x, y, r] of [[0.28, -0.32, 0.03], [0.36, -0.42, 0.022], [0.22, -0.45, 0.018], [0.3, -0.55, 0.026]]) { circ(ctx, x * H, y * H, r * H); fs(ctx, 'rgba(220,190,255,.8)', lw * 0.25); }
    },
    nygoldspark(ctx, H, lw) {
      rrect(ctx, -0.17 * H, -0.52 * H, 0.36 * H, 0.08 * H, 0.02 * H); fs(ctx, '#ffc21a', lw * 0.6);
      for (let i = 0; i < 5; i++) { const x = (-0.14 + i * 0.075) * H, y = (-0.66 - (i % 2) * 0.06) * H; ln(ctx, lw * 0.35, '#ffc21a', [[x, -0.52 * H], [x, y]]); star(ctx, x, y, 0.05 * H, 0.02 * H, 8); fs(ctx, i % 2 ? '#fff6b0' : '#ffd21f', lw * 0.25); }
    },
    nysun(ctx, H, lw) {
      for (const x of [-0.14, 0.08]) { circ(ctx, x * H, -0.11 * H, 0.085 * H); fs(ctx, '#ff6a1a', lw * 0.5); }
      ln(ctx, lw * 0.45, OUT, [[-0.055 * H, -0.12 * H], [-0.005 * H, -0.12 * H]]);
    },
    nyhourglass(ctx, H, lw) {
      ctx.save(); ctx.translate(0.38 * H, 0.02 * H); ctx.rotate(0.15);
      rrect(ctx, -0.11 * H, -0.24 * H, 0.22 * H, 0.04 * H, 0.015 * H); fs(ctx, '#8a5a2a', lw * 0.6); rrect(ctx, -0.11 * H, 0.2 * H, 0.22 * H, 0.04 * H, 0.015 * H); fs(ctx, '#8a5a2a', lw * 0.6);
      ctx.beginPath(); ctx.moveTo(-0.08 * H, -0.2 * H); ctx.lineTo(0.08 * H, -0.2 * H); ctx.lineTo(0.015 * H, 0); ctx.lineTo(0.08 * H, 0.2 * H); ctx.lineTo(-0.08 * H, 0.2 * H); ctx.lineTo(-0.015 * H, 0); ctx.closePath(); fs(ctx, 'rgba(220,240,255,.75)', lw * 0.55);
      ctx.fillStyle = '#ffc21a'; ctx.beginPath(); ctx.moveTo(-0.05 * H, -0.13 * H); ctx.lineTo(0.05 * H, -0.13 * H); ctx.lineTo(0, -0.02 * H); ctx.fill(); ctx.beginPath(); ctx.moveTo(-0.07 * H, 0.19 * H); ctx.lineTo(0.07 * H, 0.19 * H); ctx.lineTo(0, 0.1 * H); ctx.fill();
      ctx.restore();
    },
    nywish(ctx, H, lw) {
      ctx.fillStyle = 'rgba(255,240,160,.6)'; ctx.beginPath(); ctx.moveTo(0.14 * H, -0.68 * H); ctx.lineTo(-0.36 * H, -0.5 * H); ctx.lineTo(0.12 * H, -0.6 * H); ctx.fill();
      star(ctx, 0.16 * H, -0.66 * H, 0.13 * H, 0.055 * H, 5); fs(ctx, '#fff0a0', lw * 0.7);
      circ(ctx, 0.13 * H, -0.67 * H, 0.012 * H); fs(ctx, OUT, 0); circ(ctx, 0.19 * H, -0.67 * H, 0.012 * H); fs(ctx, OUT, 0);
    },
    nyneon(ctx, H, lw) {
      onBody(ctx, H, () => { ctx.lineWidth = 0.03 * H; for (const [c, y] of [['#3affff', 0.18], ['#7dff4a', 0.28]]) { ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(-0.4 * H, y * H); for (let i = 1; i <= 8; i++) ctx.lineTo((-0.4 + i * 0.1) * H, (y + (i % 2 ? -0.05 : 0)) * H); ctx.stroke(); } });
      rrect(ctx, -0.25 * H, -0.18 * H, 0.42 * H, 0.12 * H, 0.05 * H); fs(ctx, '#ff3aff', lw * 0.6);
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-0.2 * H, -0.15 * H, 0.32 * H, 0.025 * H);
    },
    nyqueen(ctx, H, lw) {
      ctx.beginPath(); ctx.moveTo(-0.17 * H, -0.44 * H); ctx.lineTo(-0.19 * H, -0.68 * H); ctx.lineTo(-0.08 * H, -0.56 * H); ctx.lineTo(0.02 * H, -0.74 * H); ctx.lineTo(0.12 * H, -0.56 * H); ctx.lineTo(0.22 * H, -0.68 * H); ctx.lineTo(0.2 * H, -0.44 * H); ctx.closePath(); fs(ctx, '#ffd21f', lw * 0.8);
      ctx.fillStyle = '#7a1ab8'; ctx.font = `bold ${0.075 * H}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2027', 0.015 * H, -0.49 * H);
      for (const [x, y, c] of [[-0.19, -0.69, '#ff3a8a'], [0.02, -0.75, '#4fb3ff'], [0.22, -0.69, '#ff3a8a']]) { circ(ctx, x * H, y * H, 0.03 * H); fs(ctx, c, lw * 0.3); }
    },
    nycomet(ctx, H, lw) {
      star(ctx, 0.08 * H, -0.56 * H, 0.12 * H, 0.05 * H, 5); fs(ctx, '#bfe9ff', lw * 0.7);
      for (const x of [-0.14, 0.08]) { ell(ctx, x * H, -0.11 * H, 0.1 * H, 0.06 * H); fs(ctx, '#3a5aff', lw * 0.5); }
    },
    nymidnight(ctx, H, lw) {
      const r = rng(21); onBody(ctx, H, () => { for (let i = 0; i < 26; i++) { const s = (0.008 + r() * 0.016) * H; ctx.fillStyle = i % 5 ? '#fff' : '#ffe14a'; star(ctx, (r() - 0.5) * 0.7 * H, (r() - 0.5) * 0.95 * H, s * 1.8, s * 0.6, 4); ctx.fill(); } });
      ctx.beginPath(); ctx.arc(0.04 * H, -0.62 * H, 0.13 * H, 0, Math.PI * 2); ctx.arc(0.1 * H, -0.66 * H, 0.11 * H, 0, Math.PI * 2, true); fs(ctx, '#fff2a0', lw * 0.6);
      circ(ctx, 0.3 * H, 0.18 * H, 0.09 * H); fs(ctx, '#e8e0ff', lw * 0.6); ln(ctx, lw * 0.35, OUT, [[0.3 * H, 0.18 * H], [0.3 * H, 0.12 * H]]); ln(ctx, lw * 0.35, OUT, [[0.3 * H, 0.18 * H], [0.302 * H, 0.11 * H]]);
    },
  };
  const oBack = drawAccBack;
  drawAccBack = function (ctx, H, acc, lw) { if (back[acc]) return back[acc](ctx, H, lw); if (front[acc]) return; return oBack(ctx, H, acc, lw); };
  const oFront = drawAccFront;
  drawAccFront = function (ctx, H, acc, lw, body) { if (front[acc]) return front[acc](ctx, H, lw); if (back[acc]) return; return oFront(ctx, H, acc, lw, body); };
})();

// ================== SUPREMOS ==================
(function () {
  const oSup = useSupreme;
  useSupreme = function () {
    if (!G || STATE !== 'play' || G.supCharge < 100) return oSup();
    const sup = G.char.supreme, cid = NY_BY[sup.id]; if (!cid) return oSup();
    G.supCharge = 0; G.supUses++; save.supremes++; Audio.play('supreme');
    const p = G.p, base = 60 * G.S.might * (1 + G.level * 0.06);
    UI.banner(sup.name.toUpperCase() + '!', G.char.name, '#ff6bff', true);
    G.fx.push({ type: 'flash', t: 0.35, T: 0.35, col: '#fff' }); G.shake = 12;
    for (const [k, a, b, c, d] of NY_SUP[cid]) {
      switch (k) {
        case 'boom': for (let i = 0; i < a; i++) later(i * 0.08, () => { const e = randomEnemyOnScreen(); const x = e ? e.x : p.x + (Math.random() - 0.5) * 500, y = e ? e.y : p.y + (Math.random() - 0.5) * 400; explosion(x, y, 85, base * 1.9, b, { meteor: true }); }); break;
        case 'slash': for (let i = 0; i < a; i++) later(i * 0.2, () => { for (const e of enemiesOnScreen()) { G.fx.push({ type: 'slash', x: e.x, y: e.y, ang: Math.random() * 6, r: 36, t: 0.3, T: 0.3, col: b }); damageEnemy(e, base * (a > 6 ? 0.7 : 1.5), { col: b, silent: true }); } Audio.play('hit'); }); break;
        case 'rings': for (let i = 0; i < a; i++) later(i * 0.35, () => { G.zones.push({ type: 'ring', x: p.x, y: p.y, r: 20, R: b2(c), cur: 20, t: 0.7, T: 0.7, dmg: base * 1.6, col: b, hit: new Set(), knock: 260 }); G.shake = 8; Audio.play('boom'); }); break;
        case 'freeze': G.freezeAll = Math.max(G.freezeAll || 0, a); for (const e of enemiesOnScreen()) damageEnemy(e, base, { col: '#bfe9ff', silent: true }); break;
        case 'beams': G.zones.push({ type: 'sbeams', t: a, T: a, ang: 0, n: c || 6, len: d || 400, wid: 24, dmg: base * 0.5, col: b, tick: 0, tickT: 0.12, follow: true }); break;
        case 'nuke': for (let i = 0; i < (b || 1); i++) later(i * 0.35, () => { G.fx.push({ type: 'ring', x: p.x, y: p.y, r: 560, t: 0.6, T: 0.6, col: '#fff3a0' }); for (const e of enemiesOnScreen()) damageEnemy(e, base * a, { silent: true }); Audio.play('boom'); }); G.shake = 18; break;
        case 'lance': { const t = enemiesOnScreen().filter(e => !e.dead).sort((x, y) => (y.maxhp || y.hp) - (x.maxhp || x.hp))[0]; if (t) { damageEnemy(t, base * a); explosion(t.x, t.y, 140, base * 2, '#e0d0ff'); } break; }
        case 'heal': healPlayer(G.S.maxhp * a); break;
        case 'shield': p.shield = true; break;
        case 'invuln': p.invuln = Math.max(p.invuln || 0, a); break;
        case 'coins': for (let i = 0; i < a; i++) later(i * 0.04, () => dropPick(p.x + (Math.random() - 0.5) * 260, p.y + (Math.random() - 0.5) * 200, 'coin')); break;
        case 'chest': dropPick(p.x + 70, p.y - 40, 'chest'); break;
      }
    }
    function b2(c) { return c || 440; }
  };
})();

// ================== EVOLUÇÕES (tokens) ==================
TK_EL.festa = { adj: 'Festiva', col: '#ff6bff' };
TK_EL.neon = { adj: 'Neon', col: '#3affff' };
TK_EL.tempo = { adj: 'do Tempo', col: '#ffd84a' };
const NY_EVO = {
  ny_fogos: ['fogo', 'explosao', 'chuva', 'rajada'], ny_confete: ['festa', 'rajada', 'chuva', 'orbita'], ny_chapeu: ['festa', 'aura', 'guarda', 'rajada'],
  ny_lingua: ['vento', 'onda', 'rajada', 'prisao'], ny_serpentina: ['festa', 'orbita', 'rajada', 'onda'], ny_balao: ['vento', 'guarda', 'aura', 'chuva'],
  ny_estrelinha: ['luz', 'rajada', 'chuva', 'aura'], ny_contagem: ['tempo', 'explosao', 'lanca', 'prisao'], ny_relogio: ['tempo', 'prisao', 'rajada', 'lanca'],
  ny_calendario: ['tempo', 'tesouro', 'rajada', 'guarda'], ny_dj: ['neon', 'onda', 'orbita', 'explosao'], ny_purpurina: ['festa', 'prisao', 'chuva', 'tesouro'],
  ny_bolo: ['festa', 'aura', 'explosao', 'guarda'], ny_pipoca: ['fogo', 'rajada', 'explosao', 'chuva'], ny_disco: ['neon', 'orbita', 'lanca', 'prisao'],
  ny_karaoke: ['festa', 'onda', 'prisao', 'aura'], ny_uvas: ['vida', 'tesouro', 'rajada', 'chuva'], ny_ondas: ['agua', 'onda', 'aura', 'orbita'],
  ny_lentilha: ['ouro', 'tesouro', 'guarda', 'chuva'], ny_praia: ['agua', 'onda', 'rajada', 'aura'], ny_champanhe: ['festa', 'explosao', 'lanca', 'orbita'],
  ny_lanterna: ['fogo', 'chuva', 'aura', 'lanca'], ny_fogosdourados: ['ouro', 'chuva', 'explosao', 'tesouro'], ny_primeirosol: ['luz', 'aura', 'onda', 'chuva'],
  ny_ampulheta: ['tempo', 'prisao', 'aura', 'lanca'], ny_desejo: ['estelar', 'tesouro', 'chuva', 'aura'], ny_neon: ['neon', 'rajada', 'orbita', 'lanca'],
  ny_rainha: ['ouro', 'guarda', 'tesouro', 'explosao'], ny_cometa: ['estelar', 'lanca', 'chuva', 'orbita'], ny_eterna: ['sombra', 'prisao', 'orbita', 'chuva'],
};
for (const id in NY_EVO) {
  const ch = CH_BY_ID[id], [el, ...pows] = NY_EVO[id], E = TK_EL[el], short = ch.name.replace('Banana ', '');
  TK_CHARS[id] = NY_EVO[id];
  EVOS[id] = { token: true, el, pows, col: E.col, bodies: [ch.body, ch.body, ch.body],
    stages: pows.map((p, i) => ({ name: `${short} · ${TK_STAGE[i]}`, power: `${TK_POW[p].n} ${E.adj}`, desc: TK_POW[p].d })) };
}

// ================== HISTÓRIAS, MELHOR AMIGA E RIVAL ==================
Object.assign(BIOS, {
  ny_fogos: { de: 'Fábrica de Fogos da Praça', txt: 'Nasceu dentro de uma caixa de fogos e saiu voando na primeira faísca. Não consegue ficar parada: cada vez que se anima, um foguete sai do chapéu. Os bombeiros do pomar já sabem o nome dela.', amiga: 'ny_fogosdourados', rival: 'bombeira', adora: 'O barulho do BUM e o céu colorido.' },
  ny_confete: { de: 'Salão de Festas do Pomar', txt: 'Carrega bolsos cheios de papel picado e joga em qualquer coisa que se mexa. Diz que confete deixa tudo mais feliz, até os monstros. A vassoura do salão tem medo dela.', amiga: 'ny_serpentina', rival: 'ny_purpurina', adora: 'Festas surpresa e chuva de confete.' },
  ny_chapeu: { de: 'Loja de Fantasias', txt: 'Foi a primeira convidada de todas as festas do pomar. Tem um chapéu para cada ocasião, mas o de Ano Novo, listrado e com pompom, é o seu favorito.', amiga: 'ny_bolo', rival: 'ny_rainha', adora: 'Ser a primeira a chegar na festa.' },
  ny_lingua: { de: 'Barraquinha da Feira', txt: 'Assopra a língua de sogra a cada piada que ouve. O som é tão alto que já espantou uma horda inteira de monstros sem dar nenhum golpe.', amiga: 'ny_karaoke', rival: 'ny_ampulheta', adora: 'Contar piada e fazer PRRRRR no final.' },
  ny_serpentina: { de: 'Baile de Carnaval', txt: 'Veio do Carnaval e decidiu ficar para o Ano Novo. Vive enrolada em fitas coloridas e às vezes precisa da ajuda da Confete para se soltar.', amiga: 'ny_confete', rival: 'ny_lingua', adora: 'Rodopiar até ficar tonta.' },
  ny_balao: { de: 'Céu da Festa', txt: 'Segurou balões demais numa festa e saiu voando por cima do pomar. Desceu bem no meio de uma batalha e descobriu que estourar balão em monstro é divertido.', amiga: 'ny_desejo', rival: 'ny_pipoca', adora: 'Voar baixinho e ver a festa de cima.' },
  ny_estrelinha: { de: 'Varanda da Vovó', txt: 'Acende uma estrelinha a cada desejo que faz. A vovó dizia que cada faísca leva um pedido até o céu. Já mandou milhares.', amiga: 'xmas_estrela', rival: 'ny_neon', adora: 'Fazer desenhos de luz no escuro.' },
  ny_contagem: { de: 'Telão da Praça', txt: 'Mora no telão gigante da praça e comanda a contagem regressiva todo ano. É séria, pontual e só sorri no "1".', amiga: 'ny_relogio', rival: 'ny_ampulheta', adora: 'Números grandes e a hora exata.' },
  ny_relogio: { de: 'Torre do Relógio', txt: 'É o relógio da torre da praça. Quando bate meia-noite, solta 12 badaladas que acordam até as bananas mais dorminhocas.', amiga: 'ny_contagem', rival: 'ny_eterna', adora: 'Pontualidade e o som de DONG.' },
  ny_calendario: { de: 'Escritório do Rei', txt: 'Guarda todas as datas do pomar: aniversários, festas e batalhas. Arranca a última folha do ano com muita alegria e começa tudo de novo.', amiga: 'rei', rival: 'ny_ampulheta', adora: 'Folhas novinhas e o dia 1º de janeiro.' },
  ny_dj: { de: 'Palco da Virada', txt: 'Toca a música da maior festa de Réveillon do pomar. Quando ela solta o grave, o chão treme e até os monstros param para dançar.', amiga: 'ny_disco', rival: 'ny_karaoke', adora: 'Batida forte e luzes piscando.' },
  ny_purpurina: { de: 'Ateliê de Brilhos', txt: 'Onde ela passa fica tudo brilhando por semanas. Ninguém consegue tirar a purpurina que ela deixa, nem com dez banhos.', amiga: 'ny_neon', rival: 'ny_confete', adora: 'Brilhar mais que todo mundo.' },
  ny_bolo: { de: 'Confeitaria da Vila', txt: 'Faz um bolo gigante de banana para a virada e divide com todo o pomar. Diz que a primeira fatia do ano traz alegria.', amiga: 'ny_chapeu', rival: 'ny_pipoca', adora: 'Cobertura de banana e velinhas.' },
  ny_pipoca: { de: 'Cinema do Pomar', txt: 'Assiste aos fogos comendo pipoca. Fica tão animada que as pipocas pulam do balde sozinhas e acertam os monstros.', amiga: 'ny_fogos', rival: 'ny_bolo', adora: 'Pipoca doce e salgada misturadas.' },
  ny_disco: { de: 'Teto do Salão', txt: 'Vive pendurada no teto do salão de festas. Quando gira, espalha luz colorida em todo mundo e ninguém consegue ficar parado.', amiga: 'ny_dj', rival: 'ny_neon', adora: 'Girar devagarinho na música lenta.' },
  ny_karaoke: { de: 'Bar do Karaokê', txt: 'Canta do anoitecer até o primeiro sol. Uma vez soltou uma nota tão alta que trincou o vidro do relógio da praça.', amiga: 'ny_lingua', rival: 'ny_dj', adora: 'Microfone e plateia animada.' },
  ny_uvas: { de: 'Vinhedo do Pomar', txt: 'Come 12 uvas à meia-noite e faz um desejo para cada uma. Ninguém sabe os desejos, mas todo ano algum se realiza.', amiga: 'ny_lentilha', rival: 'ny_champanhe', adora: 'Fazer desejos em segredo.' },
  ny_ondas: { de: 'Praia da Virada', txt: 'Pula sete ondinhas na beira do mar toda virada de ano. Já virou tradição: se ela não pular, ninguém pula.', amiga: 'ny_praia', rival: 'm_kraken', adora: 'Mar calmo e pé na areia.' },
  ny_lentilha: { de: 'Cozinha da Vovó', txt: 'Diz que quem come lentilha na virada fica rico o ano inteiro. Deve ser verdade: o cofre dela já não fecha mais.', amiga: 'ny_uvas', rival: 'dourada', adora: 'Contar moedas depois da ceia.' },
  ny_praia: { de: 'Praia da Virada', txt: 'Passa a virada de branco, com flores no pescoço e óculos escuros, vendo os fogos refletirem no mar.', amiga: 'ny_ondas', rival: 'ny_eterna', adora: 'Água de coco e fogos sobre o mar.' },
  ny_champanhe: { de: 'Adega de Sucos', txt: 'Uma garrafa de suco de uva com gás, só para crianças. Quando a rolha voa, a festa começa de verdade.', amiga: 'ny_rainha', rival: 'ny_uvas', adora: 'O POP da rolha e bolhinhas.' },
  ny_lanterna: { de: 'Festival das Lanternas', txt: 'Solta lanternas de papel no céu para iluminar o caminho do ano novo. Cada lanterna leva uma mensagem de esperança.', amiga: 'ny_desejo', rival: 'sombria', adora: 'Noites calmas e céu estrelado.' },
  ny_fogosdourados: { de: 'Céu da Meia-Noite', txt: 'É o último e maior fogo da noite. Todo mundo espera por ela, e quando ela explode o céu fica dourado por um minuto inteiro.', amiga: 'ny_fogos', rival: 'ny_cometa', adora: 'Ser o grande final.' },
  ny_primeirosol: { de: 'Morro do Amanhecer', txt: 'Acorda antes de todos no dia 1º para ver o primeiro sol do ano. Diz que quem vê o primeiro raio de luz começa o ano com energia.', amiga: 'lendaria', rival: 'ny_eterna', adora: 'O céu laranja do amanhecer.' },
  ny_ampulheta: { de: 'Biblioteca do Tempo', txt: 'Quando vira a ampulheta, o tempo obedece. Já fez um minuto durar uma hora só para terminar uma batalha.', amiga: 'ny_relogio', rival: 'ny_contagem', adora: 'Silêncio e areia caindo devagar.' },
  ny_desejo: { de: 'Estrela Cadente', txt: 'Nasceu de um pedido feito numa estrela cadente. Todo ano escolhe uma banana e realiza um desejo dela, sem contar para ninguém.', amiga: 'ny_lanterna', rival: 'ny_eterna', adora: 'Ouvir os pedidos das outras bananas.' },
  ny_neon: { de: 'Avenida das Luzes', txt: 'Só aparece quando as luzes se apagam. Brilha rosa, azul e verde e transforma qualquer lugar escuro em festa.', amiga: 'ny_purpurina', rival: 'ny_disco', adora: 'Escuro total e música eletrônica.' },
  ny_rainha: { de: 'Palácio da Virada', txt: 'Foi coroada na virada mais famosa de todas, quando o pomar venceu os monstros. Desde então comanda a festa de Ano Novo e todos seguem suas ordens.', amiga: 'ny_champanhe', rival: 'rei', adora: 'Festas grandiosas e fogos reais.' },
  ny_cometa: { de: 'Cauda do Céu', txt: 'Passa pelo céu só uma vez por ano, bem na hora da virada. Quem a vê passando ganha coragem para o ano inteiro.', amiga: 'm_galactica', rival: 'ny_fogosdourados', adora: 'Correr pelo céu mais rápido que tudo.' },
  ny_eterna: { de: 'O Segundo da Meia-Noite', txt: 'Ficou presa no segundo exato da meia-noite. Para ela o Ano Novo nunca acaba, e ela quer que a festa dure para sempre, nem que precise parar o tempo de todo mundo.', amiga: 'm_lunar', rival: 'ny_primeirosol', adora: 'Que o relógio nunca passe da meia-noite.' },
});

// ================== LOJINHA DE ANO NOVO (só tokens 💠) ==================
function nyBtn() { const b = $('nybtn'), x = document.querySelector('#s-title .menu .xmasb'); if (!b) return; const on = nyOpen() || NyShop.list().some(c => save.chars[c.id]); b.style.display = on ? '' : 'none'; if (x) x.classList.toggle('withny', on); }
const NyShop = {
  sel: null,
  list() { return CHARACTERS.filter(c => c.ny); },
  render() {
    const list = this.list(), own = list.filter(c => save.chars[c.id]).length, open = nyOpen();
    if (!this.sel) this.sel = list[0].id;
    $('nyhead').innerHTML = `<div><h3>🎆 30 bananas da virada</h3><p>${open ? 'Só podem ser compradas com <b>tokens 💠</b>, até <b>07/01</b>. Depois disso, ficam só com quem comprou!' : '<b>O evento acabou.</b> As bananas ficam só com quem comprou.'}</p></div>
      <div class="nystat"><b>${own}/30</b><small>suas</small></div><div class="nystat tok"><b>💠 ${fmtN(Tok.get())}</b><small>tokens</small></div>`;
    $('nygrid').innerHTML = list.map(c => { const o = save.chars[c.id], r = RARITY[c.rarity]; return `<button class="card rar-${c.rarity} ${o ? '' : 'lock'} ${c.id === this.sel ? 'sel' : ''}" data-nyc="${c.id}" style="border-color:${r.color}"><img src="${charPortrait(c.id)}" alt=""><div class="nm">${esc(c.name.replace('Banana ', ''))}</div><div class="nyp">${o ? '✅ Sua' : '💠 ' + fmtN(NY_PRICE[c.rarity])}</div></button>`; }).join('');
    this.detail(this.sel);
  },
  detail(id) {
    this.sel = id; const c = CH_BY_ID[id], r = RARITY[c.rarity], w = W_BY_ID[c.weapon], o = save.chars[id], pr = NY_PRICE[c.rarity], t = Tok.get(), B = BIOS[id] || {};
    document.querySelectorAll('#nygrid .card').forEach(b => b.classList.toggle('sel', b.dataset.nyc === id));
    const nm = x => CH_BY_ID[x] ? esc(CH_BY_ID[x].name.replace('Banana ', '')) : '';
    let act;
    if (o) act = `<button class="btn grn" style="width:100%" data-nyuse="${id}">✅ É sua! Jogar com ela ›</button>`;
    else if (!nyOpen()) act = `<div class="box">🎆 O evento de Ano Novo acabou. Essa banana não pode mais ser comprada.</div>`;
    else act = `<button class="btn nyb" style="width:100%" data-nybuy="${id}" ${t < pr ? 'disabled' : ''}>Comprar · 💠 ${fmtN(pr)} tokens</button>${t < pr ? `<p class="nymiss">Faltam 💠 ${fmtN(pr - t)}. Jogue partidas e abra a Caixa Final para ganhar tokens!</p>` : ''}`;
    $('nydetail').innerHTML = `<img class="por" src="${charPortrait(id)}" alt=""><span class="tag" style="background:${r.color}">${r.name}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>
      <div class="box"><b>Lançamento inicial:</b> <img src="${iconURL(w.icon, w.color, 48)}" style="width:26px;vertical-align:middle" alt=""> ${esc(w.name)}</div>
      <div class="box"><b>Especial — ${esc(c.special.name)}:</b> ${esc(c.special.desc)}</div>
      <div class="box"><b>Supremo — ${esc(c.supreme.name)}:</b> ${esc(c.supreme.desc)}</div>
      <div class="box"><b>Evoluções 💠:</b> ${EVOS[id].stages.map(s => esc(s.power)).join(' → ')}</div>
      <div class="box">🤝 Melhor amiga: <b>${nm(B.amiga)}</b> · ⚔️ Rival: <b>${nm(B.rival)}</b></div>
      ${act}`;
  },
  buy(id) {
    const c = CH_BY_ID[id], pr = NY_PRICE[c.rarity];
    if (!nyOpen() || save.chars[id]) return;
    if (Tok.get() < pr) { UI.toast('Tokens insuficientes', 'Faltam ' + fmtN(pr - Tok.get()) + ' 💠.'); return; }
    UI.confirm(`Comprar a ${c.name} por 💠 ${fmtN(pr)} tokens?`, () => {
      if (Tok.get() < pr || save.chars[id]) return;
      save.tokens = Tok.get() - pr; save.nyBought = (save.nyBought || 0) + 1;
      Audio.play('buy'); unlockChar(c); writeSave(); UI.coins(); this.render();
      if (typeof checkGlobalAch === 'function') checkGlobalAch();
    });
  },
};

(function () {
  // tela e botão no menu
  const sec = document.createElement('section'); sec.className = 'screen'; sec.id = 's-ny';
  sec.innerHTML = `<div class="nysky" aria-hidden="true"></div><div class="topbar"><button class="btn back pur" data-go="title" aria-label="Voltar">‹</button><h2 class="nytitle">Lojinha de Ano Novo</h2></div>
    <div class="wrap nywrap"><div class="panel nyhead" id="nyhead"></div><div class="split"><div class="grid" id="nygrid" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))"></div><div class="panel detail" id="nydetail"></div></div></div>`;
  const ref = $('s-xmas'); ref.parentNode.insertBefore(sec, ref);
  const xb = document.querySelector('#s-title .menu .xmasb');
  if (xb) xb.insertAdjacentHTML('afterend', '<button class="btn nyb" id="nybtn" data-go="ny">🎆 Ano Novo</button>');
  const sky = sec.querySelector('.nysky'); for (let i = 0; i < 9; i++) { const s = document.createElement('i'); s.style.left = (8 + i * 10.5) + '%'; s.style.top = (6 + (i * 37) % 30) + '%'; s.style.animationDelay = (i * 0.37) + 's'; s.style.color = ['#ff6bff', '#ffd21f', '#3affff', '#ff5a3a'][i % 4]; sky.appendChild(s); }

  sec.addEventListener('click', ev => {
    const t = ev.target.closest('[data-nyc],[data-nybuy],[data-nyuse]'); if (!t) return;
    if (t.dataset.nyc) { Audio.play('click'); NyShop.detail(t.dataset.nyc); if (innerWidth <= 600) $('nydetail').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (t.dataset.nybuy) NyShop.buy(t.dataset.nybuy);
    else if (t.dataset.nyuse) { save.selChar = t.dataset.nyuse; UI.selChar = t.dataset.nyuse; writeSave(); UI.go('chars', 'play'); }
  });

  const oGo = UI.go;
  UI.go = function (name, mode) {
    oGo.call(this, name, mode);
    if (name === 'ny') NyShop.render();
    nyBtn();
  };
  // detalhe da banana bloqueada: botão para a lojinha
  const oDet = UI.charDetail;
  UI.charDetail = function (id) {
    const r = oDet.apply(this, arguments), c = CH_BY_ID[id];
    if (c && c.ny && !save.chars[id]) {
      const box = [...document.querySelectorAll('#chardetail .box')].find(b => b.textContent.startsWith('Como desbloquear'));
      if (box) box.outerHTML = nyOpen() ? `<button class="btn nyb" style="width:100%" data-go="ny">🎆 Comprar na Lojinha de Ano Novo · 💠 ${fmtN(NY_PRICE[c.rarity])}</button>` : `<div class="box">🎆 Só podia ser comprada no evento de Ano Novo (encerrado).</div>`;
    }
    return r;
  };
  const oGrid = UI.renderChars;
  UI.renderChars = function () {
    oGrid.call(this);
    document.querySelectorAll('#chargrid .card[data-ch]').forEach(b => { const c = CH_BY_ID[b.dataset.ch]; if (c && c.ny && !b.querySelector('.nytag')) b.insertAdjacentHTML('beforeend', '<span class="nytag">🎆</span>'); });
  };
  nyBtn();
})();

// ================== CARTAS DE BANANA EVOLUÍDA: estrelas embaixo + brilho ==================
function evoDecorate(sel, attr) {
  document.querySelectorAll(sel).forEach(b => {
    const id = b.dataset[attr], lv = typeof evoLvl === 'function' && save.chars[id] ? evoLvl(id) : 0;
    b.classList.remove('evo1', 'evo2', 'evo3'); b.querySelectorAll('.evostars,.evospark').forEach(x => x.remove());
    if (!lv) return;
    b.classList.add('evo' + lv);
    let sp = ''; for (let i = 0; i < lv * 2 + 1; i++) sp += `<i style="left:${[8, 84, 14, 78, 46, 2, 90][i]}%;top:${[10, 16, 62, 58, 2, 36, 40][i]}%;animation-delay:${i * 0.35}s">✦</i>`;
    b.insertAdjacentHTML('afterbegin', `<span class="evospark" aria-hidden="true">${sp}</span>`);
    b.insertAdjacentHTML('beforeend', `<div class="evostars" title="Evoluída ${lv}/3">${'★'.repeat(lv)}${'<s>★</s>'.repeat(3 - lv)}</div>`);
  });
}
(function () {
  const oGrid = UI.renderChars;
  UI.renderChars = function () { oGrid.call(this); evoDecorate('#chargrid .card[data-ch]', 'ch'); };
  const oNy = NyShop.render;
  NyShop.render = function () { oNy.call(this); evoDecorate('#nygrid .card[data-nyc]', 'nyc'); };
})();
