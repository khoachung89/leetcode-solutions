/**
 * @param {number[][]} statements
 * @return {number}
 */
var maximumGood = function (statements) {
  const n = statements.length;
  let best = 0;
  for (let mask = 0; mask < 1 << n; mask++) { // bit i set: person i is assumed good
    let good = 0;
    for (let i = 0; i < n; i++) good += (mask >> i) & 1;
    if (good <= best) continue;
    let ok = true;
    for (let i = 0; i < n && ok; i++) {
      if (!((mask >> i) & 1)) continue; // a bad person's words prove nothing
      for (let j = 0; j < n; j++) {
        const s = statements[i][j];
        if (s !== 2 && s !== ((mask >> j) & 1)) {
          ok = false;
          break;
        }
      }
    }
    if (ok) best = good;
  }
  return best;
};

module.exports = { maximumGood };
