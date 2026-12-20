/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodSubarraySplits = function (nums) {
  const MOD = 1000000007;
  let ans = 1, prev = -1; // prev: index of the previous 1
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      // ans < 1e9+7 and the gap < 1e5, so the product stays below 2^53
      if (prev >= 0) ans = (ans * (i - prev)) % MOD;
      prev = i;
    }
  }
  return prev >= 0 ? ans : 0;
};

module.exports = { numberOfGoodSubarraySplits };
