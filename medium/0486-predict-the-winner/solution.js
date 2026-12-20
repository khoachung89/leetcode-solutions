/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function (nums) {
  const n = nums.length;
  // dp[j] = best score difference (mover minus opponent) on nums[i..j]
  const dp = nums.slice();
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      dp[j] = Math.max(nums[i] - dp[j], nums[j] - dp[j - 1]);
    }
  }
  return dp[n - 1] >= 0; // a tie counts as a win for player 1
};

module.exports = { predictTheWinner };
