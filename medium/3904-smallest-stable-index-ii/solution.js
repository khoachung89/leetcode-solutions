/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var firstStableIndex = function (nums, k) {
  const n = nums.length;
  const suffixMin = new Array(n);
  let cur = nums[n - 1];
  for (let i = n - 1; i >= 0; i--) {
    cur = Math.min(cur, nums[i]);
    suffixMin[i] = cur;
  }
  let prefixMax = nums[0];
  for (let i = 0; i < n; i++) {
    prefixMax = Math.max(prefixMax, nums[i]);
    if (prefixMax - suffixMin[i] <= k) return i;
  }
  return -1;
};

module.exports = { firstStableIndex };
