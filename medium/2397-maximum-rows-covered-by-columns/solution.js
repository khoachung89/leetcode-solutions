/**
 * @param {number[][]} matrix
 * @param {number} numSelect
 * @return {number}
 */
var maximumRows = function (matrix, numSelect) {
  const n = matrix[0].length;
  // each row as a bitmask of the columns holding a 1
  const rows = matrix.map((row) => row.reduce((m, v, j) => (v ? m | (1 << j) : m), 0));
  const popcount = (x) => {
    let c = 0;
    while (x) { x &= x - 1; c++; }
    return c;
  };
  let best = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    if (popcount(mask) !== numSelect) continue;
    // a row is covered when all its 1-columns are inside the chosen mask
    let covered = 0;
    for (const r of rows) if ((r & ~mask) === 0) covered++;
    best = Math.max(best, covered);
  }
  return best;
};

module.exports = { maximumRows };
