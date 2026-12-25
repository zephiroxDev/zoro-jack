/* ZORO JACK - musique et sons propres a chaque machine, entierement synthetises (aucun fichier audio).
   Chaque style : bpm, r(oot, note midi), s(gamme), p(rogression en degres), l(ead), a(rpege), b(asse), d(rums). */
(function (root) {
  'use strict';
  var SC = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], phr: [0, 1, 4, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], mix: [0, 2, 4, 5, 7, 9, 10], pen: [0, 2, 4, 7, 9], jap: [0, 1, 5, 7, 8], lyd: [0, 2, 4, 6, 7, 9, 11] };
  var ST = {
    salon:      { bpm: 104, r: 60, s: 'maj', p: [0, 5, 1, 4], l: 'vibes', a: 'pluck', b: 'walk', d: 'swing' },
    classic:    { bpm: 128, r: 60, s: 'mix', p: [0, 3, 0, 4], l: 'brass', a: 'pluck', b: 'walk', d: 'swing' },
    ocean:      { bpm: 84, r: 62, s: 'lyd', p: [0, 4, 5, 3], l: 'bell', a: 'harp', b: 'long', d: 'soft' },
    pharaon:    { bpm: 96, r: 57, s: 'phr', p: [0, 1, 0, 6], l: 'reed', a: 'pluck', b: 'pulse', d: 'darb' },
    dragon:     { bpm: 108, r: 62, s: 'pen', p: [0, 3, 4, 0], l: 'koto', a: 'koto', b: 'pulse', d: 'taiko' },
    westerns:   { bpm: 118, r: 57, s: 'min', p: [0, 6, 5, 4], l: 'whistle', a: 'pluck', b: 'oom', d: 'gallop' },
    pirates:    { bpm: 132, r: 57, s: 'dor', p: [0, 6, 0, 4], l: 'reed', a: 'pluck', b: 'oom', d: 'jig' },
    jungle:     { bpm: 112, r: 60, s: 'pen', p: [0, 2, 3, 0], l: 'marimba', a: 'marimba', b: 'pulse', d: 'tribal' },
    noel:       { bpm: 116, r: 65, s: 'maj', p: [0, 3, 4, 0], l: 'bell', a: 'bell', b: 'oom', d: 'sleigh' },
    halloween:  { bpm: 100, r: 57, s: 'harm', p: [0, 5, 3, 4], l: 'organ', a: 'bell', b: 'oom', d: 'soft' },
    viking:     { bpm: 92, r: 50, s: 'min', p: [0, 5, 6, 0], l: 'brass', a: 'low', b: 'long', d: 'taiko' },
    espace:     { bpm: 110, r: 57, s: 'min', p: [0, 5, 2, 6], l: 'synth', a: 'synth', b: 'acid', d: 'four' },
    magie:      { bpm: 90, r: 64, s: 'harm', p: [0, 3, 5, 4], l: 'bell', a: 'harp', b: 'long', d: 'soft' },
    bonbons:    { bpm: 138, r: 67, s: 'maj', p: [0, 5, 3, 4], l: 'toy', a: 'toy', b: 'oom', d: 'pop' },
    pizza:      { bpm: 126, r: 60, s: 'maj', p: [0, 4, 4, 0], l: 'mandolin', a: 'pluck', b: 'oom', d: 'waltzy' },
    sushi:      { bpm: 98, r: 62, s: 'jap', p: [0, 3, 2, 0], l: 'koto', a: 'koto', b: 'long', d: 'soft' },
    safari:     { bpm: 116, r: 60, s: 'maj', p: [0, 3, 4, 3], l: 'marimba', a: 'marimba', b: 'pulse', d: 'tribal' },
    arctique:   { bpm: 82, r: 64, s: 'min', p: [0, 2, 5, 4], l: 'bell', a: 'harp', b: 'long', d: 'none' },
    vampire:    { bpm: 88, r: 50, s: 'harm', p: [0, 3, 5, 4], l: 'organ', a: 'low', b: 'long', d: 'taiko' },
    robots:     { bpm: 126, r: 52, s: 'phr', p: [0, 0, 5, 6], l: 'synth', a: 'synth', b: 'acid', d: 'four' },
    cirque:     { bpm: 144, r: 60, s: 'maj', p: [0, 4, 0, 4], l: 'organ', a: 'toy', b: 'oom', d: 'march' },
    carnaval:   { bpm: 132, r: 62, s: 'maj', p: [0, 5, 1, 4], l: 'brass', a: 'pluck', b: 'pulse', d: 'samba' },
    hawai:      { bpm: 96, r: 65, s: 'maj', p: [0, 3, 0, 4], l: 'slide', a: 'pluck', b: 'oom', d: 'shaker' },
    chevaliers: { bpm: 104, r: 55, s: 'dor', p: [0, 6, 3, 0], l: 'brass', a: 'harp', b: 'oom', d: 'march' },
    jardin:     { bpm: 94, r: 67, s: 'lyd', p: [0, 1, 5, 4], l: 'flute', a: 'harp', b: 'long', d: 'shaker' }
  };
  /* 16 pas par mesure : k = grosse caisse, s = caisse claire, h = charleston, t = tambour grave */
  var DR = {
    none: {}, soft: { k: [0], h: [4, 12] }, swing: { k: [0, 8], s: [4, 12], h: [0, 3, 4, 7, 8, 11, 12, 15] }, darb: { k: [0, 6, 8], s: [3, 11, 14], h: [2, 10] },
    taiko: { t: [0, 6, 8, 14], h: [4, 12] }, gallop: { t: [0, 8], h: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15] }, jig: { k: [0, 8], s: [4, 12, 14], h: [2, 6, 10, 14] },
    tribal: { t: [0, 3, 6, 10, 12], h: [2, 4, 8, 14] }, sleigh: { k: [0, 8], h: [0, 2, 4, 6, 8, 10, 12, 14] }, four: { k: [0, 4, 8, 12], s: [4, 12], h: [2, 6, 10, 14] },
    pop: { k: [0, 7, 8], s: [4, 12], h: [2, 6, 10, 14] }, waltzy: { k: [0, 8], h: [4, 6, 12, 14] }, march: { k: [0, 8], s: [4, 6, 7, 12, 14, 15] },
    samba: { k: [0, 6, 8, 14], s: [3, 7, 10, 12], h: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }, shaker: { k: [0], h: [0, 4, 6, 8, 12, 14] }
  };
  /* timbre : [forme, forme 2, rapport, attaque, duree, volume, filtre] */
  var IN = {
    vibes: ['sine', 'sine', 4, .005, 1.1, .5, 5000], bell: ['sine', 'sine', 2.76, .003, 1.5, .42, 8000], harp: ['triangle', 'sine', 2, .004, .8, .4, 5000], pluck: ['triangle', 'sawtooth', 1, .004, .3, .3, 2200],
    brass: ['sawtooth', 'sawtooth', 1.005, .04, .34, .26, 1700], reed: ['square', 'sawtooth', 1, .03, .32, .17, 1500], koto: ['triangle', 'sawtooth', 2, .002, .55, .32, 3200], whistle: ['sine', 'sine', 2, .06, .5, .45, 5000],
    marimba: ['sine', 'sine', 3.9, .002, .28, .6, 4000], organ: ['square', 'sine', .5, .02, .36, .18, 1800], low: ['triangle', 'sine', .5, .01, .5, .4, 1200], synth: ['sawtooth', 'square', 1.007, .01, .26, .18, 2000],
    toy: ['square', 'sine', 2, .002, .18, .2, 4200], mandolin: ['sawtooth', 'triangle', 2, .002, .22, .24, 3000], slide: ['triangle', 'sine', 1, .07, .7, .45, 2400], flute: ['sine', 'triangle', 1, .06, .5, .45, 3400]
  };
  var ctx = null, out = null, nb = null, id = null, S = null, step = 0, next = 0, timer = 0, song = null, boost = false, enabled = true, vol = .2;

  function rng(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function deg(st, d) { var s = SC[st.s], n = s.length, o = Math.floor(d / n); return st.r + s[((d % n) + n) % n] + 12 * o; }
  /* melodie : deux phrases A et B, jouees A A B A sur 16 mesures ; toujours la meme pour une machine donnee */
  function compose(k, st) {
    var r = rng(k + 'zj'), n = SC[st.s].length, RH = [[0, 4, 6, 8, 12], [0, 3, 6, 8, 11, 14], [0, 2, 4, 8, 10], [0, 6, 8, 14], [0, 4, 8, 10, 12, 14]];
    function phrase() {
      var bars = [], cur = n, a = RH[Math.floor(r() * RH.length)], b = RH[Math.floor(r() * RH.length)];
      for (var i = 0; i < 4; i++) {
        var bar = {}, c = st.p[i] + n; (i % 2 ? b : a).forEach(function (t, q) {
          if (q === 0 || t === 8) { var ch = [c, c + 2, c + 4, c - n + 4].sort(function (x, y) { return Math.abs(x - cur) - Math.abs(y - cur); }); cur = ch[r() < .7 ? 0 : 1]; }
          else cur += [-1, 1, -1, 1, 2, -2][Math.floor(r() * 6)];
          cur = Math.max(n - 3, Math.min(2 * n + 2, cur)); if (i === 3 && t > 11) return; bar[t] = cur;
        }); bars.push(bar);
      } return bars;
    }
    var A = phrase(), B = phrase(); return A.concat(A, B, A);
  }
  function voice(inst, f, t, dur, v, dest) {
    var I = IN[inst], g = ctx.createGain(), fl = ctx.createBiquadFilter(), a = ctx.createOscillator(), b = ctx.createOscillator(), g2 = ctx.createGain(), d = I[4] * (dur || 1);
    a.type = I[0]; b.type = I[1]; a.frequency.value = f; b.frequency.value = f * I[2]; g2.gain.value = .35;
    if (inst === 'slide') a.frequency.setValueAtTime(f * .94, t), a.frequency.exponentialRampToValueAtTime(f, t + .12);
    if (inst === 'whistle' || inst === 'flute') { a.frequency.setValueAtTime(f, t + .12); a.frequency.linearRampToValueAtTime(f * 1.008, t + .22); a.frequency.linearRampToValueAtTime(f * .994, t + .32); }
    fl.type = 'lowpass'; fl.frequency.value = I[6];
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(I[5] * v, t + I[3]); g.gain.exponentialRampToValueAtTime(.0001, t + I[3] + d);
    a.connect(fl); b.connect(g2); g2.connect(fl); fl.connect(g); g.connect(dest || out); a.start(t); b.start(t); a.stop(t + d + .1); b.stop(t + d + .1);
  }
  function drum(k, t) {
    var g = ctx.createGain(); g.connect(out);
    if (k === 'k' || k === 't') { var o = ctx.createOscillator(); o.frequency.setValueAtTime(k === 'k' ? 130 : 105, t); o.frequency.exponentialRampToValueAtTime(k === 'k' ? 42 : 62, t + .13); g.gain.setValueAtTime(k === 'k' ? .75 : .7, t); g.gain.exponentialRampToValueAtTime(.001, t + (k === 'k' ? .2 : .34)); o.connect(g); o.start(t); o.stop(t + .4); return; }
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = k === 's' ? 1500 : 7000;
    g.gain.setValueAtTime(k === 's' ? .3 : .1, t); g.gain.exponentialRampToValueAtTime(.001, t + (k === 's' ? .13 : .045)); s.connect(f); f.connect(g); s.start(t); s.stop(t + .15);
  }
  function tick() {
    if (!ctx || !S || ctx.state !== 'running') return;
    if (next < ctx.currentTime - .3) next = ctx.currentTime + .05;     // onglet mis en veille : on repart proprement
    while (next < ctx.currentTime + .28) {
      var sp = 60 / (S.bpm * (boost ? 1.14 : 1)) / 4, i = step % 16, bar = Math.floor(step / 16) % 16, ch = S.p[bar % 4], n = SC[S.s].length, t = next, D = DR[boost && S.d === 'none' ? 'soft' : S.d];
      if (S.d === 'swing' && i % 4 === 3) t += sp * .3;
      if (song[bar][i] !== undefined) voice(S.l, hz(deg(S, song[bar][i])), t, 1, .55);
      var arp = [0, 2, 4, 2, n, 4, 2, 4]; if (i % 2 === 0 && (bar >= 4 || i % 4 === 0)) voice(S.a, hz(deg(S, ch + arp[(i / 2) % 8])), t, .8, .28);
      var bs = null; if (S.b === 'long') { if (i === 0) bs = [ch, 3]; } else if (S.b === 'oom') { if (i === 0) bs = [ch, 1]; if (i === 8) bs = [ch + 4 - n, 1]; } else if (S.b === 'walk') { if (i % 4 === 0) bs = [ch + [0, 2, 4, 2][i / 4], .9]; } else if (S.b === 'pulse') { if (i === 0 || i === 6 || i === 8 || i === 14) bs = [ch, .8]; } else if (i % 2 === 0) bs = [ch + (i % 8 === 6 ? n : 0), .4];
      if (bs) voice('low', hz(deg(S, bs[0]) - (S.r > 58 ? 24 : 12)), t, bs[1], .8);
      for (var k in D) if (D[k].indexOf(i) >= 0) drum(k, t);
      next += sp; step++;
    }
  }
  function ramp(v, s) { if (!out) return; var t = ctx.currentTime; out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(v, t + (s || .4)); }
  var api = {
    ST: ST,
    attach: function (c) { // appele au premier clic, quand le son devient autorise
      if (ctx || !c) return; ctx = c; out = ctx.createGain(); out.gain.value = 0;
      var cp = ctx.createDynamicsCompressor(); out.connect(cp); cp.connect(ctx.destination);
      nb = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate); var d = nb.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ctx.currentTime + .1; timer = setInterval(tick, 60); if (enabled) ramp(vol, 1.5);
    },
    play: function (k) { if (id === k) return; id = k; S = ST[k] || ST.salon; song = compose(k, S); step = 0; boost = false; if (ctx) { next = ctx.currentTime + .12; if (enabled) { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(0, ctx.currentTime); ramp(vol, .8); } } },
    enable: function (on) { enabled = on; ramp(on ? vol : 0, .3); },
    duck: function (on) { if (enabled) ramp(on ? vol * .25 : vol, .35); },
    boost: function (on) { boost = on; },
    /* note de l'instrument de la machine, dans sa gamme : sert aux sons des rouleaux et des gains */
    note: function (d, delay, v, dur) { if (!ctx || !S) return false; voice(S.l, hz(deg(S, d + SC[S.s].length)), ctx.currentTime + (delay || 0), dur || 1, v || .3, ctx.destination); return true; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ZMusic = api;
})(typeof window !== 'undefined' ? window : this);
