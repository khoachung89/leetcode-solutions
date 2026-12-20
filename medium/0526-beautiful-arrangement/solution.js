/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function (n) {
  // dp[mask] = ways to fill positions 1..popcount(mask) using exactly the numbers in mask.
  const full = 1 << n;
  const dp = new Array(full).fill(0);
  dp[0] = 1;
  for (let mask = 0; mask < full; mask++) {
    if (dp[mask] === 0) continue;
    let pos = 1; // next position to fill = popcount(mask) + 1
    for (let m = mask; m; m &= m - 1) pos++;
    for (let k = 1; k <= n; k++) {
      const bit = 1 << (k - 1);
      if (!(mask & bit) && (k % pos === 0 || pos % k === 0)) dp[mask | bit] += dp[mask];
    }
  }
  return dp[full - 1];
};

module.exports = { countArrangement };
