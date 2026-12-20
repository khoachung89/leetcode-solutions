/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function (nums) {
  const ans = nums.slice();
  for (let i = 1; i < ans.length; i++) {
    ans[i] += ans[i - 1]; // ans[i - 1] already holds the sum of everything before i
  }
  return ans;
};

module.exports = { runningSum };
