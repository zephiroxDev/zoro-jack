/* Moteur de jeu pour les bornes a grille variable (colonnes x rangees) definies dans games.config.js */
(function (root) {
  'use strict';
  var TIER_W = [6, 4, 2.6, 1.6];          // poids de tirage par niveau de symbole (0 = petit ... 3 = gros)
  var WILD_W = 2, SCAT_W = 1.1;
  var BASE3 = [1, 2, 4, 8];               // gain (x mise par ligne) pour 3 symboles, par niveau
  var MULT_COUNT = { 2: 0.25, 3: 1, 4: 3, 5: 8, 6: 16, 7: 30, 8: 60, 9: 120, 10: 250 };
  var SCATTER_PAY = [2, 10, 50], SCATTER_FREE = [8, 12, 20], FREE_MULT = 2;

  function makeLines(cols, rows) {
    var L = [], seen = {};
    function add(a) { var k = a.join(','); if (!seen[k]) { seen[k] = 1; L.push(a); } }
    var r, c, a;
    for (r = 0; r < rows; r++) { a = []; for (c = 0; c < cols; c++) a.push(r); add(a); }
    a = []; for (c = 0; c < cols; c++) a.push(Math.round(c * (rows - 1) / Math.max(1, cols - 1))); add(a);
    a = []; for (c = 0; c < cols; c++) a.push(rows - 1 - Math.round(c * (rows - 1) / Math.max(1, cols - 1))); add(a);
    var mid = (cols - 1) / 2;
    a = []; for (c = 0; c < cols; c++) a.push(Math.round(Math.abs(c - mid) / Math.max(.5, mid) * (rows - 1))); add(a);
    a = []; for (c = 0; c < cols; c++) a.push(rows - 1 - Math.round(Math.abs(c - mid) / Math.max(.5, mid) * (rows - 1))); add(a);
    return L;
  }

  function create(cab) {
    var cols = cab.cols, rows = cab.rows, syms = cab.symbols;
    var lines = makeLines(cols, rows);
    var scale = cab.payScale || 1;
    var minCount = cols >= 3 ? 3 : 2;
    var scW = SCAT_W * Math.min(1, 15 / (cols * rows));
    var weights = syms.map(function (s) { return s.scatter ? scW : s.wild ? WILD_W : TIER_W[Math.min(3, s.tier || 0)]; });
    var totalW = weights.reduce(function (a, b) { return a + b; }, 0);
    function randSym(rng) {
      var r = (rng || Math.random)() * totalW, i;
      for (i = 0; i < syms.length; i++) { r -= weights[i]; if (r <= 0) return syms[i].id; }
      return syms[0].id;
    }
    var byId = {}; syms.forEach(function (s) { byId[s.id] = s; });
    function spin(rng) {
      var g = [];
      for (var c = 0; c < cols; c++) { var col = []; for (var r = 0; r < rows; r++) col.push(randSym(rng)); g.push(col); }
      return { grid: g };
    }
    function payFor(sym, count) {
      var s = byId[sym], tier = s.wild ? 3 : (s.tier || 0), m = MULT_COUNT[count] || MULT_COUNT[10];
      if (count === 2 && tier < 2) return 0;
      var base = BASE3[tier] * (s.wild ? 1.5 : 1);
      return base * m * scale;
    }
    function evalLine(ids) {
      var first = null, i;
      if (byId[ids[0]].scatter) return null;
      for (i = 0; i < ids.length; i++) if (!byId[ids[i]].wild) { first = ids[i]; break; }
      var wildOnly = first === null;
      if (!wildOnly && byId[first].scatter) first = null;
      var best = null, c = 0;
      if (first !== null) {
        while (c < ids.length && (ids[c] === first || byId[ids[c]].wild)) c++;
        if (c >= 2) best = { sym: first, count: c, mult: payFor(first, c) };
      }
      var wc = 0;
      while (wc < ids.length && byId[ids[wc]].wild) wc++;
      if (wc >= minCount) { var wm = payFor(ids[0], wc); if (!best || wm > best.mult) best = { sym: ids[0], count: wc, mult: wm }; }
      return best && best.mult > 0 ? best : null;
    }
    function evaluate(grid, betPerLine, free) {
      var total = 0, lineWins = [], mult = free ? FREE_MULT : 1;
      for (var l = 0; l < lines.length; l++) {
        var ids = []; for (var c = 0; c < cols; c++) ids.push(grid[c][lines[l][c]]);
        var w = evalLine(ids);
        if (w) {
          var positions = []; for (var k = 0; k < w.count; k++) positions.push([k, lines[l][k]]);
          var amount = w.mult * betPerLine * mult; total += amount;
          lineWins.push({ line: l, sym: w.sym, count: w.count, amount: amount, positions: positions });
        }
      }
      var sp = [];
      for (var c2 = 0; c2 < cols; c2++) for (var r2 = 0; r2 < rows; r2++) if (byId[grid[c2][r2]].scatter) sp.push([c2, r2]);
      var scAmt = 0, fs = 0;
      if (sp.length >= 3) {
        var idx = Math.min(sp.length, 5) - 3;
        scAmt = SCATTER_PAY[idx] * betPerLine * lines.length; fs = SCATTER_FREE[idx]; total += scAmt;
      }
      return { total: total, lineWins: lineWins, lineTotal: total - scAmt, scatterCount: sp.length, scatterPositions: sp, scatterAmount: scAmt, freeSpins: fs };
    }
    return { cols: cols, rows: rows, lines: lines, spin: spin, evaluate: evaluate, randSym: randSym, byId: byId, payFor: payFor, minCount: minCount };
  }
  var api = { create: create, FREE_MULT: FREE_MULT, SCATTER_PAY: SCATTER_PAY, SCATTER_FREE: SCATTER_FREE };
  if (typeof module !== 'undefined') module.exports = api; else root.CabLogic = api;
})(typeof window !== 'undefined' ? window : this);
