/**
 * @param {number[]} dist
 * @param {number} speed
 * @param {number} hoursBefore
 * @return {number}
 */
var minSkips = function (dist, speed, hoursBefore) {
  // Work in "distance units": time * speed. Every time is then an integer
  // (below 2^53) and a whole hour is a multiple of speed.
  const n = dist.length;
  const dp = new Array(n + 1).fill(Infinity); // dp[j]: earliest arrival with j skips so far
  dp[0] = 0;
  for (let i = 0; i < n - 1; i++) {
    const d = dist[i];
    for (let j = i + 1; j >= 0; j--) { // descending: dp[j - 1] is still the old value
      const wait = dp[j] < Infinity ? Math.ceil((dp[j] + d) / speed) * speed : Infinity;
      const skip = j > 0 ? dp[j - 1] + d : Infinity;
      dp[j] = Math.min(wait, skip);
    }
  }
  const limit = hoursBefore * speed;
  for (let j = 0; j < n; j++) {
    if (dp[j] + dist[n - 1] <= limit) return j; // no rest needed after the last road
  }
  return -1;
};

module.exports = { minSkips };
