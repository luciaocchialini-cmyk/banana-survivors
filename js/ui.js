// BANANA SURVIVORS — interface, menus, HUD, entrada e laço principal
'use strict';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtT = t => String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const fmtN = n => Math.floor(n).toLocaleString('pt-BR');

const PORTRAIT = {};
function charPortrait(id) {
  if (PORTRAIT[id]) return PORTRAIT[id];
  const sp = charSprite(id), src = sp.c, S = Math.round(src.width * 0.62), c = mkCanvas(S, S);
  c.getContext('2d').drawImage(src, (src.width - S) / 2, (src.height - S) / 2 - src.height * 0.03, S, S, 0, 0, S, S);
  return (PORTRAIT[id] = c.toDataURL());
}
const EPORT = {};
function enemyPortrait(id) { return EPORT[id] || (EPORT[id] = enemySprite(id).c.toDataURL()); }
const STAT_NAMES = { hp: 'Vida', speed: 'Velocidade', might: 'Dano', area: 'Área', cooldown: 'Recarga', luck: 'Sorte', greed: 'Moedas', armor: 'Armadura', regen: 'Regeneração', projSpeed: 'Vel. projétil', magnet: 'Ímã', amount: 'Projéteis', growth: 'Experiência', crit: 'Crítico', curse: 'Maldição' };
function statTxt(k, v) { if (['hp', 'armor', 'amount'].includes(k)) return (v > 0 ? '+' : '') + v; if (k === 'regen') return '+' + v + '/s'; if (k === 'cooldown') return '-' + Math.round(v * 100) + '%'; return (v > 0 ? '+' : '') + Math.round(v * 100) + '%'; }

