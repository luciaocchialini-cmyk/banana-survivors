// ===== MUNDO SECRETO 4 — DIMENSÃO CÓSMICA =====
// Liberado ao derrotar o chefão dos 3 mundos da Temporada 1.
ENEMIES.push(
  { id:'alien_verde', name:'Alienzinho', world:4, kind:'normal', hp:28, spd:105, dmg:10, r:13, xp:2, beh:'chase',
    art:{shape:'round', col:'#7dff4a', eyes:3, eyeCol:'#1a0a2a', mouth:'o', horns:true} },
  { id:'meteorito', name:'Meteorito Vivo', world:4, kind:'normal', hp:130, spd:42, dmg:18, r:23, xp:5, beh:'chase',
    art:{shape:'crystal', col:'#5a4a7a', eyes:2, eyeCol:'#3affe0', mouth:'teeth', cracks:'#3affe0'} },
  { id:'polvo_espacial', name:'Polvo Espacial', world:4, kind:'normal', hp:34, spd:110, dmg:10, r:14, xp:2, beh:'zigzag',
    art:{shape:'blob', col:'#c06bff', eyes:2, eyeCol:'#ffffff', mouth:'smile', slime:'#ff6bff'} },
  { id:'estrela_raivosa', name:'Estrela Raivosa', world:4, kind:'normal', hp:26, spd:125, dmg:9, r:13, xp:2, beh:'swarm',
    art:{shape:'spiky', col:'#ffe14a', eyes:2, eyeCol:'#ff3a5a', mouth:'teeth'} },
  { id:'olho_cosmico', name:'Olho Cósmico', world:4, kind:'normal', hp:36, spd:80, dmg:10, r:15, xp:3, beh:'ranged', shot:{col:'#3affe0', spd:250, dmg:11, cd:2.4},
    art:{shape:'ghost', col:'#3a2a8a', eyes:1, eyeCol:'#3affe0', mouth:'o'} },
  { id:'robo_ovni', name:'Robô Óvni', world:4, kind:'normal', hp:60, spd:85, dmg:13, r:17, xp:3, beh:'dasher',
    art:{shape:'round', col:'#8a9ab8', eyes:2, eyeCol:'#ff3a5a', mouth:'frown', helm:true} },
  { id:'cometa', name:'Cometinha', world:4, kind:'normal', hp:24, spd:135, dmg:9, r:12, xp:2, beh:'zigzag',
    art:{shape:'bird', col:'#7fe8ff', eyes:2, eyeCol:'#ffffff', wings:true, flame:true} },
  { id:'verme_lunar', name:'Verme Lunar', world:4, kind:'normal', hp:70, spd:60, dmg:13, r:18, xp:3, beh:'chase',
    art:{shape:'snake', col:'#d8d8f0', eyes:2, eyeCol:'#6a4aff', mouth:'tongue', spots:'#9a9ac8'} },
  { id:'aranha_estelar', name:'Aranha Estelar', world:4, kind:'normal', hp:48, spd:95, dmg:12, r:16, xp:3, beh:'chase',
    art:{shape:'spider', col:'#2a1a4a', eyes:2, eyeCol:'#ff6bff', mouth:'fangs', spots:'#3affe0'} },
  { id:'gosma_nebulosa', name:'Gosma Nebulosa', world:4, kind:'normal', hp:44, spd:70, dmg:11, r:17, xp:2, beh:'chase',
    art:{shape:'blob', col:'#ff6bd8', eyes:3, mouth:'drool', slime:'#7fe8ff'} },
  // especiais
  { id:'supernova', name:'Supernova', world:4, kind:'special', hp:40, spd:100, dmg:28, r:16, xp:4, beh:'exploder',
    art:{shape:'round', col:'#ffb21a', eyes:2, mouth:'o', fuse:true, cracks:'#ffffff'} },
  { id:'rainha_alien', name:'Rainha Alien', world:4, kind:'special', hp:110, spd:45, dmg:12, r:19, xp:8, beh:'summoner', summon:'alien_verde',
    art:{shape:'ghost', col:'#3ac85a', eyes:3, eyeCol:'#ff6bff', mouth:'teeth', staff:true, crown:true} },
  { id:'canhao_estelar', name:'Canhão Estelar', world:4, kind:'special', hp:95, spd:42, dmg:12, r:20, xp:7, beh:'ranged', shot:{col:'#7fe8ff', spd:270, dmg:15, cd:2, r:9, burst:3},
    art:{shape:'frog', col:'#4fb3ff', eyes:2, mouth:'o', spots:'#3affe0'} },
  { id:'nebulosa_div', name:'Nebulosa Divisível', world:4, kind:'special', hp:140, spd:45, dmg:15, r:25, xp:8, beh:'splitter', split:'gosma_nebulosa',
    art:{shape:'blob', col:'#c06bff', eyes:3, mouth:'drool', slime:'#3affe0', cracks:'#ffffff'} },
  { id:'touro_cosmico', name:'Touro Cósmico', world:4, kind:'special', hp:130, spd:90, dmg:20, r:22, xp:7, beh:'dasher',
    art:{shape:'gorilla', col:'#3a2a8a', eyes:2, eyeCol:'#3affe0', mouth:'teeth', horns:true, cracks:'#3affe0'} },
  // mini-chefões
  { id:'mini_ovni', name:'Disco Voador Mãe', world:4, kind:'mini', hp:2800, spd:60, dmg:28, r:44, xp:100, beh:'boss', patterns:['radial','aimed','summon'], summon:'alien_verde',
    art:{shape:'round', col:'#8a9ab8', eyes:3, eyeCol:'#7dff4a', mouth:'teeth', helm:true, crown:true} },
  { id:'mini_quasar', name:'Quasar Gigante', world:4, kind:'mini', hp:2700, spd:55, dmg:28, r:42, xp:100, beh:'boss', patterns:['spiral','rain','slam'],
    art:{shape:'crystal', col:'#3affe0', eyes:2, eyeCol:'#1a0a2a', mouth:'teeth', cracks:'#ffffff', crown:true} },
  { id:'mini_devorador', name:'Devorador de Estrelas', world:4, kind:'mini', hp:2900, spd:62, dmg:30, r:44, xp:100, beh:'boss', patterns:['charge','radial','summon'], summon:'aranha_estelar',
    art:{shape:'spider', col:'#1a0a2a', eyes:6, eyeCol:'#ff6bff', mouth:'fangs', spots:'#3affe0', horns:true} },
  // chefão e segredo
  { id:'boss_imperador', name:'Imperador Cósmico', world:4, kind:'boss', hp:24000, spd:74, dmg:34, r:68, xp:500, beh:'boss',
    phases:[['aimed','spiral','summon'],['spiral','rain','radial','charge'],['spiral','radial','rain','charge','slam','summon']], summon:'olho_cosmico',
    art:{shape:'ghost', col:'#2a1a6a', eyes:3, eyeCol:'#3affe0', mouth:'teeth', crown:true, cape:true, staff:true} },
  { id:'secret_buraco', name:'Banana Buraco-Negro', world:4, kind:'secret', hp:60000, spd:70, dmg:42, r:60, xp:1200, beh:'boss',
    phases:[['spiral','aimed','summon'],['radial','spiral','charge','rain'],['spiral','radial','rain','charge','summon','slam']], summon:'cometa',
    art:{shape:'badbanana', col:'#1a0a2a', eyes:2, eyeCol:'#3affe0', mouth:'teeth', crown:true} },
);
for (const e of ENEMIES.slice(-20)) ENEMY_BY_ID[e.id] = e;

