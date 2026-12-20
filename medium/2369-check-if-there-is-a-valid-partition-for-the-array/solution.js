/**
 * @param {number[]} nums
 * @return {boolean}
 */
var validPartition = function (nums) {
  const n = nums.length;
  const dp = new Array(n + 1).fill(false); // dp[i]: the first i elements can be split validly
  dp[0] = true;
  for (let i = 2; i <= n; i++) {
    const a = nums[i - 2], b = nums[i - 1];
    if (dp[i - 2] && a === b) {
      dp[i] = true;
    } else if (i >= 3 && dp[i - 3]) {
      const c = nums[i - 3];
      if ((c === a && a === b) || (a === c + 1 && b === a + 1)) dp[i] = true;
    }
  }
  return dp[n];
};

module.exports = { validPartition };
