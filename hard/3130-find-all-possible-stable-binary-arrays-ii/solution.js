/**
 * @param {number} zero
 * @param {number} one
 * @param {number} limit
 * @return {number}
 */
var numberOfStableArrays = function (zero, one, limit) {
  const MOD = 1000000007;
  // end0[i][j] / end1[i][j]: valid arrays with i zeros and j ones ending in 0 / 1
  const end0 = Array.from({ length: zero + 1 }, () => new Array(one + 1).fill(0));
  const end1 = Array.from({ length: zero + 1 }, () => new Array(one + 1).fill(0));
  for (let i = 1; i <= Math.min(zero, limit); i++) end0[i][0] = 1;
  for (let j = 1; j <= Math.min(one, limit); j++) end1[0][j] = 1;
  for (let i = 1; i <= zero; i++) {
    for (let j = 1; j <= one; j++) {
      // append a 0, then drop the arrays whose last limit + 1 items are all zeros
      let v = end0[i - 1][j] + end1[i - 1][j];
      if (i - limit - 1 >= 0) v -= end1[i - limit - 1][j];
      end0[i][j] = ((v % MOD) + MOD) % MOD;
      v = end0[i][j - 1] + end1[i][j - 1];
      if (j - limit - 1 >= 0) v -= end0[i][j - limit - 1];
      end1[i][j] = ((v % MOD) + MOD) % MOD;
    }
  }
  return (end0[zero][one] + end1[zero][one]) % MOD;
};

module.exports = { numberOfStableArrays };
