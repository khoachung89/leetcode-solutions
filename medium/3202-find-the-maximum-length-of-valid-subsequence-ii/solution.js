/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumLength = function (nums, k) {
  // dp[prev * k + cur] = longest valid subsequence whose last two remainders are prev, cur
  const dp = new Int32Array(k * k);
  let best = 0;
  for (const x of nums) {
    const r = x % k;
    for (let p = 0; p < k; p++) {
      const v = dp[r * k + p] + 1; // extend a subsequence ending ..., r, p with a value of remainder r
      dp[p * k + r] = v;
      if (v > best) best = v;
    }
  }
  return best;
};

module.exports = { maximumLength };
