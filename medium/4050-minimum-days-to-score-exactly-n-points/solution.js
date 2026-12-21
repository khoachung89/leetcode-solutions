/**
 * @param {number} n
 * @return {number}
 */
var minDays = function (n) {
  // A streak of k days earns k(k+1)/2 points and costs k + 1 days (with the skip after it);
  // the last streak needs no skip, hence dp[0] = -1.
  const dp = new Int32Array(n + 1).fill(1 << 30);
  dp[0] = -1;
  for (let k = 1; (k * (k + 1)) / 2 <= n; k++) {
    const t = (k * (k + 1)) / 2;
    const c = k + 1;
    for (let s = t; s <= n; s++) {
      const v = dp[s - t] + c;
      if (v < dp[s]) dp[s] = v;
    }
  }
  return dp[n];
};

module.exports = { minDays };
