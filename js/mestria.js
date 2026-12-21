// BANANA SURVIVORS — MAESTRIA (nível 1 a 10 por banana) e HISTÓRIAS das bananas
'use strict';

// ================== HISTÓRIAS ==================
// de: de onde veio · txt: a história · amiga: melhor amiga · rival: rival · adora: o que mais gosta
const BIOS = {
  classica: { de: 'Pomar Central', txt: 'Foi a primeira banana a pegar uma casca e enfrentar os monstros que invadiram o pomar. Não tem poderes mágicos, só coragem. Todas as outras bananas começaram a lutar porque viram ela lutando.', amiga: 'ninja', rival: 'sombria', adora: 'Vitamina de banana depois de uma boa batalha.' },
  ninja: { de: 'Montanha da Névoa', txt: 'Treinou em segredo durante 100 luas num templo escondido na névoa. Fala pouco e aparece do nada. Já desapareceu no meio de uma conversa só para treinar.', amiga: 'samurai', rival: 'fantasma', adora: 'Silêncio, chá de casca e estrelas ninja bem afiadas.' },
  rei: { de: 'Castelo do Cacho Dourado', txt: 'Herdou a coroa do avô, o Rei Bananão I. Parece metido, mas divide todo o tesouro com o povo do pomar. Faz discursos tão longos que até os monstros dormem.', amiga: 'dourada', rival: 'm_farao', adora: 'Contar moedas e dar festas no castelo.' },
  pirata: { de: 'Ilha do Cacho Perdido', txt: 'Perdeu um olho lutando com um polvo gigante e ganhou um mapa do tesouro em troca. Navega os sete mares atrás do maior cacho de ouro do mundo, que ninguém nunca encontrou.', amiga: 'm_kraken', rival: 'rei', adora: 'Mapas antigos, ondas grandes e baús fechados.' },
  robo: { de: 'Fábrica de Sucos 3000', txt: 'Era uma máquina de fazer suco até que um raio caiu na fábrica e ela ganhou vida. Calcula tudo: sabe exatamente quantos monstros tem na tela. Às vezes trava quando vê um liquidificador.', amiga: 'cientista', rival: 'eletrica', adora: 'Óleo fresquinho e atualizações de sistema.' },
  congelada: { de: 'Freezer da Cozinha', txt: 'Ficou esquecida no fundo do freezer por três invernos inteiros. Quando finalmente saiu, estava gelada por fora e por dentro. Agora congela quem tenta estragar o pomar.', amiga: 'xmas_boneco', rival: 'vulcanica', adora: 'Picolé, dias de neve e ar-condicionado no máximo.' },
  vulcanica: { de: 'Cratera do Vulcão Bananudo', txt: 'Caiu de um cacho direto dentro de um vulcão e saiu de lá pegando fogo, mas feliz. Desde então esquenta tudo por onde passa. Ninguém consegue abraçar ela por muito tempo.', amiga: 'dragao', rival: 'congelada', adora: 'Pimenta, lava quentinha e fogos de artifício.' },
  sombria: { de: 'Floresta da Lua Nova', txt: 'Amadureceu numa noite sem lua, no canto mais escuro da floresta. Os monstros pensam que ela é uma deles... até ser tarde demais. No fundo, tem medo de escuro de verdade.', amiga: 'vampira', rival: 'classica', adora: 'Noites sem estrelas e histórias de terror.' },
  vampira: { de: 'Castelo da Colina Roxa', txt: 'Mora num castelo antigo e só sai depois que o sol se põe. Não bebe suco: suga a energia dos monstros para ficar forte. É super educada e sempre diz "boa noite".', amiga: 'sombria', rival: 'm_arcanjo', adora: 'Capas elegantes e luar.' },
  dourada: { de: 'Mina de Ouro do Pomar', txt: 'Nasceu de uma semente encontrada dentro de uma pepita. É feita de ouro maciço e brilha tanto que precisa usar óculos escuros. Tudo o que ela toca vira moeda.', amiga: 'rei', rival: 'pirata', adora: 'Brilho, joias e espelhos.' },
  espacial: { de: 'Estação Orbital Banana-1', txt: 'Foi a primeira banana a dar uma volta na Terra num foguete. Lá em cima conheceu alienígenas que deram a ela tecnologia do futuro. Às vezes ainda flutua sem querer.', amiga: 'm_galactica', rival: 'm_lunar', adora: 'Foguetes, estrelas e comida de astronauta.' },
  samurai: { de: 'Vila das Cerejeiras', txt: 'Segue o Código da Casca: nunca fugir, nunca trapacear e sempre proteger os mais fracos. Treina todo dia ao nascer do sol. Um corte da sua espada vale por mil.', amiga: 'ninja', rival: 'm_ceifadora', adora: 'Flores de cerejeira e espadas bem polidas.' },
  bombeira: { de: 'Quartel do Pomar', txt: 'Já apagou o incêndio do Vulcão Bananudo três vezes (e a Vulcânica ficou brava em todas). Carrega uma mangueira gigante e nunca deixa ninguém para trás.', amiga: 'classica', rival: 'vulcanica', adora: 'Sirenes, mangueiras e salvar o dia.' },
  arqueira: { de: 'Bosque das Folhas Altas', txt: 'Aprendeu a atirar flechas derrubando cocos do alto das palmeiras. Nunca errou um alvo, nem os que estão escondidos atrás das árvores. Consegue ver um monstro a um quilômetro.', amiga: 'futebolista', rival: 'm_trovao', adora: 'Alvos difíceis e pôr do sol no bosque.' },
  fantasma: { de: 'Cemitério das Cascas', txt: 'Escorregou na própria casca, caiu e... virou fantasma! Agora atravessa paredes e monstros. Adora dar sustos nos amigos, mas também morre de rir quando alguém dá susto nela.', amiga: 'm_lunar', rival: 'ninja', adora: 'Assustar os outros e brincar de esconde-esconde.' },
  futebolista: { de: 'Estádio Pomar F.C.', txt: 'Camisa 10 e artilheira do campeonato das frutas. Dribla hordas inteiras de monstros como se fossem zagueiros. Comemora cada vitória dando cambalhota.', amiga: 'arqueira', rival: 'robo', adora: 'Gols de bicicleta e torcida gritando.' },
  cientista: { de: 'Laboratório Secreto', txt: 'Descobriu a fórmula do amadurecimento infinito: nunca fica velha nem escura. Vive inventando poções que às vezes explodem. O laboratório dela já voou pelos ares sete vezes.', amiga: 'robo', rival: 'eletrica', adora: 'Experiências, tubos de ensaio e explosões controladas.' },
  dragao: { de: 'Ninho do Vulcão', txt: 'Saiu de um ovo vulcânico que todo mundo achou que era uma pedra. Cospe fogo e bananas ao mesmo tempo. Ainda é pequena, mas já assusta chefões enormes.', amiga: 'vulcanica', rival: 'm_fenix', adora: 'Dormir em cima de moedas quentinhas.' },
  eletrica: { de: 'Usina do Pomar', txt: 'Enfiou o dedo na tomada só para ver o que acontecia. Desde então solta faíscas, liga as luzes só de passar e tem o cabelo sempre em pé.', amiga: 'm_trovao', rival: 'robo', adora: 'Tempestades e carregar o celular dos amigos.' },
  lendaria: { de: 'O Primeiro Pé de Banana', txt: 'Contam que ela plantou o primeiro pé de banana do mundo, há milhares de anos. É sábia, calma e conhece o segredo de todas as outras bananas. Quase ninguém já viu ela lutar.', amiga: 'm_arcanjo', rival: 'm_ceifadora', adora: 'Contar histórias antigas e cuidar do pomar.' },
  xmas_noel: { de: 'Polo Norte', txt: 'Todo Natal desce pela chaminé do pomar com um saco cheio de presentes. Os presentes para os monstros explodem! Sabe o nome de todas as bananas e quem se comportou bem no ano.', amiga: 'xmas_rena', rival: 'm_ceifadora', adora: 'Biscoitos, cartinhas e risadas de Ho ho ho.' },
  xmas_rena: { de: 'Estábulo do Polo Norte', txt: 'Puxa o trenó do Papai Noel e tem o nariz mais brilhante do Polo Norte. É a banana mais rápida da neve. Quando o nariz pisca, é porque está feliz.', amiga: 'xmas_noel', rival: 'futebolista', adora: 'Correr na neve e cenouras geladas.' },
  xmas_duende: { de: 'Fábrica de Brinquedos', txt: 'Faz mil brinquedos por dia e atira mais rápido que qualquer um. É pequeno, agitado e não para quieto. Já embrulhou um monstro inteiro como presente.', amiga: 'xmas_quebranozes', rival: 'robo', adora: 'Laços, fitas e papel de presente.' },
  xmas_boneco: { de: 'Jardim Nevado', txt: 'As crianças do pomar montaram um boneco de neve e colocaram uma banana dentro. Ela acordou branquinha e gelada! É duríssima e protege todo mundo no inverno.', amiga: 'congelada', rival: 'vulcanica', adora: 'Guerra de bola de neve e cachecóis.' },
  xmas_quebranozes: { de: 'Estante da Sala de Natal', txt: 'Era um soldadinho de madeira enfeitando a estante. Na noite de Natal ganhou vida e marchou para proteger a árvore. Quebra qualquer casca com o seu sabre e nunca sai do ritmo.', amiga: 'xmas_duende', rival: 'xmas_rena', adora: 'Marchas, tambores e nozes bem duras.' },
  xmas_estrela: { de: 'Topo da Árvore de Natal', txt: 'Fica lá no alto da árvore de Natal guiando todo mundo para casa. Desceu para ajudar o pomar quando os monstros chegaram. O brilho dela cura os amigos e cega os inimigos.', amiga: 'xmas_noel', rival: 'sombria', adora: 'Pisca-pisca, noites claras e abraços.' },
  m_fenix: { de: 'Ninho de Fogo Eterno', txt: 'Já virou cinzas mil vezes e renasceu em todas. Cada vez volta mais forte e mais brilhante. Suas asas de fogo iluminam o céu do pomar à noite.', amiga: 'm_unicornio', rival: 'dragao', adora: 'Recomeços e o calor do sol.' },
  m_kraken: { de: 'Fundo do Oceano Abissal', txt: 'Morava nas profundezas do mar com oito tentáculos famintos. Subiu à superfície atrás de um navio pirata... e ficou amiga da tripulação. Solta tinta quando fica com vergonha.', amiga: 'pirata', rival: 'm_trovao', adora: 'Abraços com oito braços e conchas brilhantes.' },
  m_farao: { de: 'Pirâmide do Deserto do Ouro', txt: 'Governou o Deserto do Ouro por mil anos e dormiu mais mil dentro da pirâmide. Acordou com saudade dos seus tesouros. Fala com os escaravelhos e eles obedecem.', amiga: 'dourada', rival: 'rei', adora: 'Tesouros, hieróglifos e areia quentinha.' },
  m_unicornio: { de: 'Vale do Arco-Íris', txt: 'Galopa sobre arco-íris e espalha brilho por onde passa. Parece fofinha, mas o chifre dela é mágico e poderoso. Toda vez que ri, aparece um arco-íris novo.', amiga: 'm_fenix', rival: 'm_ceifadora', adora: 'Purpurina, nuvens e cores.' },
  m_tita: { de: 'Montanhas de Pedra', txt: 'Foi esculpida nas montanhas por gigantes antigos. É quase impossível de derrubar: os monstros batem nela e se machucam. Anda devagar, mas cada passo faz o chão tremer.', amiga: 'xmas_boneco', rival: 'm_kraken', adora: 'Dormir ao sol em cima de uma rocha.' },
  m_ceifadora: { de: 'Campo das Almas', txt: 'Carrega uma foice enorme e ninguém escapa dela, nem os chefões. Parece assustadora, mas só ceifa monstros. Em segredo, cuida de um jardim de flores.', amiga: 'sombria', rival: 'm_arcanjo', adora: 'Flores, silêncio e noites de neblina.' },
  m_arcanjo: { de: 'Portões do Céu', txt: 'É a guardiã celestial do pomar, com asas de luz pura. Desce do céu sempre que alguém precisa de ajuda. Sua bênção protege os amigos de qualquer golpe.', amiga: 'lendaria', rival: 'm_ceifadora', adora: 'Cantar, voar alto e proteger os amigos.' },
  m_trovao: { de: 'Pico das Tempestades', txt: 'Carrega uma nuvem de tempestade particular em cima da cabeça. Quando fica nervosa, chove e troveja. Quando fica feliz, sai um arco-íris da nuvem.', amiga: 'eletrica', rival: 'm_kraken', adora: 'Barulho de trovão e cheiro de chuva.' },
  m_cristal: { de: 'Cavernas de Diamante', txt: 'Foi lapidada por mineiros nas cavernas mais profundas. Brilha com todas as cores e corta como uma lâmina. Faz um barulhinho de sino quando anda.', amiga: 'dourada', rival: 'vulcanica', adora: 'Luz batendo nos cristais e cavernas silenciosas.' },
  m_lunar: { de: 'Lado Escuro da Lua', txt: 'É filha da lua cheia e só fica forte de noite. Atravessa os inimigos como uma sombra prateada. Conversa com as estrelas antes de dormir.', amiga: 'fantasma', rival: 'espacial', adora: 'Noites de lua cheia e uivos de lobo.' },
  m_galactica: { de: 'Centro da Galáxia', txt: 'Nasceu no meio de uma explosão de estrelas, no centro da galáxia. É a banana mais poderosa que já existiu: o universo inteiro cabe dentro dela. Mesmo assim, é gentil com todo mundo.', amiga: 'espacial', rival: 'm_lunar', adora: 'Planetas, cometas e viagens no tempo.' },
};

