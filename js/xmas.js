// BANANA SURVIVORS — NATAL: itens exclusivos da Lojinha de Natal (temporadas 1 e 2)
'use strict';

// ---------- 4 bananas natalinas (só na lojinha) ----------
CHARACTERS.push(
  { id: 'xmas_noel', name: 'Banana Papai Noel', rarity: 'mitica', body: '#ffd83a', acc: 'santa', face: 'happy', xmas: true,
    desc: 'Ho ho ho! Desce pela chaminé do pomar com um saco cheio de presentes explosivos.',
    stats: { hp: 30, greed: 0.3, luck: 0.15 }, weapon: 'xm_presente',
    special: { name: 'Bom Velhinho', desc: '+30% de moedas, +15% de sorte e +30 de vida.', fx: {} },
    supreme: { id: 'presents', name: 'Saco de Presentes', desc: 'Uma chuva de presentes explode na tela e solta corações e moedas.' },
    unlock: { xmas: true, text: 'Só na Lojinha de Natal.' } },
  { id: 'xmas_rena', name: 'Banana Rena', rarity: 'epica', body: '#ffd83a', acc: 'reindeer', face: 'happy', xmas: true,
    desc: 'Nariz vermelho, chifres poderosos e a corrida mais rápida do Polo Norte.',
    stats: { speed: 0.25, magnet: 0.3 }, weapon: 'xm_bengala',
    special: { name: 'Nariz Brilhante', desc: '+25% de velocidade, +30% de ímã e 10% de esquiva.', fx: { dodge: 0.10 } },
    supreme: { id: 'sleigh', name: 'Trenó Voador', desc: 'O trenó atravessa a tela três vezes atropelando os inimigos.' },
    unlock: { xmas: true, text: 'Só na Lojinha de Natal.' } },
  { id: 'xmas_duende', name: 'Banana Duende', rarity: 'epica', body: '#ffe14a', acc: 'elf', face: 'smug', xmas: true,
    desc: 'Trabalha na fábrica de brinquedos e atira mais rápido que qualquer um.',
    stats: { cooldown: 0.12, amount: 1, hp: -10 }, weapon: 'xm_sino',
    special: { name: 'Mãos Ágeis', desc: '+1 projétil, armas recarregam 12% mais rápido e +12% de experiência.', fx: { growth: 0.12 } },
    supreme: { id: 'toys', name: 'Fábrica de Brinquedos', desc: 'Três ondas de bengalas doces voam em todas as direções.' },
    unlock: { xmas: true, text: 'Só na Lojinha de Natal.' } },
  { id: 'xmas_boneco', name: 'Banana Boneco de Neve', rarity: 'lendaria', body: '#f4f8ff', acc: 'snowman', face: 'happy', xmas: true,
    desc: 'Uma banana tão gelada que ficou branquinha. Duríssima e cheia de frio para distribuir.',
    stats: { armor: 2, hp: 40, speed: -0.08 }, weapon: 'xm_bolaneve',
    special: { name: 'Coração Gelado', desc: '+2 de armadura, +40 de vida e 12% de chance de congelar ao acertar.', fx: { freezeChance: 0.12 } },
    supreme: { id: 'blizzard', name: 'Nevasca Natalina', desc: 'Congela todos os inimigos por 6 segundos com dano enorme.' },
    unlock: { xmas: true, text: 'Só na Lojinha de Natal.' } },
);

