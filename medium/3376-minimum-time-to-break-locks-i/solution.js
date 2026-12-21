/**
 * @param {number[]} strength
 * @param {number} k
 * @return {number}
 */
var findMinimumTime = function (strength, k) {
  const n = strength.length;
  const full = 1 << n;
  const dp = new Array(full).fill(Infinity);
  dp[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    if (dp[mask] === Infinity) continue;
    let bits = 0;
    for (let m = mask; m; m &= m - 1) bits++;
    const factor = 1 + k * bits;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      const t = Math.ceil(strength[i] / factor);
      const nxt = mask | (1 << i);
      if (dp[mask] + t < dp[nxt]) dp[nxt] = dp[mask] + t;
    }
  }
  return dp[full - 1];
};

module.exports = { findMinimumTime };