WORLDS.push({ id:4, name:'Dimensão Cósmica', short:'Cosmos', boss:'boss_imperador', secret:'secret_buraco', secretWorld:true,
  minis:['mini_ovni','mini_quasar','mini_devorador'],
  ground:'#1c1240', ground2:'#2a1a5a', ground3:'#120a2c', accent:'#3affe0',
  desc:'MUNDO SECRETO! Além das estrelas: alienígenas, buracos negros e o temível Imperador Cósmico. O mundo mais difícil da Temporada 1, e o mais rápido: só 3 minutos até o chefão!',
  music:{ tempo:128, scale:[0,2,3,7,10], root:55, wave:'square' },
  events:['meteoros','horda_dourada','bau','eclipse','chuva_moedas'] });

ACHIEVEMENTS.push(
  { id:'reach_w4',  name:'Portal Aberto',       desc:'Libere o mundo secreto Dimensão Cósmica.', reward:500 },
  { id:'boss_w4',   name:'Imperador Destronado', desc:'Derrote o Imperador Cósmico.', reward:2000 },
  { id:'torre_1',   name:'Gira o Dado!',        desc:'Ative uma Torre da Sorte.', reward:50 },
  { id:'torre_sorte', name:'Sortudo Demais',    desc:'Tire SORTE numa Torre (2.000 moedas).', reward:300 },
  { id:'torre_azar', name:'Que Azar...',        desc:'Tire AZAR numa Torre e perca um item.', reward:100 },
);
