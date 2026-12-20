/**
 * @param {number[][]} questions
 * @return {number}
 */
var mostPoints = function (questions) {
  const n = questions.length;
  const dp = new Array(n + 1).fill(0); // dp[i] = best score using questions i..n-1
  for (let i = n - 1; i >= 0; i--) {
    const [points, power] = questions[i];
    const next = i + power + 1;
    const take = points + (next < n ? dp[next] : 0);
    dp[i] = Math.max(dp[i + 1], take);
  }
  return dp[0];
};

module.exports = { mostPoints };
