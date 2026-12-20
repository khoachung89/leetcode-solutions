/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var numOfArrays = function (n, m, k) {
  const MOD = 1000000007;
  if (k === 0 || k > m) return 0;
  // dp[j][c]: arrays of the current length whose maximum is j and cost is c
  let dp = Array.from({ length: m + 1 }, () => new Array(k + 1).fill(0));
  for (let j = 1; j <= m; j++) dp[j][1] = 1;
  for (let len = 2; len <= n; len++) {
    const next = Array.from({ length: m + 1 }, () => new Array(k + 1).fill(0));
    for (let c = 1; c <= k; c++) {
      let prefix = 0; // sum of dp[j'][c - 1] for j' < j
      for (let j = 1; j <= m; j++) {
        // next value <= j keeps max and cost; a new max j raises cost by one
        next[j][c] = (dp[j][c] * j + prefix) % MOD;
        prefix = (prefix + dp[j][c - 1]) % MOD;
      }
    }
    dp = next;
  }
  let total = 0;
  for (let j = 1; j <= m; j++) total = (total + dp[j][k]) % MOD;
  return total;
};

module.exports = { numOfArrays };