// ================== MAESTRIA ==================
const MAST_XP = [0, 400, 1000, 1800, 3000, 4600, 6600, 9200, 12400, 16400]; // XP total para cada nível (1…10)
function mastXp(id) { return (save.mast && save.mast[id]) || 0; }
function mastLvl(id) { const x = mastXp(id); let l = 1; for (let i = 1; i < MAST_XP.length; i++) if (x >= MAST_XP[i]) l = i + 1; return l; }
function mastTitle(id) { return 'Mestre da ' + CH_BY_ID[id].name; }
function mastBar(id) {
  const l = mastLvl(id), x = mastXp(id);
  if (l >= 10) return { l, f: 1, txt: 'NÍVEL MÁXIMO' };
  const a = MAST_XP[l - 1], b = MAST_XP[l];
  return { l, f: (x - a) / (b - a), txt: `${fmtN(x - a)} / ${fmtN(b - a)} XP` };
}
const Mast = {
  // XP de uma partida: tempo sobrevivido + monstros + vitória
  gain(g, won) { return Math.round(Math.min(900, g.time) * 1 + Math.min(3000, g.kills) * 0.2 + (won ? 400 : 0)); },
  box(id) {
    const own = save.chars[id], m = mastBar(id), gold = m.l >= 10;
    const perks = `+${m.l - 1}% de dano e +${(m.l - 1) * 2} de vida`;
    return `<div class="box mastbox ${gold ? 'gold' : ''}">
      <div class="mastrow"><b>📈 Maestria</b><span class="mastlv">Nível ${m.l}/10</span></div>
      <div class="mastbar"><i style="width:${(m.f * 100).toFixed(1)}%"></i><span>${m.txt}</span></div>
      <small class="muted">${own ? `Bônus atual: ${perks}. ` : ''}${gold ? `👑 <b style="color:var(--yel)">${esc(mastTitle(id))}</b>` : 'Jogue nos Mapas com esta banana para subir. No nível 10 ela ganha moldura dourada e o título de Mestre!'}</small></div>`;
  },
  story(id) {
    const B = BIOS[id]; if (!B) return '';
    const who = (k, lbl) => { const c = CH_BY_ID[B[k]]; return c ? `<div class="biop"><img src="${charPortrait(c.id)}" alt=""><div><small>${lbl}</small><b>${esc(c.name)}</b></div></div>` : ''; };
    return `<details class="box biobox"><summary><b>📖 História</b> <small class="muted">· ${esc(B.de)}</small></summary>
      <p>${esc(B.txt)}</p>
      <div class="biorow">${who('amiga', '💛 Melhor amiga')}${who('rival', '⚡ Rival')}</div>
      <p class="muted" style="margin:6px 0 0">❤️ Adora: ${esc(B.adora)}</p></details>`;
  },
};
(function () {
  // bônus em jogo
  const oCS = computeStats;
  computeStats = function () {
    oCS(); if (!G || !G.char) return;
    const l = mastLvl(G.char.id) - 1; if (l <= 0) return;
    G.S.might *= 1 + 0.01 * l; G.S.maxhp += 2 * l;
  };
  // ganhar XP no fim da partida (Mapas)
  const oEnd = endRun;
  endRun = function (reason) {
    if (G && !G.result && !G.ranked && !G.mastDone && G.char) {
      const g = G, id = g.char.id, won = reason === 'win' || reason === 'secret' || g.bossDead;
      const before = mastLvl(id), xp = Mast.gain(g, won);
      save.mast = save.mast || {}; save.mast[id] = mastXp(id) + xp; g.mastDone = true;
      g.mastRes = { id, xp, before, after: mastLvl(id) };
    }
    return oEnd.apply(this, arguments);
  };
  const oRes = UI.showResult;
  UI.showResult = function (r) {
    oRes.call(this, r);
    const m = G && G.mastRes; if (!m || !$('rextra')) return;
    const b = mastBar(m.id), up = m.after > m.before;
    $('rextra').insertAdjacentHTML('afterbegin', `<div class="box mastbox ${m.after >= 10 ? 'gold' : ''}" style="text-align:left">
      <div class="mastrow"><b><img src="${charPortrait(m.id)}" style="width:28px;vertical-align:middle" alt=""> Maestria · ${esc(CH_BY_ID[m.id].name.replace('Banana ', ''))}</b><span class="mastlv">+${fmtN(m.xp)} XP</span></div>
      <div class="mastbar"><i style="width:${(b.f * 100).toFixed(1)}%"></i><span>Nível ${b.l} · ${b.txt}</span></div>
      ${up ? `<div class="mastup">${m.after >= 10 ? '👑 Você virou ' + esc(mastTitle(m.id)) + '!' : '⬆️ Subiu para o nível ' + m.after + '!'}</div>` : ''}</div>`);
    if (up) Audio.play('level');
    writeSave();
  };
  // tela de personagens
  const oDet = UI.charDetail;
  UI.charDetail = function (id) {
    oDet.call(this, id);
    const d = $('chardetail'), p = d.querySelector(':scope > p');
    if (p) p.insertAdjacentHTML('afterend', Mast.box(id) + Mast.story(id));
    if (mastLvl(id) >= 10) { const h = d.querySelector('h3'); if (h) h.insertAdjacentHTML('beforebegin', `<span class="tag" style="background:#ffd21f;color:#1a1024">👑 ${esc(mastTitle(id))}</span>`); }
  };
  const oGrid = UI.renderChars;
  UI.renderChars = function () {
    oGrid.call(this);
    document.querySelectorAll('#chargrid .card[data-ch]').forEach(b => {
      const id = b.dataset.ch, l = mastLvl(id); if (!save.chars[id]) return;
      if (l > 1) b.insertAdjacentHTML('beforeend', `<span class="mastic ${l >= 10 ? 'gold' : ''}">${l >= 10 ? '👑' : 'M' + l}</span>`);
      if (l >= 10) b.classList.add('mestre');
    });
  };
  // admin
  if (typeof Admin !== 'undefined' && Admin.grantAll) {
    const oG = Admin.grantAll;
    Admin.grantAll = function () { const r = oG.apply(this, arguments); save.mast = save.mast || {}; for (const c of CHARACTERS) save.mast[c.id] = Math.max(mastXp(c.id), MAST_XP[9]); writeSave(); return r; };
  }
})();
