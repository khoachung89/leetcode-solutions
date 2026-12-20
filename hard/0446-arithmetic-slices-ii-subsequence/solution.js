/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  // dp[i].get(d) = number of arithmetic subsequences of length >= 2 that end at i with difference d.
  // Differences fit exactly in a JS number (|d| < 2^32).
  const dp = nums.map(() => new Map());
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      const d = nums[i] - nums[j];
      const c = dp[j].get(d) || 0;
      total += c; // every sequence ending at j grows to length >= 3 by adding nums[i]
      dp[i].set(d, (dp[i].get(d) || 0) + c + 1); // those, plus the new pair (j, i)
    }
  }
  return total;
};

module.exports = { numberOfArithmeticSlices };
