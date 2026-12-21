/**
 * @param {number[]} a
 * @param {number[]} b
 * @return {number}
 */
var maxScore = function (a, b) {
  // dp[j] = best score using a[0..j-1] on indexes chosen so far
  const dp = [0, -Infinity, -Infinity, -Infinity, -Infinity];
  for (const x of b) {
    for (let j = 4; j >= 1; j--) { // backwards so x is used once
      dp[j] = Math.max(dp[j], dp[j - 1] + a[j - 1] * x);
    }
  }
  return dp[4];
};

module.exports = { maxScore };
