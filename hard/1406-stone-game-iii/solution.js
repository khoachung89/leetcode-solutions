/**
 * @param {number[]} stoneValue
 * @return {string}
 */
var stoneGameIII = function (stoneValue) {
  const n = stoneValue.length;
  const dp = [0, 0, 0, 0]; // dp[i % 4]: best score difference for the mover from i
  for (let i = n - 1; i >= 0; i--) {
    let best = -Infinity;
    let take = 0;
    for (let k = 0; k < 3 && i + k < n; k++) {
      take += stoneValue[i + k];
      best = Math.max(best, take - dp[(i + k + 1) % 4]);
    }
    dp[i % 4] = best;
  }
  const diff = dp[0];
  return diff > 0 ? "Alice" : diff < 0 ? "Bob" : "Tie";
};

module.exports = { stoneGameIII };