function attrBars(c, big) {
  const A = c.attr || { forca: 100, vida: 100, moedas: 100 }, gal = c.rarity === 'galactica';
  const rows = [['forca', 'Força', 'muscle', '#ff5a5a', A.forca + '%', A.forca / 200], ['vida', 'Vida', 'heart', '#ff4f7a', A.vida, A.vida / 250], ['moedas', 'Moedas', 'star', '#ffd21f', A.moedas + '%', A.moedas / 200]];
  if (!big) return `<div class="mattr">${rows.map(r => `<i class="${gal ? 'gal' : ''}" style="--c:${r[3]};--w:${Math.min(1, r[5]) * 100}%"></i>`).join('')}</div>`;
  return `<div class="attrs ${gal ? 'gal' : ''}">${rows.map(r => `<div class="attr"><img src="${iconURL(r[2], r[3], 48)}" alt=""><span>${r[1]}</span><div class="ab"><div style="width:${Math.min(1, r[5]) * 100}%;background:${r[3]}"></div></div><b>${r[4]}</b></div>`).join('')}</div>`;
}
const UI = {
  screen: 'title', mode: null, selChar: null, selWeapon: null, selWorld: 1, colTab: 'best', achTab: 'daily', lvChoices: [], unlockQ: [],
  go(name, mode) {
    Audio.init(); Audio.play('click');
    if (name === 'xmas') { XShop.from = this.screen === 's2' ? 's2' : 'title'; if (mode) XShop.tab = +mode; else if (this.screen === 's2') XShop.tab = 2; mode = undefined; }
    if (mode !== undefined) this.mode = mode;
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === 's-' + name));
    document.body.dataset.screen = name; this.screen = name;
    $('corner').style.display = name === 'game' ? 'none' : 'flex';
    if (name === 'chars') this.renderChars();
    if (name === 'worlds') this.renderWorlds();
    if (name === 'weapons') this.renderWeapons();
    if (name === 'upgrades') this.renderUpgrades();
    if (name === 'collection') this.renderCollection();
    if (name === 'ach') { ensureDaily(); this.renderAch(); }
    if (name === 'rank') Rank.render();
    if (name === 'xmas') XShop.render();
    if (name === 's2') S2.renderMenu();
    if (name === 'title' && typeof S2 !== 'undefined') S2.titleBtn();
    if (name === 'title' && typeof Admin !== 'undefined') Admin.titleTag();
    if (name === 'admin' && typeof Admin !== 'undefined') Admin.render();
    if (name === 'title') this.mode = null;
    $('hint').style.display = 'none';
    this.coins();
  },
  coins() { $('coinv').textContent = fmtN(save.coins); },

  // ---------- PERSONAGENS ----------
  renderChars() {
    const sel = this.selChar || save.selChar;
    $('chargrid').innerHTML = CHARACTERS.map(c => {
      const own = save.chars[c.id], r = RARITY[c.rarity];
      return `<button class="card ${own ? '' : 'lock'} ${c.id === sel ? 'sel' : ''} ${c.rarity === 'galactica' ? 'galcard' : ''}" data-ch="${c.id}" style="border-color:${r.color}"><img src="${charPortrait(c.id)}" alt=""><div class="nm">${esc(c.name.replace('Banana ', ''))}</div>${attrBars(c)}${own ? '' : `<span class="lockic">${c.xmas ? '🎄 Natal' : 'bloqueada'}</span>`}</button>`;
    }).join('');
    this.charDetail(sel);
  },
  charDetail(id) {
    this.selChar = id; const c = CH_BY_ID[id], own = save.chars[id], r = RARITY[c.rarity], w = W_BY_ID[c.weapon];
    document.querySelectorAll('#chargrid .card').forEach(b => b.classList.toggle('sel', b.dataset.ch === id));
    const stats = Object.entries(c.stats).filter(([k]) => !['might', 'hp', 'greed'].includes(k)).map(([k, v]) => `<div class="stat"><span>${STAT_NAMES[k]}</span><b>${statTxt(k, v)}</b></div>`).join('') || '';
    let act;
    if (own) act = this.mode === 'play' ? `<button class="btn grn" style="width:100%" data-act="pickchar">Escolher mundo ›</button>` : (save.selChar === id ? `<button class="btn" style="width:100%" disabled>Selecionada</button>` : `<button class="btn grn" style="width:100%" data-act="selchar">Selecionar</button>`);
    else if (c.unlock.xmas) act = `<button class="btn xmasb" style="width:100%" data-go="xmas" data-mode="1">🎄 Ver na Lojinha de Natal</button>`;
    else if (c.unlock.coins) act = `<button class="btn" style="width:100%" data-act="buychar" ${save.coins < c.unlock.coins ? 'disabled' : ''}>Desbloquear · ${fmtN(c.unlock.coins)} moedas</button>`;
    else act = `<div class="box"><b>Como desbloquear:</b><br>${esc(c.unlock.text)}</div>`;
    $('chardetail').innerHTML = `<img class="por" src="${charPortrait(id)}" alt=""><span class="tag ${c.rarity === 'galactica' ? 'galtag' : ''}" style="background:${r.color}">${r.name}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>
      <div class="box"><b>Lançamento inicial:</b> <img src="${iconURL(w.icon, w.color, 48)}" style="width:26px;vertical-align:middle" alt=""> ${esc(w.name)}</div>
      ${attrBars(c, true)}
      ${stats}
      <div class="box"><b>Especial — ${esc(c.special.name)}:</b> ${esc(c.special.desc)}</div>
      <div class="box"><b>Supremo — ${esc(c.supreme.name)}:</b> ${esc(c.supreme.desc)}</div>
      ${act}`;
  },

  // ---------- MUNDOS ----------
  renderWorlds() { this.selWorld = save.selWorld || 1; this.worldDetail(); },
  worldDetail() {
    const k = this.selWorld, w = WORLDS[k - 1], sv = save.worlds[k], ch = CH_BY_ID[save.selChar];
    save.selWorld = k;
    if (!sv.unlocked && k === 4) { const done = [1, 2, 3].filter(i => save.worlds[i].clear.some(Boolean)).length; $('worlddetail').innerHTML = `<h3>??? Mundo Secreto</h3><p>Um portal misterioso brilha no mar... Dizem que leva para além das estrelas.</p><div class="box"><b>Bloqueado:</b> derrote o chefão dos 3 mundos para abrir o portal.<br><span class="muted">Progresso: ${done}/3 mundos completos</span></div>`; return; }
    if (!sv.unlocked) { $('worlddetail').innerHTML = `<h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p><div class="box"><b>Bloqueado:</b> derrote o chefão de ${esc(WORLDS[k - 2].name)}.</div>`; return; }
    const diffs = DIFFICULTIES.map(d => { const ok = d.id === 0 || sv.clear[d.id - 1]; return `<button class="chip ${save.selDiff === d.id && ok ? 'on' : ''}" data-diff="${d.id}" ${ok ? '' : 'disabled'} style="${ok ? '' : ''}">${d.name}${sv.clear[d.id] ? ' ★' : ''}${ok ? '' : ' (vença ' + DIFFICULTIES[d.id - 1].name + ')'}</button>`; }).join('');
    if (!(save.selDiff === 0 || sv.clear[save.selDiff - 1])) save.selDiff = 0;
    const mods = MODIFIERS.map(m => `<button class="chip ${save.mods[m.id] ? 'on' : ''}" data-mod="${m.id}" title="${esc(m.desc)}">${esc(m.name)} +${Math.round(m.coins * 100)}%</button>`).join('');
    const boss = ENEMY_BY_ID[w.boss], sec = ENEMY_BY_ID[w.secret];
    const mult = DIFFICULTIES[save.selDiff].coins + MODIFIERS.filter(m => save.mods[m.id]).reduce((s, m) => s + m.coins, 0);
    $('worlddetail').innerHTML = `<h3>${k === 4 ? '🌌' : k + '.'} ${esc(w.name)}</h3><p>${esc(w.desc)}</p>
      <div class="box"><b>Chefão:</b> ${esc(boss.name)} ${sv.clear.some(Boolean) ? '— derrotado' : ''}<br><b>Mini-chefões:</b> ${w.minis.map(m => esc(ENEMY_BY_ID[m].name)).join(', ')}<br><b>Segredo:</b> ${sv.secret ? esc(sec.name) + ' — derrotado' : '???'}</div>
      <div class="box"><b>Dificuldade</b><div class="row" style="margin-top:6px">${diffs}</div></div>
      <div class="box"><b>Modificadores</b> <span class="muted">(mais moedas)</span><div class="row" style="margin-top:6px">${mods}</div><div class="muted" style="margin-top:6px">Moedas x${mult.toFixed(2)}</div></div>
      <div class="row" style="align-items:center;margin-bottom:8px"><img src="${charPortrait(ch.id)}" style="width:56px" alt=""><div style="flex:1"><b>${esc(ch.name)}</b><br><span class="muted">Chefão aos 10:00. Mini-chefões a cada 2:30.</span></div><button class="btn sm pur" data-go="chars" data-mode="play">Trocar</button></div>
      <button class="btn grn" style="width:100%;font-size:26px" data-act="start">COMEÇAR!</button>${k === 3 && sv.clear.some(Boolean) ? `<button class="btn red" style="width:100%;font-size:22px;margin-top:8px" data-act="final">🏁 Desafio Final${save.season2 ? ' ★' : ''}</button>` : ''}`;
  },

  // ---------- LANÇAMENTOS ----------
  renderWeapons() {
    const sel = this.selWeapon || 'casca';
    $('wgrid').innerHTML = WEAPONS.map(w => { const own = save.weapons[w.id]; return `<button class="card ${own ? '' : 'lock'} ${w.id === sel ? 'sel' : ''}" data-wp="${w.id}"><img src="${iconURL(w.icon, w.color, 80)}" alt=""><div class="nm">${esc(w.name.replace('Banana ', ''))}</div>${own ? '' : `<span class="lockic">${w.xmas ? '🎄 Natal' : fmtN(w.cost || 0)}</span>`}</button>`; }).join('')
      + FUSIONS.map(f => { const seen = save.evoSeen[f.id]; return `<button class="card ${seen ? '' : 'lock'}" data-fu="${f.id}" style="border-color:#ff6bff"><img src="${iconURL(f.icon, f.color, 80)}" alt=""><div class="nm">${seen ? esc(f.name) : 'Fusão ???'}</div></button>`; }).join('');
    this.weaponDetail(sel);
  },
  weaponDetail(id) {
    this.selWeapon = id; const w = W_BY_ID[id], own = save.weapons[id], p = P_BY_ID[w.evo.with], seen = save.evoSeen[id];
    document.querySelectorAll('#wgrid .card').forEach(b => b.classList.toggle('sel', b.dataset.wp === id));
    const owner = CHARACTERS.find(c => c.weapon === id);
    const types = { proj: 'Projétil direcionado', lob: 'Arremesso em área', chain: 'Corrente elétrica', cone: 'Lança-chamas em cone', boomerang: 'Bumerangue', homing: 'Teleguiado', pool: 'Poça persistente', beam: 'Feixe instantâneo', orbit: 'Órbita circular', spread: 'Leque', bounce: 'Ricochete', meteor: 'Chuva do céu', ghost: 'Atravessa tudo', vortex: 'Campo ao redor', tornado: 'Tornado errante', quake: 'Onda circular', shard: 'Fragmentação', aura: 'Aura circular', slash: 'Corte lateral', nuke: 'Explosão gigante', bats: 'Rouba vida', clone: 'Invocação', blackhole: 'Gravidade', clock: 'Pula o tempo', etrap: 'Armadilha paralisante', smite: 'Raio celeste', nova: 'Explosão radial', rain: 'Bombardeio', spiral: 'Espiral contínua' };
    const row = (k, v) => `<div class="stat"><span>${k}</span><b>${v}</b></div>`;
    let act = own ? `<div class="box" style="text-align:center"><b>Desbloqueado</b> — aparece nas escolhas de nível</div>` : w.xmas ? `<button class="btn xmasb" style="width:100%" data-go="xmas" data-mode="1">🎄 Só na Lojinha de Natal</button>` : `<button class="btn" style="width:100%" data-act="buywp" ${save.coins < w.cost ? 'disabled' : ''}>Desbloquear · ${fmtN(w.cost)} moedas</button>${owner ? `<p class="muted">Também vem com a ${esc(owner.name)}.</p>` : ''}`;
    $('wdetail').innerHTML = `<img class="por" src="${iconURL(w.icon, w.color, 150)}" style="width:110px;height:110px" alt=""><h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p><span class="tag" style="background:${w.color}">${types[w.type]}</span>
      <div style="margin-top:8px">${row('Dano', w.dmg)}${row('Recarga', w.cd + 's')}${row('Projéteis', w.amount)}${row('Área', w.area)}${row('Velocidade', w.speed || '—')}${row('Alcance', w.range || 'tela')}${row('Perfuração', w.pierce >= 99 ? 'infinita' : w.pierce)}</div>
      <div class="box"><b>Evolução:</b> Nível 8 + <img src="${iconURL(p.icon, p.color, 40)}" style="width:22px;vertical-align:middle" alt=""> ${esc(p.name)} → <b>${seen ? esc(w.evo.name) : '???'}</b>${seen ? '<br><span class="muted">' + esc(w.evo.desc) + '</span>' : ''}</div>
      ${FUSIONS.filter(f => f.a === id || f.b === id).map(f => `<div class="box" style="border-color:#ff6bff"><b>Fusão:</b> ${esc(W_BY_ID[f.a].name)} evoluída + ${esc(W_BY_ID[f.b].name)} evoluída → <b>${save.evoSeen[f.id] ? esc(f.name) : '???'}</b></div>`).join('')}
      ${act}`;
  },
  fusionDetail(id) {
    const f = F_BY_ID[id], seen = save.evoSeen[id];
    $('wdetail').innerHTML = `<img class="por" src="${iconURL(f.icon, f.color, 150)}" style="width:110px;height:110px" alt=""><h3>${seen ? esc(f.name) : 'Fusão Lendária ???'}</h3><p>${seen ? esc(f.desc) : 'Uma combinação secreta das armas mais poderosas.'}</p>
      <div class="box"><b>Receita:</b> ${esc(W_BY_ID[f.a].name)} evoluída + ${esc(W_BY_ID[f.b].name)} evoluída. Apareça com as duas e abra um baú ou suba de nível.</div>`;
  },

  // ---------- MELHORIAS ----------
  renderUpgrades() {
    $('ugrid').innerHTML = META_UPGRADES.map(u => {
      const l = metaLvl(u.id), cost = Math.round(u.base * (1 + l * 0.8)), max = l >= u.max;
      return `<div class="card" style="cursor:default;text-align:left"><h3 style="font-size:20px;color:var(--yel)">${esc(u.name)}</h3><div class="muted">${esc(u.desc)}</div><div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn sm" style="width:100%" data-up="${u.id}" ${max || save.coins < cost ? 'disabled' : ''}>${max ? 'Máximo' : 'Comprar · ' + fmtN(cost)}</button></div>`;
    }).join('');
  },

  // ---------- COLEÇÃO ----------
  renderCollection() {
    const tabs = [['best', 'Bestiário'], ['bananas', 'Bananas'], ['evo', 'Evoluções']];
    $('ctabs').innerHTML = tabs.map(([k, n]) => `<button class="tab ${this.colTab === k ? 'on' : ''}" data-ctab="${k}">${n}</button>`).join('');
    const kindN = { normal: 'Comum', special: 'Especial', mini: 'Mini-chefão', boss: 'Chefão', secret: 'Secreto' }, kindC = { normal: '#b9b9c9', special: '#4fb3ff', mini: '#ff8a3a', boss: '#ff3a5a', secret: '#ff6bff' };
    if (this.colTab === 'best') {
      const seenN = ENEMIES.filter(e => save.bestiary[e.id]).length;
      $('cbody').innerHTML = `<p>${seenN} de ${ENEMIES.length} criaturas derrotadas.</p>` + WORLDS.map(w => `<h3 style="color:var(--yel);margin:10px 0 6px">${esc(w.name)}</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">` +
        ENEMIES.filter(e => e.world === w.id).map(e => { const k = save.bestiary[e.id] || 0; return `<div class="card ${k ? '' : 'lock'}" style="cursor:default;border-color:${kindC[e.kind]}"><img src="${enemyPortrait(e.id)}" alt="" style="${k ? '' : 'filter:brightness(0)'}"><div class="nm">${k ? esc(e.name) : '???'}</div><span class="tag" style="background:${kindC[e.kind]}">${kindN[e.kind]}</span><div class="muted">${k ? fmtN(k) + ' derrotados' : ''}</div></div>`; }).join('') + '</div>').join('');
    } else if (this.colTab === 'bananas') {
      const n = Object.keys(save.chars).length;
      $('cbody').innerHTML = `<p>${n} de ${CHARACTERS.length} bananas no seu cacho (4 são exclusivas do Natal).</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">` + CHARACTERS.map(c => { const own = save.chars[c.id], r = RARITY[c.rarity]; return `<div class="card ${own ? '' : 'lock'}" style="cursor:default;border-color:${r.color}"><img src="${charPortrait(c.id)}" alt="" style="${own ? '' : 'filter:brightness(0)'}"><div class="nm">${own ? esc(c.name) : '???'}</div><span class="tag" style="background:${r.color}">${r.name}</span></div>`; }).join('') + '</div>';
    } else {
      $('cbody').innerHTML = `<div class="list">` + WEAPONS.map(w => { const s = save.evoSeen[w.id], p = P_BY_ID[w.evo.with]; return `<div class="ach ${s ? 'done' : ''}"><img src="${iconURL(w.icon, w.color, 48)}" style="width:40px" alt=""><div class="t"><b>${s ? esc(w.evo.name) : '???'}</b><div class="muted">${esc(w.name)} nível 8 + ${esc(p.name)}</div></div></div>`; }).join('')
        + FUSIONS.map(f => { const s = save.evoSeen[f.id]; return `<div class="ach ${s ? 'done' : ''}" style="border-color:#ff6bff"><img src="${iconURL(f.icon, f.color, 48)}" style="width:40px" alt=""><div class="t"><b>${s ? esc(f.name) : 'Fusão ???'}</b><div class="muted">${s ? esc(W_BY_ID[f.a].name) + ' + ' + esc(W_BY_ID[f.b].name) + ' (evoluídas)' : 'Combine duas armas evoluídas'}</div></div></div>`; }).join('') + '</div>';
    }
  },

  // ---------- CONQUISTAS ----------
  renderAch() {
    const tabs = [['daily', 'Missões diárias'], ['ach', 'Conquistas'], ['secret', 'Desafios secretos']];
    $('atabs').innerHTML = tabs.map(([k, n]) => `<button class="tab ${this.achTab === k ? 'on' : ''}" data-atab="${k}">${n}</button>`).join('');
    if (this.achTab === 'daily') {
      $('abody').innerHTML = `<p class="muted">Novas missões todos os dias. Progresso conta ao fim de cada partida.</p>` + save.daily.missions.map((m, i) => {
        const t = DAILY_TEMPLATES.find(x => x.id === m.tpl), goal = t.vals[m.tier], rew = t.reward[m.tier], done = m.prog >= goal;
        return `<div class="ach ${m.claimed ? 'done' : ''}"><div class="ic">${i + 1}</div><div class="t"><b>${esc(t.text(goal))}</b><div class="prog"><div style="width:${Math.min(100, m.prog / goal * 100)}%"></div></div><div class="muted">${fmtN(Math.min(m.prog, goal))} / ${fmtN(goal)} · ${rew} moedas</div></div>
          ${m.claimed ? '<span class="tag" style="background:var(--grn)">Feito</span>' : `<button class="btn sm" data-claim="${i}" ${done ? '' : 'disabled'}>Resgatar</button>`}</div>`;
      }).join('');
    } else {
      const sec = this.achTab === 'secret';
      const list = ACHIEVEMENTS.filter(a => !!a.secret === sec);
      const n = list.filter(a => save.ach[a.id]).length;
      $('abody').innerHTML = `<p>${n} de ${list.length} completas.</p>` + list.map(a => { const d = save.ach[a.id]; return `<div class="ach ${d ? 'done' : ''}"><div class="ic">${d ? '★' : '?'}</div><div class="t"><b>${sec && !d ? '???' : esc(a.name)}</b><div class="muted">${sec && !d ? 'Desafio secreto. Descubra jogando.' : esc(a.desc)}</div></div>${a.reward ? `<span class="tag" style="background:var(--yel)">${a.reward}</span>` : ''}</div>`; }).join('');
    }
  },

  // ---------- PARTIDA ----------
  onRunStart() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
    document.body.dataset.screen = 'game'; this.screen = 'game'; $('corner').style.display = 'none';
    $('hud').classList.add('on'); this.hudWeapons(); $('banner').classList.remove('show'); $('bossintro').classList.remove('show'); $('bossbar').style.display = 'none';
    ['m-result', 'm-victory', 'm-pause', 'm-level', 'm-chest'].forEach(m => $(m).classList.remove('on'));
    const h = $('hint'); h.textContent = IS_TOUCH ? 'Arraste o dedo para mover · as armas atiram sozinhas' : 'WASD ou setas para mover · Espaço: poder supremo · Esc: pausa'; h.style.display = 'block';
    clearTimeout(this._ht); this._ht = setTimeout(() => h.style.display = 'none', 5000);
  },
  hudWeapons() {
    if (!G) return;
    $('wrow').innerHTML = G.weapons.map(w => `<div class="wi ${w.evolved ? 'evo' : ''}" title="${esc(w.def.name)}"><img src="${iconURL(w.def.icon, w.def.color, 48)}" alt=""><b>${w.fused ? '★' : w.evolved ? 'EV' : w.lvl}</b></div>`).join('')
      + '<div style="flex-basis:100%;height:0"></div>'
      + Object.entries(G.passives).map(([id, l]) => { const p = P_BY_ID[id]; return `<div class="wi pas" title="${esc(p.name)}"><img src="${iconURL(p.icon, p.color, 40)}" alt=""><b>${l}</b></div>`; }).join('');
  },
  hudTick() {
    if (!G) return; const p = G.p;
    $('xpfill').style.width = Math.min(100, G.xp / G.xpNext * 100) + '%';
    $('lvl').textContent = 'NV ' + G.level;
    $('hpfill').style.width = Math.max(0, p.hp / G.S.maxhp * 100) + '%';
    $('hptxt').textContent = Math.ceil(Math.max(0, p.hp)) + ' / ' + G.S.maxhp;
    $('timer').textContent = fmtT(G.time); $('timer').style.color = G.time >= (G.bossAt || 600) - 60 && !G.bossSpawned ? '#ff8a9a' : '#fff';
    $('hkills').textContent = '☠ ' + fmtN(G.kills); $('hcoins').textContent = '● ' + fmtN(G.coins);
    const sb = $('supbtn'); sb.style.setProperty('--p', G.supCharge + '%'); sb.classList.toggle('ready', G.supCharge >= 100); $('suptxt').textContent = G.supCharge >= 100 ? 'SUPREMO!' : Math.floor(G.supCharge) + '%';
    const sp = $('shieldp'); if (G.S.shieldCd) { sp.style.display = 'block'; sp.firstChild.style.width = (p.shield ? 100 : (1 - p.shieldT / G.S.shieldCd) * 100) + '%'; } else sp.style.display = 'none';
    const b = G.boss && !G.boss.dead ? G.boss : null; const bb = $('bossbar');
    if (b) { bb.style.display = 'block'; $('bossname').textContent = b.def.name + (b.def.phases ? ' · Fase ' + (b.phase + 1) : ''); $('bossfill').style.width = Math.max(0, b.hp / b.maxhp * 100) + '%'; } else bb.style.display = 'none';
  },
  showLevelUp() {
    STATE = 'levelup'; const n = Math.random() < Math.min(0.6, 0.12 * G.S.luck + (G.S.luck - 1) * 0.3) ? 4 : 3;
    this.lvChoices = buildChoices(n); this.drawChoices();
    $('m-level').classList.add('on');
  },
  drawChoices() {
    $('lchoices').innerHTML = this.lvChoices.map((c, i) => { const inf = choiceInfo(c); return `<button class="choice ${inf.gold ? 'gold' : ''}" data-ch-i="${i}" style="animation-delay:${i * 0.06}s"><span class="tag">${esc(inf.tag)}</span><br><img src="${iconURL(inf.icon, inf.col, 96)}" alt=""><h3>${esc(inf.txt)}</h3><p>${esc(inf.desc || '')}</p><p class="muted">[${i + 1}]</p></button>`; }).join('');
    $('reroll').textContent = 'Trocar (' + G.rerolls + ')'; $('reroll').disabled = G.rerolls <= 0;
  },
  pickChoice(i) {
    const c = this.lvChoices[i]; if (!c || STATE !== 'levelup') return;
    Audio.play('click'); applyChoice(c); this.hudWeapons();
    $('m-level').classList.remove('on'); STATE = 'play';
  },
  showChest(res) {
    STATE = 'levelup'; this.inChest = true;
    $('chestlist').innerHTML = res.map((r, i) => `<div class="choice ${r.tag === 'EVOLUÇÃO' || r.tag === 'FUSÃO' ? 'gold' : ''}" style="animation-delay:${i * 0.15}s"><span class="tag">${esc(r.tag)}</span><br><img src="${iconURL(r.icon, r.col, 96)}" alt=""><h3>${esc(r.txt)}</h3></div>`).join('');
    $('m-chest').classList.add('on'); this.hudWeapons();
  },
  closeChest() { $('m-chest').classList.remove('on'); this.inChest = false; STATE = 'play'; },
  pause() {
    if (STATE !== 'play') return; STATE = 'pause';
    const S = G.S;
    $('pinfo').innerHTML = `<div class="reslist"><div>Tempo<b>${fmtT(G.time)}</b></div><div>Nível<b>${G.level}</b></div><div>Inimigos<b>${fmtN(G.kills)}</b></div><div>Moedas<b>${fmtN(G.coins)}</b></div></div>
      <div class="reslist"><div>Dano<b>${Math.round(S.might * 100)}%</b></div><div>Recarga<b>${Math.round(S.cd * 100)}%</b></div><div>Área<b>${Math.round(S.area * 100)}%</b></div><div>Velocidade<b>${Math.round(S.speed)}</b></div><div>Armadura<b>${S.armor}</b></div><div>Sorte<b>${Math.round(S.luck * 100)}%</b></div></div>
      <div class="row" style="justify-content:center">${G.weapons.map(w => `<div class="wi ${w.evolved ? 'evo' : ''}" style="width:52px;height:52px" title="${esc(w.def.name)}"><img src="${iconURL(w.def.icon, w.def.color, 48)}" alt=""><b>${w.fused ? '★' : w.evolved ? 'EV' : w.lvl}</b></div>`).join('')}</div>
      <p class="muted">${G.weapons.map(w => esc(w.fused ? w.def.name : w.evolved ? w.def.evo.name : w.def.name)).join(' · ')}</p>`;
    $('m-pause').classList.add('on');
  },
  resume() { $('m-pause').classList.remove('on'); if (STATE === 'pause') STATE = 'play'; },
  showVictory() {
    STATE = 'pause';
    $('vtext').textContent = `Você derrotou ${G.world.name === 'Floresta Tropical' ? 'o' : 'o'} ${ENEMY_BY_ID[G.world.boss].name}!` + (G.unlockedWorld ? ` Novo mundo desbloqueado: ${WORLDS[G.unlockedWorld - 1].name}!` : '');
    const fin = G.wid === 3; $('vfinal').style.display = $('vfinaltxt').style.display = fin ? '' : 'none';
    $('m-victory').classList.add('on');
  },
  showResult(r) {
    if (G && G.toFinal) { G.toFinal = false; const g = G; $('hud').classList.remove('on'); startFinalChallenge(win => { if (!win) { G = g; STATE = 'over'; UI.showResult(g.result); } }); return; }
    $('hud').classList.remove('on'); ['m-pause', 'm-victory', 'm-level', 'm-chest'].forEach(m => $(m).classList.remove('on'));
    $('rtitle').textContent = r.reason === 'secret' ? 'LENDA DO POMAR!' : r.won ? 'VITÓRIA!' : r.reason === 'quit' ? 'PARTIDA ENCERRADA' : 'DESCASCADO!';
    $('rtitle').style.color = r.won ? 'var(--yel)' : '#ff8a9a';
    $('rlist').innerHTML = `<div>Tempo<b>${fmtT(r.time)}</b></div><div>Nível<b>${r.level}</b></div><div>Inimigos<b>${fmtN(r.kills)}</b></div><div>Dano total<b>${fmtN(r.dmg)}</b></div><div>Moedas ganhas<b>+${fmtN(r.earned)}</b></div>`;
    const tips = ['Compre Melhorias permanentes com suas moedas.', 'Armas no nível 8 + o item certo evoluem!', 'Duas armas evoluídas podem virar uma Fusão Lendária.', 'Mini-chefões deixam baús com evoluções.', 'Eventos aleatórios trazem baús secretos e hordas douradas.', 'O Modo Infinito revela chefões secretos.'];
    $('rlist').insertAdjacentHTML('afterbegin', `<div style="grid-column:1/-1;text-align:center;border-color:var(--yel)">Pontuação${r.newBest ? ' · NOVO RECORDE!' : ''}<b style="font-size:40px">${fmtN(r.score)}</b><span class="muted">${r.pos ? r.pos + 'º nos seus recordes' : ''}</span></div>`);
    $('rextra').innerHTML = `<p class="muted">Dica: ${tips[(Math.random() * tips.length) | 0]}</p>`;
    const rs = $('rshare'); rs.style.display = r.entry ? '' : 'none'; rs.onclick = () => { if (r.entry) shareScore(r.entry); };
    $('m-result').classList.add('on'); this.coins();
  },
  banner(t, s, col, small) {
    const b = $('banner'); $('btitle').textContent = t; $('btitle').style.color = col || '#ffd21f'; $('bsub').textContent = s || '';
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  },
  bossIntro(def, secret) {
    const b = $('bossintro'); $('bitag').textContent = secret ? 'CHEFÃO SECRETO' : 'CHEFÃO'; $('biname').textContent = def.name;
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  },
  toast(t, s) {
    const box = $('toasts'); while (box.children.length >= 4) box.firstChild.remove();
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = `<b>${esc(t)}</b>${esc(s || '')}`; $('toasts').appendChild(d); setTimeout(() => d.remove(), 3700);
  },
  unlockReveal(c, bonus) { this.unlockQ.push([c, bonus]); if (STATE === 'play') { STATE = 'pause'; this.unlockPaused = true; } if (!$('unlock').classList.contains('on')) this.nextUnlock(); },
  nextUnlock() {
    const it = this.unlockQ.shift(); if (!it) { $('unlock').classList.remove('on'); if (this.unlockPaused) { this.unlockPaused = false; if (STATE === 'pause' && G && !G.result && !$('m-pause').classList.contains('on') && !$('m-victory').classList.contains('on')) STATE = 'play'; } return; }
    const [c, bonus] = it;
    $('unimg').src = charPortrait(c.id); $('unname').textContent = c.name; $('undesc').textContent = RARITY[c.rarity].name + ' · ' + c.desc;
    const bx = $('unbonus'); if (bonus) { bx.style.display = 'flex'; $('unbimg').src = iconURL(bonus.icon, bonus.col, 64); $('unbtxt').textContent = 'BÔNUS! ' + bonus.text; } else bx.style.display = 'none';
    $('unlock').classList.add('on'); Audio.play('evolve');
  },
  confirm(text, yes) { $('cftext').textContent = text; $('m-confirm').classList.add('on'); this._cf = yes; },
};

