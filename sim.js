const L = require('./src/logic.js');

function run(spins, counts) {
  const strips = counts ? L.buildStrips(counts) : L.STRIPS;
  let paid = 0, staked = 0, hits = 0, big = 0, freeTriggers = 0, maxWin = 0;
  const bet = 1, total = bet * L.LINES.length;
  const rng = Math.random;
  for (let i = 0; i < spins; i++) {
    staked += total;
    let free = 0, first = true, spinWin = 0;
    do {
      const isFree = !first;
      if (!first) free--;
      first = false;
      const res = L.spin(rng, strips);
      const ev = L.evaluate(res.grid, bet, isFree);
      paid += ev.total; spinWin += ev.total;
      if (ev.freeSpins) { free += ev.freeSpins; freeTriggers++; }
      if (ev.total > 0 && !isFree) hits++;
    } while (free > 0);
    if (spinWin >= total * 40) big++;
    if (spinWin > maxWin) maxWin = spinWin;
  }
  return {
    RTP: (paid / staked * 100).toFixed(2) + '%',
    hitFreq: (hits / spins * 100).toFixed(1) + '%',
    bigWins1in: big ? Math.round(spins / big) : null,
    freeTrigger1in: freeTriggers ? Math.round(spins / freeTriggers) : null,
    maxWinX: maxWin / total
  };
}



module.exports = run;
