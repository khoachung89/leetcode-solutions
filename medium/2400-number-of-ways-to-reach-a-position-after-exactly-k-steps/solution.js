/**
 * @param {number} startPos
 * @param {number} endPos
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function (startPos, endPos, k) {
  const MOD = 1_000_000_007;
  const d = Math.abs(endPos - startPos);
  if (d > k || (k - d) % 2 !== 0) return 0;
  const right = (k + d) / 2; // steps taken toward endPos
  // Pascal's triangle row k, built in place: row[j] = C(i, j)
  const row = new Array(right + 1).fill(0);
  row[0] = 1;
  for (let i = 1; i <= k; i++) {
    for (let j = Math.min(i, right); j > 0; j--) row[j] = (row[j] + row[j - 1]) % MOD;
  }
  return row[right];
};

module.exports = { numberOfWays };