// ================== EVENTOS DE INTERFACE ==================
document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-ch],[data-wp]'); if (!t) return;
  Audio.init();
  if (t.dataset.go) { UI.go(t.dataset.go, t.dataset.mode ?? (t.dataset.go === 'chars' && UI.screen === 'worlds' ? 'play' : null)); return; }
  if (t.dataset.ch) { Audio.play('click'); UI.charDetail(t.dataset.ch); return; }
  if (t.dataset.wp) { Audio.play('click'); UI.weaponDetail(t.dataset.wp); return; }
  if (t.dataset.fu) { Audio.play('click'); UI.fusionDetail(t.dataset.fu); return; }
  if (t.dataset.diff) { save.selDiff = +t.dataset.diff; writeSave(); UI.worldDetail(); Audio.play('click'); return; }
  if (t.dataset.mod) { save.mods[t.dataset.mod] = !save.mods[t.dataset.mod]; writeSave(); UI.worldDetail(); Audio.play('click'); return; }
  if (t.dataset.up) { const u = META_UPGRADES.find(x => x.id === t.dataset.up), l = metaLvl(u.id), cost = Math.round(u.base * (1 + l * 0.8)); if (save.coins >= cost && l < u.max) { save.coins -= cost; save.upgrades[u.id] = l + 1; writeSave(); Audio.play('buy'); UI.renderUpgrades(); UI.coins(); } return; }
  if (t.dataset.ctab) { UI.colTab = t.dataset.ctab; UI.renderCollection(); Audio.play('click'); return; }
  if (t.dataset.atab) { UI.achTab = t.dataset.atab; UI.renderAch(); Audio.play('click'); return; }
  if (t.dataset.claim !== undefined) { const m = save.daily.missions[+t.dataset.claim], tp = DAILY_TEMPLATES.find(x => x.id === m.tpl); if (!m.claimed && m.prog >= tp.vals[m.tier]) { m.claimed = true; save.coins += tp.reward[m.tier]; save.totalCoins += tp.reward[m.tier]; writeSave(); Audio.play('buy'); UI.renderAch(); UI.coins(); } return; }
  if (t.dataset.chI !== undefined) { UI.pickChoice(+t.dataset.chI); return; }
  switch (t.dataset.act) {
    case 'selchar': save.selChar = UI.selChar; writeSave(); Audio.play('click'); UI.renderChars(); return;
    case 'pickchar': save.selChar = UI.selChar; writeSave(); UI.go('worlds', 'play'); return;
    case 'buychar': { const c = CH_BY_ID[UI.selChar]; if (save.coins >= c.unlock.coins) { save.coins -= c.unlock.coins; Audio.play('buy'); unlockChar(c); UI.renderChars(); UI.coins(); checkGlobalAch(); } return; }
    case 'buywp': { const w = W_BY_ID[UI.selWeapon]; if (save.coins >= w.cost) { save.coins -= w.cost; save.weapons[w.id] = true; writeSave(); Audio.play('buy'); UI.renderWeapons(); UI.coins(); checkGlobalAch(); } return; }
    case 'final': startFinalChallenge(); return;
    case 'start': if (!save.chars[save.selChar]) save.selChar = 'classica'; writeSave(); startRun(save.selChar, UI.selWorld, save.selDiff, save.mods); return;
  }
});
$('mapc').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect(), sx = e.currentTarget.width / r.width, x = (e.clientX - r.left) * sx, y = (e.clientY - r.top) * sx;
  (UI.mapNodes || []).forEach(([nx, ny, nr], i) => { if (Math.hypot(x - nx, y - ny) < nr * 1.6) { UI.selWorld = i + 1; save.selWorld = i + 1; Audio.play('click'); UI.worldDetail(); } });
  // clique por região (metade esquerda/direita/baixo)
  if (!UI.mapNodes) return;
});
$('reroll').onclick = () => { if (G.rerolls > 0) { G.rerolls--; UI.lvChoices = buildChoices(UI.lvChoices.length); UI.drawChoices(); Audio.play('click'); } };
$('skip').onclick = () => { $('m-level').classList.remove('on'); STATE = 'play'; G.coins += 5; };
$('chestok').onclick = () => UI.closeChest();
$('pausebtn').onclick = () => UI.pause();
$('resume').onclick = () => UI.resume();
$('quit').onclick = () => UI.confirm('Encerrar a partida? Você mantém as moedas coletadas.', () => { $('m-pause').classList.remove('on'); endRun(G.bossDead ? 'win' : 'quit'); });
$('cfyes').onclick = () => { $('m-confirm').classList.remove('on'); UI._cf && UI._cf(); };
$('cfno').onclick = () => $('m-confirm').classList.remove('on');
$('vexit').onclick = () => { $('m-victory').classList.remove('on'); endRun('win'); };
$('vfinal').onclick = () => { $('m-victory').classList.remove('on'); G.toFinal = true; endRun('win'); };
$('vinf').onclick = () => { $('m-victory').classList.remove('on'); continueInfinite(); };
$('again').onclick = () => { $('m-result').classList.remove('on'); startRun(G.char.id, G.wid, G.diff.id, G.mods); };
$('tomenu').onclick = () => { $('m-result').classList.remove('on'); G = null; STATE = 'menu'; UI.go('title'); if (Rank.pendingCloud) { const c = Rank.pendingCloud; Rank.pendingCloud = null; if ((c.savedAt || 0) > (save.savedAt || 0)) Rank.applyCloud(c); } };
$('unok').onclick = () => UI.nextUnlock();
$('supbtn').onclick = () => useSupreme();
function toggleSound() { const on = !(save.settings.sfx || save.settings.music); save.settings.sfx = on; save.settings.music = on; Audio.setOpts(save.settings); writeSave(); $('sndbtn').textContent = on ? '♪' : '×'; $('psnd').textContent = on ? 'Som: ligado' : 'Som: desligado'; }
$('sndbtn').onclick = toggleSound; $('psnd').onclick = toggleSound;

