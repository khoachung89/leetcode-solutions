/**
 * @param {number[]} locations
 * @param {number} start
 * @param {number} finish
 * @param {number} fuel
 * @return {number}
 */
var countRoutes = function (locations, start, finish, fuel) {
  const MOD = 1000000007;
  const n = locations.length;
  // dp[f][i] = routes that end at finish, starting at city i with f fuel left
  const dp = Array.from({ length: fuel + 1 }, () => new Array(n).fill(0));
  for (let f = 0; f <= fuel; f++) {
    for (let i = 0; i < n; i++) {
      let ways = i === finish ? 1 : 0; // stopping here is one route
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const cost = Math.abs(locations[i] - locations[j]);
        if (cost <= f) ways = (ways + dp[f - cost][j]) % MOD;
      }
      dp[f][i] = ways;
    }
  }
  return dp[fuel][start];
};

module.exports = { countRoutes };
