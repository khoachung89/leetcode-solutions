/**
 * @param {number} n
 * @param {number[]} rollMax
 * @return {number}
 */
var dieSimulator = function (n, rollMax) {
  const MOD = 1000000007;
  // run[f][k]: sequences of the current length whose last k + 1 rolls are face f
  // (and the roll before them, if any, is a different face)
  let run = rollMax.map((m) => {
    const row = new Array(m).fill(0);
    row[0] = 1;
    return row;
  });
  const sumMod = (arr) => arr.reduce((s, x) => (s + x) % MOD, 0);
  for (let step = 1; step < n; step++) {
    const endings = run.map(sumMod);
    const total = sumMod(endings);
    const next = [];
    for (let f = 0; f < 6; f++) {
      const row = new Array(rollMax[f]).fill(0);
      row[0] = (total - endings[f] + MOD) % MOD; // start a new run of f
      for (let k = 1; k < rollMax[f]; k++) row[k] = run[f][k - 1]; // extend a run of f
      next.push(row);
    }
    run = next;
  }
  return sumMod(run.map(sumMod));
};

module.exports = { dieSimulator };