// teclado
addEventListener('keydown', e => {
  input.keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && STATE !== 'menu') e.preventDefault();
  if ((e.code === 'Escape' || e.code === 'KeyP') && STATE === 'mg') MG.pause();
  if (e.code === 'Escape' || e.code === 'KeyP') { if (STATE === 'play') UI.pause(); else if (STATE === 'pause' && $('m-pause').classList.contains('on')) UI.resume(); }
  if (e.code === 'Space' && STATE === 'play') useSupreme();
  if (STATE === 'levelup' && !UI.inChest && /^Digit[1-4]$/.test(e.code)) UI.pickChoice(+e.code.slice(5) - 1);
  if (STATE === 'levelup' && UI.inChest && (e.code === 'Enter' || e.code === 'Space')) UI.closeChest();
});
addEventListener('keyup', e => { input.keys[e.code] = false; });
addEventListener('blur', () => { input.keys = {}; if (STATE === 'play') UI.pause(); if (STATE === 'mg') MG.pause(); if (typeof S2 !== 'undefined' && STATE === 's2') S2.pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && STATE === 'play') UI.pause(); });

// joystick por toque / arrastar
cv.addEventListener('pointerdown', e => {
  Audio.init(); if (STATE !== 'play') return;
  input.pid = e.pointerId; input.jActive = true; input.jox = e.clientX; input.joy = e.clientY; input.jx = input.jy = 0;
  try { cv.setPointerCapture(e.pointerId); } catch (_) { }
});
cv.addEventListener('pointermove', e => {
  if (!input.jActive || e.pointerId !== input.pid) return;
  let dx = e.clientX - input.jox, dy = e.clientY - input.joy; const d = Math.hypot(dx, dy), m = 50;
  if (d > m) { input.jox += dx / d * (d - m); input.joy += dy / d * (d - m); dx = dx / d * m; dy = dy / d * m; }
  input.jx = dx / m; input.jy = dy / m; if (Math.hypot(input.jx, input.jy) < 0.15) input.jx = input.jy = 0;
});
const endJ = e => { if (e.pointerId === input.pid) { input.jActive = false; input.jx = input.jy = 0; input.pid = null; } };
cv.addEventListener('pointerup', endJ); cv.addEventListener('pointercancel', endJ);

