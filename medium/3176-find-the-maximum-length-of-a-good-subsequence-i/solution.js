/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumLength = function (nums, k) {
  // dp[v][j]: longest good subsequence ending with value v using at most j changes
  const dp = new Map();
  const best = new Array(k + 1).fill(0); // best[j]: max of dp[v][j] over all values v
  for (const x of nums) {
    let row = dp.get(x);
    if (!row) {
      row = new Array(k + 1).fill(0);
      dp.set(x, row);
    }
    for (let j = k; j >= 0; j--) {
      // descending, so best[j - 1] is still the old value
      row[j] = Math.max(row[j], j > 0 ? best[j - 1] : 0) + 1;
      best[j] = Math.max(best[j], row[j]);
    }
  }
  return best[k];
};

module.exports = { maximumLength };
