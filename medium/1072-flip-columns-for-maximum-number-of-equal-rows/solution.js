/**
 * @param {number[][]} matrix
 * @return {number}
 */
var maxEqualRowsAfterFlips = function (matrix) {
  // Two rows can be made uniform by the same column flips exactly when
  // they are equal or complements. Normalise each row so that it starts
  // with 0 (flip it if it starts with 1), then count identical patterns.
  const counts = new Map();
  let best = 0;
  for (const row of matrix) {
    const first = row[0];
    let key = "";
    for (const v of row) key += v === first ? "0" : "1";
    const c = (counts.get(key) || 0) + 1;
    counts.set(key, c);
    best = Math.max(best, c);
  }
  return best;
};

module.exports = { maxEqualRowsAfterFlips };
