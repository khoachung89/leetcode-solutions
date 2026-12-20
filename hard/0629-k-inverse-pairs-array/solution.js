/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kInversePairs = function (n, k) {
  const MOD = 1000000007;
  // prev[j]: permutations of i - 1 numbers with exactly j inverse pairs.
  let prev = new Array(k + 1).fill(0);
  prev[0] = 1;
  for (let i = 2; i <= n; i++) {
    const cur = new Array(k + 1).fill(0);
    for (let j = 0; j <= k; j++) {
      // The new largest number adds 0..i-1 pairs:
      // cur[j] = cur[j-1] + prev[j] - prev[j-i].
      let val = prev[j] + (j > 0 ? cur[j - 1] : 0);
      if (j >= i) val -= prev[j - i];
      cur[j] = ((val % MOD) + MOD) % MOD;
    }
    prev = cur;
  }
  return prev[k];
};

module.exports = { kInversePairs };
