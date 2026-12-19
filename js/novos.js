// ===== LANÇAMENTOS NOVOS DA TEMPORADA 1 =====
WEAPONS.push(
  { id:'fralda', name:'Fralda de Cocô', type:'pool', color:'#8a5a2a', icon:'diaper', picon:'diaper', dmg:7, cd:2.6, speed:1, range:260, amount:1, area:62, pierce:0, dur:4.5, cost:600, fx:{ poison:3, slow:1 },
    lv:['area','dmg','amount','dur','dmg','area','amount'], desc:'Arremessa fraldas sujas que explodem numa poça de cocô: envenena e deixa os monstros lentos.',
    evo:{ with:'regen', name:'Fralda Tamanho Família', desc:'Poças de cocô gigantes que duram muito mais.' } },
  { id:'relogio', name:'Relógio Adiantado', type:'clock', color:'#ffd21f', icon:'fastclock', dmg:40, cd:75, speed:0, range:0, amount:1, area:260, pierce:0, cost:2000,
    lv:['cd','dmg','area','cd','dmg','cd','area'], desc:'De tempos em tempos adianta o relógio: PULA 1 MINUTO da partida e solta uma onda que congela os monstros.',
    evo:{ with:'ritmo', name:'Relógio do Tempo Perdido', desc:'Pula o minuto, congela tudo na tela por 4s e cura 20% da vida.' } },
  { id:'cascaeletrica', name:'Casca de Banana Elétrica', type:'etrap', color:'#7fe8ff', icon:'epeel', picon:'epeel', dmg:9, cd:2.2, speed:0, range:220, amount:1, area:26, pierce:0, dur:20, cost:1200,
    lv:['amount','dmg','cd','amount','dmg','area','amount'], desc:'Espalha cascas eletrificadas no chão. Quem pisa fica PARALISADO e toma choque por 10 segundos.',
    evo:{ with:'livro', name:'Casca de Alta Tensão', desc:'O choque pula para os monstros vizinhos e dá o dobro de dano.' } },
  { id:'meiafedida', name:'Meia de Banana Fedida', type:'lob', color:'#9ad83a', icon:'stinksock', picon:'stinksock', dmg:30, cd:2.3, speed:1, range:300, amount:1, area:75, pierce:0, cost:500, fx:{ poison:2 },
    lv:['dmg','area','amount','cd','dmg','area','amount'], desc:'Arremessa meias tão fedidas que explodem num fedor de 30 de dano.',
    evo:{ with:'forca', name:'Meia de Três Semanas', desc:'Cada meia solta três explosões de fedor.' } },
);
