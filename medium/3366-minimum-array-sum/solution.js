/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} op1
 * @param {number} op2
 * @return {number}
 */
var minArraySum = function (nums, k, op1, op2) {
  const INF = Infinity;
  const grid = () => Array.from({ length: op1 + 1 }, () => new Array(op2 + 1).fill(INF));
  // dp[a][b] = smallest sum so far using a halvings and b subtractions
  let dp = grid();
  dp[0][0] = 0;
  for (const x of nums) {
    const half = Math.ceil(x / 2);
    const sub = x >= k ? x - k : INF;
    let both = INF;
    if (half >= k) both = half - k; // halve, then subtract
    if (x >= k) both = Math.min(both, Math.ceil((x - k) / 2)); // subtract, then halve
    const nd = grid();
    for (let a = 0; a <= op1; a++) {
      for (let b = 0; b <= op2; b++) {
        const v = dp[a][b];
        if (v === INF) continue;
        nd[a][b] = Math.min(nd[a][b], v + x);
        if (a < op1) nd[a + 1][b] = Math.min(nd[a + 1][b], v + half);
        if (b < op2) nd[a][b + 1] = Math.min(nd[a][b + 1], v + sub);
        if (a < op1 && b < op2) nd[a + 1][b + 1] = Math.min(nd[a + 1][b + 1], v + both);
      }
    }
    dp = nd;
  }
  let best = INF;
  for (const row of dp) for (const v of row) best = Math.min(best, v);
  return best;
};

module.exports = { minArraySum };
