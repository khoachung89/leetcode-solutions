/**
 * @param {number[][]} books
 * @param {number} shelfWidth
 * @return {number}
 */
var minHeightShelves = function (books, shelfWidth) {
  const n = books.length;
  // dp[i] = smallest total height that holds the first i books
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    let width = 0;
    let height = 0;
    // books j..i-1 (0-based) share the last shelf
    for (let j = i - 1; j >= 0; j--) {
      width += books[j][0];
      if (width > shelfWidth) break;
      height = Math.max(height, books[j][1]);
      dp[i] = Math.min(dp[i], dp[j] + height);
    }
  }
  return dp[n];
};

module.exports = { minHeightShelves };
