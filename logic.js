/* Logique du jeu : rouleaux, lignes, gains. Utilisable dans le navigateur et dans Node (simulation). */
(function (root) {
  'use strict';

  var SYMBOLS = {
    C: { emoji: '🍒', name: 'Cerises' },
    L: { emoji: '🍋', name: 'Citron' },
    O: { emoji: '🍊', name: 'Orange' },
    G: { emoji: '🍇', name: 'Raisin' },
    B: { emoji: '🔔', name: 'Cloche' },
    S: { emoji: '7', name: 'Sept' },
    W: { emoji: '⭐', name: 'Joker' },
    X: { emoji: '💎', name: 'Diamant' }
  };

  // Multiplicateurs de la mise par ligne pour 3 / 4 / 5 symboles alignés
  var PAY = {
    C: [2, 5, 20],
    L: [2, 5, 20],
    O: [3, 8, 30],
    G: [4, 10, 40],
    B: [5, 15, 60],
    S: [10, 40, 200],
    W: [10, 50, 250]
  };

  // Diamants (n'importe où) : multiplicateur de la MISE TOTALE + tours gratuits
  var SCATTER_PAY = [2, 10, 50];
  var SCATTER_FREE = [8, 12, 20];
  var FREE_MULT = 2; // les gains de lignes sont doublés pendant les tours gratuits

  var LINES = [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2],
    [0, 0, 1, 2, 2],
    [2, 2, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [1, 2, 2, 2, 1],
    [1, 0, 1, 2, 1],
    [1, 2, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [2, 1, 1, 1, 2],
    [0, 1, 0, 1, 0],
    [2, 1, 2, 1, 2],
    [1, 1, 0, 1, 1],
    [1, 1, 2, 1, 1],
    [0, 0, 2, 0, 0],
    [2, 2, 0, 2, 2],
    [0, 2, 2, 2, 0]
  ];

  // Composition de chaque rouleau (nombre de symboles de chaque sorte)
  var REEL_COUNTS = {
    C: 5, L: 5, O: 4, G: 3, B: 2, S: 2, W: 3, X: 1
  };

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildStrips(counts) {
    var strips = [];
    for (var r = 0; r < 5; r++) {
      var rng = mulberry32(1234 + r * 77);
      var arr = [];
      Object.keys(counts).forEach(function (k) {
        for (var i = 0; i < counts[k]; i++) arr.push(k);
      });
      // mélange déterministe, sans deux diamants collés
      for (var tries = 0; tries < 200; tries++) {
        for (var i = arr.length - 1; i > 0; i--) {
          var j = Math.floor(rng() * (i + 1));
          var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        var ok = true;
        for (var p = 0; p < arr.length; p++) {
          var a = arr[p], b = arr[(p + 1) % arr.length];
          if (a === b) { ok = false; break; }
        }
        if (ok) break;
      }
      strips.push(arr);
    }
    return strips;
  }

  var STRIPS = buildStrips(REEL_COUNTS);

  // grid[reel][row]
  function spin(rng, strips) {
    strips = strips || STRIPS;
    var grid = [], stops = [];
    for (var r = 0; r < 5; r++) {
      var s = strips[r];
      var stop = Math.floor(rng() * s.length);
      stops.push(stop);
      grid.push([s[stop], s[(stop + 1) % s.length], s[(stop + 2) % s.length]]);
    }
    return { grid: grid, stops: stops };
  }

  function evalLine(syms) {
    if (syms[0] === 'X') return null;
    var wild = 0;
    while (wild < 5 && syms[wild] === 'W') wild++;
    var best = null;
    if (wild >= 3) best = { sym: 'W', count: wild, mult: PAY.W[wild - 3] };
    var base = null;
    for (var i = 0; i < 5; i++) {
      if (syms[i] !== 'W') { base = syms[i]; break; }
    }
    if (base && base !== 'X') {
      var c = 0;
      while (c < 5 && (syms[c] === base || syms[c] === 'W')) c++;
      if (c >= 3) {
        var m = PAY[base][c - 3];
        if (!best || m > best.mult) best = { sym: base, count: c, mult: m };
      }
    }
    return best;
  }

  // betPerLine : mise par ligne. free : true pendant les tours gratuits.
  function evaluate(grid, betPerLine, free) {
    var total = 0, lineWins = [];
    var mult = free ? FREE_MULT : 1;
    for (var l = 0; l < LINES.length; l++) {
      var syms = [];
      for (var r = 0; r < 5; r++) syms.push(grid[r][LINES[l][r]]);
      var w = evalLine(syms);
      if (w) {
        var positions = [];
        for (var k = 0; k < w.count; k++) positions.push([k, LINES[l][k]]);
        var amount = w.mult * betPerLine * mult;
        total += amount;
        lineWins.push({ line: l, sym: w.sym, count: w.count, amount: amount, positions: positions });
      }
    }
    var scatterPositions = [];
    for (var r2 = 0; r2 < 5; r2++)
      for (var y = 0; y < 3; y++)
        if (grid[r2][y] === 'X') scatterPositions.push([r2, y]);
    var sc = scatterPositions.length;
    var scatterAmount = 0, freeSpins = 0;
    if (sc >= 3) {
      var idx = Math.min(sc, 5) - 3;
      scatterAmount = SCATTER_PAY[idx] * betPerLine * LINES.length;
      freeSpins = SCATTER_FREE[idx];
      total += scatterAmount;
    }
    return {
      total: total,
      lineWins: lineWins,
      lineTotal: total - scatterAmount,
      scatterCount: sc,
      scatterPositions: scatterPositions,
      scatterAmount: scatterAmount,
      freeSpins: freeSpins
    };
  }

  var api = {
    SYMBOLS: SYMBOLS, PAY: PAY, LINES: LINES, STRIPS: STRIPS,
    SCATTER_PAY: SCATTER_PAY, SCATTER_FREE: SCATTER_FREE, FREE_MULT: FREE_MULT,
    REEL_COUNTS: REEL_COUNTS,
    spin: spin, evaluate: evaluate, evalLine: evalLine, buildStrips: buildStrips
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SlotLogic = api;
})(typeof window !== 'undefined' ? window : this);
