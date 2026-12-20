/**
 * @param {string} s
 * @return {number}
 */
var strangePrinter = function (s) {
  // Runs of equal letters always print together, so collapse them first.
  const t = [];
  for (const ch of s) if (!t.length || t[t.length - 1] !== ch) t.push(ch);
  const n = t.length;
  // dp[i][j] = fewest turns to print t[i..j].
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      // Default: print t[j] on its own turn.
      let best = dp[i][j - 1] + 1;
      // Or let t[j] ride on the turn that prints an earlier equal letter t[k].
      for (let k = i; k < j; k++) {
        if (t[k] === t[j]) {
          const inner = k + 1 <= j - 1 ? dp[k + 1][j - 1] : 0;
          best = Math.min(best, dp[i][k] + inner);
        }
      }
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
};

module.exports = { strangePrinter };
