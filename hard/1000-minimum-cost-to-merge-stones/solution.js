/**
 * @param {number[]} stones
 * @param {number} k
 * @return {number}
 */
var mergeStones = function (stones, k) {
  const n = stones.length;
  // Each merge removes k - 1 piles; we must go from n piles down to exactly 1.
  if ((n - 1) % (k - 1) !== 0) return -1;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
  // dp[i][j]: least cost to merge stones[i..j] into as few piles as possible,
  // which is ((j - i) % (k - 1)) + 1 piles.
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = k; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      // Left part stones[i..mid] collapses to a single pile (mid steps by k - 1).
      for (let mid = i; mid < j; mid += k - 1) {
        best = Math.min(best, dp[i][mid] + dp[mid + 1][j]);
      }
      if ((len - 1) % (k - 1) === 0) best += prefix[j + 1] - prefix[i]; // merge into one pile
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
};

module.exports = { mergeStones };