// ---------- 6 lançamentos natalinos ----------
WEAPONS.push(
  { id: 'xm_bolaneve', name: 'Bola de Neve Natalina', type: 'proj', xmas: true, picon: 'snowball', color: '#e8f6ff', icon: 'snowball', dmg: 16, cd: 0.9, speed: 420, range: 520, amount: 1, area: 14, pierce: 1, cost: 0, fx: { freeze: 0.8 },
    lv: ['amount', 'dmg', 'cd', 'amount', 'dmg', 'pierce', 'amount'], desc: 'Bolas de neve que congelam os inimigos por um instante.',
    evo: { with: 'livro', name: 'Avalanche Natalina', desc: 'Bolas de neve enormes que congelam por muito mais tempo.' } },
  { id: 'xm_pisca', name: 'Pisca-Pisca Elétrico', type: 'chain', xmas: true, color: '#ff4f7a', icon: 'lights', dmg: 16, cd: 1.4, speed: 0, range: 320, amount: 4, area: 0, pierce: 0, cost: 0,
    lv: ['amount', 'dmg', 'cd', 'amount', 'dmg', 'amount', 'cd'], desc: 'Luzinhas coloridas que dão choque e pulam de inimigo em inimigo.',
    evo: { with: 'ritmo', name: 'Árvore Elétrica', desc: 'Uma descarga de luzes que salta por toda a horda.' } },
  { id: 'xm_bengala', name: 'Bengala Bumerangue', type: 'boomerang', xmas: true, picon: 'cane', color: '#ff3a4a', icon: 'cane', dmg: 18, cd: 1.5, speed: 440, range: 280, amount: 1, area: 18, pierce: 99, cost: 0,
    lv: ['dmg', 'amount', 'area', 'cd', 'dmg', 'amount', 'dmg'], desc: 'Bengalas doces que vão e voltam atravessando tudo.',
    evo: { with: 'forca', name: 'Bengala Gigante', desc: 'Bengalas enormes e açucaradas que voltam sem parar.' } },
  { id: 'xm_presente', name: 'Presente Explosivo', type: 'lob', xmas: true, picon: 'gift', color: '#3ac85a', icon: 'gift', dmg: 30, cd: 2.0, speed: 1, range: 300, amount: 1, area: 70, pierce: 0, cost: 0,
    lv: ['dmg', 'area', 'amount', 'cd', 'dmg', 'area', 'amount'], desc: 'Arremessa presentes que explodem em confete e dano.',
    evo: { with: 'area', name: 'Avalanche de Presentes', desc: 'Presentes gigantes com explosões enormes.' } },
  { id: 'xm_estrela', name: 'Estrela Guia', type: 'orbit', xmas: true, picon: 'xstar', color: '#ffd21f', icon: 'xstar', dmg: 14, cd: 3.2, speed: 3.6, range: 95, amount: 3, area: 16, pierce: 0, dur: 3, cost: 0,
    lv: ['amount', 'dmg', 'area', 'dur', 'amount', 'dmg', 'amount'], desc: 'Estrelas douradas que giram ao seu redor.',
    evo: { with: 'coroa', name: 'Constelação de Natal', desc: 'Um anel permanente de estrelas brilhantes.' } },
  { id: 'xm_sino', name: 'Sino Badalado', type: 'nova', xmas: true, picon: 'bell', color: '#ffc83a', icon: 'bell', dmg: 12, cd: 2.2, speed: 320, range: 380, amount: 10, area: 12, pierce: 2, cost: 0,
    lv: ['amount', 'dmg', 'cd', 'pierce', 'amount', 'dmg', 'amount'], desc: 'Cada badalada solta sininhos em todas as direções.',
    evo: { with: 'especial', name: 'Badalada Celestial', desc: 'Sininhos em espiral, sem parar.' } },
);

// ---------- 4 itens de partida natalinos ----------
PASSIVES.push(
  { id: 'biscoito', name: 'Biscoito de Gengibre', icon: 'cookie', color: '#c8823a', max: 5, xmas: true, desc: 'Recupera 0,8 de vida por segundo.' },
  { id: 'gorro', name: 'Gorro Quentinho', icon: 'hat', color: '#e8243a', max: 3, xmas: true, desc: '+1 de armadura e +10% de vida.' },
  { id: 'meia', name: 'Meia da Sorte', icon: 'sock', color: '#e8243a', max: 5, xmas: true, desc: '+25% de sorte (mais baús e itens raros).' },
  { id: 'sinoouro', name: 'Sino Dourado', icon: 'bell', color: '#ffd21f', max: 5, xmas: true, desc: '+15% de moedas ganhas.' },
);

