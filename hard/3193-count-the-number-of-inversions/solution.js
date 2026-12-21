/**
 * @param {number} n
 * @param {number[][]} requirements
 * @return {number}
 */
var numberOfPermutations = function (n, requirements) {
  const MOD = 1000000007;
  const req = new Array(n).fill(-1);
  let m = 0;
  for (const [end, cnt] of requirements) {
    req[end] = cnt;
    m = Math.max(m, cnt);
  }
  if (req[0] > 0) return 0;
  // dp[j] = ways for the prefix seen so far to hold exactly j inversions
  let dp = new Array(m + 1).fill(0);
  dp[0] = 1;
  const pre = new Array(m + 2).fill(0);
  for (let i = 1; i < n; i++) {
    // the new element is smaller than k of the i before it, k in 0..i
    for (let j = 0; j <= m; j++) pre[j + 1] = (pre[j] + dp[j]) % MOD;
    const next = new Array(m + 1);
    for (let j = 0; j <= m; j++) {
      next[j] = (pre[j + 1] - pre[Math.max(0, j - i)] + MOD) % MOD;
    }
    dp = next;
    if (req[i] >= 0) {
      const keep = dp[req[i]];
      dp.fill(0);
      dp[req[i]] = keep;
    }
  }
  return dp[req[n - 1]];
};

module.exports = { numberOfPermutations };
