(function () {
  'use strict';
  var L = window.SlotLogic, T = window.JackpotThemes;
  var $ = function (id) { return document.getElementById(id); };
  var CELL = 148, GAP = 10, WRAP_X = 250, WRAP_Y = 112;
  var COLS = 5, ROWS = 3, CW = CELL, CH = CELL, GX = GAP, CAB = null, CLG = null, CABS = 1, CABX = 0, CABY = 0;
  var TOTAL_BETS = [100000, 250000, 500000, 1000000, 2500000, 5000000, 10000000, 25000000];
  var SYM_KEYS = ['C', 'L', 'O', 'G', 'B', 'S', 'W', 'X'];
  var LINE_COLORS = ['#ff4d4d', '#4dc3ff', '#7dff7d', '#ffd23c', '#ff7bf0', '#ff9d3c', '#a78bfa', '#2ee6c5', '#ffffff', '#ff8aa0',
    '#b6ff3c', '#3c8bff', '#ff3cb0', '#3cffd9', '#ffb43c', '#c07bff', '#ff5a3c', '#7dffb0', '#ffe9a0', '#8ab4ff'];
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var shortM = function (n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : fmt(n); };

  /* ---------- Sauvegarde ---------- */
  var KEY = 'zoroJack_v1';
  var DEFAULTS = { balance: 0, welcome: false, betIdx: 2, sound: true, fast: false, gems: 0, level: 1, xp: 0, piggy: 0,
    mission: 0, mprog: 0, dailyLast: '', streak: 0, shopAt: 0, dealAt: 0, lastGame: 'classic',
    music: true, bon: {}, favs: [], scratchAt: 0, wheelAt: 0, vaultAt: 0, inbox: null };
  var save = Object.assign({}, DEFAULTS);
  try {
    var s0 = JSON.parse(localStorage.getItem(KEY));
    if (s0 && typeof s0.balance === 'number') save = Object.assign(save, s0);
  } catch (e) {}
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} }

  /* ---------- Etat ---------- */
  var mode = 'lobby'; // lobby | game
  var phase = 'idle'; // idle | spinning | celebrating
  var free = 0, freeTotal = 0, auto = false, skip = false, wantSpin = false, cycleToken = 0;
  var grid = null, reelEls = [], curAnims = [], pendingRewards = [], theme = T.PLAYABLE[0];
  var stage = $('stage');
  var modalTimer = 0;

  /* ---------- Mise à l'échelle ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    var tx = (window.innerWidth - 1280 * s) / 2, ty = (window.innerHeight - 720 * s) / 2;
    stage.style.setProperty('--tx', tx + 'px');
    stage.style.setProperty('--ty', ty + 'px');
    stage.style.setProperty('--s', s);
    stage.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
  }
  window.addEventListener('resize', fit);
  fit();

  /* ---------- Sons (synthétisés) ---------- */
  var Snd = {
    ctx: null,
    init: function () {
      if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      ZMusic.attach(this.ctx);
    },
    tone: function (f, dur, type, vol, delay, slideTo) {
      if (!save.sound || !this.ctx) return;
      var c = this.ctx, t = c.currentTime + (delay || 0);
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(f, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    },
    noise: function (dur, vol, delay, hp) {
      if (!save.sound || !this.ctx) return;
      var c = this.ctx, t = c.currentTime + (delay || 0);
      var buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      var src = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = hp || 1500;
      g.gain.value = vol || 0.1;
      src.buffer = buf; src.connect(f); f.connect(g); g.connect(c.destination);
      src.start(t);
    },
    spin: function () { this.noise(0.5, 0.12, 0, 800); this.tone(180, 0.45, 'sawtooth', 0.05, 0, 520); },
    /* chaque rouleau qui s'arrete joue la note suivante de la gamme de la machine */
    stop: function (r) { this.tone(150, 0.14, 'sine', 0.2, 0, 60); this.noise(0.05, 0.1, 0, 2500); if (save.sound && r !== undefined) ZMusic.note([0, 2, 4, 5, 7, 9, 11, 12, 14, 16][r] || 0, 0, .16, .6); },
    tick: function () { this.tone(1400 + Math.random() * 300, 0.04, 'square', 0.04); },
    coin: function () { this.tone(1318, 0.09, 'square', 0.07); this.tone(1760, 0.22, 'square', 0.07, 0.08); },
    coin2: function (d) { this.tone(1568, 0.08, 'square', 0.05, d); this.tone(2093, 0.16, 'square', 0.05, d + 0.06); },
    winSmall: function () { if (save.sound && [0, 2, 4, 7].map(function (d, i) { return ZMusic.note(d, i * .09, .34, .8); })[0]) return; var n = [523, 659, 784]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.22, 'triangle', 0.16, i * 0.09); },
    winMed: function () { var n = [523, 659, 784, 1047, 784, 1047]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.25, 'triangle', 0.17, i * 0.1); this.coin(); },
    winBig: function () {
      var n = [392, 523, 659, 784, 1047, 1319];
      for (var i = 0; i < n.length; i++) { this.tone(n[i], 0.4, 'triangle', 0.18, i * 0.11); this.tone(n[i] / 2, 0.4, 'sine', 0.12, i * 0.11); }
      for (var k = 0; k < 8; k++) this.coin2(0.4 + k * 0.12);
    },
    fanfare: function () {
      var seq = [[523, 0], [523, 0.14], [523, 0.28], [659, 0.5], [523, 0.75], [659, 0.95], [784, 1.2]];
      for (var i = 0; i < seq.length; i++) { this.tone(seq[i][0], 0.4, 'sawtooth', 0.12, seq[i][1]); this.tone(seq[i][0] * 1.5, 0.4, 'triangle', 0.1, seq[i][1]); }
      for (var k = 0; k < 16; k++) this.coin2(1.3 + k * 0.1);
    },
    free: function () { var n = [659, 784, 988, 1319, 988, 1319, 1568]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.3, 'square', 0.09, i * 0.09); },
    click: function () { this.tone(900, 0.05, 'square', 0.05); },
    level: function () { var n = [523, 659, 784, 1047, 1319, 1568]; for (var i = 0; i < n.length; i++) this.tone(n[i], 0.3, 'triangle', 0.15, i * 0.08); }
  };

  /* ---------- Effets (pièces, confettis, étincelles) ---------- */
  var fx = $('fx'), g2 = fx.getContext('2d'), parts = [], raf = 0;
  var CONF = ['#ff4d4d', '#4dc3ff', '#7dff7d', '#ffd23c', '#ff7bf0', '#ffffff', '#a78bfa'];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function addCoin(x, y, vx, vy, g) { parts.push({ t: 'coin', x: x, y: y, vx: vx, vy: vy, r: rnd(0, 6.28), vr: rnd(.15, .4), s: rnd(15, 26), g: g || .3 }); }
  function ensureFx() { if (parts.length > 460) parts.splice(0, parts.length - 460); /* PC modestes */ if (!raf) raf = requestAnimationFrame(loopFx); }
  function coinRain(n) { for (var i = 0; i < n; i++) addCoin(rnd(0, 1280), rnd(-700, -20), rnd(-1, 1), rnd(2, 6), .22); ensureFx(); }
  function burst(x, y, n, power) {
    for (var i = 0; i < n; i++) { var a = rnd(-Math.PI * 0.95, -Math.PI * 0.05), v = rnd(power * .5, power); addCoin(x, y, Math.cos(a) * v, Math.sin(a) * v, .45); }
    ensureFx();
  }
  function confetti(n) {
    for (var i = 0; i < n; i++)
      parts.push({ t: 'conf', x: rnd(0, 1280), y: rnd(-500, -10), vx: rnd(-2, 2), vy: rnd(1.5, 5), r: rnd(0, 6), vr: rnd(-.3, .3), w: rnd(8, 15), h: rnd(5, 9), c: CONF[Math.floor(Math.random() * CONF.length)], g: .06 });
    ensureFx();
  }
  /* fontaine de symboles gagnants et feux d'artifice */
  var imgCache = {};
  function symbolFountain(sym, n) {
    var src = CAB && CLG.byId[sym] ? CLG.byId[sym].img : null, im = null, e = src ? '' : (themeSym(sym) || {}).e || '⭐';
    if (src) { im = imgCache[src]; if (!im) { im = imgCache[src] = new Image(); im.src = src; } }
    for (var i = 0; i < n; i++) { var side = i % 2, a = side ? rnd(-2.2, -1.75) : rnd(-1.4, -.95), v = rnd(17, 27); parts.push({ t: 'sym', im: im, e: e, x: side ? 1310 : -30, y: rnd(560, 760), vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(-.5, .5), vr: rnd(-.09, .09), s: rnd(64, 108), g: .5 }); }
    ensureFx();
  }
  function firework(x, y) {
    var c = CONF[Math.floor(Math.random() * CONF.length)];
    for (var i = 0; i < 64; i++) { var a = i / 64 * 6.283, v = rnd(5, 10); parts.push({ t: 'fw', c: i % 4 ? c : '#fff', x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(45, 75), max: 75, s: rnd(4, 7), g: .09 }); }
    Snd.noise(.45, .16, 0, 420); ensureFx();
  }
  function sparkles(x, y, n) {
    for (var i = 0; i < n; i++) { var a = rnd(0, 6.28), v = rnd(1, 6); parts.push({ t: 'spark', x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(25, 50), max: 50, s: rnd(6, 14), g: 0 }); }
    ensureFx();
  }
  function loopFx() {
    g2.clearRect(0, 0, 1280, 720);
    var alive = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.vy += p.g || 0; p.x += p.vx; p.y += p.vy;
      if (p.t === 'coin') {
        p.r += p.vr;
        if (p.y < 760) {
          alive.push(p);
          g2.save(); g2.translate(p.x, p.y); g2.scale(Math.abs(Math.cos(p.r)) * .9 + .1, 1);
          g2.beginPath(); g2.arc(0, 0, p.s, 0, 6.283); g2.fillStyle = '#ffcf26'; g2.fill();
          g2.lineWidth = 3; g2.strokeStyle = '#b36b00'; g2.stroke();
          g2.beginPath(); g2.arc(0, 0, p.s * .6, 0, 6.283); g2.strokeStyle = '#fff2a0'; g2.lineWidth = 2; g2.stroke();
          g2.restore();
        }
      } else if (p.t === 'conf') {
        p.r += p.vr;
        if (p.y < 760) {
          alive.push(p);
          g2.save(); g2.translate(p.x, p.y); g2.rotate(p.r); g2.scale(1, Math.cos(p.r * 2));
          g2.fillStyle = p.c; g2.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g2.restore();
        }
      } else if (p.t === 'sym') {
        p.r += p.vr;
        if (p.y < 860) {
          alive.push(p);
          g2.save(); g2.translate(p.x, p.y); g2.rotate(p.r);
          if (p.im) { if (p.im.complete && p.im.naturalWidth) { g2.fillStyle = '#ffd23c'; g2.fillRect(-p.s / 2 - 4, -p.s / 2 - 4, p.s + 8, p.s + 8); g2.drawImage(p.im, -p.s / 2, -p.s / 2, p.s, p.s); } }
          else if (p.e === '7') { g2.font = 'italic 900 ' + p.s * 1.25 + "px 'Arial Black',Impact,sans-serif"; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.lineWidth = 9; g2.strokeStyle = '#fff'; g2.strokeText('7', 0, 0); g2.fillStyle = '#f01a24'; g2.fillText('7', 0, 0); }
          else { g2.font = p.s + "px 'Segoe UI Emoji','Noto Color Emoji',sans-serif"; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText(p.e, 0, 0); }
          g2.restore();
        }
      } else if (p.t === 'fw') {
        p.life--; p.vx *= .965; p.vy *= .965;
        if (p.life > 0) { alive.push(p); g2.globalAlpha = Math.min(1, p.life / p.max * 1.6); g2.fillStyle = p.c; g2.beginPath(); g2.arc(p.x, p.y, p.s * p.life / p.max + 1, 0, 6.283); g2.fill(); g2.globalAlpha = 1; }
      } else if (p.t === 'spark') {
        p.life--;
        if (p.life > 0) {
          alive.push(p);
          var al = p.life / p.max, sz = p.s * al;
          g2.save(); g2.translate(p.x, p.y); g2.globalAlpha = Math.min(1, al * 1.5); g2.fillStyle = '#fff6a8';
          g2.beginPath(); g2.moveTo(0, -sz); g2.lineTo(sz * .25, -sz * .25); g2.lineTo(sz, 0); g2.lineTo(sz * .25, sz * .25);
          g2.lineTo(0, sz); g2.lineTo(-sz * .25, sz * .25); g2.lineTo(-sz, 0); g2.lineTo(-sz * .25, -sz * .25); g2.closePath(); g2.fill(); g2.restore();
        }
      }
    }
    parts = alive;
    raf = parts.length ? requestAnimationFrame(loopFx) : 0;
  }

  /* ---------- Thème (couleurs, symboles, décor) ---------- */
  function hsl(h, s, l) { return 'hsl(' + (((h % 360) + 360) % 360) + ',' + s + '%,' + l + '%)'; }
  function themeSym(k) {
    if (CAB) { var cs = CLG.byId[k]; return { e: '', n: cs ? cs.name : '' }; }
    return theme.syms[SYM_KEYS.indexOf(k)];
  }
  function lineSet() { return CLG ? CLG.lines : L.LINES; }
  function newGrid() { return (CLG || L).spin(Math.random).grid; }
  function randFill() { return CLG ? CLG.randSym(Math.random) : SYM_KEYS[Math.floor(Math.random() * SYM_KEYS.length)]; }
  function wrapOrigin() { return CAB ? { x: CABX + CAB.window.x * CABS, y: CABY + CAB.window.y * CABS, s: CABS } : { x: WRAP_X, y: WRAP_Y, s: 1 }; }
  function compact(n) { n = Math.round(n); return n >= 1e6 ? (n / 1e6).toFixed(n >= 1e8 ? 0 : 1).replace('.0', '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n); }

  function buildBulbs() {
    var box = $('bulbs'); box.innerHTML = '';
    var W = 808, H = 472, k = 0, i;
    function add(x, y) {
      var d = document.createElement('div');
      d.className = 'bulb' + (k++ % 2 ? ' alt' : '');
      d.style.left = x + 'px'; d.style.top = y + 'px'; box.appendChild(d);
    }
    for (i = 0; i < 23; i++) add(22 + i * ((W - 44) / 22), 7);
    for (i = 1; i < 11; i++) add(W - 7, 7 + i * ((H - 14) / 11));
    for (i = 22; i >= 0; i--) add(22 + i * ((W - 44) / 22), H - 7);
    for (i = 10; i >= 1; i--) add(7, 7 + i * ((H - 14) / 11));
  }

  function buildDecor(t) {
    var bg = $('bg'); bg.innerHTML = '';
    var n = 18;
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      var dur = rnd(9, 20), delay = -rnd(0, dur);
      if (!t || t.decor === 'bubble') {
        var sz = rnd(10, 38);
        d.className = 'bubble-b';
        d.style.cssText = 'left:' + rnd(0, 1240) + 'px;width:' + sz + 'px;height:' + sz + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's';
      } else {
        d.className = 'decor-e' + (t.fall ? ' fall' : '');
        d.textContent = t.decor;
        d.style.cssText = 'left:' + rnd(0, 1240) + 'px;font-size:' + rnd(20, 46) + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's';
      }
      bg.appendChild(d);
    }
  }

  function applyTheme(t) {
    theme = t;
    var h = t.hue;
    stage.style.setProperty('--bg1', hsl(h, 70, 36));
    stage.style.setProperty('--bg2', hsl(h, 80, 11));
    stage.style.setProperty('--ah', (h + 28) % 360);
    stage.style.setProperty('--reelbg', hsl(h, 55, 8));
    SYM_KEYS.forEach(function (k, i) {
      var hh = k === 'W' ? 48 : k === 'X' ? (h + 180) : (h + 20 + i * 47);
      stage.style.setProperty('--bd-' + k, hsl(hh, 90, 62));
      stage.style.setProperty('--b1-' + k, hsl(hh, 62, 28));
      stage.style.setProperty('--b2-' + k, hsl(hh, 72, 8));
    });
    $('plaque').textContent = t.name;
    buildDecor(t);
  }

  /* ---------- Rouleaux ---------- */
  function makeCell(sym, idle) {
    var c = document.createElement('div');
    c.className = 'cell' + (idle ? ' idle' : '');
    c.dataset.sym = sym;
    c.style.width = CW + 'px'; c.style.height = CH + 'px';
    if (CAB) {
      c.className += ' cabcell';
      var im = document.createElement('img'); im.src = CLG.byId[sym].img; im.draggable = false;
      c.appendChild(im);
      return c;
    }
    var tile = document.createElement('div'); tile.className = 'tile';
    var s = document.createElement('span');
    if (sym === 'S' && theme.seven) { s.className = 'seven'; s.textContent = '7'; }
    else { s.className = 'sym'; s.textContent = themeSym(sym).e; }
    tile.appendChild(s); c.appendChild(tile);
    return c;
  }
  function buildReels() {
    var box = $('reels'); box.innerHTML = ''; reelEls = [];
    box.style.gap = GX + 'px';
    for (var r = 0; r < COLS; r++) {
      var reel = document.createElement('div'); reel.className = 'reel';
      reel.style.width = CW + 'px'; reel.style.height = (ROWS * CH) + 'px';
      var strip = document.createElement('div'); strip.className = 'strip';
      reel.appendChild(strip); box.appendChild(reel);
      reelEls.push({ reel: reel, strip: strip });
    }
  }
  function setStatic(g) {
    for (var r = 0; r < COLS; r++) {
      var st = reelEls[r].strip;
      st.innerHTML = ''; st.style.transform = ''; st.classList.remove('spinning');
      for (var y = 0; y < ROWS; y++) st.appendChild(makeCell(g[r][y], true));
    }
  }
  function cellAt(r, y) { return reelEls[r].strip.children[y]; }

  function animateReels(g) {
    var jobs = []; curAnims = [];
    for (var r = 0; r < COLS; r++) {
      (function (r) {
        jobs.push(new Promise(function (resolve) {
          var st = reelEls[r].strip, n = (save.fast ? 8 : 14) + r * (save.fast ? 3 : 7), i;
          var old = grid[r], frag = document.createDocumentFragment();
          for (i = 0; i < ROWS; i++) frag.appendChild(makeCell(g[r][i], false));
          for (i = 0; i < n; i++) frag.appendChild(makeCell(randFill(), false));
          for (i = 0; i < ROWS; i++) frag.appendChild(makeCell(old[i], false));
          st.innerHTML = ''; st.appendChild(frag);
          var from = -(n + ROWS) * CH, dur = save.fast ? 420 + r * 150 : 950 + r * 330;
          st.style.transform = 'translateY(' + from + 'px)';
          st.classList.add('spinning');
          var a = st.animate([
            { transform: 'translateY(' + from + 'px)', easing: 'cubic-bezier(.35,.1,.45,1)' },
            { transform: 'translateY(16px)', offset: .88, easing: 'ease-in-out' },
            { transform: 'translateY(-6px)', offset: .95, easing: 'ease-in-out' },
            { transform: 'translateY(0px)' }],
            { duration: dur + 160, fill: 'forwards' });
          curAnims.push(a);
          setTimeout(function () { st.classList.remove('spinning'); }, dur * .8);
          setTimeout(function () { Snd.stop(r); }, dur * .84);
          a.onfinish = function () {
            st.innerHTML = ''; st.style.transform = '';
            try { a.cancel(); } catch (e) {}
            for (var y = 0; y < ROWS; y++) st.appendChild(makeCell(g[r][y], false));
            resolve();
          };
        }));
      })(r);
    }
    return Promise.all(jobs);
  }
  function quickStop() { curAnims.forEach(function (a) { try { a.finish(); } catch (e) {} }); }

  /* ---------- Lignes et surbrillances ---------- */
  function clearLines() { $('lines').innerHTML = ''; }
  function clearHighlights() {
    for (var r = 0; r < COLS; r++) for (var y = 0; y < ROWS; y++) { var c = cellAt(r, y); if (c) c.classList.remove('win', 'dim', 'scat', 'idle'); }
  }
  function drawLine(w) {
    var pts = [];
    for (var i = 0; i < w.count; i++) pts.push((i * (CW + GX) + CW / 2) + ',' + (lineSet()[w.line][i] * CH + CH / 2));
    var pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    pl.setAttribute('points', pts.join(' '));
    pl.setAttribute('stroke', LINE_COLORS[w.line]);
    pl.style.color = LINE_COLORS[w.line];
    $('lines').appendChild(pl);
  }
  function highlight(positions, scatterPos, dimOthers) {
    var win = {}, sc = {}, i;
    for (i = 0; i < positions.length; i++) win[positions[i][0] + '_' + positions[i][1]] = 1;
    for (i = 0; i < scatterPos.length; i++) sc[scatterPos[i][0] + '_' + scatterPos[i][1]] = 1;
    for (var r = 0; r < COLS; r++) for (var y = 0; y < ROWS; y++) {
      var c = cellAt(r, y); c.classList.remove('win', 'dim', 'scat', 'idle');
      if (win[r + '_' + y]) c.classList.add('win');
      else if (sc[r + '_' + y]) c.classList.add('scat');
      else if (dimOthers) c.classList.add('dim');
    }
  }
  function sparkleCells(positions, n) {
    for (var i = 0; i < positions.length; i++) { var o = wrapOrigin(); sparkles(o.x + (positions[i][0] * (CW + GX) + CW / 2) * o.s, o.y + (positions[i][1] * CH + CH / 2) * o.s, n); }
  }

  /* ---------- Affichage ---------- */
  var balEl = $('balance'), winEl = $('win');
  function setCap(t) { $('winCap').textContent = t || 'gain'; }
  /* un nombre, meme enorme, tient toujours en entier dans sa case : la taille du texte s'adapte */
  function fitNum(el) {
    var box = el.parentNode, key = el.textContent.length + '|' + stage.className.replace(/shake\S*|zoomwin/g, '').trim();
    if (!box || !box.clientWidth || el.dataset.fit === key) return;
    el.dataset.fit = key; el.style.fontSize = ''; el.style.whiteSpace = 'nowrap'; el.style.display = 'inline-block'; el.style.width = 'auto'; el.style.flex = 'none';
    var cs = getComputedStyle(box), room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4, w = el.offsetWidth;
    if (w > room) el.style.fontSize = Math.max(8, Math.floor(parseFloat(getComputedStyle(el).fontSize) * room / w * 10) / 10) + 'px';
  }
  function showBalance(v) { balEl.textContent = fmt(v); fitNum(balEl); cabField('balance', compact(v)); }
  var toastTimer = 0;
  function toast(t) {
    var el = $('toast'); el.textContent = t; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }
  function curTotal() { return TOTAL_BETS[save.betIdx]; }
  function updateBet() {
    $('betValue').textContent = fmt(curTotal()); cabField('bet', compact(curTotal()));
    var can = mode === 'game' && phase === 'idle' && free === 0;
    $('betMinus').disabled = !can || save.betIdx === 0;
    $('betPlus').disabled = !can || save.betIdx === TOTAL_BETS.length - 1;
    $('maxBtn').disabled = !can;
  }
  function updateFree() {
    $('freeBadge').classList.toggle('on', free > 0);
    $('freeCount').textContent = free;
    var m = $('multBadge'); m.textContent = free > 0 ? 'x2' : 'x1'; m.classList.toggle('on', free > 0);
  }
  function setPhase(p) {
    phase = p;
    var sp = $('spin');
    $('spinTxt').textContent = p === 'spinning' ? 'STOP' : 'LANCER';
    sp.classList.toggle('stop', p === 'spinning');
    sp.classList.toggle('busy', p === 'celebrating');
    updateBet();
  }
  function syncAuto() { $('spin').classList.toggle('auto', auto); $('autoBtn').classList.toggle('on', auto); }
  function syncSound() { ZMusic.enable(save.sound && save.music); $('muteBtn').textContent = save.sound ? '🔊' : '🔇'; $('muteBtn').classList.toggle('off', !save.sound); }
  function syncFast() { $('fastBtn').classList.toggle('on', save.fast); }
  function setHot(on, fast) {
    $('rays').classList.toggle('hot', on);
    $('cabinet').classList.toggle('hot', on);
    $('bulbs').classList.toggle('fast', on || fast);
  }
  function shake(big) {
    stage.classList.remove('shake', 'shake-big'); void stage.offsetWidth; stage.classList.add(big ? 'shake-big' : 'shake');
    setTimeout(function () { stage.classList.remove('shake', 'shake-big'); }, big ? 950 : 550);
  }
  function wait(ms) {
    ms = save.fast ? ms * .5 : ms;
    return new Promise(function (res) {
      var t0 = performance.now();
      (function f() { if (skip || performance.now() - t0 >= ms) res(); else setTimeout(f, 40); })();
    });
  }
  function countUp(dur, total, balFrom, toWin, onStep) {
    if (save.fast) dur *= .5;
    return new Promise(function (res) {
      var t0 = performance.now(), last = 0;
      function f(now) {
        var k = skip ? 1 : Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - k, 2), v = Math.round(total * e);
        if (toWin) { winEl.textContent = fmt(v); fitNum(winEl); }
        showBalance(balFrom + v); if (onStep) onStep(total * e);
        var amt = $('bannerAmount'); if (amt.dataset.on) amt.textContent = '+' + fmt(v);
        if (now - last > 75 && k < 1) { Snd.tick(); last = now; }
        if (k < 1) requestAnimationFrame(f); else res();
      }
      requestAnimationFrame(f);
    });
  }
  function showBanner(title, amountOn) {
    var b = $('banner'), amt = $('bannerAmount');
    $('bannerTitle').textContent = title;
    if (amountOn) { amt.dataset.on = '1'; amt.textContent = '+0'; } else { amt.dataset.on = ''; amt.textContent = ''; }
    b.classList.remove('hide', 'b1', 'b2', 'b3', 'b4', 'grow'); void b.offsetWidth; b.classList.add('show');
  }
  function hideBanner() {
    var b = $('banner'); if (!b.classList.contains('show')) return;
    b.classList.remove('show'); b.classList.add('hide');
    setTimeout(function () { b.classList.remove('hide'); }, 500);
  }

  /* ---------- Récompenses (bonus, mission, niveau, cadeaux) ---------- */
  async function reward(amount, title) {
    var from = save.balance;
    save.balance += amount; persist();
    $('coinsPill').classList.remove('up'); void $('coinsPill').offsetWidth; $('coinsPill').classList.add('up');
    showBanner(title, true);
    Snd.winMed(); burst(640, 360, 30, 18); coinRain(50);
    skip = false;
    await countUp(1500, amount, from, false);
    showBalance(save.balance);
    await sleep(900); hideBanner();
    await sleep(350);
  }
  function queueReward(amount, title) { pendingRewards.push({ amount: amount, title: title }); }
  async function processRewards() {
    while (pendingRewards.length) { var r = pendingRewards.shift(); await reward(r.amount, r.title); }
  }

  /* ---------- Niveau, missions, tirelire ---------- */
  var MISSIONS = [{ t: 'spin', n: 5, r: 5e6 }, { t: 'win', n: 3, r: 8e6 }, { t: 'spin', n: 10, r: 10e6 }, { t: 'win', n: 5, r: 15e6 }, { t: 'spin', n: 20, r: 20e6 }, { t: 'win', n: 8, r: 30e6 }];
  function curMission() {
    var m = MISSIONS[save.mission % MISSIONS.length], mult = 1 + Math.floor(save.mission / MISSIONS.length);
    return { t: m.t, n: m.n, r: m.r * mult };
  }
  function updateMission() {
    var m = curMission();
    $('mLbl').textContent = m.t === 'spin' ? 'LANCER' : 'GAGNER';
    $('mNum').textContent = m.n;
    $('ringFg').style.strokeDashoffset = 150.8 * (1 - Math.min(1, save.mprog / m.n));
  }
  function xpNeed() { return 100 + (save.level - 1) * 60; }
  function updateLevel() {
    $('lvl').textContent = save.level;
    $('xpFill').style.width = Math.min(100, save.xp / xpNeed() * 100) + '%';
    $('gems').textContent = fmt(save.gems);
  }
  function updatePiggy() {
    var full = save.piggy >= 1e6;
    $('piggyBtn').classList.toggle('full', full);
    $('piggyAmt').textContent = shortM(save.piggy);
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function updateGifts() {
    var now = Date.now();
    $('shopBtn').classList.toggle('ready', now - save.shopAt >= SHOP_COOL);
    $('dealBtn').classList.toggle('ready', now - save.dealAt >= DEAL_COOL);
  }
  var SHOP_COOL = 10 * 60 * 1000, DEAL_COOL = 30 * 60 * 1000;

  function afterSpinProgress(ev, tier, totalBet, isFree) {
    if (!isFree) { save.piggy += totalBet * 0.03; }
    save.xp += 10 + tier * 6;
    if (tier >= 2) save.gems += 1;
    while (save.xp >= xpNeed()) {
      save.xp -= xpNeed(); save.level++; save.gems += 1;
      queueReward(5e6 * save.level, 'NIVEAU SUPÉRIEUR ' + save.level + ' !');
    }
    var m = curMission();
    if (m.t === 'spin' || ev.total > 0) save.mprog++;
    if (save.mprog >= m.n) {
      save.mission++; save.mprog = 0;
      queueReward(m.r, 'MISSION !');
    }
    persist(); updateLevel(); updatePiggy(); updateMission();
  }

  /* ---------- Fenêtres ---------- */
  function modal(html) {
    clearInterval(modalTimer);
    var m = $('modal'); m.innerHTML = html; m.classList.add('on');
  }
  function closeModal() { clearInterval(modalTimer); $('modal').classList.remove('on'); $('modal').innerHTML = ''; }
  function modalOpen() { return $('modal').classList.contains('on') || ZBonus.isOn(); }
  function bigAmount(n) { return '<div class="big"><span class="coin-ico coin-lg"></span>' + fmt(n) + '</div>'; }

  function welcomeModal() {
    modal('<div class="box"><h2>BONUS DE BIENVENUE</h2>' + bigAmount(100000000) + '<p>Bienvenue ! Voici tes jetons pour commencer.</p><button class="btn" id="mOk">RÉCUPÉRER</button></div>');
    $('mOk').onclick = function () { Snd.init(); closeModal(); save.welcome = true; save.betIdx = 2; persist(); updateBet(); reward(100000000, 'BONUS DE BIENVENUE'); };
  }
  function brokeModal() {
    if (diffMode >= 2) {
      modal('<div class="box"><h2>PLUS DE JETONS !</h2><p>Dans ce mode, plus de cadeau de 100 millions.<br>Voici un dernier tour à la mise minimale.</p><button class="btn" id="mOk">LANCER LE TOUR</button></div>');
      $('mOk').onclick = function () { Snd.init(); closeModal(); giftSpin = 1; save.betIdx = 0; persist(); updateBet(); toast('Tour offert à la mise minimale'); };
      return;
    }
    modal('<div class="box"><h2>PLUS DE JETONS !</h2>' + bigAmount(100000000) + '<p>Pas de souci : on t\'en offre pour continuer.</p><button class="btn" id="mOk">RÉCUPÉRER</button></div>');
    $('mOk').onclick = function () { Snd.init(); closeModal(); save.betIdx = 2; persist(); updateBet(); reward(100000000, 'JETONS GRATUITS'); };
  }
  function giftModal(title, desc, amount, key, cool) {
    function render() {
      var left = save[key] + cool - Date.now(), ready = left <= 0;
      var mm = Math.floor(Math.max(0, left) / 60000), ss = Math.floor(Math.max(0, left) % 60000 / 1000);
      modal('<div class="box"><h2>' + title + '</h2>' + bigAmount(amount) + '<p>' + (ready ? desc : 'Prochain cadeau dans ' + mm + ':' + (ss < 10 ? '0' : '') + ss) + '</p>' +
        '<button class="btn green" id="mOk"' + (ready ? '' : ' disabled') + '>RÉCUPÉRER</button><button class="btn grey small2" id="mNo">FERMER</button></div>');
      $('mNo').onclick = closeModal;
      $('mOk').onclick = function () {
        if (Date.now() - save[key] < cool) return;
        save[key] = Date.now(); persist(); closeModal(); updateGifts(); reward(amount, title);
      };
    }
    render();
    if (save[key] + cool > Date.now()) modalTimer = setInterval(function () { if (modalOpen()) { render(); if (save[key] + cool <= Date.now()) clearInterval(modalTimer); } }, 1000);
  }
  function dealModal() {
    var left = save.dealAt + DEAL_COOL - Date.now();
    if (left > 0) {
      var mm = Math.floor(left / 60000), ss = Math.floor(left % 60000 / 1000);
      modal('<div class="box"><h2>SUPER OFFRE</h2><p>Reviens dans ' + mm + ':' + (ss < 10 ? '0' : '') + ss + ' pour ouvrir un nouveau coffre.</p><button class="btn grey small2" id="mNo">FERMER</button></div>');
      $('mNo').onclick = closeModal; return;
    }
    modal('<div class="box"><h2>SUPER OFFRE</h2><p>Choisis un coffre mystère !</p><div class="chests"><button class="chest">🎁</button><button class="chest">🎁</button><button class="chest">🎁</button></div><button class="btn grey small2" id="mNo">FERMER</button></div>');
    $('mNo').onclick = closeModal;
    var chosen = false;
    Array.prototype.forEach.call(document.querySelectorAll('.chest'), function (b) {
      b.onclick = function () {
        if (chosen) return; chosen = true; Snd.init();
        var prizes = [10e6, 25e6, 25e6, 50e6, 50e6, 100e6, 200e6], amt = prizes[Math.floor(Math.random() * prizes.length)];
        save.dealAt = Date.now(); persist(); updateGifts();
        b.classList.add('open'); b.textContent = fmt(amt); Snd.winMed(); sparkles(640, 360, 30);
        setTimeout(function () { closeModal(); reward(amt, 'SUPER OFFRE'); }, 1400);
      };
    });
  }
  function dailyModal() {
    if (save.dailyLast === today()) { toast('Reviens demain pour la prochaine récompense !'); return; }
    var d = new Date(); d.setDate(d.getDate() - 1);
    var yest = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    var streak = save.dailyLast === yest ? save.streak + 1 : 1, amt = 20e6 * Math.min(streak, 7);
    modal('<div class="box"><h2>QUÊTE DU JOUR</h2>' + bigAmount(amt) + '<p>Jour ' + streak + ' d\'affilée ! Plus tu reviens, plus c\'est gros (jusqu\'au jour 7).</p><button class="btn green" id="mOk">RÉCUPÉRER</button></div>');
    $('mOk').onclick = function () { save.dailyLast = today(); save.streak = streak; persist(); closeModal(); updateGifts(); reward(amt, 'QUÊTE DU JOUR'); };
  }
  function pf() { return LINE_SHARE * ((diffMode === 0 || diffMode === 2) ? 1 : diffMult()); }
  function px(v) { v *= pf(); return (v < 1 ? Math.round(v * 100) / 100 : Math.round(v * 10) / 10).toString().replace('.', ','); }
  function buildCabPaytable() {
    var rows = '', syms = CLG.byId, ids = Object.keys(syms).sort(function (a, b) { return (syms[b].wild ? 4 : syms[b].scatter ? -1 : syms[b].tier) - (syms[a].wild ? 4 : syms[a].scatter ? -1 : syms[a].tier); });
    ids.forEach(function (id) {
      var s = syms[id], v = '';
      if (s.scatter) v = '3 = <b>×' + px(L.SCATTER_PAY[0]) + '</b> · 4 = <b>×' + px(L.SCATTER_PAY[1]) + '</b> · 5 = <b>×' + px(L.SCATTER_PAY[2]) + '</b> mise totale<br>+ tours gratuits';
      else { var parts = []; for (var n = COLS; n >= 2; n--) { var p = CLG.payFor(id, n); if (p > 0) parts.push(n + ' = <b>×' + px(p) + '</b>'); } v = parts.join(' · ') + (s.wild ? '<br>JOKER : remplace les autres symboles' : ''); }
      rows += '<div class="payrow"><span class="s"><img class="payimg" src="' + s.img + '"></span><span class="v">' + s.name + '<br>' + v + '</span></div>';
    });
    return '<div class="payrows">' + rows + '</div>';
  }
  function buildPaytableHtml() {
    if (CAB) return buildCabPaytable();
    var rows = '';
    ['S', 'W', 'B', 'G', 'O', 'L', 'C'].forEach(function (k) {
      var p = L.PAY[k], ts = themeSym(k);
      var sym = (k === 'S' && theme.seven) ? '<span class="s seven">7</span>' : '<span class="s">' + ts.e + '</span>';
      rows += '<div class="payrow">' + sym + '<span class="v">5 = <b>×' + px(p[2]) + '</b><br>4 = <b>×' + px(p[1]) + '</b> · 3 = <b>×' + px(p[0]) + '</b></span></div>';
    });
    var x = themeSym('X');
    rows += '<div class="payrow"><span class="s">' + x.e + '</span><span class="v">3 = <b>×' + px(L.SCATTER_PAY[0]) + '</b> · 4 = <b>×' + px(L.SCATTER_PAY[1]) + '</b><br>5 = <b>×' + px(L.SCATTER_PAY[2]) + '</b> mise totale</span></div>';
    return '<div class="payrows">' + rows + '</div>';
  }
  function payModal() {
    var w = themeSym('W'), x = themeSym('X');
    modal('<div class="box wide"><h2>TABLEAU DES GAINS</h2>' + buildPaytableHtml() +
      (CAB ? '<p class="notes">' + lineSet().length + ' lignes toujours actives, de gauche à droite. Les × se multiplient par ta mise par ligne.<br>3 symboles bonus ou plus : <b>8, 12 ou 20 tours gratuits</b> avec tous les gains de lignes <b>doublés</b> !<br>Jauge BONUS pleine (' + BON_SPINS + ' tours) : <b>' + ZBonus.GAMES[theme.id].n + '</b></p><button class="btn small2" id="mNo">FERMER</button></div>' : '') +
      (CAB ? '' : '<p class="notes">20 lignes toujours actives, de gauche à droite. Les × se multiplient par ta mise par ligne.<br>' + w.e + ' ' + w.n + ' remplace tous les symboles sauf ' + x.e + ' ' + x.n + '.<br>' +
      x.e + ' 3 symboles bonus ou plus, n\'importe où : <b>8, 12 ou 20 tours gratuits</b> avec tous les gains de lignes <b>doublés</b> !<br>Jauge BONUS pleine (' + BON_SPINS + ' tours) : <b>' + ZBonus.GAMES[theme.id].n + '</b></p><button class="btn small2" id="mNo">FERMER</button></div>'));
    $('mNo').onclick = closeModal;
  }
  var resetArmed = false;
  function menuModal() {
    resetArmed = false;
    modal('<div class="box"><h2>MENU</h2><div class="menu-list">' +
      '<button class="btn small2" id="mSnd">SON : ' + (save.sound ? 'OUI' : 'NON') + '</button>' +
      '<button class="btn small2" id="mMus">MUSIQUE : ' + (save.music ? 'OUI' : 'NON') + '</button>' +
      (mode === 'game' ? '<button class="btn small2" id="mPay">TABLEAU DES GAINS</button>' : '') +
      '<button class="btn small2" id="mFull">PLEIN ÉCRAN</button>' +
      '<button class="btn small2" id="mUpd">VÉRIFIER LES MISES À JOUR</button>' +
      '<button class="btn small2" id="mForce">FORCER UNE MISE À JOUR</button>' +
      '<button class="btn grey small2" id="mReset">TOUT REMETTRE À ZÉRO</button>' +
      '<button class="btn green small2" id="mNo">FERMER</button>' +
      '<div style="font-size:13px;opacity:.7;margin-top:8px">Version ' + (window.__zjUpdate ? window.__zjUpdate.version : '?') + '</div></div></div>');
    $('mNo').onclick = closeModal;
    $('mUpd').onclick = function () { if (window.__zjUpdate) window.__zjUpdate.manual(); };
    $('mForce').onclick = function () { if (window.__zjUpdate) window.__zjUpdate.force(); };
    $('mSnd').onclick = function () { Snd.init(); save.sound = !save.sound; persist(); syncSound(); Snd.click(); menuModal(); };
    $('mMus').onclick = function () { Snd.init(); save.music = !save.music; persist(); syncSound(); Snd.click(); menuModal(); };
    if ($('mPay')) $('mPay').onclick = payModal;
    $('mFull').onclick = function () {
      try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {}
      closeModal();
    };
    $('mReset').onclick = function () {
      if (!resetArmed) { resetArmed = true; $('mReset').textContent = 'SÛR ? CLIQUE ENCORE'; return; }
      try { localStorage.removeItem(KEY); } catch (e) {}
      location.reload();
    };
  }

  /* ---------- Célébration ---------- */
  var TIER_NAMES = ['', 'GROS GAIN', 'MÉGA GAIN', 'SUPER GAIN', 'JACKPOT !!!'];
  var TIER_DUR = [900, 3000, 5000, 7400, 11000], TIER_AT = [0, 5, 15, 40, 100];
  /* la scene des grands gains monte de palier en palier pendant que le compteur defile */
  var bwT = [];
  function bwStage(t, sym) {
    var b = $('bigwin'), bn = $('banner');
    b.className = 'bigwin on t' + t; void b.offsetWidth; b.classList.add('flash');
    showBanner(TIER_NAMES[t], true); bn.classList.remove('b1', 'b2', 'b3', 'b4', 'grow'); void bn.offsetWidth; bn.classList.add('grow', 'b' + t);
    symbolFountain(sym, 10 + t * 8); coinRain(30 + t * 45); if (t >= 2) confetti(50 * t); shake(t >= 3);
    if (t === 1) Snd.winMed(); else if (t === 2) Snd.winBig(); else Snd.fanfare();
    if (t >= 3) for (var i = 0; i < (t === 4 ? 16 : 6); i++) bwT.push(setTimeout(function () { firework(rnd(150, 1130), rnd(80, 380)); }, 300 + i * 420));
    if (t === 4) for (var k = 1; k < 5; k++) bwT.push(setTimeout(function () { symbolFountain(sym, 26); coinRain(110); shake(true); }, k * 1700));
  }
  function bwEnd() { bwT.forEach(clearTimeout); bwT = []; $('bigwin').className = 'bigwin'; $('banner').classList.remove('grow'); stage.classList.remove('zoomwin'); ZMusic.duck(false); }
  function tierOf(ratio) { return ratio >= 100 ? 4 : ratio >= 40 ? 3 : ratio >= 15 ? 2 : ratio >= 5 ? 1 : 0; }

  async function celebrate(ev, totalBet, isFree, tier) {
    skip = false;
    if (isFree) freeTotal += ev.total;
    if (ev.total === 0 && !ev.freeSpins) { setCap(isFree ? 'tour gratuit : pas de gain' : 'gain'); await sleep(isFree ? 450 : 150); return; }

    var all = [], i;
    for (i = 0; i < ev.lineWins.length; i++) { all = all.concat(ev.lineWins[i].positions); drawLine(ev.lineWins[i]); }
    highlight(all, ev.scatterPositions, ev.lineWins.length > 0);
    sparkleCells(all.concat(ev.scatterPositions), tier >= 2 ? 10 : 5);

    var balFrom = save.balance;
    save.balance += ev.total; persist();
    $('winBox').classList.add('flash');
    $('coinsPill').classList.remove('up'); void $('coinsPill').offsetWidth; $('coinsPill').classList.add('up');

    if (tier === 0) { Snd.winSmall(); burst(640, 330, 16, 15); }
    else {
      var bwSym = ev.lineWins.length ? ev.lineWins.slice().sort(function (x, y) { return y.amount - x.amount; })[0].sym : (CAB ? CAB.symbols.filter(function (q) { return q.scatter; })[0].id : 'X');
      ZMusic.duck(true); setHot(true); stage.classList.add('zoomwin'); bwStage(1, bwSym);
      var bwNow = 1;
    }

    if (ev.lineWins.length) {
      var w0 = ev.lineWins[0];
      setCap(ev.lineWins.length > 1 ? ev.lineWins.length + ' lignes gagnantes !' : 'Ligne ' + (w0.line + 1) + ' : ' + themeSym(w0.sym).n + ' ×' + w0.count);
    } else setCap((themeSym('X').e || '★') + ' bonus !');

    await countUp(TIER_DUR[tier], ev.total, balFrom, true, tier ? function (v) {
      var t = 1; while (t < tier && v / totalBet >= TIER_AT[t + 1]) t++;
      if (t > bwNow) { bwNow = t; bwStage(t, bwSym); }
    } : null);
    showBalance(save.balance);
    if (tier) { $('bannerAmount').textContent = '+' + fmt(ev.total); skip = false; }
    await wait(tier === 0 ? 300 : 900 + tier * 350);
    hideBanner(); setHot(false); if (tier) bwEnd();
    $('winBox').classList.remove('flash');

    if (ev.freeSpins) {
      if (free === 0 && !isFree) freeTotal = 0;
      free += ev.freeSpins; updateFree();
      Snd.free(); confetti(80); coinRain(30);
      showBanner('+' + ev.freeSpins + ' TOURS GRATUITS', false);
      setCap('Tes gains sont doublés !');
      await wait(2100);
      hideBanner();
    }
    skip = false;
    if (ev.lineWins.length > 1) cycleLines(ev, cycleToken);
  }
  async function cycleLines(ev, token) {
    var i = 0, n = ev.lineWins.length;
    while (token === cycleToken) {
      var w = ev.lineWins[i % n];
      clearLines(); drawLine(w); highlight(w.positions, ev.scatterPositions, true);
      setCap('Ligne ' + (w.line + 1) + ' : ' + themeSym(w.sym).n + ' ×' + w.count + ' = ' + fmt(w.amount));
      await sleep(1100); i++;
    }
  }

  /* ---------- Jauge et mini-jeu bonus ----------
     15 % des gains passent des lignes au bonus : la machine rend autant qu'avant, en plus amusant.
     Le bonus vaut en moyenne 15 % des mises jouees pendant le remplissage (ponderees par la difficulte). */
  var BON_SPINS = 40, BON_SHARE = .15, LINE_SHARE = 1 - BON_SHARE, MODE_RTP = [1, 1.18, .96, .82, .66];
  function gauge() { return save.bon[theme.id] || (save.bon[theme.id] = { n: 0, s: 0 }); }
  function updateGauge() {
    if (mode !== 'game') return; var g = gauge(), left = BON_SPINS - g.n;
    $('gFill').style.width = Math.min(100, g.n / BON_SPINS * 100) + '%'; $('gTxt').textContent = left > 0 ? g.n + ' / ' + BON_SPINS : 'PRÊT !';
    $('bgauge').classList.toggle('near', left <= 5);
  }
  async function runBonus() {
    var g = gauge(), value = g.s * BON_SHARE, wasAuto = auto;
    auto = false; syncAuto(); cycleToken++; clearLines(); ZMusic.boost(true);
    showBanner('BONUS !', false); Snd.fanfare(); confetti(90); shake(false); await sleep(1500); hideBanner();
    var won = await ZBonus.play({ theme: theme, value: value, fmt: fmt, Snd: Snd, sparkles: sparkles, confetti: confetti, shake: shake });
    save.bon[theme.id] = { n: 0, s: 0 }; persist(); updateGauge(); ZMusic.boost(false);
    await reward(won, 'GAIN DU BONUS');
    auto = wasAuto; syncAuto();
  }

  /* ---------- Un tour ---------- */
  var diffMode = 2, giftSpin = 0;
  function diffMult() { return CAB && CAB.diff ? (CAB.diff[diffMode] || 1) : (Diff.CLASSIC[diffMode] || 1); }
  async function doSpin() {
    if (mode !== 'game' || modalOpen()) return;
    if (phase === 'spinning') return;
    if (phase === 'celebrating') { skip = true; wantSpin = true; return; }
    Snd.init();
    var total = curTotal(), betPer = total * LINE_SHARE / lineSet().length, assisted = diffMode === 0, usedFree = free > 0, isFree = usedFree || assisted;
    var gift = !isFree && giftSpin > 0;
    if (gift) { giftSpin--; }
    else if (!isFree) {
      if (save.balance < total) {
        if (save.balance < TOTAL_BETS[0]) { auto = false; syncAuto(); brokeModal(); return; }
        while (save.betIdx > 0 && TOTAL_BETS[save.betIdx] > save.balance) save.betIdx--;
        persist(); updateBet(); toast('Mise baissée : pas assez de jetons');
        auto = false; syncAuto(); return;
      }
      save.balance -= total; persist(); showBalance(save.balance);
    } else if (usedFree) { free--; updateFree(); }
    wantSpin = false;
    cycleToken++; clearLines(); clearHighlights(); hideBanner();
    winEl.textContent = '0'; setCap(isFree ? 'TOUR GRATUIT  ·  ' + (usedFree ? free + ' restants' : '∞') : 'gain');
    setPhase('spinning');
    Snd.spin();
    var rr = Diff.roll(CLG || L, betPer, isFree, diffMode, diffMult(), Math.random), res = { grid: rr.grid }, ev = rr.ev;
    await animateReels(res.grid);
    grid = res.grid;
    var tier = tierOf(ev.total / total);
    setPhase('celebrating');
    await celebrate(ev, total, isFree, tier);
    if (assisted && !usedFree) freeTotal = 0;
    if (usedFree && free === 0) {
      updateFree();
      if (freeTotal > 0) {
        showBanner('TOURS GRATUITS FINIS', false);
        $('bannerAmount').dataset.on = ''; $('bannerAmount').textContent = 'Total : ' + fmt(freeTotal);
        Snd.winMed(); confetti(60);
        await wait(2300); hideBanner();
      }
      freeTotal = 0;
    }
    if (!usedFree && !gift) { var bg = gauge(); bg.n++; bg.s += total * MODE_RTP[diffMode]; }
    afterSpinProgress(ev, tier, total, isFree); updateGauge();
    await processRewards();
    if (free === 0 && gauge().n >= BON_SPINS) await runBonus();
    setPhase('idle'); setCap('gain');
    if (mode !== 'game') return;
    if (save.balance < TOTAL_BETS[0] && free === 0 && giftSpin === 0) { auto = false; syncAuto(); brokeModal(); return; }
    if (free > 0) { await sleep(wantSpin ? 0 : 700); doSpin(); return; }
    if (wantSpin) { doSpin(); return; }
    if (auto) { await sleep(save.fast ? 250 : 500); if (auto && phase === 'idle') doSpin(); }
  }

  /* ---------- Salon : voir lobby.js ---------- */

  /* ---------- Borne a grille variable (machines dessinees par l'utilisateur) ---------- */
  var cabFields = {};
  function cabField(key, text) { if (cabFields[key]) cabFields[key].textContent = text; }
  function setupGame(t) {
    var cab = t && t.cab ? t.cab : null, wrap = $('reelsWrap'), c2 = $('cab2');
    stage.classList.toggle('in-cab', !!cab);
    cabFields = {}; c2.innerHTML = '';
    if (cab) {
      CAB = cab; CLG = window.CabLogic.create(cab); COLS = cab.cols; ROWS = cab.rows;
      CW = cab.window.w / COLS; CH = cab.window.h / ROWS; GX = 0;
      var v = cab.view || [50, 1200]; CABS = 720 / (v[1] - v[0]);
      CABX = Math.round((1280 - cab.w * CABS) / 2); CABY = -v[0] * CABS;
      c2.style.cssText = 'width:' + cab.w + 'px;height:' + cab.h + 'px;left:' + CABX + 'px;top:' + CABY + 'px;transform:scale(' + CABS + ')';
      var img = document.createElement('img'); img.className = 'cabimg'; img.src = cab.img; img.draggable = false; c2.appendChild(img);
      var win = document.createElement('div'); win.className = 'cabwin';
      win.style.cssText = 'left:' + cab.window.x + 'px;top:' + cab.window.y + 'px;width:' + cab.window.w + 'px;height:' + cab.window.h + 'px';
      win.appendChild(wrap); c2.appendChild(win);
      wrap.style.width = cab.window.w + 'px'; wrap.style.height = cab.window.h + 'px';
      $('lines').setAttribute('viewBox', '0 0 ' + cab.window.w + ' ' + cab.window.h);
      cab.fields.forEach(function (f) {
        var d = document.createElement('div'); d.className = 'cabfield';
        d.style.cssText = 'left:' + f.x + 'px;top:' + f.y + 'px;width:' + f.w + 'px;height:' + f.h + 'px;background:' + f.bg + ';color:' + f.color + ';font-size:' + Math.round(f.h * 0.78) + 'px;line-height:' + f.h + 'px';
        c2.appendChild(d); cabFields[f.key] = d;
      });
      var sp = document.createElement('div'); sp.className = 'cabspin';
      sp.style.cssText = 'left:' + (cab.spin.x - cab.spin.r) + 'px;top:' + (cab.spin.y - cab.spin.r) + 'px;width:' + (cab.spin.r * 2) + 'px;height:' + (cab.spin.r * 2) + 'px';
      sp.addEventListener('click', function () { onSpinClick(); });
      c2.appendChild(sp);
      cabField('balance', compact(save.balance)); cabField('bet', compact(curTotal())); cabField('win', '0');
    } else {
      CAB = null; CLG = null; COLS = 5; ROWS = 3; CW = CELL; CH = CELL; GX = GAP;
      $('cabinet').insertBefore(wrap, null);
      wrap.style.width = ''; wrap.style.height = '';
      $('lines').setAttribute('viewBox', '0 0 780 444');
    }
    buildReels();
  }
  new MutationObserver(function () { cabField('win', compact(parseInt(String($('win').textContent).replace(/[^0-9]/g, ''), 10) || 0)); }).observe($('win'), { childList: true, characterData: true, subtree: true });

  var MODE_INFO = [
    ['ASSISTÉ', 'Tours gratuits à l\'infini : tu ne perds jamais rien', '#38c7ff'],
    ['FACILE', 'Les gains tombent très souvent, rarement à zéro', '#3ddc5c'],
    ['NORMAL', 'Le jeu de base : rien n\'est offert, tout est à perdre', '#ffd54a'],
    ['EXPÉRIMENTÉ', 'Gains rares et petits : il faut gérer pour survivre', '#ff9a3c'],
    ['CAUCHEMAR', 'Presque impossible : seulement pour les patients', '#ff3b3b']];
  function updateModeChip() { var c = $('modeChip'); if (c) { c.textContent = MODE_INFO[diffMode][0]; c.style.borderColor = MODE_INFO[diffMode][2]; c.style.color = MODE_INFO[diffMode][2]; } }
  function chooseMode(done) {
    var b = '';
    for (var i = 0; i < 5; i++) b += '<button class="modebtn' + (i === 2 ? ' sel' : '') + '" data-m="' + i + '" style="border-color:' + MODE_INFO[i][2] + '"><b style="color:' + MODE_INFO[i][2] + '">' + MODE_INFO[i][0] + '</b><span>' + MODE_INFO[i][1] + '</span></button>';
    modal('<div class="box modebox"><h2>CHOISIS TA DIFFICULTÉ</h2><div class="modelist">' + b + '</div><button class="btn grey small2" id="mBack">RETOUR AU SALON</button></div>');
    Array.prototype.forEach.call(document.querySelectorAll('.modebtn'), function (el) {
      el.onclick = function () { Snd.init(); Snd.click(); diffMode = +el.getAttribute('data-m'); updateModeChip(); closeModal(); if (done) done(); };
    });
    $('mBack').onclick = function () { closeModal(); exitGame(); };
  }
  function enterGame(id) {
    var t = T.PLAYABLE.filter(function (x) { return x.id === id; })[0] || T.PLAYABLE[0];
    save.lastGame = t.id; persist();
    applyTheme(t);
    setupGame(t);
    var bgImg = t.cab ? t.cab.img : t.cover;
    ZMusic.play(t.id);
    $('cabbg').style.backgroundImage = bgImg ? "url('" + bgImg + "')" : '';
    grid = newGrid(); setStatic(grid);
    mode = 'game'; stage.classList.remove('in-lobby'); stage.classList.add('in-game');
    cycleToken++; clearLines(); winEl.textContent = '0'; setCap('gain'); setPhase('idle'); updateBet(); updateFree(); updateMission();
    free = 0; giftSpin = 0; diffMode = 2; updateModeChip();
    updateGauge(); showBalance(save.balance);
    chooseMode(function () { if (save.balance < TOTAL_BETS[0] && save.welcome) brokeModal(); });
    var bub = $('bubble'); bub.classList.add('show'); setTimeout(function () { bub.classList.remove('show'); }, 4500);
  }
  function exitGame() {
    if (phase !== 'idle' || free > 0) { toast('Termine ton tour avant de quitter'); return; }
    auto = false; syncAuto(); cycleToken++; clearLines();
    mode = 'lobby'; stage.classList.remove('in-game'); stage.classList.add('in-lobby'); setupGame(null); ZMusic.play('salon'); showBalance(save.balance);
    applyTheme({ name: 'Salon', hue: 262, decor: 'bubble', syms: T.PLAYABLE[0].syms });
    updateBet();
  }

  /* ---------- Boutons ---------- */
  var holdTimer = 0, holdFired = false;
  function onSpinClick() {
    Snd.init();
    if (holdFired) { holdFired = false; return; }
    if (auto) { auto = false; syncAuto(); if (phase === 'idle') return; }
    if (phase === 'spinning') { quickStop(); return; }
    doSpin();
  }
  var spinBtn = $('spin');
  spinBtn.addEventListener('click', onSpinClick);
  spinBtn.addEventListener('pointerdown', function () {
    holdFired = false; clearTimeout(holdTimer);
    holdTimer = setTimeout(function () { holdFired = true; auto = true; syncAuto(); Snd.init(); Snd.click(); toast('AUTO activé · clique pour arrêter'); if (phase === 'idle') doSpin(); }, 700);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { spinBtn.addEventListener(ev, function () { clearTimeout(holdTimer); }); });

  $('betMinus').addEventListener('click', function () { if (save.betIdx > 0) { save.betIdx--; persist(); updateBet(); Snd.click(); } });
  $('betPlus').addEventListener('click', function () {
    if (save.betIdx < TOTAL_BETS.length - 1 && TOTAL_BETS[save.betIdx + 1] <= save.balance) { save.betIdx++; persist(); updateBet(); Snd.click(); }
    else toast('Pas assez de jetons pour une mise plus grande');
  });
  $('maxBtn').addEventListener('click', function () {
    Snd.init();
    var idx = 0;
    for (var i = 0; i < TOTAL_BETS.length; i++) if (TOTAL_BETS[i] <= save.balance) idx = i;
    save.betIdx = idx; persist(); updateBet(); doSpin();
  });
  $('fastBtn').addEventListener('click', function () { Snd.init(); save.fast = !save.fast; persist(); syncFast(); Snd.click(); });
  $('menuBtn').addEventListener('click', function () { Snd.init(); Snd.click(); menuModal(); });
  $('backBtn').addEventListener('click', function () { Snd.init(); Snd.click(); if (mode === 'game') exitGame(); });
  $('shopBtn').addEventListener('click', function () { Snd.init(); Snd.click(); giftModal('JETONS GRATUITS', 'Un cadeau toutes les 10 minutes !', 25e6, 'shopAt', SHOP_COOL); });
  $('dealBtn').addEventListener('click', function () { Snd.init(); Snd.click(); dealModal(); });
  $('autoBtn').addEventListener('click', function () {
    Snd.init(); Snd.click();
    auto = !auto; syncAuto();
    if (auto) { toast('TOURS AUTO activés'); if (phase === 'idle') doSpin(); } else toast('TOURS AUTO arrêtés');
  });
  $('muteBtn').addEventListener('click', function () { Snd.init(); save.sound = !save.sound; persist(); syncSound(); if (save.sound) Snd.click(); });
  $('piggyBtn').addEventListener('click', function () {
    Snd.init(); Snd.click();
    if (save.piggy >= 1e6) { var a = Math.floor(save.piggy); save.piggy = 0; persist(); updatePiggy(); reward(a, 'TIRELIRE'); }
    else toast('La tirelire se remplit à chaque tour ! (1M minimum)');
  });
  $('avatar').addEventListener('click', function () { Snd.init(); Snd.click(); toast('Niveau ' + save.level + ' · ' + fmt(save.xp) + ' / ' + fmt(xpNeed()) + ' XP'); });
  window.addEventListener('keydown', function (e) {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      if (modalOpen() || mode !== 'game') return;
      onSpinClick();
    }
    if (e.code === 'Escape' && modalOpen() && !ZBonus.isOn()) closeModal();
  });

  /* ---------- Démarrage : écran de chargement ---------- */
  function runSplash() {
    var imgOk = false, loaded = 0;
    var probe = new Image();
    probe.onload = function () { imgOk = true; stage.classList.add('has-splash'); };
    probe.onerror = function () {};
    probe.src = 'splash.jpg';
    var steps = [[0, 'Démarrage…'], [22, 'Chargement des symboles…'], [48, 'Préparation des 100 jeux…'], [74, 'Remplissage des rouleaux…'], [92, 'Presque prêt…'], [100, 'C\'est parti !']];
    var t0 = performance.now(), dur = 4200;
    return new Promise(function (res) {
      (function f(now) {
        var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        var p = Math.round(e * 100);
        $('spFill').style.width = p + '%'; $('spPct').textContent = p + '%';
        var s = steps[0][1]; steps.forEach(function (st) { if (p >= st[0]) s = st[1]; });
        $('spStatus').textContent = s;
        if (k < 1) requestAnimationFrame(f);
        else { setTimeout(function () { $('splash').classList.add('out'); setTimeout(function () { $('splash').style.display = 'none'; }, 750); res(); }, 450); }
      })(performance.now());
    });
  }

  /* ---------- Initialisation ---------- */
  buildReels(); buildBulbs(); ZMusic.play('salon');
  applyTheme({ name: 'Salon', hue: 262, decor: 'bubble', syms: T.PLAYABLE[0].syms });
  grid = newGrid();
  if (save.welcome) while (save.betIdx > 0 && TOTAL_BETS[save.betIdx] > Math.max(save.balance, TOTAL_BETS[0])) save.betIdx--;
  showBalance(save.balance); updateBet(); updateFree(); updateLevel(); updatePiggy(); updateMission(); updateGifts(); syncFast(); syncAuto(); syncSound(); setCap('gain');
  setInterval(updateGifts, 5000);
  runSplash().then(function () { if (!save.welcome) welcomeModal(); });
  window.__zj = {
    save: save, persist: persist, modal: modal, closeModal: closeModal, modalOpen: modalOpen, reward: reward, toast: toast,
    enterGame: enterGame, fmt: fmt, shortM: shortM, Snd: Snd, burst: burst, sparkles: sparkles, menuModal: menuModal,
    dealModal: dealModal, dailyModal: dailyModal, giftModal: giftModal, updateGifts: updateGifts, showBalance: showBalance,
    updateLevel: updateLevel, bigAmount: bigAmount, today: today, SHOP_COOL: SHOP_COOL, DEAL_COOL: DEAL_COOL, mode: function () { return mode; }, $: $
  };
  window.__jackpot = {
    enter: enterGame, exit: exitGame, spin: doSpin, bonus: runBonus, celebrate: celebrate, fillGauge: function (n) { var g = gauge(); g.n = n; g.s = n * curTotal(); updateGauge(); },
    state: function () { return { phase: phase, free: free, balance: save.balance, mode: mode }; },
    skipSplash: function () { $('splash').style.display = 'none'; }
  };
})();