// ---------- armas natalinas da Temporada 2 (somadas em s2.js) ----------
const XMAS_GUNS = {
  xg_neve: { name: 'Lança-Neve', icon: 'snowball', col: '#bfe9ff', cd: 0.2, dmg: 9, n: 1, spread: 0.08, spd: 640, ammo: 120, r: 8, slow: 1.6, xmas: true },
  xg_confete: { name: 'Canhão de Confete', icon: 'confetti', col: '#ff4fd8', cd: 0.55, dmg: 7, n: 10, spread: 0.95, spd: 600, ammo: 30, r: 5, life: 0.55, xmas: true },
  xg_bengala: { name: 'Bengala Sniper', icon: 'cane', col: '#ff3a4a', cd: 0.75, dmg: 60, n: 1, spread: 0, spd: 1400, ammo: 25, r: 7, pierce: 8, xmas: true },
  xg_presente: { name: 'Lança-Presentes', icon: 'gift', col: '#3ac85a', cd: 1.0, dmg: 40, n: 1, spread: 0, spd: 500, ammo: 14, r: 12, boom: 80, split: 8, xmas: true },
  xg_pisca: { name: 'Pisca-Pisca Ricochete', icon: 'lights', col: '#ffd21f', cd: 0.14, dmg: 10, n: 1, spread: 0.1, spd: 760, ammo: 140, r: 6, bounce: 3, xmas: true },
};

