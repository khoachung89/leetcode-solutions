/**
 * @param {number} n
 * @return {number}
 */
var soupServings = function (n) {
  if (n >= 4800) return 1; // the answer is within 1e-5 of 1 from here on
  const m = Math.ceil(n / 25); // work in units of 25 ml
  const ops = [[4, 0], [3, 1], [2, 2], [1, 3]];
  // dp[a][b]: wanted probability with a units of A and b units of B left
  const dp = Array.from({ length: m + 1 }, () => new Array(m + 1).fill(0));
  for (let a = 0; a <= m; a++) {
    for (let b = 0; b <= m; b++) {
      if (a === 0 && b === 0) dp[a][b] = 0.5;
      else if (a === 0) dp[a][b] = 1;
      else if (b === 0) dp[a][b] = 0;
      else {
        let sum = 0;
        for (const [x, y] of ops) sum += dp[Math.max(0, a - x)][Math.max(0, b - y)];
        dp[a][b] = 0.25 * sum;
      }
    }
  }
  return dp[m][m];
};

module.exports = { soupServings };
