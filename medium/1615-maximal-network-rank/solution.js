/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
var maximalNetworkRank = function (n, roads) {
  const degree = new Array(n).fill(0);
  const connected = Array.from({ length: n }, () => new Array(n).fill(false));
  for (const [a, b] of roads) {
    degree[a]++;
    degree[b]++;
    connected[a][b] = connected[b][a] = true;
  }
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // A road between i and j is counted in both degrees but is only one road.
      best = Math.max(best, degree[i] + degree[j] - (connected[i][j] ? 1 : 0));
    }
  }
  return best;
};

module.exports = { maximalNetworkRank };
