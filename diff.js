/* Modes de difficulte : 0 Assiste, 1 Facile, 2 Normal, 3 Experimente, 4 Cauchemar.
   roll() tire un resultat en "truquant" legerement la frequence des gains (sup = gains supprimes,
   boost = tours perdants transformes en gains) puis applique un multiplicateur calibre par simulation. */
(function (root) {
  'use strict';
  var NAMES = ['ASSISTÉ', 'FACILE', 'NORMAL', 'EXPÉRIMENTÉ', 'CAUCHEMAR'];
  var P = [{ boost: 0.3 }, { boost: 0.55 }, {}, { sup: 0.45 }, { sup: 0.75 }];
  var TARGET = [null, 1.18, null, 0.82, 0.66];
  function roll(eng, betPer, free, mi, mult, rnd) {
    var p = P[mi] || {}, m = (mi === 2 || mi === 0) ? 1 : (mult || 1), res, ev, k = 0;
    for (;;) {
      res = eng.spin(rnd); ev = eng.evaluate(res.grid, betPer * m, free); k++;
      if (k >= 10) break;
      if (p.sup && ev.total > 0 && !ev.freeSpins && rnd() < p.sup) continue;
      if (p.boost && ev.total === 0 && rnd() < p.boost) continue;
      break;
    }
    return { grid: res.grid, ev: ev };
  }
  var CLASSIC = { 0: 1, 1: 1.04, 2: 1, 3: 0.872, 4: 0.763 };
  var api = { CLASSIC: CLASSIC, NAMES: NAMES, P: P, TARGET: TARGET, roll: roll };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Diff = api;
})(typeof window !== 'undefined' ? window : this);
