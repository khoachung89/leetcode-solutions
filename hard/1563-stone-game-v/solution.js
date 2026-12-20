/**
 * @param {number[]} stoneValue
 * @return {number}
 */
var stoneGameV = function (stoneValue) {
  const n = stoneValue.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stoneValue[i];
  const total = (i, j) => prefix[j + 1] - prefix[i];

  // dp[i][j]: best score on stones i..j.
  // bestLeft[i][j]  = max over k in i..j of total(i, k) + dp[i][k]
  // bestRight[i][j] = max over k in i..j of total(k, j) + dp[k][j]
  const grid = () => Array.from({ length: n }, () => new Array(n).fill(0));
  const dp = grid();
  const bestLeft = grid();
  const bestRight = grid();
  for (let i = 0; i < n; i++) bestLeft[i][i] = bestRight[i][i] = stoneValue[i];

  for (let i = n - 1; i >= 0; i--) {
    let mid = i - 1; // last split k with 2 * total(i, k) <= total(i, j)
    for (let j = i + 1; j < n; j++) {
      const whole = total(i, j);
      while (mid + 1 <= j - 1 && 2 * total(i, mid + 1) <= whole) mid++;
      let best = 0;
      if (mid >= i) {
        // Splits i..mid: the left part is not bigger, keep it.
        best = bestLeft[i][mid];
        if (2 * total(i, mid) === whole) best = Math.max(best, bestRight[mid + 1][j]);
      }
      // Splits after mid: the right part is smaller, keep it.
      if (mid + 2 <= j) best = Math.max(best, bestRight[mid + 2][j]);
      dp[i][j] = best;
      bestLeft[i][j] = Math.max(bestLeft[i][j - 1], whole + best);
      bestRight[i][j] = Math.max(bestRight[i + 1][j], whole + best);
    }
  }
  return dp[0][n - 1];
};

module.exports = { stoneGameV };
