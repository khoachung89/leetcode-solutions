/**
 * @param {number[]} stones
 * @return {number}
 */
var stoneGameVII = function (stones) {
  const n = stones.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
  // dp[j] = best score difference (mover minus other) on stones[i..j]
  const dp = new Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      const takeLeft = prefix[j + 1] - prefix[i + 1] - dp[j];
      const takeRight = prefix[j] - prefix[i] - dp[j - 1];
      dp[j] = Math.max(takeLeft, takeRight);
    }
  }
  return dp[n - 1];
};

module.exports = { stoneGameVII };
