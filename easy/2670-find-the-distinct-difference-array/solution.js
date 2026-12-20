/**
 * @param {number[]} nums
 * @return {number[]}
 */
var distinctDifferenceArray = function (nums) {
  const n = nums.length;
  const suffix = new Array(n + 1).fill(0); // suffix[i] = distinct values in nums[i..]
  let seen = new Set();
  for (let i = n - 1; i >= 0; i--) {
    seen.add(nums[i]);
    suffix[i] = seen.size;
  }
  seen = new Set();
  const ans = [];
  for (let i = 0; i < n; i++) {
    seen.add(nums[i]);
    ans.push(seen.size - suffix[i + 1]);
  }
  return ans;
};

module.exports = { distinctDifferenceArray };
