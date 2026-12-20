/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalSquare = function (matrix) {
  const cols = matrix[0].length;
  // dp[j] = side of the largest all-'1' square whose bottom-right corner is (row, j).
  const dp = new Array(cols + 1).fill(0);
  let best = 0;
  for (const row of matrix) {
    let diag = 0; // dp value of (row - 1, j - 1)
    for (let j = 1; j <= cols; j++) {
      const above = dp[j];
      if (row[j - 1] === "1") {
        dp[j] = Math.min(dp[j], dp[j - 1], diag) + 1;
        best = Math.max(best, dp[j]);
      } else {
        dp[j] = 0;
      }
      diag = above;
    }
  }
  return best * best;
};

module.exports = { maximalSquare };
