/**
 * @param {number[]} cost
 * @param {number[]} time
 * @return {number}
 */
var paintWalls = function (cost, time) {
  const n = cost.length;
  // dp[j]: least cost for paid walls that "cover" j walls (each paid wall covers itself + time[i] free ones)
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let j = n; j > 0; j--) {
      const prev = dp[Math.max(0, j - time[i] - 1)];
      if (prev + cost[i] < dp[j]) dp[j] = prev + cost[i];
    }
  }
  return dp[n];
};

module.exports = { paintWalls };
