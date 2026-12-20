/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithSeqLength = function (nums) {
  const n = nums.length;
  // dp[i].get(d) = length of the longest arithmetic subsequence ending at i with difference d
  const dp = Array.from({ length: n }, () => new Map());
  let best = Math.min(n, 2);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const d = nums[i] - nums[j];
      const length = (dp[j].get(d) ?? 1) + 1; // extend the run ending at j, or start a pair
      if (length > (dp[i].get(d) ?? 0)) {
        dp[i].set(d, length);
        if (length > best) best = length;
      }
    }
  }
  return best;
};

module.exports = { longestArithSeqLength };
