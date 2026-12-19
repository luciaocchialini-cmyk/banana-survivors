// BANANA SURVIVORS — áudio sintetizado (efeitos e música por mundo)
'use strict';

const Audio = (() => {
  let ac = null, master, sfxGain, musGain, noiseBuf;
  const last = {};
  let musicTimer = null, step = 0, nextT = 0, song = null;
  const opts = { sfx: true, music: true };

  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0.6; master.connect(ac.destination);
      sfxGain = ac.createGain(); sfxGain.gain.value = opts.sfx ? 0.5 : 0; sfxGain.connect(master);
      musGain = ac.createGain(); musGain.gain.value = opts.music ? 0.22 : 0; musGain.connect(master);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ac = null; }
  }
  function setOpts(o) { Object.assign(opts, o); if (!ac) return; sfxGain.gain.value = opts.sfx ? 0.5 : 0; musGain.gain.value = opts.music ? 0.22 : 0; }

  function tone(f, dur, type = 'square', vol = 0.3, slide = 0, dest, t0) {
    if (!ac) return; const t = t0 ?? ac.currentTime;
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(dest || sfxGain); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol = 0.3, freq = 1200, dest, t0) {
    if (!ac) return; const t = t0 ?? ac.currentTime;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxGain); s.start(t); s.stop(t + dur);
  }
  function play(name) {
    if (!ac || !opts.sfx) return;
    const now = ac.currentTime, gap = { shoot: 0.06, hit: 0.045, xp: 0.03, boom: 0.08, zap: 0.08, coin: 0.05 }[name] || 0;
    if (gap && last[name] && now - last[name] < gap) return; last[name] = now;
    switch (name) {
      case 'shoot': tone(520 + Math.random() * 120, 0.08, 'square', 0.06, 0.5); break;
      case 'hit': tone(200 + Math.random() * 60, 0.06, 'square', 0.07, 0.4); break;
      case 'xp': tone(880 + Math.random() * 300, 0.07, 'sine', 0.08, 1.5); break;
      case 'coin': tone(1320, 0.05, 'square', 0.06); tone(1760, 0.12, 'square', 0.06, 1, null, now + 0.05); break;
      case 'boom': noise(0.35, 0.35, 700); tone(110, 0.3, 'sine', 0.3, 0.3); break;
      case 'zap': tone(1600, 0.1, 'sawtooth', 0.06, 0.2); noise(0.08, 0.1, 4000); break;
      case 'hurt': tone(160, 0.2, 'sawtooth', 0.2, 0.5); break;
      case 'level': [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'square', 0.12, 1, null, now + i * 0.07)); break;
      case 'pick': tone(660, 0.1, 'triangle', 0.2, 2); break;
      case 'chest': [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.2, 'triangle', 0.18, 1, null, now + i * 0.06)); break;
      case 'evolve': [262, 330, 392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, 'sawtooth', 0.09, 1, null, now + i * 0.08)); break;
      case 'roar': tone(90, 1.2, 'sawtooth', 0.35, 0.5); noise(1.0, 0.3, 400); break;
      case 'supreme': noise(0.6, 0.3, 2500); [196, 262, 392, 523].forEach((f, i) => tone(f, 0.5, 'square', 0.1, 1.02, null, now + i * 0.05)); break;
      case 'die': [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.2, 0.9, null, now + i * 0.18)); break;
      case 'win': [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'square', 0.12, 1, null, now + i * 0.14)); break;
      case 'click': tone(700, 0.05, 'triangle', 0.15); break;
      case 'buy': [784, 1046, 1318].forEach((f, i) => tone(f, 0.12, 'square', 0.1, 1, null, now + i * 0.06)); break;
      case 'warn': tone(440, 0.25, 'square', 0.12); tone(440, 0.25, 'square', 0.12, 1, null, now + 0.35); break;
    }
  }

  // ---- música procedural ----
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function startMusic(cfg, boss = false) {
    stopMusic(); if (!ac) return;
    song = { ...cfg, boss }; step = 0; nextT = ac.currentTime + 0.1;
    // padrão melódico gerado a partir de uma semente fixa por mundo
    const R = rng(cfg.root * 31 + (boss ? 7 : 0)); song.mel = []; song.bass = [];
    for (let i = 0; i < 32; i++) song.mel.push(R() < (boss ? 0.75 : 0.55) ? cfg.scale[(R() * cfg.scale.length) | 0] + 12 * ((R() * 2) | 0) : null);
    const prog = boss ? [0, 0, 1, 3] : [0, 3, 4, 2];
    for (let i = 0; i < 4; i++) song.bass.push(cfg.scale[prog[i] % cfg.scale.length]);
    musicTimer = setInterval(sched, 50);
  }
  function sched() {
    if (!ac || !song) return;
    const spb = 60 / (song.tempo * (song.boss ? 1.15 : 1)) / 2;
    while (nextT < ac.currentTime + 0.2) {
      const s = step % 32, bar = (step >> 3) % 4;
      if (s % 2 === 0) tone(mtof(song.root - 24 + song.bass[bar]), spb * 1.6, 'triangle', 0.5, 1, musGain, nextT);
      const m = song.mel[s]; if (m != null) tone(mtof(song.root + m), spb * 0.9, song.wave, 0.18, 1, musGain, nextT);
      if (s % 4 === 0) { noise(0.12, song.boss ? 0.5 : 0.35, 180, musGain, nextT); }
      if (s % 2 === 1) noise(0.04, 0.12, 7000, musGain, nextT);
      if (song.boss && s % 8 === 4) noise(0.15, 0.4, 2200, musGain, nextT);
      nextT += spb; step++;
    }
  }
  function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; song = null; }
  return { init, play, startMusic, stopMusic, setOpts, get ready() { return !!ac; } };
})();
