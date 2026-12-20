/**
 * @param {number[]} obstacles
 * @return {number}
 */
var minSideJumps = function (obstacles) {
  const INF = Number.MAX_SAFE_INTEGER;
  const dp = [1, 0, 1]; // jumps needed to stand in lane 1, 2, 3 at point 0
  for (let i = 1; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (o) dp[o - 1] = INF; // cannot stand on a rock
    const best = Math.min(dp[0], dp[1], dp[2]);
    for (let lane = 0; lane < 3; lane++) {
      // Either keep going straight, or jump sideways here from the cheapest lane.
      if (lane !== o - 1) dp[lane] = Math.min(dp[lane], best + 1);
    }
  }
  return Math.min(dp[0], dp[1], dp[2]);
};

module.exports = { minSideJumps };