// ================== LAÇO PRINCIPAL ==================
let lastT = performance.now(), hudAcc = 0, mapT = 0;
function frame(now) {
  let dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (window.innerWidth > 0 && window.innerHeight > 0 && (window.innerWidth !== VW || window.innerHeight !== VH || cv.width !== Math.round(VW * DPR))) resize();
  try {
    if (STATE === 'mg' || STATE === 'mgdone') { MG.update(dt); MG.render(dt); }
    else if (typeof S2 !== 'undefined' && S2.active()) { S2.frame(dt); }
    else {
    if (G && (STATE === 'play' || STATE === 'dying')) { const steps = dt > 0.025 ? 2 : 1; for (let i = 0; i < steps; i++) update(dt / steps); }
    render(dt);
    hudAcc += dt; if (G && hudAcc > 0.08) { hudAcc = 0; UI.hudTick(); }
    if (UI.screen === 'worlds') { mapT += dt; UI.mapNodes = drawWorldMap($('mapc'), UI.selWorld, mapT); }
    }
  } catch (err) { console.error(err); }
  requestAnimationFrame(frame);
}

// ================== INÍCIO ==================
try { loadSave(); ensureDaily(); Audio.setOpts(save.settings);
$('sndbtn').textContent = save.settings.sfx || save.settings.music ? '♪' : '×';
UI.coins();
checkGlobalAch(); } catch (err) { console.error(err); }
requestAnimationFrame(frame);
