/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function (nums) {
  const vals = [1, ...nums, 1]; // virtual balloons of value 1 at both ends
  const m = vals.length;
  // dp[l][r] = best coins from bursting every balloon strictly between l and r
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));
  for (let gap = 2; gap < m; gap++) {
    for (let l = 0; l + gap < m; l++) {
      const r = l + gap;
      let best = 0;
      for (let k = l + 1; k < r; k++) {
        // k is the LAST balloon burst inside (l, r)
        const coins = dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r];
        if (coins > best) best = coins;
      }
      dp[l][r] = best;
    }
  }
  return dp[0][m - 1];
};

module.exports = { maxCoins };
