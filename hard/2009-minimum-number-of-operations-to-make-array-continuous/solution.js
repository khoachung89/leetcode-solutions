/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  const vals = [...new Set(nums)].sort((a, b) => a - b); // values we could keep
  let keep = 0;
  let right = 0;
  for (let left = 0; left < vals.length; left++) {
    // the final range is [vals[left], vals[left] + n - 1]
    while (right < vals.length && vals[right] <= vals[left] + n - 1) right++;
    keep = Math.max(keep, right - left);
  }
  return n - keep;
};

module.exports = { minOperations };