// ---------- a lojinha: 20 itens por temporada ----------
const XMAS_SHOP = {
  s1: [
    { id: 'xm_noel', cat: 'Bananas', kind: 'char', ref: 'xmas_noel', price: 6000 },
    { id: 'xm_rena', cat: 'Bananas', kind: 'char', ref: 'xmas_rena', price: 3500 },
    { id: 'xm_duende', cat: 'Bananas', kind: 'char', ref: 'xmas_duende', price: 3500 },
    { id: 'xm_boneco', cat: 'Bananas', kind: 'char', ref: 'xmas_boneco', price: 4500 },
    { id: 'w_bolaneve', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_bolaneve', price: 1800 },
    { id: 'w_pisca', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_pisca', price: 2200 },
    { id: 'w_bengala', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_bengala', price: 2000 },
    { id: 'w_presente', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_presente', price: 2400 },
    { id: 'w_estrela', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_estrela', price: 2600 },
    { id: 'w_sino', cat: 'Lançamentos', kind: 'weapon', ref: 'xm_sino', price: 3000 },
    { id: 'p_biscoito', cat: 'Itens de partida', kind: 'passive', ref: 'biscoito', price: 1200 },
    { id: 'p_gorro', cat: 'Itens de partida', kind: 'passive', ref: 'gorro', price: 1500 },
    { id: 'p_meia', cat: 'Itens de partida', kind: 'passive', ref: 'meia', price: 1300 },
    { id: 'p_sinoouro', cat: 'Itens de partida', kind: 'passive', ref: 'sinoouro', price: 1600 },
    { id: 'b_arvore', cat: 'Bênçãos', kind: 'bless', name: 'Árvore de Natal Mágica', icon: 'tree', col: '#2aa84a', price: 2500, desc: 'Bênção permanente: +10% de experiência em todas as partidas.' },
    { id: 'b_saco', cat: 'Bênçãos', kind: 'bless', name: 'Saco do Papai Noel', icon: 'sack', col: '#e8243a', price: 3500, desc: 'Bênção permanente: todo baú traz 1 item a mais.' },
    { id: 'b_espirito', cat: 'Bênçãos', kind: 'bless', name: 'Espírito Natalino', icon: 'globe', col: '#7fe8ff', price: 2000, desc: 'Bênção permanente: +2 trocas de escolha em cada partida.' },
    { id: 'v_gorro', cat: 'Visuais', kind: 'visual', name: 'Gorro para Todas', icon: 'hat', col: '#e8243a', price: 600, desc: 'Visual: qualquer banana usa um gorro de Papai Noel nas partidas.' },
    { id: 'v_neve', cat: 'Visuais', kind: 'visual', name: 'Neve Mágica', icon: 'flake', col: '#bfe9ff', price: 800, desc: 'Visual: neve caindo e luzinhas de Natal em todos os mundos.' },
    { id: 'v_pisca', cat: 'Visuais', kind: 'visual', name: 'Rastro de Pisca-Pisca', icon: 'lights', col: '#ffd21f', price: 900, desc: 'Visual: sua banana deixa um rastro de luzinhas coloridas.' },
  ],
  s2: [
    { id: 'xg_neve', cat: 'Armas', kind: 'gun', ref: 'xg_neve', price: 1500, desc: 'Arma da sua banana: tiros de neve que deixam os monstros lentos.' },
    { id: 'xg_confete', cat: 'Armas', kind: 'gun', ref: 'xg_confete', price: 1800, desc: 'Explosão de confete: 10 projéteis em leque.' },
    { id: 'xg_bengala', cat: 'Armas', kind: 'gun', ref: 'xg_bengala', price: 2200, desc: 'Tiro fortíssimo que atravessa 8 inimigos.' },
    { id: 'xg_presente', cat: 'Armas', kind: 'gun', ref: 'xg_presente', price: 2600, desc: 'Presente que explode e solta 8 balinhas.' },
    { id: 'xg_pisca', cat: 'Armas', kind: 'gun', ref: 'xg_pisca', price: 2400, desc: 'Luzinhas que ricocheteiam nas paredes e nas pedras.' },
    { id: 's_noel', cat: 'Visuais', kind: 'skin', ref: 'santa', name: 'Visual Papai Noel', price: 700, desc: 'Sua banana da Temporada 2 com gorro e barba de Papai Noel.' },
    { id: 's_rena', cat: 'Visuais', kind: 'skin', ref: 'reindeer', name: 'Visual Rena', price: 700, desc: 'Chifres e nariz vermelho brilhante.' },
    { id: 's_duende', cat: 'Visuais', kind: 'skin', ref: 'elf', name: 'Visual Duende', price: 700, desc: 'Gorro listrado com guizo e orelhas pontudas.' },
    { id: 's_boneco', cat: 'Visuais', kind: 'skin', ref: 'snowman', name: 'Visual Boneco de Neve', price: 700, desc: 'Cartola, cachecol e nariz de cenoura.' },
    { id: 's_ouro', cat: 'Visuais', kind: 'skin', ref: 'santa', gold: true, name: 'Noel Dourado', price: 2500, desc: 'A versão de ouro do Papai Noel. Só para os mais ricos!' },
    { id: 'u_ceia', cat: 'Melhorias', kind: 'perm', name: 'Ceia de Natal', icon: 'heart', col: '#ff4f7a', price: 2000, desc: 'Sua banana começa toda partida com +1 coração.' },
    { id: 'u_patins', cat: 'Melhorias', kind: 'perm', name: 'Patins de Gelo', icon: 'skate', col: '#4fb3ff', price: 1500, desc: 'Sua banana anda 20% mais rápido.' },
    { id: 'u_chocolate', cat: 'Melhorias', kind: 'perm', name: 'Chocolate Quente', icon: 'cocoa', col: '#a0603a', price: 2200, desc: '+15% de dano na sua arma e em todas as torres.' },
    { id: 'u_globo', cat: 'Melhorias', kind: 'perm', name: 'Globo de Neve', icon: 'globe', col: '#7fe8ff', price: 2400, desc: 'Um escudo que bloqueia o primeiro golpe de cada onda.' },
    { id: 'u_meia', cat: 'Melhorias', kind: 'perm', name: 'Meia de Moedas', icon: 'sock', col: '#e8243a', price: 1200, desc: 'Puxa moedas de longe e +25% de moedas.' },
    { id: 'x_rena', cat: 'Ajudantes', kind: 'extra', name: 'Mini-Rena Ajudante', icon: 'reindeer', col: '#b8783a', price: 3000, desc: 'Uma renazinha voa ao seu lado e atira no inimigo mais perto.' },
    { id: 'x_boneco', cat: 'Ajudantes', kind: 'extra', name: 'Boneco Torreta', icon: 'snowman', col: '#ffffff', price: 3200, desc: 'Um boneco de neve atirador ajuda a defender a árvore em toda onda.' },
    { id: 'x_chuva', cat: 'Ajudantes', kind: 'extra', name: 'Chuva de Presentes', icon: 'gift', col: '#3ac85a', price: 1800, desc: 'No fim de cada onda caem presentes com moedas extras.' },
    { id: 'x_sino', cat: 'Ajudantes', kind: 'extra', name: 'Sino Congelante', icon: 'bell', col: '#ffc83a', price: 2600, desc: 'A cada 15 segundos o sino toca e congela todos os inimigos por 2 segundos.' },
    { id: 'x_estrela', cat: 'Ajudantes', kind: 'extra', name: 'Estrela da Sorte', icon: 'xstar', col: '#ffd21f', price: 2000, desc: 'No começo de cada onda você recupera 1 coração e a árvore recupera 5 de vida.' },
  ],
};
function xOwn(id) { return !!(save.xmas && save.xmas.own && save.xmas.own[id]); }
function xOn(id) { return xOwn(id) && !(save.xmas.off && save.xmas.off[id]); }
