/**
 * @param {number[]} slices
 * @return {number}
 */
var maxSizeSlices = function (slices) {
  const pick = slices.length / 3;
  const best = (arr) => {
    // dp[i][j]: best sum from the first i slices taking at most j, no two adjacent.
    const m = arr.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(pick + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= pick; j++) {
        const take = (i >= 2 ? dp[i - 2][j - 1] : 0) + arr[i - 1];
        dp[i][j] = Math.max(dp[i - 1][j], take);
      }
    }
    return dp[m][pick];
  };
  // On the circle the first and the last slice are neighbours: drop one of them.
  return Math.max(best(slices.slice(1)), best(slices.slice(0, -1)));
};

module.exports = { maxSizeSlices };
